import React, { useEffect, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Maximize2,
  Minimize2,
  PanelLeft,
  PictureInPicture2,
  Play,
  X
} from 'lucide-react';
import {
  MODULE_TOOLS_MAP,
  ModuleToolItem
} from '../../data/moduleToolsRegistry';
import { Language } from '../../types/cpmai';
import { ToolBrandLogo } from './ToolBrandLogo';

interface InPlatformToolDockProps {
  lang: Language;
  tool: ModuleToolItem;
  displayMode: 'side' | 'overlay';
  onChangeDisplayMode: (mode: 'side' | 'overlay') => void;
  onSelectTool: (tool: ModuleToolItem) => void;
  onClose: () => void;
  sandboxPrompt?: string;
  onBeforePopout?: () => void;
  onPopoutOpened?: (tool: ModuleToolItem, popup: Window | null) => void;
  hasActivePopout?: boolean;
  onFocusPopout?: () => void;
}

const DEFAULT_HTML_PREVIEW = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Tahoma, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; padding: 20px; }
    .card { background: #fff; border: 1px solid #cbd5e1; border-radius: 14px; padding: 18px; box-shadow: 0 2px 10px rgba(15,23,42,.06); }
    .badge { display:inline-block; background:#007d86; color:#fff; padding:4px 10px; border-radius:8px; font-size:12px; font-weight:bold; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">پیش‌نمایش زنده HTML/JS درون پلتفرم</span>
    <h3 style="margin:12px 0 6px;">کد HTML یا داشبورد خود را اینجا پیست و اجرا کنید</h3>
    <p style="font-size:13px;color:#475569;line-height:1.8;">بدون خروج از حالت ارائه، خروجی کدهای AI (مثل فایل evm-class.html یا index.html) را هم‌زمان در کنار درس آزمایش کنید.</p>
  </div>
</body>
</html>`;

export const InPlatformToolDock: React.FC<InPlatformToolDockProps> = ({
  lang,
  tool,
  displayMode,
  onChangeDisplayMode,
  onSelectTool,
  onClose,
  sandboxPrompt = '',
  onBeforePopout,
  onPopoutOpened,
  hasActivePopout = false,
  onFocusPopout
}) => {
  const isFa = lang === 'fa';
  const [dockTab, setDockTab] = useState<'workspace' | 'embed' | 'html_runner'>(
    tool.embeddable ? 'embed' : 'workspace'
  );
  const [promptDraft, setPromptDraft] = useState<string>(sandboxPrompt);
  const [htmlCode, setHtmlCode] = useState<string>(DEFAULT_HTML_PREVIEW);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isExpandedWidth, setIsExpandedWidth] = useState<boolean>(false);

  useEffect(() => {
    setDockTab(tool.embeddable ? 'embed' : 'workspace');
  }, [tool.id, tool.embeddable]);

  useEffect(() => {
    if (sandboxPrompt) {
      setPromptDraft(sandboxPrompt);
    }
  }, [sandboxPrompt]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onClose]);

  const handleCopy = (text: string, key: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 2000);
  };

  const openPopoutSafely = (targetUrl: string) => {
    onBeforePopout?.();
    const availW = window.screen.availWidth || window.innerWidth || 1366;
    const availH = window.screen.availHeight || window.innerHeight || 768;
    const width = Math.min(640, Math.round(availW * 0.46));
    const height = Math.round(availH * 0.9);
    const left = Math.max(0, availW - width - 20);
    const popup = window.open(
      targetUrl,
      `cpmai_tool_${tool.id}`,
      `width=${width},height=${height},left=${left},top=30,resizable=yes,scrollbars=yes`
    );
    if (popup) {
      try {
        popup.focus();
      } catch {
        // ignore cross-origin focus error
      }
    }
    onPopoutOpened?.(tool, popup);
  };

  const quickSwitchTools: ModuleToolItem[] = [
    MODULE_TOOLS_MAP.chatgpt,
    MODULE_TOOLS_MAP.claude,
    MODULE_TOOLS_MAP.gemini,
    MODULE_TOOLS_MAP.drive,
    MODULE_TOOLS_MAP.sheets,
    MODULE_TOOLS_MAP.github,
    MODULE_TOOLS_MAP.notebooklm,
    MODULE_TOOLS_MAP.mermaid
  ];

  const shellClass =
    displayMode === 'overlay'
      ? `fixed inset-y-3 sm:inset-y-5 end-3 sm:end-5 z-[80] ${
          isExpandedWidth ? 'w-[min(95vw,860px)]' : 'w-[min(94vw,540px)]'
        } rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111820] flex flex-col overflow-hidden animate-fadeIn`
      : `h-full ${
          isExpandedWidth ? 'w-[480px] xl:w-[600px]' : 'w-[370px] xl:w-[440px]'
        } shrink-0 border-s border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111820] flex flex-col overflow-hidden shadow-lg`;

  return (
    <aside
      data-testid="in-platform-tool-dock"
      data-dock-mode={displayMode}
      dir={isFa ? 'rtl' : 'ltr'}
      className={shellClass}
      aria-label={isFa ? `پنل ابزار ${tool.nameFa}` : `${tool.nameEn} Tool Panel`}
    >
      {/* Top Bar */}
      <div className="shrink-0 px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#151e27] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-8 h-8 rounded-xl bg-white dark:bg-[#1b2631] border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0 shadow-2xs">
            <ToolBrandLogo toolId={tool.id} className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
              {isFa ? tool.nameFa : tool.nameEn}
            </div>
            <div dir="ltr" className="text-[10.5px] text-slate-500 dark:text-slate-400 truncate font-mono">
              {tool.domainLabel}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onChangeDisplayMode(displayMode === 'side' ? 'overlay' : 'side')}
            className="hidden lg:inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1b2631] hover:border-[#1f5163] text-[10.5px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
            title={
              displayMode === 'side'
                ? isFa
                  ? 'تبدیل به پنجره شناور روی پلتفرم'
                  : 'Float over platform'
                : isFa
                ? 'چسباندن کنار پلتفرم'
                : 'Dock beside platform'
            }
          >
            {displayMode === 'side' ? (
              <PictureInPicture2 className="w-3.5 h-3.5" />
            ) : (
              <PanelLeft className="w-3.5 h-3.5" />
            )}
            <span>
              {displayMode === 'side'
                ? isFa
                  ? 'روی صفحه'
                  : 'Overlay'
                : isFa
                ? 'کنار صفحه'
                : 'Side'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsExpandedWidth((p) => !p)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1b2631] text-slate-600 dark:text-slate-300 hover:border-[#1f5163] cursor-pointer"
            title={isExpandedWidth ? (isFa ? 'جمع‌کردن عرض' : 'Narrow width') : isFa ? 'عریض‌تر کردن پنل' : 'Widen panel'}
          >
            {isExpandedWidth ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            data-testid="close-tool-dock-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1b2631] text-slate-600 dark:text-slate-300 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 cursor-pointer"
            title={isFa ? 'بستن پنل (Esc)' : 'Close dock (Esc)'}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Switch Tool Logos Bar */}
      <div className="shrink-0 px-3 py-1.5 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-[#131b23] flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-1 shrink-0">
          {quickSwitchTools.map((qt) => (
            <button
              key={qt.id}
              type="button"
              onClick={() => onSelectTool(qt)}
              title={isFa ? qt.nameFa : qt.nameEn}
              className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                qt.id === tool.id
                  ? 'border-[#1f5163] bg-[#1f5163]/10 dark:border-[#6fb3c6] dark:bg-[#6fb3c6]/15 ring-1 ring-[#1f5163]/30'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#19232d] hover:border-[#1f5163]/50'
              }`}
            >
              <ToolBrandLogo toolId={qt.id} className="w-4 h-4" />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {tool.embeddable && (
            <button
              type="button"
              onClick={() => setDockTab('embed')}
              className={`px-2 py-1 rounded-md text-[10.5px] font-bold cursor-pointer ${
                dockTab === 'embed'
                  ? 'bg-[#1f5163] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              {isFa ? 'نمای زنده' : 'Live View'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setDockTab('workspace')}
            className={`px-2 py-1 rounded-md text-[10.5px] font-bold cursor-pointer ${
              dockTab === 'workspace'
                ? 'bg-[#1f5163] text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
            }`}
          >
            {isFa ? 'میز کار و پرامپت' : 'Launchpad'}
          </button>
          <button
            type="button"
            onClick={() => setDockTab('html_runner')}
            className={`px-2 py-1 rounded-md text-[10.5px] font-bold inline-flex items-center gap-1 cursor-pointer ${
              dockTab === 'html_runner'
                ? 'bg-[#1f5163] text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
            }`}
          >
            <Code2 className="w-3 h-3" />
            <span>HTML</span>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 min-h-0 flex flex-col overflow-y-auto">
        {dockTab === 'embed' && tool.embeddable && tool.url.startsWith('http') ? (
          <div className="flex-1 min-h-0 flex flex-col">
            <div className="shrink-0 px-3 py-1.5 bg-sky-50/80 dark:bg-sky-950/30 border-b border-sky-200/70 dark:border-sky-800/50 flex items-center justify-between gap-2 text-[11px]">
              <span className="text-sky-900 dark:text-sky-200 truncate">
                {isFa ? 'محیط زنده درون‌پلتفرمی (بدون خروج از حالت ارائه)' : 'Live embedded workspace'}
              </span>
              <button
                type="button"
                onClick={() => openPopoutSafely(tool.url)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#19232d] border border-sky-300 dark:border-sky-700 text-sky-800 dark:text-sky-200 font-bold shrink-0 cursor-pointer"
              >
                <ExternalLink className="w-3 h-3" />
                <span>{isFa ? 'پنجره کنار' : 'Popout'}</span>
              </button>
            </div>
            <iframe
              src={tool.embedUrl || tool.url}
              title={tool.nameEn}
              className="flex-1 w-full min-h-[420px] border-0 bg-white"
              allow="clipboard-read; clipboard-write"
            />
          </div>
        ) : dockTab === 'html_runner' ? (
          <div className="flex-1 min-h-0 flex flex-col p-3 gap-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {isFa ? 'اجرای زنده کد HTML / JS آفلاین درون پلتفرم' : 'In-Platform HTML/JS Runner'}
              </span>
              <button
                type="button"
                onClick={() => setHtmlCode(DEFAULT_HTML_PREVIEW)}
                className="text-[11px] font-semibold text-[#1f5163] dark:text-[#6fb3c6] hover:underline cursor-pointer"
              >
                {isFa ? 'بازنشانی نمونه' : 'Reset sample'}
              </button>
            </div>
            <textarea
              dir="ltr"
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              spellCheck={false}
              className="h-44 shrink-0 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-950 text-emerald-200 font-mono text-[11px] p-2.5 focus:outline-none focus:ring-2 focus:ring-[#1f5163]"
              placeholder="<!DOCTYPE html>..."
            />
            <iframe
              title="HTML Preview"
              srcDoc={htmlCode}
              sandbox="allow-scripts"
              className="flex-1 min-h-[240px] w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white"
            />
          </div>
        ) : (
          <div className="p-3.5 space-y-3.5 text-xs">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#16202a] p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[12px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {isFa ? tool.descFa : tool.descEn}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {hasActivePopout && onFocusPopout && (
                  <button
                    type="button"
                    data-testid="focus-open-popout-btn"
                    onClick={onFocusPopout}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11.5px] shadow-2xs cursor-pointer"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>{isFa ? `آوردن پنجره باز ${tool.nameEn} به جلو` : `Bring ${tool.nameEn} Window to Front`}</span>
                  </button>
                )}
                {tool.url.startsWith('http') && (
                  <button
                    type="button"
                    onClick={() => openPopoutSafely(tool.url)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1f5163] hover:bg-[#163c4a] text-white font-bold text-[11.5px] shadow-2xs cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-white" />
                    <span>
                      {hasActivePopout
                        ? isFa
                          ? `بازکردن مجدد (${tool.domainLabel})`
                          : `Reopen (${tool.domainLabel})`
                        : isFa
                        ? `باز کردن پنجره کنار (${tool.domainLabel})`
                        : `Open Side Window (${tool.domainLabel})`}
                    </span>
                  </button>
                )}
                {tool.quickLinks?.map((ql, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => openPopoutSafely(ql.url)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1b2631] hover:border-[#1f5163] text-slate-700 dark:text-slate-200 font-semibold text-[11px] cursor-pointer"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>{isFa ? ql.labelFa : ql.labelEn}</span>
                  </button>
                ))}
              </div>
              <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {isFa
                  ? 'نکته امنیتی مرورگر: سرویس‌های ابری (مانند Google، Claude، ChatGPT و GitHub) به دلیل X-Frame-Options درون iframe باز نمی‌شوند؛ با دکمه بالا در پنجره هم‌زمان کنار درس بدون خروج از حالت ارائه باز می‌شوند.'
                  : 'Browser note: SaaS apps block framing via X-Frame-Options; the button above opens a side-by-side companion window while keeping Presentation Mode active.'}
              </p>
            </div>

            {/* Live Prompt Scratchpad inside Dock */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#151e27] p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-extrabold text-slate-800 dark:text-slate-100 text-[11.5px]">
                  {isFa ? 'پرامپت آماده کپی برای چسباندن داخل ابزار' : 'Ready Prompt to Paste in Tool'}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(promptDraft, 'prompt')}
                  disabled={!promptDraft.trim()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-[11px] cursor-pointer"
                >
                  {copiedKey === 'prompt' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === 'prompt' ? (isFa ? 'کپی شد' : 'Copied') : isFa ? 'کپی پرامپت' : 'Copy'}</span>
                </button>
              </div>
              <textarea
                value={promptDraft}
                onChange={(e) => setPromptDraft(e.target.value)}
                rows={7}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0e151c] p-2.5 text-[11.5px] leading-relaxed text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1f5163]"
                placeholder={
                  isFa
                    ? 'هر پرامپتی از درس را روی دکمه «ارسال به سندباکس» بزنید تا اینجا آماده کپی شود یا متن دلخواه بنویسید...'
                    : 'Click Load to Sandbox in any module or type your prompt here...'
                }
              />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
