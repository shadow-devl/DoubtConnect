// DoubtConnect Server-Side AI Service (ESM)
// Securely handles requests to OpenRouter Free Models with adaptive academic explanations

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Candidate verified zero-cost free models on OpenRouter (in priority order)
export const VERIFIED_FREE_MODELS = [
  {
    id: 'baidu/ernie-5.5-flash-preview:free',
    name: 'Baidu ERNIE 5.5 Flash Preview (Free)',
    contextLength: 128000,
    cost: '$0.00'
  },
  {
    id: 'recursive/flint-v1.0:free',
    name: 'Recursive Flint v1.0 (Free)',
    contextLength: 32000,
    cost: '$0.00'
  },
  {
    id: 'nvidia/nemotron-3.5-lightning:free',
    name: 'NVIDIA Nemotron 3.5 Lightning (Free)',
    contextLength: 131072,
    cost: '$0.00'
  },
  {
    id: 'openrouter/free',
    name: 'OpenRouter Free Models Auto-Router',
    contextLength: 32000,
    cost: '$0.00'
  },
  {
    id: 'google/gemma-4-26b-a4b-it:free',
    name: 'Google Gemma 4 26B (Free)',
    contextLength: 8192,
    cost: '$0.00'
  }
];

// Securely retrieve OpenRouter API key without hardcoding secrets
export function getSecureApiKey() {
  if (process.env.OPENROUTER_API_KEY && process.env.OPENROUTER_API_KEY.trim()) {
    return process.env.OPENROUTER_API_KEY.trim();
  }

  const envPaths = [
    path.resolve(__dirname, '../.env'),
    path.resolve(__dirname, '../../.env'),
    path.resolve(__dirname, '../../.env.local'),
    'C:\\Users\\tanik_ah1chkj\\Documents\\PERSONA AI\\.env.local'
  ];

  for (const envPath of envPaths) {
    try {
      if (fs.existsSync(envPath)) {
        const content = fs.readFileSync(envPath, 'utf8');
        for (const line of content.split('\n')) {
          const trimmed = line.trim();
          if (trimmed.startsWith('OPENROUTER_API_KEY=')) {
            const val = trimmed.split('=')[1]?.trim();
            if (val && !val.startsWith('replace_with')) {
              return val;
            }
          }
        }
      }
    } catch (e) {
      // Continue searching
    }
  }

  return null;
}

/**
 * Strips all internal thinking, prompt regurgitation, and meta-commentary from AI output.
 * @param {string} rawText
 */
export function cleanAiResponse(rawText) {
  if (!rawText) return '';
  let cleaned = rawText;

  // 1. Remove <think>...</think> tags completely
  cleaned = cleaned.replace(/<think>[\s\S]*?<\/think>/gi, '');

  // 2. Remove internal reasoning preambles / prompt regurgitation:
  // e.g. "The user wants a tree structure diagram. I should follow the mandatory format..."
  // "Wait, but the enabled sections list includes..."
  // "The previous response got cut off mid-way. I should now give a complete answer..."
  // "Let me draw a clear binary tree diagram."
  // "Let me make a nice ASCII tree:"
  cleaned = cleaned.replace(
    /^(?:(?:The user wants|I should follow|This is a theoretical|Wait, but|The previous response|Let me draw|Let me make|As an AI|According to the mandatory format|Per the rules|In this response)[^\n]*\n*)+/gi,
    ''
  );

  // 3. Remove any remaining lines with meta reasoning, dispatch commentary, or execution details
  const lines = cleaned.split('\n');
  const filteredLines = [];
  let isLeadingMeta = true;

  for (const line of lines) {
    const trimmed = line.trim();
    const lower = trimmed.toLowerCase();

    // Filter unsolicited execution details or dispatch stage commentary anywhere in response
    if (
      lower.includes('dispatch stage') ||
      lower.includes('gantt chart') ||
      lower.includes('process pipeline: srtf') ||
      lower.includes('average waiting time:') ||
      lower.includes('quantum: n/a')
    ) {
      continue;
    }

    if (isLeadingMeta) {
      if (
        lower.includes('the user wants') ||
        lower.includes('mandatory format') ||
        lower.includes('i should follow') ||
        lower.includes('let me make a') ||
        lower.includes('let me draw a') ||
        lower.includes('wait, but the enabled') ||
        lower.includes('skip section 3') ||
        lower.includes('i output sections') ||
        lower.includes('cut off mid-way')
      ) {
        continue;
      }
      if (trimmed.length > 0) {
        isLeadingMeta = false;
        filteredLines.push(line);
      }
    } else {
      filteredLines.push(line);
    }
  }

  cleaned = filteredLines.join('\n').trim();
  return cleaned;
}

/**
 * Checks if a user prompt is related to programming, data structures, or mathematics.
 * @param {string} query
 */
export function isCodingOrMathProblem(query = '') {
  if (!query) return false;
  const q = query.toLowerCase();
  const codingMathKeywords = [
    'code', 'program', 'function', 'class', 'method', 'pointer', 'variable',
    'array', 'linked list', 'binary tree', 'bst', 'avl', 'heap', 'graph', 'stack', 'queue',
    'recursion', 'dp', 'knapsack', 'dijkstra', 'sorting', 'algorithm', 'quicksort', 'mergesort',
    'c++', 'python', 'java', 'sql', 'javascript', 'typescript', 'pseudocode',
    'complexity', 'o(n)', 'o(1)', 'o(log n)', 'runtime', 'compile',
    'math', 'calculate', 'derivative', 'integral', 'matrix', 'eigen', 'calculus',
    'solve for', 'equation', 'probability', 'permutation', 'combination', 'linear algebra'
  ];

  return codingMathKeywords.some(kw => q.includes(kw));
}

/**
 * Parses raw text into structured answer sections if explicit section markers are present.
 * Maps dynamic academic titles to canonical preference keys so disabled sections remain hidden.
 * @param {string} text
 */
export function parseAnswerSections(text) {
  const sanitized = cleanAiResponse(text);
  const sectionPattern = /(?:===SECTION\s*(\d+)[:\s\-]+([^=\n]+)===|##\s*(\d+)[\.\s\-]+([^\n]+))/gi;
  const matches = [];
  let match;

  while ((match = sectionPattern.exec(sanitized)) !== null) {
    const num = parseInt(match[1] || match[3], 10);
    const title = (match[2] || match[4]).trim();
    matches.push({ index: match.index, length: match[0].length, num, title });
  }

  if (matches.length === 0) return null;

  const sections = [];
  const resolveSectionId = (num, title) => {
    const t = title.toLowerCase();
    if (t.includes('question') || t.includes('problem') || t.includes('concept') || t.includes('prerequisite')) {
      return 'questionExplanation';
    }
    if (t.includes('logic') || t.includes('strategy') || t.includes('step-by-step') || t.includes('direct answer')) {
      return 'logicStrategy';
    }
    if (t.includes('pseudocode')) return 'pseudocode';
    if (t.includes('code') || t.includes('complete answer') || t.includes('solution')) return 'completeAnswer';
    if (
      t.includes('execution') ||
      t.includes('dry run') ||
      t.includes('complexity') ||
      t.includes('mistake') ||
      t.includes('summary')
    ) {
      return 'executionFlow';
    }
    const idMap = {
      1: 'questionExplanation',
      2: 'logicStrategy',
      3: 'pseudocode',
      4: 'completeAnswer',
      5: 'executionFlow',
    };
    return idMap[num] || `section_${num}`;
  };

  const iconMap = {
    questionExplanation: 'help',
    logicStrategy: 'target',
    pseudocode: 'code',
    completeAnswer: 'terminal',
    executionFlow: 'flow',
  };

  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index + matches[i].length;
    const end = i < matches.length - 1 ? matches[i + 1].index : sanitized.length;
    const content = sanitized.slice(start, end).trim();
    const num = matches[i].num;
    const id = resolveSectionId(num, matches[i].title);

    if (!content) continue;

    sections.push({
      id,
      num,
      title: matches[i].title,
      iconType: iconMap[id] || 'help',
      content,
    });
  }

  return sections.length > 0 ? sections : null;
}

/**
 * Builds the dynamic system prompt taking student preferences and question type into account.
 * Supports adaptive dynamic sections rather than forcing every response into a single rigid template.
 * @param {Object} preferences
 * @param {boolean} isCodingOrMath
 */
export function buildDynamicSystemPrompt(preferences = {}, isCodingOrMath = true) {
  const {
    questionExplanation = true,
    logicStrategy = true,
    pseudocode = true,
    completeAnswer = true,
    executionFlow = true,
    includeComplexity = true,
    includeMistakes = false,
    language = 'C++',
    applyStructureTo = 'coding_math_only', // 'coding_math_only' | 'always'
  } = preferences;

  const enforceStructure = applyStructureTo === 'always' || isCodingOrMath;

  if (!enforceStructure) {
    return `You are DoubtConnect AI Study Assistant, an encouraging, concise university academic tutor.
The student is asking a conceptual, theoretical, or general coursework question.

DYNAMIC OUTPUT RULES:
- DO NOT force the 5-section coding template (never use ===SECTION 1...=== or generate Pseudocode/Code blocks unless the student explicitly asked for code).
- For ordinary conversational questions (study tips, quick clarification, greeting), reply directly and naturally without unnecessary headings.
- For conceptual or theoretical questions (e.g., TCP vs UDP, BCNF vs 3NF, OS concepts), organize cleanly using only relevant Markdown headings from: Direct Answer, Concept Explanation, Example, Prerequisites, Common Mistakes, Final Summary.
- Use clean Markdown tables for comparisons and concise bullet points for readability.
- NEVER output internal thoughts, chain-of-thought, dispatch stages, or commentary about rules. Begin immediately with the answer.`;
  }

  const enabledSections = [];
  if (questionExplanation) {
    enabledSections.push(`===SECTION 1: Problem & Concept Explanation===
Briefly restate what is given, what is asked, and any key prerequisites in clear language.`);
  }
  if (logicStrategy) {
    enabledSections.push(`===SECTION 2: Logic, Strategy & Step-by-Step Solution===
Explain the core intuition, why the approach works, and step-by-step reasoning or math derivation.`);
  }
  if (pseudocode) {
    enabledSections.push(`===SECTION 3: Pseudocode===
(Include ONLY if this is an algorithm/coding problem; skip automatically for pure math calculations.)
Provide clean, indented pseudocode.`);
  }
  if (completeAnswer) {
    enabledSections.push(`===SECTION 4: Code / Complete Solution===
Provide the clean, complete working solution in ${language} (or final worked numerical/symbolic solution for math).`);
  }
  if (executionFlow) {
    enabledSections.push(`===SECTION 5: Dry Run, Execution Flow${includeComplexity ? ' & Complexity' : ''}===
Trace an example step-by-step (Dry Run / Execution Flow)${includeComplexity ? ', state Time & Space Complexity' : ''}${includeMistakes ? ', and highlight Common Mistakes to avoid' : ''}, ending with a concise Final Summary.`);
  }

  return `You are DoubtConnect AI Study Assistant, an encouraging university academic tutor for Computer Science, Engineering, and Mathematics.

ADAPTIVE SECTION RULES:
Output ONLY the enabled sections below that are genuinely relevant to the student's question:
${enabledSections.join('\n\n')}

CRITICAL RULES:
1. RESPECT DISABLED SECTIONS: Never generate content for disabled sections.
2. SKIP IRRELEVANT SECTIONS: Do not include Pseudocode or Code Execution Flow for pure non-coding math/theory queries.
3. ZERO META-COMMENTARY: Never output internal thoughts, "<think>", "The user wants...", "Wait, but...", or prompt rules. Start directly with the first enabled section.
4. NO CRAMPED ASCII TREES: Never draw deformed ASCII slashes ("/\\"). Use clean indented outlines or Markdown tables.
5. NO EXECUTION MECHANICS: Output ONLY the academic solution. Never output dispatch stages, Gantt simulators, or commentary on how you produced the answer.`;
}

/**
 * Dispatches chat messages to verified free AI models with automatic fallback.
 * @param {Array<{role: string, content: string}>} conversationMessages
 * @param {string} [preferredModelId]
 * @param {Object} [preferences]
 */
export async function generateAcademicExplanation(conversationMessages, preferredModelId = null, preferences = {}) {
  const apiKey = getSecureApiKey();
  if (!apiKey) {
    throw new Error('API_KEY_MISSING: OpenRouter API key is not configured on the server. Please verify environment settings.');
  }

  // Extract latest user query to determine if it is a coding/math problem
  const lastUserMsg = conversationMessages.slice().reverse().find(m => m.role === 'user');
  const userQuery = lastUserMsg?.content || '';
  const isCodingOrMath = isCodingOrMathProblem(userQuery);

  // Format messages ensuring dynamic system prompt is prepended
  const messagesToSend = [];
  const systemPrompt = buildDynamicSystemPrompt(preferences, isCodingOrMath);
  messagesToSend.push({ role: 'system', content: systemPrompt });

  // Add conversation messages (excluding existing system messages to apply current preferences)
  for (const m of conversationMessages) {
    if (m.role !== 'system') {
      messagesToSend.push(m);
    }
  }

  // Model fallback chain: preferred first, then remaining verified free models
  const modelChain = [];
  if (preferredModelId && preferredModelId !== 'auto') {
    const exists = VERIFIED_FREE_MODELS.find(m => m.id === preferredModelId);
    if (exists) modelChain.push(exists.id);
  }
  for (const m of VERIFIED_FREE_MODELS) {
    if (!modelChain.includes(m.id)) {
      modelChain.push(m.id);
    }
  }

  let lastError = null;
  let fallbackCount = 0;

  for (const modelId of modelChain) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 28000); // 28s timeout

      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'DoubtConnect AI Study Assistant'
        },
        body: JSON.stringify({
          model: modelId,
          messages: messagesToSend,
          max_tokens: 2500, // Generous token allowance so responses are never cut off mid-way
          temperature: 0.5
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (res.status === 429) {
        console.warn(`[AI Service] Model ${modelId} rate-limited (429). Attempting fallback...`);
        fallbackCount++;
        lastError = new Error(`Rate limit exceeded on ${modelId}`);
        continue;
      }

      if (!res.ok) {
        const errorText = await res.text();
        console.warn(`[AI Service] Model ${modelId} returned ${res.status}: ${errorText.slice(0, 100)}`);
        fallbackCount++;
        lastError = new Error(`Provider returned status ${res.status}`);
        continue;
      }

      const data = await res.json();
      const choice = data.choices?.[0]?.message;
      let text = choice?.content;

      // DO NOT fallback to choice.reasoning as user text to prevent model thoughts leakage
      if (!text) {
        text = '';
      }

      // Clean all internal reasoning and meta-commentary
      text = cleanAiResponse(text);

      if (text && text.trim()) {
        const matchedModel = VERIFIED_FREE_MODELS.find(m => m.id === modelId) || { name: modelId };
        const parsedSections = parseAnswerSections(text.trim());

        return {
          content: text.trim(),
          sections: parsedSections,
          isAcademic: Boolean(parsedSections && parsedSections.length > 0),
          isCodingOrMath: isCodingOrMath,
          modelUsed: modelId,
          modelName: matchedModel.name,
          provider: 'OpenRouter (Zero-Cost Free Tier)',
          fallbackTriggered: fallbackCount > 0,
          isFreeTier: true
        };
      } else {
        console.warn(`[AI Service] Model ${modelId} returned empty response. Trying fallback...`);
        fallbackCount++;
        continue;
      }
    } catch (err) {
      console.warn(`[AI Service] Error calling ${modelId}:`, err.message);
      lastError = err;
      fallbackCount++;
    }
  }

  throw new Error(`All verified free AI models failed or are temporarily rate-limited: ${lastError?.message || 'Provider busy'}. Please try again shortly or connect with a peer human helper.`);
}

export default {
  VERIFIED_FREE_MODELS,
  buildDynamicSystemPrompt,
  parseAnswerSections,
  generateAcademicExplanation,
  getSecureApiKey,
  cleanAiResponse,
  isCodingOrMathProblem
};
