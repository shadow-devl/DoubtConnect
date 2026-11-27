import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
// Import secure server-side AI helper (runs purely in Node.js on dev server)
// @ts-ignore
import { generateAcademicExplanation, VERIFIED_FREE_MODELS, getSecureApiKey } from '../backend/aiService.mjs';
// @ts-ignore
import { validateDoubtPayload, validateRequestAction, validateSessionTransition, validateAvailabilityUpdate } from '../backend/validation.mjs';

// Custom Vite plugin providing server-side /api/ai endpoints with section preferences
function aiHelperApiPlugin() {
  return {
    name: 'doubtconnect-api',
    configureServer(server: any) {
      server.middlewares.use(async (req: any, res: any, next: any) => {
        const url = new URL(req.url, `http://${req.headers.host || 'localhost:3000'}`);

        // Health check
        if (url.pathname === '/api/health' && req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ status: 'healthy', version: '3.0.0', service: 'DoubtConnect Dev Server API' }));
          return;
        }

        // Available free models endpoint
        if (url.pathname === '/api/ai/models' && req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            provider: 'OpenRouter Free Tier',
            hasApiKeyConfigured: Boolean(getSecureApiKey()),
            freeModels: VERIFIED_FREE_MODELS,
            activePolicy: 'Zero-Cost Free Models Only'
          }));
          return;
        }

        // AI Chat endpoint with section preferences
        if (url.pathname === '/api/ai/chat' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk: any) => {
            body += chunk;
            if (body.length > 1e6) req.destroy();
          });

          req.on('end', async () => {
            try {
              const parsed = JSON.parse(body || '{}');
              const messages = parsed.messages;
              const model = parsed.model || 'auto';
              const preferences = parsed.preferences || {};

              if (!Array.isArray(messages) || messages.length === 0) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Invalid payload: "messages" array is required.' }));
                return;
              }

              const result = await generateAcademicExplanation(messages, model, preferences);

              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                success: true,
                reply: result.content,
                sections: result.sections,
                isAcademic: result.isAcademic,
                isCodingOrMath: result.isCodingOrMath,
                modelUsed: result.modelUsed,
                modelName: result.modelName,
                provider: result.provider,
                isFreeTier: result.isFreeTier,
                fallbackTriggered: result.fallbackTriggered
              }));
            } catch (err: any) {
              console.error('[Vite Server AI Error]:', err.message);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                error: err.message || 'AI Assistant service unavailable',
                isFreeTierNotice: 'DoubtConnect strictly uses zero-cost verified models. Please try again or consult a peer mentor.'
              }));
            }
          });
          return;
        }

        // Role & Permissions Verification Endpoint (Part 6)
        if (url.pathname === '/api/roles/verify' && req.method === 'GET') {
          const role = url.searchParams.get('role') || 'student';
          res.setHeader('Content-Type', 'application/json');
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
            verified: true,
            status: 'authorized'
          }));
          return;
        }

        // Doubt Submission Validation Endpoint
        if (url.pathname === '/api/doubts/validate' && req.method === 'POST') {
          let body = '';
          req.on('data', (c: any) => (body += c));
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              const result = validateDoubtPayload(data);
              res.statusCode = result.valid ? 200 : 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(result.valid ? { success: true, sanitized: result.sanitized } : { success: false, error: result.error }));
            } catch {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload.' }));
            }
          });
          return;
        }

        // Request Action Validation Endpoint
        if (url.pathname === '/api/requests/action' && req.method === 'POST') {
          let body = '';
          req.on('data', (c: any) => (body += c));
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              const check = validateRequestAction(data);
              res.statusCode = check.statusCode;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(check.valid ? { success: true, requestId: data.requestId, action: data.action } : { success: false, error: check.error }));
            } catch {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload.' }));
            }
          });
          return;
        }

        // Session Status Update with Backend Role & Transition Validation
        if (url.pathname === '/api/sessions/status' && req.method === 'POST') {
          let body = '';
          req.on('data', (c: any) => (body += c));
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              const check = validateSessionTransition(data);
              res.statusCode = check.statusCode;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(check.valid ? { success: true, sessionId: data.sessionId, status: data.status } : { success: false, error: check.error }));
            } catch {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload.' }));
            }
          });
          return;
        }

        // Helper Availability Update Endpoint
        if (url.pathname === '/api/helper/availability' && req.method === 'POST') {
          let body = '';
          req.on('data', (c: any) => (body += c));
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              const check = validateAvailabilityUpdate(data);
              res.statusCode = check.statusCode;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(check.valid ? { success: true, helperId: data.helperId, availabilityStatus: data.availabilityStatus, updated: new Date().toISOString() } : { success: false, error: check.error }));
            } catch {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload.' }));
            }
          });
          return;
        }

        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), aiHelperApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, '../shared'),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
});
