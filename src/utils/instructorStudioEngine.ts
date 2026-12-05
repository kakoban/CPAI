import { ModuleToolId } from '../data/moduleToolsRegistry';

export type InstructorProviderId =
  | 'claude'
  | 'chatgpt'
  | 'gemini'
  | 'colab'
  | 'drive'
  | 'notebooklm'
  | 'github'
  | 'gmail'
  | 'custom';

export interface InstructorAiSession {
  id: string;
  name: string;
  provider: InstructorProviderId;
  toolId?: ModuleToolId;
  url: string;
  partitionId: string;
  webviewLabel: string;
  forceFirefoxUa: boolean;
  suspended: boolean;
  lastAccessedAt: number;
  customCss?: string;
}

export const DEFAULT_MAX_BACKGROUND_TABS = 4;
export const DEFAULT_AUTO_SUSPEND_MINUTES = 15;
export const SESSIONS_STORAGE_KEY = 'owj_instructor_isolated_sessions_v1';
export const SUSPEND_PREFS_STORAGE_KEY = 'owj_instructor_ram_guard_v1';

export interface InstructorRamGuardConfig {
  maxBackgroundTabs: number;
  autoSuspendEnabled: boolean;
  autoSuspendMinutes: number;
}

export const DEFAULT_RAM_GUARD_CONFIG: InstructorRamGuardConfig = {
  maxBackgroundTabs: DEFAULT_MAX_BACKGROUND_TABS,
  autoSuspendEnabled: true,
  autoSuspendMinutes: DEFAULT_AUTO_SUSPEND_MINUTES
};

export function makeInstructorPartitionId(seed?: string): string {
  const raw =
    seed ||
    (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`);
  const clean = raw.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `persist:instructor_ws_${clean}`;
}

export function makeSessionWebviewLabel(sessionId: string): string {
  const clean = sessionId.replace(/[^a-zA-Z0-9_]/g, '_');
  return `sess_${clean}`;
}

export function shouldUseFirefoxUserAgent(
  url: string,
  provider?: InstructorProviderId
): boolean {
  const lower = (url || '').toLowerCase();
  if (lower.includes('accounts.google') || lower.includes('google.com/accounts')) {
    return true;
  }
  return (
    provider === 'gemini' ||
    provider === 'colab' ||
    provider === 'drive' ||
    provider === 'notebooklm' ||
    provider === 'gmail'
  );
}

export function createInstructorSession(params: {
  id?: string;
  name: string;
  provider: InstructorProviderId;
  url: string;
  toolId?: ModuleToolId;
  suspended?: boolean;
  now?: number;
}): InstructorAiSession {
  const id =
    params.id ||
    `${params.provider}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  return {
    id,
    name: params.name.trim() || 'اکانت جدید',
    provider: params.provider,
    toolId: params.toolId,
    url: params.url.trim(),
    partitionId: makeInstructorPartitionId(id),
    webviewLabel: makeSessionWebviewLabel(id),
    forceFirefoxUa: shouldUseFirefoxUserAgent(params.url, params.provider),
    suspended: params.suspended ?? true,
    lastAccessedAt: params.now ?? Date.now()
  };
}

export function buildDefaultInstructorSessions(
  now: number = Date.now()
): InstructorAiSession[] {
  return [
    {
      id: 'claude_primary',
      name: 'Claude · اکانت اصلی مدرس',
      provider: 'claude',
      toolId: 'claude',
      url: 'https://claude.ai',
      partitionId: makeInstructorPartitionId('claude_primary'),
      webviewLabel: makeSessionWebviewLabel('claude_primary'),
      forceFirefoxUa: false,
      suspended: false,
      lastAccessedAt: now
    },
    {
      id: 'claude_backup',
      name: 'Claude · اکانت کمکی (Failover)',
      provider: 'claude',
      toolId: 'claude',
      url: 'https://claude.ai',
      partitionId: makeInstructorPartitionId('claude_backup'),
      webviewLabel: makeSessionWebviewLabel('claude_backup'),
      forceFirefoxUa: false,
      suspended: true,
      lastAccessedAt: now
    },
    {
      id: 'chatgpt_main',
      name: 'ChatGPT · حساب کلاس',
      provider: 'chatgpt',
      toolId: 'chatgpt',
      url: 'https://chatgpt.com',
      partitionId: makeInstructorPartitionId('chatgpt_main'),
      webviewLabel: makeSessionWebviewLabel('chatgpt_main'),
      forceFirefoxUa: false,
      suspended: true,
      lastAccessedAt: now
    },
    {
      id: 'gemini_workspace',
      name: 'Google Gemini · مدرس',
      provider: 'gemini',
      toolId: 'gemini',
      url: 'https://gemini.google.com',
      partitionId: makeInstructorPartitionId('gemini_workspace'),
      webviewLabel: makeSessionWebviewLabel('gemini_workspace'),
      forceFirefoxUa: true,
      suspended: true,
      lastAccessedAt: now
    },
    {
      id: 'colab_damavand',
      name: 'Google Colab · نوت‌بوک کلاس',
      provider: 'colab',
      toolId: 'colab',
      url: 'https://colab.research.google.com',
      partitionId: makeInstructorPartitionId('colab_damavand'),
      webviewLabel: makeSessionWebviewLabel('colab_damavand'),
      forceFirefoxUa: true,
      suspended: true,
      lastAccessedAt: now
    },
    {
      id: 'drive_workspace',
      name: 'Google Drive & Sheets',
      provider: 'drive',
      toolId: 'drive',
      url: 'https://drive.google.com',
      partitionId: makeInstructorPartitionId('drive_workspace'),
      webviewLabel: makeSessionWebviewLabel('drive_workspace'),
      forceFirefoxUa: true,
      suspended: true,
      lastAccessedAt: now
    },
    {
      id: 'notebooklm_main',
      name: 'NotebookLM · پایگاه دانش',
      provider: 'notebooklm',
      toolId: 'notebooklm',
      url: 'https://notebooklm.google.com',
      partitionId: makeInstructorPartitionId('notebooklm_main'),
      webviewLabel: makeSessionWebviewLabel('notebooklm_main'),
      forceFirefoxUa: true,
      suspended: true,
      lastAccessedAt: now
    },
    {
      id: 'github_dcc',
      name: 'GitHub · مخازن DCC',
      provider: 'github',
      toolId: 'github',
      url: 'https://github.com',
      partitionId: makeInstructorPartitionId('github_dcc'),
      webviewLabel: makeSessionWebviewLabel('github_dcc'),
      forceFirefoxUa: false,
      suspended: true,
      lastAccessedAt: now
    }
  ];
}

export function countActiveMountedSessions(
  sessions: readonly InstructorAiSession[]
): number {
  return sessions.filter((s) => !s.suspended).length;
}

export function findStaleSessionsToSuspend(
  sessions: readonly InstructorAiSession[],
  activeSessionId: string | null,
  nowMs: number,
  config: InstructorRamGuardConfig
): InstructorAiSession[] {
  if (!config.autoSuspendEnabled) return [];
  const thresholdMs = Math.max(1, config.autoSuspendMinutes) * 60 * 1000;
  return sessions.filter(
    (s) =>
      !s.suspended &&
      s.id !== activeSessionId &&
      nowMs - s.lastAccessedAt >= thresholdMs
  );
}

/**
 * Checks whether opening a suspended session pushes active mounted WebViews
 * beyond maxBackgroundTabs so the least-recently-used tab can be auto-suspended.
 */
export function selectOldestSuspendCandidate(
  sessions: readonly InstructorAiSession[],
  targetSessionId: string,
  maxMountedTabs: number
): InstructorAiSession | null {
  const active = sessions.filter((s) => !s.suspended && s.id !== targetSessionId);
  if (active.length < Math.max(1, maxMountedTabs)) return null;
  const sorted = [...active].sort((a, b) => a.lastAccessedAt - b.lastAccessedAt);
  return sorted[0] ?? null;
}

/**
 * Generates an IIFE script to inject and focus a lesson prompt into Claude, ChatGPT,
 * Gemini, or general web chat editors via Tauri `webview.eval(...)`.
 */
export function buildPromptInjectionScript(promptText: string): string {
  const serialized = JSON.stringify(promptText);
  return `(function(){
    var promptVal = ${serialized};
    var selectors = [
      'div[contenteditable="true"][data-testid]',
      'div.ProseMirror[contenteditable="true"]',
      '#prompt-textarea',
      'rich-textarea div[contenteditable="true"]',
      'div[contenteditable="true"]',
      'textarea'
    ];
    var el = null;
    for (var i = 0; i < selectors.length; i++) {
      var candidate = document.querySelector(selectors[i]);
      if (candidate && candidate.offsetParent !== null) {
        el = candidate;
        break;
      }
    }
    if (!el) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(promptVal).catch(function(){});
      }
      return false;
    }
    el.focus();
    if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
      var proto = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value');
      if (proto && proto.set) {
        proto.set.call(el, promptVal);
      } else {
        el.value = promptVal;
      }
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      el.textContent = promptVal;
      el.dispatchEvent(new InputEvent('input', { bubbles: true, data: promptVal, inputType: 'insertText' }));
    }
    el.style.outline = '2px solid #0F7B6C';
    setTimeout(function(){ el.style.outline = ''; }, 1400);
    return true;
  })();`;
}

export function buildCustomCssInjectionScript(cssText: string): string {
  const serializedCss = JSON.stringify(cssText);
  return `(function(){
    var id = 'owj-instructor-injected-css';
    var styleEl = document.getElementById(id);
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = id;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = ${serializedCss};
  })();`;
}

export const RECORDER_VIDEO_BITRATE_PRESETS = [
  { id: 'balanced_8m', labelFa: '۱۰۸۰p استاندارد (۸ Mbps)', bps: 8_000_000 },
  { id: 'crisp_11m', labelFa: '۱۰۸۰p شارپ برای کد و متن (۱۱ Mbps)', bps: 11_000_000 },
  { id: 'ultra_14m', labelFa: 'اولترا ۶۰fps (۱۴ Mbps)', bps: 14_000_000 }
] as const;

export function selectBestRecorderMimeType(
  isTypeSupportedFn?: (mime: string) => boolean
): string {
  const checker =
    isTypeSupportedFn ||
    (typeof MediaRecorder !== 'undefined' && typeof MediaRecorder.isTypeSupported === 'function'
      ? (m: string) => MediaRecorder.isTypeSupported(m)
      : () => false);

  const candidates = [
    'video/mp4;codecs=avc1.64002A,mp4a.40.2',
    'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm'
  ];

  for (const mime of candidates) {
    if (checker(mime)) return mime;
  }
  return 'video/webm';
}

/**
 * Encodes raw mono/interleaved Float32 PCM samples (-1.0..+1.0) into a standard
 * 16-bit PCM WAV Blob for guaranteed cross-player Windows/Mac compatibility.
 */
export function encodePcm16WavBlob(
  samples: Float32Array,
  sampleRate: number,
  numChannels: number = 1
): Blob {
  const safeRate = Math.max(8000, Math.round(sampleRate || 48000));
  const dataBytes = samples.length * 2;
  const buffer = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buffer);

  const writeAscii = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM header size
  view.setUint16(20, 1, true); // PCM linear format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, safeRate, true);
  view.setUint32(28, safeRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true); // bits per sample
  writeAscii(36, 'data');
  view.setUint32(40, dataBytes, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

export function createWebWorkerTickerUrl(fps: number = 30): string {
  const intervalMs = Math.max(16, Math.round(1000 / Math.max(10, fps)));
  const workerSrc = `
    let timer = null;
    self.onmessage = function(e) {
      if (e.data === 'start') {
        if (timer) clearInterval(timer);
        timer = setInterval(function(){ self.postMessage('tick'); }, ${intervalMs});
      } else if (e.data === 'stop') {
        if (timer) { clearInterval(timer); timer = null; }
      }
    };
  `;
  return URL.createObjectURL(new Blob([workerSrc], { type: 'application/javascript' }));
}

const IDB_DB_NAME = 'owj_instructor_recorder_db';
const IDB_STORE_NAME = 'recording_chunks';

function openRecorderIdb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(IDB_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE_NAME)) {
        db.createObjectStore(IDB_STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IndexedDB open failed'));
  });
}

export async function saveRecordingChunkToIdb(
  sessionTag: string,
  mimeType: string,
  chunk: Blob
): Promise<void> {
  const db = await openRecorderIdb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
    tx.objectStore(IDB_STORE_NAME).add({
      sessionTag,
      mimeType,
      chunk,
      ts: Date.now()
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('IDB chunk write failed'));
  });
  db.close();
}

export async function loadRecoveredRecordingFromIdb(): Promise<{
  sessionTag: string;
  mimeType: string;
  blob: Blob;
  chunkCount: number;
} | null> {
  const db = await openRecorderIdb();
  const rows = await new Promise<
    Array<{ id: number; sessionTag: string; mimeType: string; chunk: Blob; ts: number }>
  >((resolve, reject) => {
    const tx = db.transaction(IDB_STORE_NAME, 'readonly');
    const req = tx.objectStore(IDB_STORE_NAME).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error || new Error('IDB read failed'));
  });
  db.close();
  if (!rows.length) return null;
  const lastTag = rows[rows.length - 1].sessionTag;
  const matched = rows.filter((r) => r.sessionTag === lastTag);
  const mimeType = matched[0].mimeType || 'video/webm';
  return {
    sessionTag: lastTag,
    mimeType,
    blob: new Blob(matched.map((m) => m.chunk), { type: mimeType }),
    chunkCount: matched.length
  };
}

export async function clearIdbRecordingChunks(): Promise<void> {
  const db = await openRecorderIdb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
    tx.objectStore(IDB_STORE_NAME).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('IDB clear failed'));
  });
  db.close();
}
