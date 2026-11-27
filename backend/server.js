// DoubtConnect Backend Server (Node.js API)
// Provides secure server-side endpoints for AI Study Assistant, validation, and role guards

const http = require('http');
const path = require('path');

const PORT = process.env.PORT || 5000;

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

let aiServiceModule = null;
let validationModule = null;

async function getAiService() {
  if (!aiServiceModule) {
    aiServiceModule = await import('./aiService.mjs');
  }
  return aiServiceModule;
}

async function getValidator() {
  if (!validationModule) {
    validationModule = await import('./validation.mjs');
  }
  return validationModule;
}

const server = http.createServer(async (req, res) => {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host}`);

  // Health check
  if (url.pathname === '/api/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'healthy', version: '3.0.0', service: 'DoubtConnect Backend API' }));
    return;
  }

  // Get available free models
  if (url.pathname === '/api/ai/models' && req.method === 'GET') {
    const aiService = await getAiService();
    const hasKey = Boolean(aiService.getSecureApiKey());
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      provider: 'OpenRouter Free Tier',
      hasApiKeyConfigured: hasKey,
      freeModels: aiService.VERIFIED_FREE_MODELS,
      activePolicy: 'Zero-Cost Free Models Only'
    }));
    return;
  }

  // AI Chat Completion Endpoint with Section Preferences
  if (url.pathname === '/api/ai/chat' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 1e6) {
        req.destroy();
      }
    });

    req.on('end', async () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const messages = parsed.messages;
        const model = parsed.model || 'auto';
        const preferences = parsed.preferences || {};

        if (!Array.isArray(messages) || messages.length === 0) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid payload: "messages" array is required.' }));
          return;
        }

        const lastMessage = messages[messages.length - 1];
        if (!lastMessage || !lastMessage.content || !lastMessage.content.trim()) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Message content cannot be empty.' }));
          return;
        }

        console.log(`[API] Processing AI query (sections: ${JSON.stringify(preferences)})...`);

        const aiService = await getAiService();
        const result = await aiService.generateAcademicExplanation(messages, model, preferences);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          reply: result.content,
          sections: result.sections,
          isAcademic: result.isAcademic,
          modelUsed: result.modelUsed,
          modelName: result.modelName,
          provider: result.provider,
          isFreeTier: result.isFreeTier,
          fallbackTriggered: result.fallbackTriggered
        }));
      } catch (err) {
        console.error('[API Error in /api/ai/chat]:', err.message);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          error: err.message || 'Internal AI assistant error',
          isFreeTierNotice: 'DoubtConnect strictly uses zero-cost verified models. Please try again or connect with a peer mentor.'
        }));
      }
    });
    return;
  }

  // Role Verification Endpoint (Part 6)
  if (url.pathname === '/api/roles/verify' && req.method === 'GET') {
    const role = url.searchParams.get('role') || 'student';
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      role,
      permissions: {
        canAskDoubt: role === 'student',
        canRequestHelp: role === 'student',
        canJoinSession: true,
        canUseAIHelper: true,
        canResolveDoubt: role === 'student',
        canAcceptRequest: role === 'helper',
        canDeclineRequest: role === 'helper',
        canConductSession: role === 'helper',
        canManageAvailability: role === 'helper',
      },
      verified: true
    }));
    return;
  }

  // Validate Doubt Submission
  if (url.pathname === '/api/doubts/validate' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', async () => {
      try {
        const data = JSON.parse(body || '{}');
        const validator = await getValidator();
        const result = validator.validateDoubtPayload(data);
        if (!result.valid) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: result.error }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, sanitized: result.sanitized }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload.' }));
      }
    });
    return;
  }

  // Help Request Action Validation with Role Guard
  if (url.pathname === '/api/requests/action' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', async () => {
      try {
        const data = JSON.parse(body || '{}');
        const validator = await getValidator();
        const check = validator.validateRequestAction(data);
        if (!check.valid) {
          res.writeHead(check.statusCode, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: check.error }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, requestId: data.requestId, action: data.action }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload.' }));
      }
    });
    return;
  }

  // Session Status Update with Role Guard & State Transition Validation
  if (url.pathname === '/api/sessions/status' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', async () => {
      try {
        const data = JSON.parse(body || '{}');
        const validator = await getValidator();
        const check = validator.validateSessionTransition(data);
        if (!check.valid) {
          res.writeHead(check.statusCode, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: check.error }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, sessionId: data.sessionId, status: data.status }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload.' }));
      }
    });
    return;
  }

  // Helper Availability Update with Validation
  if (url.pathname === '/api/helper/availability' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', async () => {
      try {
        const data = JSON.parse(body || '{}');
        const validator = await getValidator();
        const check = validator.validateAvailabilityUpdate(data);
        if (!check.valid) {
          res.writeHead(check.statusCode, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: check.error }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, helperId: data.helperId, availabilityStatus: data.availabilityStatus }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload.' }));
      }
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Endpoint not found' }));
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`[DoubtConnect Backend] Server running on http://localhost:${PORT}`);
    console.log(`[DoubtConnect Backend] AI Study Assistant endpoint: http://localhost:${PORT}/api/ai/chat`);
  });
}

module.exports = server;
