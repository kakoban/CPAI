import {
  dispatchOpenModuleTool,
  findToolByUrl
} from '../data/moduleToolsRegistry';

/**
 * Routes external AI / workspace tools into the in-platform side/overlay Tool Dock
 * first so native Presentation Fullscreen is preserved cleanly.
 * Pass `forcePopout: true` only when the user explicitly requests an external popup window.
 */
export function openAiCompanionWindow(
  url: string,
  targetName: string = 'ai_companion',
  forcePopout: boolean = false
): Window | null {
  if (typeof window === 'undefined') return null;

  if (!forcePopout) {
    const matchedTool = findToolByUrl(url);
    if (matchedTool) {
      dispatchOpenModuleTool(matchedTool);
      return null;
    }
  }

  const availW = window.screen.availWidth || window.innerWidth || 1366;
  const availH = window.screen.availHeight || window.innerHeight || 768;
  const width = Math.min(540, Math.round(availW * 0.42));
  const height = Math.round(availH * 0.92);
  const left = Math.max(0, availW - width - 20);
  const top = 30;

  const features = `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes,status=no,toolbar=no,menubar=no,location=no`;
  const popup = window.open(url, targetName, features);

  if (!popup || popup.closed || typeof popup.closed === 'undefined') {
    return window.open(url, '_blank', 'noopener,noreferrer');
  }

  try {
    popup.focus();
  } catch {
    // ignore cross-origin focus error
  }
  return popup;
}
