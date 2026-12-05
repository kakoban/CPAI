export const DEFAULT_SERVER_URL = 'https://owjbc.vercel.app';
export const SERVER_URL_STORAGE_KEY = 'owj_instructor_server_url_v1';
export const TAURI_UPLOAD_CHUNK_BYTES = 768 * 1024; // 768 KB per Chunked IPC call

export interface DesktopAppInfo {
  name: string;
  version: string;
  platform: string;
}

export interface DesktopHealthPingResult {
  ok: boolean;
  status_code: number;
  error?: string | null;
}

export interface EnsureSessionWebviewParams {
  label: string;
  url: string;
  partitionId: string;
  x: number;
  y: number;
  width: number;
  height: number;
  visible: boolean;
  forceFirefoxUa?: boolean;
}

export interface UpdateSessionWebviewBoundsParams {
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  visible: boolean;
}

export interface WebviewLoadEventPayload {
  label: string;
  status: string;
  url: string;
}

export interface SaveDeviceResult {
  via: 'tauri' | 'fs_picker' | 'anchor';
  savedPath?: string;
  bytesWritten: number;
}

export function isTauriApp(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as Record<string, unknown>;
  return Boolean(
    win.__TAURI_INTERNALS__ ||
      win.__TAURI__ ||
      window.location?.protocol === 'tauri:' ||
      window.location?.hostname === 'tauri.localhost'
  );
}

export function normalizeServerBaseUrl(raw?: string | null): string {
  const clean = (raw || '').trim().replace(/\/+$/, '');
  if (!clean) return DEFAULT_SERVER_URL;
  if (!/^https?:\/\//i.test(clean)) {
    return `https://${clean}`;
  }
  return clean;
}

export function getServerBaseUrl(): string {
  if (!isTauriApp()) return '';
  try {
    const saved = typeof localStorage !== 'undefined'
      ? localStorage.getItem(SERVER_URL_STORAGE_KEY)
      : null;
    const envUrl =
      typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_SERVER_URL;
    return normalizeServerBaseUrl(saved || envUrl || DEFAULT_SERVER_URL);
  } catch {
    return DEFAULT_SERVER_URL;
  }
}

export function setServerBaseUrl(nextUrl: string): string {
  const normalized = normalizeServerBaseUrl(nextUrl);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SERVER_URL_STORAGE_KEY, normalized);
    }
  } catch {
    // ignore storage errors
  }
  return normalized;
}

export function resetServerBaseUrl(): string {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(SERVER_URL_STORAGE_KEY);
    }
  } catch {
    // ignore
  }
  return DEFAULT_SERVER_URL;
}

export function resolveApiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = getServerBaseUrl();
  if (!base) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export async function apiFetch(
  path: string,
  init?: RequestInit
): Promise<Response> {
  return fetch(resolveApiUrl(path), init);
}

export function getPublicShareOrigin(): string {
  const serverBase = getServerBaseUrl();
  if (serverBase) return serverBase;
  if (typeof window !== 'undefined' && window.location?.origin) {
    if (
      window.location.protocol === 'tauri:' ||
      window.location.hostname === 'tauri.localhost'
    ) {
      return DEFAULT_SERVER_URL;
    }
    return window.location.origin;
  }
  return DEFAULT_SERVER_URL;
}

export async function invokeTauriCommand<T>(
  command: string,
  args?: Record<string, unknown>
): Promise<T | null> {
  if (!isTauriApp()) return null;
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke<T>(command, args);
}

export async function listenTauriEvent<T>(
  eventName: string,
  handler: (payload: T) => void
): Promise<() => void> {
  if (!isTauriApp()) return () => {};
  const { listen } = await import('@tauri-apps/api/event');
  const unlisten = await listen<T>(eventName, (event) => {
    handler(event.payload);
  });
  return unlisten;
}

export async function tauriGetAppInfo(): Promise<DesktopAppInfo | null> {
  return invokeTauriCommand<DesktopAppInfo>('get_app_info');
}

export async function tauriPingServerHealth(
  url: string
): Promise<DesktopHealthPingResult | null> {
  return invokeTauriCommand<DesktopHealthPingResult>('ping_server_health', { url });
}

export async function tauriEnsureSessionWebview(
  params: EnsureSessionWebviewParams
): Promise<void> {
  await invokeTauriCommand('ensure_session_webview', {
    label: params.label,
    url: params.url,
    partitionId: params.partitionId,
    x: params.x,
    y: params.y,
    width: params.width,
    height: params.height,
    visible: params.visible,
    forceFirefoxUa: Boolean(params.forceFirefoxUa)
  });
}

export async function tauriUpdateSessionWebviewBounds(
  params: UpdateSessionWebviewBoundsParams
): Promise<void> {
  await invokeTauriCommand('update_session_webview_bounds', {
    label: params.label,
    x: params.x,
    y: params.y,
    width: params.width,
    height: params.height,
    visible: params.visible
  });
}

export async function tauriHideAllSessionWebviews(): Promise<void> {
  await invokeTauriCommand('hide_all_session_webviews');
}

export async function tauriCloseSessionWebview(label: string): Promise<void> {
  await invokeTauriCommand('close_session_webview', { label });
}

export async function tauriNavigateSessionWebview(
  label: string,
  url: string
): Promise<void> {
  await invokeTauriCommand('navigate_session_webview', { label, url });
}

export async function tauriInjectSessionScript(
  label: string,
  script: string
): Promise<void> {
  await invokeTauriCommand('inject_session_script', { label, script });
}

export async function tauriOpenFolderForFile(path: string): Promise<void> {
  await invokeTauriCommand('open_folder_for_file', { path });
}

export function uint8ArrayToBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes).toString('base64');
  }
  const CHUNK = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += CHUNK) {
    const slice = bytes.subarray(i, i + CHUNK);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

/**
 * Saves any Blob (video, audio, markdown, CSV, HTML) reliably in BOTH:
 * - Tauri v2 Desktop (Chunked 768 KB Base64 IPC directly to Downloads/OWJ Instructor Studio/)
 * - Standard Web Browsers (File System Access API -> fallback <a download> in DOM)
 */
export async function saveBlobToUserDevice(
  blob: Blob,
  filename: string,
  onProgress?: (percent: number) => void
): Promise<SaveDeviceResult> {
  const totalBytes = blob.size;
  if (isTauriApp()) {
    const savedPath = await invokeTauriCommand<string>('prepare_download_file', {
      filename
    });
    if (!savedPath) {
      throw new Error('Could not initialize target file via Tauri IPC');
    }

    let offset = 0;
    while (offset < totalBytes) {
      const nextEnd = Math.min(offset + TAURI_UPLOAD_CHUNK_BYTES, totalBytes);
      const buffer = await blob.slice(offset, nextEnd).arrayBuffer();
      const b64 = uint8ArrayToBase64(new Uint8Array(buffer));
      await invokeTauriCommand<number>('append_file_chunk_b64', {
        path: savedPath,
        dataB64: b64
      });
      offset = nextEnd;
      if (onProgress) {
        onProgress(totalBytes === 0 ? 100 : Math.round((offset / totalBytes) * 100));
      }
    }
    if (totalBytes === 0) onProgress?.(100);
    return {
      via: 'tauri',
      savedPath,
      bytesWritten: totalBytes
    };
  }

  // Browser fallback 1: Native Save File Picker (outside iframe)
  const win = window as unknown as {
    showSaveFilePicker?: (opts: Record<string, unknown>) => Promise<{
      createWritable: () => Promise<{
        write: (data: Blob) => Promise<void>;
        close: () => Promise<void>;
      }>;
    }>;
  };
  if (
    typeof window !== 'undefined' &&
    window.self === window.top &&
    typeof win.showSaveFilePicker === 'function'
  ) {
    try {
      const handle = await win.showSaveFilePicker({ suggestedName: filename });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      onProgress?.(100);
      return { via: 'fs_picker', bytesWritten: totalBytes };
    } catch (err: unknown) {
      const errName = (err as { name?: string })?.name;
      if (errName === 'AbortError') {
        throw err;
      }
    }
  }

  // Browser fallback 2: Standard <a download> attached to document.body
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    a.remove();
  }, 4000);
  onProgress?.(100);
  return { via: 'anchor', bytesWritten: totalBytes };
}
