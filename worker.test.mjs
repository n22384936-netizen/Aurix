import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';

const source = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const ORIGIN = 'https://n22384936-netizen.github.io';
const secretEnv = {
  GEMINI_API_KEY: 'test-gemini-key',
  AURIX_TOKEN: 'test-bootstrap-token-with-more-than-32-characters',
  GEMINI_MODEL: 'gemini-3.8-flash'
};
function createWorker(overrides = {}) {
  let fetchHandler;
  const context = {
    ...secretEnv,
    ...overrides,
    crypto: webcrypto,
    btoa,
    atob,
    TextEncoder,
    TextDecoder,
    URL,
    Request,
    Response,
    Headers,
    AbortSignal,
    fetch: globalThis.fetch,
    addEventListener(type, handler) { if (type === 'fetch') fetchHandler = handler; }
  };
  vm.runInNewContext(source, context, { filename: 'worker.js' });
  return async request => {
    let responsePromise;
    fetchHandler({ request, respondWith(promise) { responsePromise = promise; } });
    return await responsePromise;
  };
}
const req = (path, options = {}) => new Request('https://aurix-api.test' + path, options);

test('health endpoint returns online without exposing secrets', async () => {
  const handle = createWorker();
  const response = await handle(req('/health'));
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.status, 'online');
  assert.equal(JSON.stringify(body).includes(secretEnv.GEMINI_API_KEY), false);
});

test('status endpoint reports secret presence only', async () => {
  const handle = createWorker();
  const response = await handle(req('/status'));
  const body = await response.json();
  assert.equal(body.geminiConfigured, true);
  assert.equal(body.authenticationConfigured, true);
  assert.equal(JSON.stringify(body).includes(secretEnv.AURIX_TOKEN), false);
});

test('CORS preflight allows only the configured site', async () => {
  const handle = createWorker();
  const allowed = await handle(req('/v1/chat', { method: 'OPTIONS', headers: { Origin: ORIGIN } }));
  const denied = await handle(req('/v1/chat', { method: 'OPTIONS', headers: { Origin: 'https://example.com' } }));
  assert.equal(allowed.status, 204);
  assert.equal(denied.status, 403);
});

test('authentication rejects a wrong bootstrap token', async () => {
  const handle = createWorker();
  const response = await handle(req('/auth/session', {
    method: 'POST', headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
    body: JSON.stringify({ bootstrapToken: 'wrong-token-value-that-is-long-enough' })
  }));
  assert.equal(response.status, 401);
});

test('authenticated chat reaches Gemini and returns its text', async () => {
  const originalFetch = globalThis.fetch;
  let requestedUrl = '';
  globalThis.fetch = async (url, options) => {
    requestedUrl = String(url);
    assert.equal(options.headers['x-goog-api-key'], secretEnv.GEMINI_API_KEY);
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'AURIX Gemini connection works.' }] } }] }), { status: 200 });
  };
  try {
    const handle = createWorker({ fetch: globalThis.fetch });
    const login = await handle(req('/auth/session', {
      method: 'POST', headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
      body: JSON.stringify({ bootstrapToken: secretEnv.AURIX_TOKEN })
    }));
    assert.equal(login.status, 200);
    const { token } = await login.json();
    const response = await handle(req('/v1/chat', {
      method: 'POST', headers: { Origin: ORIGIN, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Test connection', history: [] })
    }));
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.reply, 'AURIX Gemini connection works.');
    assert.match(requestedUrl, /gemini-3\.8-flash:generateContent$/);
  } finally { globalThis.fetch = originalFetch; }
});

test('chat rejects requests without a valid session', async () => {
  const handle = createWorker();
  const response = await handle(req('/v1/chat', {
    method: 'POST', headers: { Origin: ORIGIN, Authorization: 'Bearer invalid', 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'Hello' })
  }));
  assert.equal(response.status, 401);
});
