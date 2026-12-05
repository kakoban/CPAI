import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SERVER_URL,
  getPublicShareOrigin,
  getServerBaseUrl,
  isTauriApp,
  normalizeServerBaseUrl,
  resolveApiUrl,
  uint8ArrayToBase64
} from '../src/utils/desktopBridge';
import {
  buildCustomCssInjectionScript,
  buildDefaultInstructorSessions,
  buildPromptInjectionScript,
  countActiveMountedSessions,
  createInstructorSession,
  encodePcm16WavBlob,
  findStaleSessionsToSuspend,
  makeInstructorPartitionId,
  makeSessionWebviewLabel,
  selectBestRecorderMimeType,
  selectOldestSuspendCandidate,
  shouldUseFirefoxUserAgent
} from '../src/utils/instructorStudioEngine';

test('desktopBridge safely resolves relative API routes in browser and deployed server URL in desktop mode', () => {
  assert.equal(isTauriApp(), false);
  assert.equal(getServerBaseUrl(), '');
  assert.equal(resolveApiUrl('/api/auth/me'), '/api/auth/me');
  assert.equal(normalizeServerBaseUrl('owjbc.vercel.app/'), 'https://owjbc.vercel.app');
  assert.equal(getPublicShareOrigin(), DEFAULT_SERVER_URL);

  const b64 = uint8ArrayToBase64(new Uint8Array([79, 87, 74])); // "OWJ"
  assert.equal(b64, 'T1dK');
});

test('instructorStudioEngine isolates partition IDs and detects Google Accounts Firefox UA requirement', () => {
  const s1 = createInstructorSession({
    id: 'claude_1',
    name: 'Claude 1',
    provider: 'claude',
    url: 'https://claude.ai'
  });
  const s2 = createInstructorSession({
    id: 'claude_2',
    name: 'Claude 2',
    provider: 'claude',
    url: 'https://claude.ai'
  });

  assert.notEqual(s1.partitionId, s2.partitionId);
  assert.ok(s1.partitionId.startsWith('persist:instructor_ws_'));
  assert.equal(makeSessionWebviewLabel('claude-main'), 'sess_claude_main');
  assert.ok(makeInstructorPartitionId('abc').startsWith('persist:instructor_ws_abc'));

  assert.equal(shouldUseFirefoxUserAgent('https://claude.ai', 'claude'), false);
  assert.equal(
    shouldUseFirefoxUserAgent('https://accounts.google.com/v3/signin', 'custom'),
    true
  );
  assert.equal(shouldUseFirefoxUserAgent('https://gemini.google.com', 'gemini'), true);
});

test('instructorStudioEngine enforces background tab cap and auto-suspends stale sessions', () => {
  const now = 1_700_000_000_000;
  const sessions = buildDefaultInstructorSessions(now).map((s, idx) => ({
    ...s,
    suspended: idx >= 4,
    lastAccessedAt: now - idx * 10 * 60 * 1000 // 0, 10, 20, 30 min idle
  }));

  assert.equal(countActiveMountedSessions(sessions), 4);

  const stale = findStaleSessionsToSuspend(sessions, sessions[0].id, now, {
    maxBackgroundTabs: 4,
    autoSuspendEnabled: true,
    autoSuspendMinutes: 15
  });
  assert.equal(stale.length, 2);
  assert.deepEqual(
    stale.map((s) => s.id),
    ['chatgpt_main', 'gemini_workspace']
  );

  const lru = selectOldestSuspendCandidate(sessions, 'colab_damavand', 4);
  assert.equal(lru?.id, 'gemini_workspace');
});

test('instructorStudioEngine builds safe JSON-encoded prompt/CSS injection scripts', () => {
  const promptWithQuotes = 'سلام "تست"\nفصل ۷: بویلر `Gas_m3`';
  const js = buildPromptInjectionScript(promptWithQuotes);
  assert.ok(js.includes('div[contenteditable="true"]'));
  assert.ok(js.includes('#prompt-textarea'));
  assert.ok(js.includes('JSON.stringify') === false);
  assert.ok(js.includes('"سلام \\"تست\\"\\nفصل ۷: بویلر `Gas_m3`"'));

  const cssJs = buildCustomCssInjectionScript('body { direction: rtl; }');
  assert.ok(cssJs.includes('owj-instructor-injected-css'));
});

test('instructorStudioEngine prioritizes MP4 H.264/AAC codec and encodes valid 16-bit PCM WAV header', async () => {
  const mp4 = selectBestRecorderMimeType(
    (m) => m === 'video/mp4;codecs=avc1.64002A,mp4a.40.2' || m === 'video/webm'
  );
  assert.equal(mp4, 'video/mp4;codecs=avc1.64002A,mp4a.40.2');

  const webmFallback = selectBestRecorderMimeType((m) => m === 'video/webm;codecs=vp9,opus');
  assert.equal(webmFallback, 'video/webm;codecs=vp9,opus');

  const samples = new Float32Array([0, 0.5, -0.5, 1, -1]);
  const wavBlob = encodePcm16WavBlob(samples, 48000, 1);
  assert.equal(wavBlob.type, 'audio/wav');
  assert.equal(wavBlob.size, 44 + samples.length * 2);

  const headerBytes = new Uint8Array(await wavBlob.slice(0, 12).arrayBuffer());
  assert.equal(String.fromCharCode(...headerBytes.slice(0, 4)), 'RIFF');
  assert.equal(String.fromCharCode(...headerBytes.slice(8, 12)), 'WAVE');
});
