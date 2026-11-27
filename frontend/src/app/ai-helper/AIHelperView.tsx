import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Send,
  Settings,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Target,
  Code,
  Terminal,
  Activity,
  Paperclip,
  Copy,
  Check,
  AlertCircle,
  ArrowLeft,
  History,
  FileText,
  X,
  Plus,
  Trash2,
  Edit3,
  MoreVertical,
  ExternalLink,
  Sun,
  Moon,
} from 'lucide-react';
import {
  UniversalDiagramViewer,
  detectOrParseDiagram,
  isAsciiTreeText,
} from '../../components/common/diagrams';

export interface AnswerSection {
  id: 'questionExplanation' | 'logicStrategy' | 'pseudocode' | 'completeAnswer' | 'executionFlow';
  num: number;
  title: string;
  iconType: string;
  content: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  senderId?: string;
  senderName?: string;
  senderAvatar?: string;
  senderRole?: 'student' | 'helper';
  sections?: AnswerSection[] | null;
  isAcademic?: boolean;
  attachment?: {
    name: string;
    size: number;
    formattedSize: string;
    type: string;
    dataUrl?: string;
    textContent?: string;
  };
}

export interface SavedConversation {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface SectionPreferences {
  questionExplanation: boolean;
  logicStrategy: boolean;
  pseudocode: boolean;
  completeAnswer: boolean;
  executionFlow: boolean;
  rememberPreferences: boolean;
  applyStructureTo: 'coding_math_only' | 'always';
  language: string;
}

const DEFAULT_PREFERENCES: SectionPreferences = {
  questionExplanation: true,
  logicStrategy: true,
  pseudocode: true,
  completeAnswer: true,
  executionFlow: true,
  rememberPreferences: true,
  applyStructureTo: 'coding_math_only',
  language: 'C++',
};

export function cleanClientText(raw: string): string {
  if (!raw) return '';
  let cleaned = raw.replace(/<think>[\s\S]*?<\/think>/gi, '');
  cleaned = cleaned.replace(
    /^(?:(?:The user wants|I should follow|This is a theoretical|Wait, but|The previous response|Let me draw|Let me make|As an AI|According to the mandatory format|Per the rules|In this response)[^\n]*\n*)+/gi,
    ''
  );
  return cleaned
    .split('\n')
    .filter((line) => {
      const lower = line.toLowerCase().trim();
      return !(
        lower.includes('dispatch stage') ||
        lower.includes('gantt chart') ||
        lower.includes('process pipeline: srtf') ||
        lower.includes('quantum: n/a')
      );
    })
    .join('\n')
    .trim();
}

const HighlightedCode: React.FC<{ code: string; language: string }> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const lines = useMemo(() => code.replace(/^\n+|\s+$/g, '').split('\n'), [code]);

  const renderTokens = (line: string) => {
    if (line.trim().startsWith('//') || line.trim().startsWith('#') || line.trim().startsWith('/*')) {
      return <span className="text-slate-400 italic">{line}</span>;
    }

    const tokenRegex =
      /(#include\s+<[^>]+>|"[^"]*"|'[^']*'|\b(?:int|void|bool|char|float|double|return|if|else|for|while|do|class|struct|public|private|using|namespace|const|auto|def|import|from|in|is|and|or|not|None|True|False|SELECT|FROM|WHERE|JOIN|LEFT|INNER|ON|GROUP|BY|ORDER)\b|\b(?:std|cout|cin|endl|vector|string|print|len|range|nullptr|NULL)\b|\b\d+\b|[{}()[\];,=+\-*/<>!&|])/g;

    return line.split(tokenRegex).map((part, idx) => {
      if (!part) return null;
      if (part.startsWith('#include')) return <span key={idx} className="text-pink-400 font-semibold">{part}</span>;
      if (part.startsWith('"') || part.startsWith("'")) return <span key={idx} className="text-emerald-400">{part}</span>;
      if (/^(int|void|bool|char|float|double|return|if|else|for|while|do|class|struct|public|private|using|namespace|const|auto|def|import|from|in|is|and|or|not|None|True|False|SELECT|FROM|WHERE|JOIN|LEFT|INNER|ON|GROUP|BY|ORDER)$/.test(part)) {
        return <span key={idx} className="text-violet-400 font-semibold">{part}</span>;
      }
      if (/^(std|cout|cin|endl|vector|string|print|len|range|nullptr|NULL)$/.test(part)) {
        return <span key={idx} className="text-sky-400">{part}</span>;
      }
      if (/^\d+$/.test(part)) return <span key={idx} className="text-amber-300">{part}</span>;
      return <span key={idx} className="text-slate-100">{part}</span>;
    });
  };

  return (
    <div className="my-2.5 rounded-xl overflow-hidden border border-[#2E323D] bg-[#16181D]">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#2E323D] bg-[#1E2128] text-[11px] font-mono">
        <span className="flex items-center gap-1.5 font-bold uppercase text-[#907EE7]">
          <Code className="w-3.5 h-3.5" />
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] text-[#D1D5DB] hover:bg-[#262A33]"
        >
          {copied ? <Check className="w-3 h-3 text-[#34B99F]" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Copied' : 'Copy Code'}</span>
        </button>
      </div>
      <div className="p-3.5 overflow-x-auto font-mono text-xs leading-relaxed">
        {lines.map((line, idx) => (
          <div key={idx} className="flex">
            <span className="w-7 select-none text-right pr-3 text-[#737783] text-[11px] flex-shrink-0">
              {idx + 1}
            </span>
            <pre className="whitespace-pre text-slate-100">{renderTokens(line)}</pre>
          </div>
        ))}
      </div>
    </div>
  );
};

const FormattedText: React.FC<{ text: string }> = ({ text }) => {
  const sanitizedText = cleanClientText(text);
  const lines = sanitizedText.trim().split('\n');

  const isTable = lines.some((l) => l.trim().startsWith('|') && l.trim().endsWith('|'));
  if (isTable) {
    const tableRows = lines.filter((l) => l.trim().startsWith('|') && l.trim().endsWith('|'));
    if (tableRows.length >= 2) {
      const headerRow = tableRows[0].split('|').map((c) => c.trim()).filter(Boolean);
      const bodyRows = tableRows
        .slice(1)
        .filter((r) => !r.includes('---'))
        .map((r) => r.split('|').map((c) => c.trim()).filter(Boolean));

      return (
        <div className="overflow-x-auto my-2 rounded-xl border border-[#E2E0D8] dark:border-[#2E323D]">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E2E0D8] bg-[#F7F6F2] text-[#20232B] dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]">
                {headerRow.map((h, i) => (
                  <th key={i} className="py-2 px-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEEE9] dark:divide-[#2E323D] text-[#3E424D] dark:text-[#D1D5DB]">
              {bodyRows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="py-2 px-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }

  return (
    <div className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed text-[#20232B] dark:text-[#E5E7EB]">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1.5" />;
        if (/^[\\/\s|\-_+]+$/.test(trimmed) && trimmed.length > 1) return null;

        if (trimmed.startsWith('### ')) {
          return (
            <h4 key={idx} className="font-bold text-sm text-[#6554D9] dark:text-[#907EE7] pt-1.5">
              {trimmed.replace(/^###\s*/, '')}
            </h4>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h3 key={idx} className="font-bold text-sm sm:text-base text-[#20232B] dark:text-white pt-2 border-b border-[#EFEEE9] dark:border-[#2E323D] pb-1">
              {trimmed.replace(/^##\s*/, '')}
            </h3>
          );
        }
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 ml-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6554D9] mt-2 flex-shrink-0" />
              <span>{trimmed.replace(/^[-*]\s*/, '')}</span>
            </div>
          );
        }
        if (/^\d+\.\s/.test(trimmed)) {
          return (
            <div key={idx} className="flex items-start gap-2 ml-1.5">
              <span className="font-bold text-[#6554D9] dark:text-[#907EE7] flex-shrink-0">
                {trimmed.match(/^\d+\./)?.[0]}
              </span>
              <span>{trimmed.replace(/^\d+\.\s*/, '')}</span>
            </div>
          );
        }
        if (trimmed.includes('**')) {
          const parts = trimmed.split(/(\*\*[^*]+\*\*)/g);
          return (
            <p key={idx}>
              {parts.map((p, pIdx) =>
                p.startsWith('**') && p.endsWith('**') ? (
                  <strong key={pIdx} className="font-bold text-[#20232B] dark:text-white">
                    {p.slice(2, -2)}
                  </strong>
                ) : (
                  p
                )
              )}
            </p>
          );
        }
        return <p key={idx}>{trimmed}</p>;
      })}
    </div>
  );
};

const renderFencedBlock = (rawFence: string, fallbackLanguage: string, key?: number) => {
  const lines = rawFence.replace(/^\n+|\s+$/g, '').split('\n');
  const explicitLang = lines[0].replace(/^```/, '').trim().toLowerCase();
  const rawBody = lines
    .slice(1, lines[lines.length - 1]?.trim().startsWith('```') ? -1 : undefined)
    .join('\n')
    .replace(/^\n+|\s+$/g, '');

  const isDiagramTag = ['diagram', 'ascii', 'tree', 'mermaid', 'text', 'plaintext', ''].includes(
    explicitLang
  );
  if (isDiagramTag && isAsciiTreeText(rawBody)) {
    const diagramData = detectOrParseDiagram(rawBody);
    if (diagramData) {
      return <UniversalDiagramViewer key={key} customData={diagramData} className="my-2" />;
    }
  }

  const looksLikeCode =
    /[{};]|#include|\b(?:int|void|def|class|struct|return|cout|print|SELECT)\b/.test(rawBody);
  const label = explicitLang || (looksLikeCode ? fallbackLanguage : 'Structure');

  return <HighlightedCode key={key} code={rawBody} language={label} />;
};

const renderProseAndUnfencedTrees = (text: string, keyPrefix: string) => {
  if (!isAsciiTreeText(text)) {
    return <FormattedText key={keyPrefix} text={text} />;
  }
  const lines = text.split('\n');
  const isConn = (l: string) => /^\s*[\\/|\s\-_+]+\s*$/.test(l) && (l.includes('/') || l.includes('\\'));
  const firstConn = lines.findIndex(isConn);
  if (firstConn <= 0) {
    return <FormattedText key={keyPrefix} text={text} />;
  }
  const treeStart = Math.max(0, firstConn - 1);
  let treeEnd = firstConn + 1;
  while (
    treeEnd < lines.length &&
    lines[treeEnd].trim().length > 0 &&
    !lines[treeEnd].trim().endsWith(':')
  ) {
    treeEnd++;
  }
  const before = lines.slice(0, treeStart).join('\n');
  const treeBlock = lines.slice(treeStart, treeEnd).join('\n');
  const after = lines.slice(treeEnd).join('\n');
  const diagramData = detectOrParseDiagram(treeBlock);

  if (!diagramData) {
    return <FormattedText key={keyPrefix} text={text} />;
  }

  return (
    <div key={keyPrefix} className="space-y-2">
      {before.trim() && <FormattedText text={before} />}
      <UniversalDiagramViewer customData={diagramData} className="my-2" />
      {after.trim() && <FormattedText text={after} />}
    </div>
  );
};

const FormattedSectionContent: React.FC<{ content: string; language: string }> = ({
  content,
  language,
}) => {
  if (content.trim().startsWith('```') && content.trim().split('```').length <= 3) {
    return renderFencedBlock(content, language);
  }

  if (content.includes('```')) {
    const segments = content.split(/(```[\s\S]*?```)/g);
    return (
      <div className="space-y-2.5">
        {segments.map((seg, sIdx) => {
          if (seg.trim().startsWith('```')) {
            return renderFencedBlock(seg, language, sIdx);
          }
          return renderProseAndUnfencedTrees(seg, `seg_${sIdx}`);
        })}
      </div>
    );
  }

  return renderProseAndUnfencedTrees(content, 'single');
};

export const AIHelperView: React.FC = () => {
  const {
    user,
    currentRole,
    showToast,
    aiFullPage,
    setAiFullPage,
    openAiInNewPage,
    setCurrentView,
    theme,
    toggleTheme,
  } = useApp();

  const [viewMode, setViewMode] = useState<'chat' | 'settings'>('chat');
  const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target as Node)) {
        setMoreMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const [preferences, setPreferences] = useState<SectionPreferences>(() => {
    try {
      const saved = localStorage.getItem('doubtconnect_ai_prefs_v3');
      if (saved) return { ...DEFAULT_PREFERENCES, ...JSON.parse(saved) };
    } catch {}
    return DEFAULT_PREFERENCES;
  });

  useEffect(() => {
    try {
      localStorage.setItem('doubtconnect_ai_prefs_v3', JSON.stringify(preferences));
    } catch {}
  }, [preferences]);

  const historyStorageKey = `doubtconnect_ai_history_v3_${user.id}`;
  const [conversations, setConversations] = useState<SavedConversation[]>(() => {
    try {
      const saved = localStorage.getItem(historyStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return [];
  });

  const [activeConvId, setActiveConvId] = useState<string>(() => `conv_${Date.now()}`);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(historyStorageKey);
      if (saved) {
        const parsed: SavedConversation[] = JSON.parse(saved);
        if (parsed.length > 0) {
          return parsed[0].messages || [];
        }
      }
    } catch {}
    return [];
  });

  useEffect(() => {
    if (conversations.length > 0 && messages.length > 0 && !conversations.some((c) => c.id === activeConvId)) {
      setActiveConvId(conversations[0].id);
    }
  }, []);

  // Sync current conversation into saved conversations list
  useEffect(() => {
    if (messages.length === 0) return;
    const firstUserMsg = messages.find((m) => m.role === 'user')?.content || 'New Conversation';
    const title = firstUserMsg.slice(0, 48) + (firstUserMsg.length > 48 ? '...' : '');

    setConversations((prev) => {
      const existing = prev.find((c) => c.id === activeConvId);
      const updatedConv: SavedConversation = {
        id: activeConvId,
        title,
        updatedAt: new Date().toISOString(),
        messages,
      };
      const next = existing
        ? prev.map((c) => (c.id === activeConvId ? updatedConv : c))
        : [updatedConv, ...prev];
      try {
        localStorage.setItem(historyStorageKey, JSON.stringify(next.slice(0, 20)));
      } catch {}
      return next.slice(0, 20);
    });
  }, [messages, activeConvId, historyStorageKey]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [editingMsgId, setEditingMsgId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState('');

  const aiFileInputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const lastUserMessageRef = useRef<HTMLDivElement>(null);
  const prevMsgCountRef = useRef<number>(messages.length);

  const [aiAttachedFile, setAiAttachedFile] = useState<{
    name: string;
    size: number;
    formattedSize: string;
    type: string;
    dataUrl?: string;
    textContent?: string;
  } | null>(null);

  const lastUserMessageId = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === 'user') return messages[i].id;
    }
    return null;
  }, [messages]);

  useEffect(() => {
    prevMsgCountRef.current = messages.length;
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = 0;
    }
  }, [activeConvId]);

  useEffect(() => {
    // Keep the viewport aligned to the start of the last sent user instruction
    if (messages.length > prevMsgCountRef.current && lastUserMessageRef.current && chatContainerRef.current) {
      const targetTop = Math.max(0, lastUserMessageRef.current.offsetTop - 16);
      chatContainerRef.current.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
    prevMsgCountRef.current = messages.length;
  }, [messages.length, lastUserMessageId]);

  const handleAIAttachFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('File size must be 5 MB or less.', 'warning');
      return;
    }

    const sizeInKb = Math.max(1, Math.round(file.size / 1024));
    const formattedSize = sizeInKb > 1024 ? `${(sizeInKb / 1024).toFixed(1)} MB` : `${sizeInKb} KB`;

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setAiAttachedFile({
          name: file.name,
          size: file.size,
          formattedSize,
          type: file.type,
          dataUrl: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        setAiAttachedFile({
          name: file.name,
          size: file.size,
          formattedSize,
          type: file.type,
          textContent: typeof reader.result === 'string' ? reader.result : undefined,
        });
      };
      reader.readAsText(file);
    }
  };

  const handleTogglePreference = (key: keyof SectionPreferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const buildPromptWithAttachment = (
    text: string,
    attachment?: ChatMessage['attachment']
  ): string => {
    if (attachment?.textContent) {
      return `${text}\n\n[Attached File: ${attachment.name}]\n\`\`\`\n${attachment.textContent.slice(0, 3000)}\n\`\`\``;
    }
    if (attachment?.name) {
      return `${text}\n\n[Attached Reference File: ${attachment.name}]`;
    }
    return text;
  };

  const requestAiReply = async (
    threadMessages: ChatMessage[],
    targetUserMsgId: string,
    promptContentForAI: string
  ) => {
    setErrorNotice(null);
    setIsLoading(true);
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: threadMessages.map((m) =>
            m.id === targetUserMsgId
              ? { role: m.role, content: promptContentForAI }
              : { role: m.role, content: m.content }
          ),
          model: 'auto',
          preferences: {
            questionExplanation: preferences.questionExplanation,
            logicStrategy: preferences.logicStrategy,
            pseudocode: preferences.pseudocode,
            completeAnswer: preferences.completeAnswer,
            executionFlow: preferences.executionFlow,
            language: preferences.language,
            applyStructureTo: preferences.applyStructureTo,
          },
        }),
      });

      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || 'Unable to generate explanation right now.');
      }

      const rawContent = data.reply || data.content || '';
      const cleanContent = cleanClientText(rawContent);
      const cleanSections = Array.isArray(data.sections)
        ? data.sections.map((sec: any) => ({
            ...sec,
            content: cleanClientText(sec.content || ''),
          }))
        : null;

      const assistantMessage: ChatMessage = {
        id: `ai_${Date.now()}`,
        role: 'assistant',
        content: cleanContent,
        sections: cleanSections,
        isAcademic: data.isAcademic,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      setErrorNotice(
        err?.message || 'The AI service is temporarily unavailable. Please retry or consult a peer mentor.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (customPrompt?: string) => {
    const query = (customPrompt ?? inputPrompt).trim();
    if ((!query && !aiAttachedFile) || isLoading) return;

    const userMessage: ChatMessage = {
      id: `usr_${Date.now()}`,
      role: 'user',
      content: query || `Attached file: ${aiAttachedFile?.name}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      senderId: user.id,
      senderName: user.name,
      senderAvatar: user.avatar,
      senderRole: currentRole,
      attachment: aiAttachedFile || undefined,
    };

    const promptContentForAI = buildPromptWithAttachment(userMessage.content, aiAttachedFile || undefined);
    const newHistory = [...messages, userMessage];
    setMessages(newHistory);
    setInputPrompt('');
    setAiAttachedFile(null);

    await requestAiReply(newHistory, userMessage.id, promptContentForAI);
  };

  const handleRetryMessage = async (msgId: string) => {
    if (isLoading) return;
    const idx = messages.findIndex((m) => m.id === msgId && m.role === 'user');
    if (idx === -1) return;

    const targetMsg = messages[idx];
    const truncatedHistory = messages.slice(0, idx + 1);
    prevMsgCountRef.current = truncatedHistory.length - 1;
    setEditingMsgId(null);
    setMessages(truncatedHistory);

    const promptContentForAI = buildPromptWithAttachment(targetMsg.content, targetMsg.attachment);
    await requestAiReply(truncatedHistory, targetMsg.id, promptContentForAI);
  };

  const handleStartEditMessage = (msg: ChatMessage) => {
    if (isLoading) return;
    setEditingMsgId(msg.id);
    setEditDraft(msg.content);
  };

  const handleSaveEditedMessage = async (msgId: string) => {
    const trimmed = editDraft.trim();
    if (!trimmed || isLoading) return;
    const idx = messages.findIndex((m) => m.id === msgId && m.role === 'user');
    if (idx === -1) return;

    const updatedMsg: ChatMessage = {
      ...messages[idx],
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    const truncatedHistory = [...messages.slice(0, idx), updatedMsg];
    prevMsgCountRef.current = truncatedHistory.length - 1;
    setEditingMsgId(null);
    setEditDraft('');
    setMessages(truncatedHistory);

    const promptContentForAI = buildPromptWithAttachment(updatedMsg.content, updatedMsg.attachment);
    await requestAiReply(truncatedHistory, updatedMsg.id, promptContentForAI);
  };

  const handleNewChat = () => {
    setActiveConvId(`conv_${Date.now()}`);
    setMessages([]);
    setErrorNotice(null);
    setInputPrompt('');
    showToast('Started a new conversation.', 'info');
  };

  const handleCopyAssistantMessage = (msg: ChatMessage) => {
    const fullText =
      msg.sections && msg.sections.length > 0
        ? msg.sections.map((s) => `## ${s.title}\n${s.content}`).join('\n\n')
        : msg.content;
    navigator.clipboard.writeText(fullText);
    setCopiedMsgId(msg.id);
    setTimeout(() => setCopiedMsgId(null), 1800);
  };

  const handleDeleteConversation = (convId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = conversations.filter((c) => c.id !== convId);
    setConversations(updated);
    try {
      localStorage.setItem(historyStorageKey, JSON.stringify(updated));
    } catch {}
    if (convId === activeConvId) {
      setActiveConvId(`conv_${Date.now()}`);
      setMessages([]);
    }
  };

  if (viewMode === 'settings') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-3 pb-3 border-b border-[#E2E0D8] dark:border-[#2E323D]">
          <button
            type="button"
            onClick={() => setViewMode('chat')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#575B66] hover:text-[#20232B] dark:text-[#9CA3AF]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Chat</span>
          </button>
          <h1 className="text-lg font-extrabold text-[#20232B] dark:text-[#F2F3F5]">
            Answer Preferences
          </h1>
        </div>

        <div className="rounded-2xl border border-[#E2E0D8] bg-white p-6 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-4">
          <div>
            <h2 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
              Customize Answer Sections
            </h2>
            <p className="text-xs text-[#737783] mt-0.5">
              Choose which sections appear when asking coding or mathematical questions.
            </p>
          </div>

          <div className="space-y-2">
            {[
              { id: 'questionExplanation' as const, label: 'Problem & Concept Explanation', icon: HelpCircle },
              { id: 'logicStrategy' as const, label: 'Logic, Strategy & Step-by-Step Solution', icon: Target },
              { id: 'pseudocode' as const, label: 'Pseudocode (Coding questions only)', icon: Code },
              { id: 'completeAnswer' as const, label: 'Code / Complete Solution', icon: Terminal },
              { id: 'executionFlow' as const, label: 'Dry Run, Execution Flow & Complexity', icon: Activity },
            ].map((sec) => {
              const Icon = sec.icon;
              const isEnabled = preferences[sec.id];
              return (
                <button
                  type="button"
                  key={sec.id}
                  onClick={() => handleTogglePreference(sec.id)}
                  className="w-full flex items-center justify-between p-3 rounded-xl border border-[#E2E0D8] hover:border-[#6554D9]/50 dark:border-[#2E323D]"
                >
                  <div className="flex items-center gap-3 text-xs font-semibold text-[#20232B] dark:text-[#F2F3F5]">
                    <Icon className="w-4 h-4 text-[#6554D9]" />
                    <span>{sec.label}</span>
                  </div>
                  <div
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      isEnabled ? 'bg-[#6554D9]' : 'bg-[#CECBC0] dark:bg-[#2E323D]'
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        isEnabled ? 'translate-x-4' : 'translate-x-1'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#EFEEE9] dark:border-[#2E323D] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
                Answer Format Scope
              </label>
              <select
                value={preferences.applyStructureTo}
                onChange={(e) =>
                  setPreferences((p) => ({
                    ...p,
                    applyStructureTo: e.target.value as 'coding_math_only' | 'always',
                  }))
                }
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-2 font-semibold dark:border-[#2E323D] dark:bg-[#262A33]"
              >
                <option value="coding_math_only">Adaptive (Auto-select based on question)</option>
                <option value="always">Always include structured sections</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
                Default Language
              </label>
              <select
                value={preferences.language}
                onChange={(e) => setPreferences((p) => ({ ...p, language: e.target.value }))}
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-2 font-semibold dark:border-[#2E323D] dark:bg-[#262A33]"
              >
                <option value="C++">C++</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="C">C</option>
                <option value="JavaScript">JavaScript</option>
                <option value="TypeScript">TypeScript</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={
        aiFullPage
          ? 'max-w-6xl mx-auto flex flex-col h-[calc(100vh-2rem)] space-y-3'
          : 'max-w-5xl mx-auto flex flex-col h-[calc(100vh-8.5rem)] space-y-3'
      }
    >
      {/* Clean Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E0D8] bg-white px-4 py-3 dark:border-[#2E323D] dark:bg-[#1E2128] flex-shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          {aiFullPage && (
            <button
              type="button"
              onClick={() => {
                setAiFullPage(false);
                setCurrentView(currentRole === 'helper' ? 'helper-dashboard' : 'dashboard');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs font-bold text-[#3E424D] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">DoubtConnect Home</span>
            </button>
          )}
          <div className="min-w-0">
            <h1 className="text-base font-extrabold text-[#20232B] dark:text-[#F2F3F5]">
              AI Study Assistant
            </h1>
            <p className="text-[11px] text-[#737783] dark:text-[#9EA1AA] truncate">
              Ask questions in DSA, Algorithms, Math, DBMS, OS, Networks, or Web Development.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {aiFullPage && (
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E2E0D8] text-[#575B66] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#6554D9]" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowHistoryDrawer((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs font-bold text-[#3E424D] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
          >
            <History className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">History ({conversations.length})</span>
          </button>

          <button
            type="button"
            onClick={handleNewChat}
            className="inline-flex items-center gap-1 rounded-xl border border-[#E2E0D8] bg-white px-3 py-1.5 text-xs font-bold text-[#20232B] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5] dark:hover:bg-[#2E323D]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Chat</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('settings')}
            aria-label="Answer preferences"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E2E0D8] text-[#575B66] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* 3-Dots Menu: Open in New Page */}
          <div className="relative" ref={moreMenuRef}>
            <button
              type="button"
              onClick={() => setMoreMenuOpen((p) => !p)}
              aria-label="More AI options"
              title="Open AI in new page"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E2E0D8] text-[#575B66] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {moreMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1E2128] rounded-xl border border-[#E2E0D8] dark:border-[#2E323D] shadow-xl py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    openAiInNewPage();
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#20232B] dark:text-[#F2F3F5] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33] flex items-center gap-2"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#6554D9] dark:text-[#A5B4FC]" />
                  <span>Open in New Page</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Saved Conversations Drawer */}
      {showHistoryDrawer && (
        <div className="rounded-2xl border border-[#E2E0D8] bg-white p-3.5 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-2 flex-shrink-0">
          <div className="flex items-center justify-between text-xs font-bold text-[#20232B] dark:text-[#F2F3F5]">
            <span>Saved Conversations for {user.name}</span>
            <button type="button" onClick={() => setShowHistoryDrawer(false)}>
              <X className="w-4 h-4 text-[#737783]" />
            </button>
          </div>
          {conversations.length === 0 ? (
            <p className="text-xs text-[#737783]">No saved conversations yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => {
                    setActiveConvId(conv.id);
                    setMessages(conv.messages);
                    setShowHistoryDrawer(false);
                  }}
                  className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 text-xs cursor-pointer transition-colors ${
                    conv.id === activeConvId
                      ? 'border-[#6554D9] bg-[#F4F2FD] dark:bg-[#262A33] dark:hover:bg-[#2E323D]'
                      : 'border-[#EFEEE9] hover:bg-[#F7F6F2] dark:border-[#2E323D] dark:hover:bg-[#262A33]'
                  }`}
                >
                  <span className="truncate font-semibold text-[#20232B] dark:text-[#F2F3F5]">
                    {conv.title}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => handleDeleteConversation(conv.id, e)}
                    className="text-[#737783] hover:text-[#D85D62]"
                    aria-label="Delete conversation"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main Conversation Stream */}
      <div
        ref={chatContainerRef}
        className="relative flex-1 overflow-y-auto rounded-2xl border border-[#E2E0D8] bg-white p-4 sm:p-6 space-y-5 dark:border-[#2E323D] dark:bg-[#1E2128]"
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-5">
            <div className="max-w-md space-y-2">
              <h2 className="text-lg font-extrabold text-[#20232B] dark:text-[#F2F3F5]">
                How can I help, {user.name.split(' ')[0]}?
              </h2>
              <p className="text-xs text-[#737783]">
                Ask a coursework question below, customize your preferred answer sections, or try an example topic.
              </p>
            </div>

            {/* Compact Answer Preferences Toggles */}
            <div className="w-full max-w-2xl rounded-2xl border border-[#E2E0D8] bg-[#F7F6F2] p-3.5 dark:border-[#2E323D] dark:bg-[#262A33] space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#737783]">
                <span>Answer Preferences (Coding &amp; Math)</span>
                <span className="text-[#6554D9] dark:text-[#907EE7]">Language: {preferences.language}</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  { id: 'questionExplanation' as const, label: 'Problem & Explanation' },
                  { id: 'logicStrategy' as const, label: 'Logic & Strategy' },
                  { id: 'pseudocode' as const, label: 'Pseudocode' },
                  { id: 'completeAnswer' as const, label: 'Code / Solution' },
                  { id: 'executionFlow' as const, label: 'Execution Flow' },
                ].map((sec) => {
                  const enabled = preferences[sec.id];
                  return (
                    <button
                      type="button"
                      key={sec.id}
                      onClick={() => handleTogglePreference(sec.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition-colors ${
                        enabled
                          ? 'border-[#6554D9] bg-white text-[#6554D9] dark:bg-[#1E2128] dark:text-[#D5CDF7]'
                          : 'border-[#E2E0D8] text-[#737783] opacity-65 dark:border-[#2E323D]'
                      }`}
                    >
                      <span>{enabled ? '✓' : '○'}</span>
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sample Coursework Prompts */}
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
              {[
                { label: 'BST Deletion (C++)', prompt: 'Write a C++ function to delete a node from a Binary Search Tree when it has two children.' },
                { label: 'BCNF vs 3NF (DBMS)', prompt: 'Explain the difference between 3NF and BCNF with a clear example.' },
                { label: 'TCP vs UDP (Networks)', prompt: 'Compare TCP and UDP with key differences and use cases.' },
                { label: 'Matrix Eigenvalues (Math)', prompt: 'How do I find eigenvalues and eigenvectors of a 2x2 matrix step by step?' },
              ].map((ex) => (
                <button
                  type="button"
                  key={ex.label}
                  onClick={() => handleSendMessage(ex.prompt)}
                  className="rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs font-semibold text-[#3E424D] hover:border-[#6554D9] hover:text-[#6554D9] dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#D1D5DB] transition-colors"
                >
                  {ex.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            if (msg.role === 'user') {
              const isEditing = editingMsgId === msg.id;
              return (
                <div
                  key={msg.id}
                  ref={msg.id === lastUserMessageId ? lastUserMessageRef : undefined}
                  className="flex flex-col items-end gap-1.5"
                >
                  <div className="flex items-center gap-2 pr-1">
                    <span className="text-[11px] text-[#737783] dark:text-[#9EA1AA]">
                      {msg.senderName || user.name} &bull; {msg.timestamp}
                    </span>
                    {!isLoading && !isEditing && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleStartEditMessage(msg)}
                          title="Edit instruction"
                          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-[#737783] dark:text-[#9EA1AA] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33] hover:text-[#20232B] dark:hover:text-[#F2F3F5] transition-colors"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRetryMessage(msg.id)}
                          title="Retry instruction"
                          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-[#737783] dark:text-[#9EA1AA] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33] hover:text-[#6554D9] dark:hover:text-[#A5B4FC] transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Retry</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="w-full max-w-[85%] rounded-2xl border border-[#6554D9] bg-[#F7F6F2] dark:bg-[#262A33] p-3 space-y-2.5">
                      <textarea
                        rows={3}
                        autoFocus
                        value={editDraft}
                        onChange={(e) => setEditDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                            e.preventDefault();
                            handleSaveEditedMessage(msg.id);
                          }
                          if (e.key === 'Escape') {
                            setEditingMsgId(null);
                          }
                        }}
                        className="w-full rounded-xl border border-[#E2E0D8] dark:border-[#2E323D] bg-white dark:bg-[#1E2128] px-3 py-2 text-xs sm:text-sm text-[#1E2128] dark:text-[#F2F3F5] focus:outline-none focus:border-[#6554D9]"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingMsgId(null)}
                          className="px-3 py-1.5 rounded-lg border border-[#E2E0D8] dark:border-[#2E323D] text-xs font-semibold text-[#575B66] dark:text-[#D1D5DB] hover:bg-[#EFEEE9] dark:hover:bg-[#2E323D]"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveEditedMessage(msg.id)}
                          disabled={!editDraft.trim()}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#6554D9] hover:bg-[#5543CA] disabled:opacity-50 text-white text-xs font-semibold"
                        >
                          <Send className="w-3 h-3" />
                          <span>Save &amp; Regenerate</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="max-w-[85%] rounded-2xl bg-[#6554D9] px-4 py-3 text-xs sm:text-sm font-medium text-white space-y-2">
                      {msg.attachment && (
                        <div className="flex items-center gap-2 rounded-lg bg-white/15 p-2 text-xs">
                          {msg.attachment.dataUrl ? (
                            <img src={msg.attachment.dataUrl} alt={msg.attachment.name} className="w-10 h-10 rounded object-cover" />
                          ) : (
                            <FileText className="w-4 h-4" />
                          )}
                          <span className="truncate">{msg.attachment.name}</span>
                        </div>
                      )}
                      <div>{msg.content}</div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div key={msg.id} className="flex flex-col items-start gap-2">
                <div className="flex items-center justify-between w-full max-w-[92%]">
                  <span className="text-[11px] font-bold text-[#737783]">
                    DoubtConnect AI &bull; {msg.timestamp}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyAssistantMessage(msg)}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold text-[#737783] hover:bg-[#EFEEE9] hover:text-[#20232B] dark:hover:bg-[#262A33]"
                  >
                    {copiedMsgId === msg.id ? (
                      <>
                        <Check className="w-3 h-3 text-[#159C82]" />
                        <span className="text-[#159C82]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {msg.sections && msg.sections.length > 0 ? (
                  <div className="w-full max-w-[92%] space-y-2.5">
                    {msg.sections
                      .filter(
                        (sec) =>
                          !(sec.id in preferences) ||
                          preferences[sec.id as keyof SectionPreferences]
                      )
                      .map((sec) => {
                        const sectionKey = `${msg.id}_${sec.num}`;
                        const isCollapsed = collapsedSections[sectionKey];
                        return (
                          <div
                            key={sectionKey}
                            className="rounded-xl border border-[#E2E0D8] bg-[#F7F6F2]/60 dark:border-[#2E323D] dark:bg-[#262A33] overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setCollapsedSections((p) => ({
                                  ...p,
                                  [sectionKey]: !p[sectionKey],
                                }))
                              }
                              className="w-full flex items-center justify-between px-4 py-2.5 text-left border-b border-[#EFEEE9] dark:border-[#2E323D]"
                            >
                              <span className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5]">
                                {sec.title}
                              </span>
                              {isCollapsed ? (
                                <ChevronDown className="w-4 h-4 text-[#737783]" />
                              ) : (
                                <ChevronUp className="w-4 h-4 text-[#737783]" />
                              )}
                            </button>
                            {!isCollapsed && (
                              <div className="p-4 bg-white dark:bg-[#1E2128]">
                                <FormattedSectionContent
                                  content={sec.content}
                                  language={preferences.language}
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                  </div>
                ) : (
                  <div className="max-w-[92%] rounded-2xl border border-[#E2E0D8] bg-[#F7F6F2]/70 p-4 dark:border-[#2E323D] dark:bg-[#262A33]">
                    <FormattedSectionContent
                      content={cleanClientText(msg.content)}
                      language={preferences.language}
                    />
                  </div>
                )}
              </div>
            );
          })
        )}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs font-semibold text-[#737783] py-2">
            <span className="h-2 w-2 rounded-full bg-[#6554D9] animate-pulse" />
            <span>Generating academic explanation...</span>
          </div>
        )}

        {errorNotice && (
          <div className="rounded-xl border border-[#F5D6D7] bg-[#FBEFEF] p-3.5 text-xs text-[#9E3439] flex items-center justify-between gap-3 dark:border-[#7F2A2E] dark:bg-[#3D1315] dark:text-[#EBB0B2]">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                const lastUser = messages.slice().reverse().find((m) => m.role === 'user');
                if (lastUser) handleRetryMessage(lastUser.id);
              }}
              className="rounded-lg bg-[#D85D62] px-3 py-1 font-bold text-white flex-shrink-0"
            >
              Retry
            </button>
          </div>
        )}

      </div>

      {/* Input Bar */}
      <div className="rounded-2xl border border-[#E2E0D8] bg-white p-3 dark:border-[#2E323D] dark:bg-[#1E2128] flex-shrink-0">
        <input
          type="file"
          ref={aiFileInputRef}
          onChange={handleAIAttachFile}
          accept="image/*,.txt,.pdf,.cpp,.py,.java,.js,.ts,.sql"
          className="hidden"
        />
        {aiAttachedFile && (
          <div className="mb-2 flex items-center justify-between rounded-xl bg-[#F7F6F2] px-3 py-1.5 text-xs border border-[#E2E0D8] dark:bg-[#262A33] dark:border-[#2E323D]">
            <span className="truncate font-semibold">
              {aiAttachedFile.name} ({aiAttachedFile.formattedSize})
            </span>
            <button type="button" onClick={() => setAiAttachedFile(null)}>
              <X className="w-4 h-4 text-[#737783]" />
            </button>
          </div>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => aiFileInputRef.current?.click()}
            aria-label="Attach coursework file"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#737783] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]"
          >
            <Paperclip className="w-4 h-4" />
          </button>
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            disabled={isLoading}
            placeholder={`Ask an academic question as ${user.name}...`}
            className="flex-1 rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-4 py-2.5 text-xs sm:text-sm text-[#20232B] placeholder-[#9EA1AA] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
          />
          <button
            type="submit"
            disabled={(!inputPrompt.trim() && !aiAttachedFile) || isLoading}
            aria-label="Send message"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6554D9] text-white hover:bg-[#5746C8] disabled:opacity-40 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
