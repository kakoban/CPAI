import React, { useEffect, useRef, useState } from 'react';
import {
  Cpu,
  ExternalLink,
  Eye,
  EyeOff,
  Flame,
  Globe,
  PauseCircle,
  Play,
  Plus,
  RefreshCw,
  Send,
  Shield,
  Sparkles,
  Trash2,
  X
} from 'lucide-react';
import { Language } from '../../types/cpmai';
import { ToolBrandLogo } from '../tools/ToolBrandLogo';
import {
  InstructorAiSession,
  InstructorProviderId,
  InstructorRamGuardConfig,
  buildPromptInjectionScript,
  countActiveMountedSessions,
  createInstructorSession,
  findStaleSessionsToSuspend,
  selectOldestSuspendCandidate
} from '../../utils/instructorStudioEngine';
import {
  WebviewLoadEventPayload,
  isTauriApp,
  listenTauriEvent,
  tauriCloseSessionWebview,
  tauriEnsureSessionWebview,
  tauriHideAllSessionWebviews,
  tauriInjectSessionScript,
  tauriNavigateSessionWebview,
  tauriUpdateSessionWebviewBounds
} from '../../utils/desktopBridge';

interface MultiAccountStageProps {
  lang: Language;
  sessions: InstructorAiSession[];
  activeSessionId: string;
  ramGuard: InstructorRamGuardConfig;
  activeLessonPrompt: string;
  isOverlayBlocking: boolean;
  onSelectSession: (id: string) => void;
  onUpdateSessions: React.Dispatch<React.SetStateAction<InstructorAiSession[]>>;
  onOpenPopout: (url: string, label: string) => void;
}

const PROVIDER_OPTIONS: Array<{
  id: InstructorProviderId;
  labelFa: string;
  defaultUrl: string;
}> = [
  { id: 'claude', labelFa: 'Claude (اکانت مجزا)', defaultUrl: 'https://claude.ai' },
  { id: 'chatgpt', labelFa: 'ChatGPT', defaultUrl: 'https://chatgpt.com' },
  { id: 'gemini', labelFa: 'Google Gemini', defaultUrl: 'https://gemini.google.com' },
  { id: 'colab', labelFa: 'Google Colab', defaultUrl: 'https://colab.research.google.com' },
  { id: 'drive', labelFa: 'Google Drive / Sheets', defaultUrl: 'https://drive.google.com' },
  { id: 'notebooklm', labelFa: 'NotebookLM', defaultUrl: 'https://notebooklm.google.com' },
  { id: 'github', labelFa: 'GitHub', defaultUrl: 'https://github.com' },
  { id: 'gmail', labelFa: 'Gmail', defaultUrl: 'https://mail.google.com' },
  { id: 'custom', labelFa: 'سایت یا سرویس دلخواه', defaultUrl: 'https://claude.ai' }
];

export const MultiAccountStage: React.FC<MultiAccountStageProps> = ({
  lang,
  sessions,
  activeSessionId,
  ramGuard,
  activeLessonPrompt,
  isOverlayBlocking,
  onSelectSession,
  onUpdateSessions,
  onOpenPopout
}) => {
  const isFa = lang === 'fa';
  const runningInTauri = isTauriApp();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newProvider, setNewProvider] = useState<InstructorProviderId>('claude');
  const [newUrl, setNewUrl] = useState('https://claude.ai');
  const [promptInput, setPromptInput] = useState(activeLessonPrompt || '');
  const [urlBar, setUrlBar] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [webviewLoadStatus, setWebviewLoadStatus] = useState<Record<string, string>>({});
  const [manualHideWebview, setManualHideWebview] = useState(false);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];
  const mountedCount = countActiveMountedSessions(sessions);

  useEffect(() => {
    if (activeLessonPrompt) {
      setPromptInput(activeLessonPrompt);
    }
  }, [activeLessonPrompt]);

  useEffect(() => {
    if (activeSession) {
      setUrlBar(activeSession.url);
    }
  }, [activeSession?.id, activeSession?.url]);

  // Listen to native Tauri load events emitted strictly to webview "ui"
  useEffect(() => {
    if (!runningInTauri) return;
    let cleanup: () => void = () => {};
    listenTauriEvent<WebviewLoadEventPayload>('session-webview-load', (payload) => {
      setWebviewLoadStatus((prev) => ({
        ...prev,
        [payload.label]: payload.status
      }));
      if (payload.url) {
        onUpdateSessions((prev) =>
          prev.map((s) =>
            s.webviewLabel === payload.label ? { ...s, url: payload.url } : s
          )
        );
      }
    }).then((unlisten) => {
      cleanup = unlisten;
    });
    return () => cleanup();
  }, [runningInTauri, onUpdateSessions]);

  // Auto-suspend background sessions inactive longer than ramGuard.autoSuspendMinutes (check every 30s)
  useEffect(() => {
    const timer = window.setInterval(() => {
      const stale = findStaleSessionsToSuspend(
        sessions,
        activeSession?.id || null,
        Date.now(),
        ramGuard
      );
      if (!stale.length) return;
      stale.forEach((s) => {
        if (runningInTauri) {
          tauriCloseSessionWebview(s.webviewLabel).catch(() => {});
        }
      });
      const staleIds = new Set(stale.map((s) => s.id));
      onUpdateSessions((prev) =>
        prev.map((s) => (staleIds.has(s.id) ? { ...s, suspended: true } : s))
      );
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [sessions, activeSession?.id, ramGuard, runningInTauri, onUpdateSessions]);

  // Synchronize native HWND WebView2 bounds strictly via ResizeObserver & hide when modals open
  useEffect(() => {
    if (!runningInTauri || !activeSession) return;
    const blockingOverlay = isOverlayBlocking || isAddModalOpen || manualHideWebview;

    if (blockingOverlay) {
      tauriHideAllSessionWebviews().catch(() => {});
      return;
    }

    const stageEl = stageRef.current;
    if (!stageEl || activeSession.suspended) {
      tauriHideAllSessionWebviews().catch(() => {});
      return;
    }

    const syncBounds = async () => {
      const rect = stageEl.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;

      // Hide other child sessions first so only the selected account renders cleanly on stage
      await Promise.all(
        sessions
          .filter((s) => s.id !== activeSession.id && !s.suspended)
          .map((other) =>
            tauriUpdateSessionWebviewBounds({
              label: other.webviewLabel,
              x: rect.left,
              y: rect.top,
              width: rect.width,
              height: rect.height,
              visible: false
            }).catch(() => {})
          )
      );

      await tauriEnsureSessionWebview({
        label: activeSession.webviewLabel,
        url: activeSession.url,
        partitionId: activeSession.partitionId,
        x: rect.left,
        y: rect.top,
        width: rect.width,
        height: rect.height,
        visible: true,
        forceFirefoxUa: activeSession.forceFirefoxUa
      }).catch(() => {});
    };

    syncBounds();
    const observer = new ResizeObserver(() => {
      syncBounds();
    });
    observer.observe(stageEl);
    window.addEventListener('resize', syncBounds);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', syncBounds);
    };
  }, [
    runningInTauri,
    activeSession,
    isOverlayBlocking,
    isAddModalOpen,
    manualHideWebview,
    sessions
  ]);

  const handleActivateSession = async (session: InstructorAiSession) => {
    const now = Date.now();
    // Auto-suspend LRU session if maxBackgroundTabs limit reached
    if (session.suspended) {
      const lruCandidate = selectOldestSuspendCandidate(
        sessions,
        session.id,
        ramGuard.maxBackgroundTabs
      );
      if (lruCandidate) {
        if (runningInTauri) {
          await tauriCloseSessionWebview(lruCandidate.webviewLabel).catch(() => {});
        }
        onUpdateSessions((prev) =>
          prev.map((s) =>
            s.id === lruCandidate.id
              ? { ...s, suspended: true }
              : s.id === session.id
              ? { ...s, suspended: false, lastAccessedAt: now }
              : s
          )
        );
        setStatusMessage(
          `تب کم‌مصرف «${lruCandidate.name}» برای حفظ رم به حالت تعلیق رفت و «${session.name}» فعال شد.`
        );
        onSelectSession(session.id);
        return;
      }
    }

    onUpdateSessions((prev) =>
      prev.map((s) =>
        s.id === session.id ? { ...s, suspended: false, lastAccessedAt: now } : s
      )
    );
    onSelectSession(session.id);
  };

  const handleSuspendSession = async (session: InstructorAiSession) => {
    if (runningInTauri) {
      await tauriCloseSessionWebview(session.webviewLabel).catch(() => {});
    }
    onUpdateSessions((prev) =>
      prev.map((s) => (s.id === session.id ? { ...s, suspended: true } : s))
    );
    setStatusMessage(`حافظه «${session.name}» آزاد شد (کوکی و لاگین روی دیسک محفوظ است).`);
  };

  const handleRemoveSession = async (session: InstructorAiSession) => {
    if (sessions.length <= 1) return;
    if (runningInTauri) {
      await tauriCloseSessionWebview(session.webviewLabel).catch(() => {});
    }
    const remaining = sessions.filter((s) => s.id !== session.id);
    onUpdateSessions(remaining);
    if (activeSession?.id === session.id && remaining[0]) {
      onSelectSession(remaining[0].id);
    }
  };

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = newUrl.trim().startsWith('http')
      ? newUrl.trim()
      : `https://${newUrl.trim()}`;
    const created = createInstructorSession({
      name:
        newName.trim() ||
        PROVIDER_OPTIONS.find((p) => p.id === newProvider)?.labelFa ||
        'اکانت جدید',
      provider: newProvider,
      url: cleanUrl,
      toolId:
        newProvider !== 'custom' ? (newProvider as InstructorAiSession['toolId']) : undefined,
      suspended: false
    });
    onUpdateSessions((prev) => [...prev, created]);
    onSelectSession(created.id);
    setIsAddModalOpen(false);
    setNewName('');
  };

  const handleNavigateBar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSession) return;
    const targetUrl = urlBar.trim().startsWith('http')
      ? urlBar.trim()
      : `https://${urlBar.trim()}`;
    onUpdateSessions((prev) =>
      prev.map((s) => (s.id === activeSession.id ? { ...s, url: targetUrl } : s))
    );
    if (runningInTauri && !activeSession.suspended) {
      await tauriNavigateSessionWebview(activeSession.webviewLabel, targetUrl).catch(() => {});
    }
  };

  const handleInjectPrompt = async () => {
    if (!promptInput.trim() || !activeSession) return;
    navigator.clipboard?.writeText(promptInput).catch(() => {});
    if (runningInTauri && !activeSession.suspended) {
      try {
        await tauriInjectSessionScript(
          activeSession.webviewLabel,
          buildPromptInjectionScript(promptInput)
        );
        setStatusMessage(
          `پرامپت مستقیماً داخل ادیتور «${activeSession.name}» تزریق (و همزمان کپی) شد.`
        );
        return;
      } catch {
        setStatusMessage('پرامپت کپی شد؛ در صورت بسته بودن کادر چت، با Ctrl+V جای‌گذاری کنید.');
        return;
      }
    }
    setStatusMessage('پرامپت در کلیپ‌بورد کپی شد (تزریق خودکار DOM در کلاینت دسکتاپ .exe فعال است).');
  };

  return (
    <div className="flex flex-col h-full min-h-0 gap-3">
      {/* Top Account Strip + Controls */}
      <div className="shrink-0 bg-[var(--cpai-surface)] border border-[var(--cpai-border)] rounded-[12px] p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            {sessions.map((sess) => {
              const isSelected = sess.id === activeSession?.id;
              return (
                <div
                  key={sess.id}
                  className={`inline-flex items-center gap-1 rounded-[10px] border transition-colors ${
                    isSelected
                      ? 'bg-[var(--cpai-primary-soft)] border-[var(--cpai-primary)] text-[var(--cpai-primary-strong)]'
                      : 'bg-[var(--cpai-bg)] border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)]/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleActivateSession(sess)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[13px] font-semibold cursor-pointer"
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        sess.suspended
                          ? 'bg-slate-400'
                          : isSelected
                          ? 'bg-emerald-500'
                          : 'bg-sky-500'
                      }`}
                      title={sess.suspended ? 'تعلیق (آزادسازی رم)' : 'سشن فعال'}
                    />
                    {sess.toolId && <ToolBrandLogo toolId={sess.toolId} className="w-4 h-4 shrink-0" />}
                    <span>{sess.name}</span>
                  </button>

                  {!sess.suspended && (
                    <button
                      type="button"
                      onClick={() => handleSuspendSession(sess)}
                      title="تعلیق تب برای آزادسازی رم (لاگین حفظ می‌شود)"
                      className="p-1 text-[var(--cpai-muted)] hover:text-amber-600 cursor-pointer"
                    >
                      <PauseCircle className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {sessions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSession(sess)}
                      title="حذف اکانت از لیست"
                      className="p-1 pe-1.5 text-[var(--cpai-muted)] hover:text-[var(--cpai-error)] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[10px] border border-dashed border-[var(--cpai-primary)] text-[var(--cpai-primary-strong)] bg-[var(--cpai-primary-soft)]/50 hover:bg-[var(--cpai-primary-soft)] text-[13px] font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isFa ? 'افزودن اکانت مجزا' : 'Add Isolated Account'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-[13px] text-[var(--cpai-muted)] shrink-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] tabular-nums">
              <Cpu className="w-3.5 h-3.5 text-[var(--cpai-primary)]" />
              <span>
                سشن فعال: {mountedCount}/{ramGuard.maxBackgroundTabs}
              </span>
            </span>

            {runningInTauri && (
              <button
                type="button"
                onClick={() => setManualHideWebview((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--cpai-border)] bg-[var(--cpai-bg)] hover:border-[var(--cpai-primary)] text-[var(--cpai-text)] font-medium cursor-pointer"
                title="مخفی/نمایش موقت WebView بومی (کنترل Z-Order)"
              >
                {manualHideWebview ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{manualHideWebview ? 'نمایش صحنه' : 'مخفی موقت'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Bar + Prompt Push */}
        {activeSession && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-2.5 items-center pt-1 border-t border-[var(--cpai-border)]">
            <form onSubmit={handleNavigateBar} className="xl:col-span-6 flex items-center gap-2">
              <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)]">
                <Globe className="w-4 h-4 text-[var(--cpai-muted)] shrink-0" />
                <input
                  type="text"
                  dir="ltr"
                  value={urlBar}
                  onChange={(e) => setUrlBar(e.target.value)}
                  className="flex-1 bg-transparent text-[13px] font-mono text-[var(--cpai-text)] focus:outline-none"
                  placeholder="https://claude.ai"
                />
                {webviewLoadStatus[activeSession.webviewLabel] === 'started' && (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[var(--cpai-primary)]" />
                )}
              </div>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[13px] font-semibold text-[var(--cpai-text)] cursor-pointer shrink-0"
              >
                برو
              </button>
              <button
                type="button"
                onClick={() => onOpenPopout(activeSession.url, activeSession.name)}
                className="p-2 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[var(--cpai-muted)] hover:text-[var(--cpai-primary)] cursor-pointer shrink-0"
                title="باز کردن در پنجره کمکی مرورگر"
              >
                <ExternalLink className="w-4 h-4" />
              </button>
            </form>

            <div className="xl:col-span-6 flex items-center gap-2">
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="پرامپت آماده درس یا دستور دلخواه برای تزریق به اکانت فعال..."
                className="flex-1 px-3 py-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] text-[13.5px] text-[var(--cpai-text)] focus:outline-none focus:ring-2 focus:ring-[var(--cpai-primary)]/40"
              />
              <button
                type="button"
                onClick={handleInjectPrompt}
                disabled={!promptInput.trim()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[10px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] disabled:opacity-40 text-white text-[13px] font-semibold cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{runningInTauri ? 'تزریق به AI فعال' : 'کپی پرامپت'}</span>
              </button>
            </div>
          </div>
        )}

        {statusMessage && (
          <div className="px-3 py-1.5 rounded-lg bg-[var(--cpai-primary-soft)] border border-[var(--cpai-primary)]/30 text-[13px] text-[var(--cpai-primary-strong)] flex items-center justify-between">
            <span>{statusMessage}</span>
            <button
              type="button"
              onClick={() => setStatusMessage(null)}
              className="p-0.5 hover:opacity-70 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Main Isolated Multi-WebView Stage */}
      <div
        ref={stageRef}
        className="flex-1 min-h-[420px] rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] relative overflow-hidden flex items-center justify-center p-6"
      >
        {activeSession?.suspended ? (
          <div className="max-w-md text-center space-y-3">
            <PauseCircle className="w-10 h-10 text-[var(--cpai-muted)] mx-auto" />
            <h3 className="text-[18px] font-bold text-[var(--cpai-text)]">
              سشن «{activeSession.name}» در حالت تعلیق (صرفه‌جویی رم) است
            </h3>
            <p className="text-[14.5px] text-[var(--cpai-muted)] leading-relaxed">
              دایرکتوری اختصاصی کوکی‌ها (<code dir="ltr">{activeSession.partitionId}</code>) روی دیسک ذخیره شده است و با کلیک زیر بلافاصله با لاگین قبلی بیدار می‌شود.
            </p>
            <button
              type="button"
              onClick={() => handleActivateSession(activeSession)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white text-[14px] font-semibold cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>بیدار کردن و اتصال مجدد</span>
            </button>
          </div>
        ) : runningInTauri ? (
          <div className="text-center space-y-2 text-[var(--cpai-muted)]">
            <Sparkles className="w-8 h-8 text-[var(--cpai-primary)] mx-auto animate-pulse" />
            <div className="text-[15px] font-semibold text-[var(--cpai-text)]">
              WebView بومی ایزوله ({activeSession?.name}) در حال رندر روی این صحنه است
            </div>
            <div dir="ltr" className="text-[13px] font-mono">
              partition: {activeSession?.partitionId} · UA: {activeSession?.forceFirefoxUa ? 'Firefox (Google Auth)' : 'Clean Chrome'}
            </div>
          </div>
        ) : (
          <div className="max-w-2xl text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[var(--cpai-primary-soft)] border border-[var(--cpai-primary)]/30 flex items-center justify-center mx-auto">
              <Shield className="w-7 h-7 text-[var(--cpai-primary)]" />
            </div>
            <h3 className="text-[20px] font-bold text-[var(--cpai-text)]">
              صحنه چنداکانتی بومی (Multi-WebView) مخصوص اپلیکیشن دسکتاپ مدرس
            </h3>
            <p className="text-[15px] text-[var(--cpai-muted)] leading-[1.9]">
              مرورگرهای عادی به دلیل هدرهای <code dir="ltr">X-Frame-Options</code> و <code dir="ltr">CSP</code> اجازه نمایش{' '}
              <strong>Claude</strong>، <strong>ChatGPT</strong>، <strong>Gmail</strong> و <strong>Google Colab</strong> درون صفحه را نمی‌دهند و کوکی اکانت‌ها را قاطی می‌کنند.
              در نسخه نصبی دسکتاپ (<code dir="ltr">OWJ Instructor Studio.exe</code> ساخته‌شده با Tauri v2)، همین صحنه با{' '}
              <code dir="ltr">WebviewBuilder::data_directory</code> هر اکانت را کاملاً جداگانه بدون خروج از کلاس نمایش می‌دهد.
            </p>
            {activeSession && (
              <div className="p-4 rounded-[12px] bg-[var(--cpai-bg)] border border-[var(--cpai-border)] text-start space-y-2 text-[13.5px]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-[var(--cpai-text)]">
                    اکانت انتخاب‌شده: {activeSession.name}
                  </span>
                  <span dir="ltr" className="font-mono text-[var(--cpai-muted)]">
                    {activeSession.partitionId}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenPopout(activeSession.url, activeSession.name)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white font-semibold cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>باز کردن در پنجره مجزا (پیش‌نمایش مرورگر)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSessions((prev) =>
                        prev.map((s) =>
                          s.id === activeSession.id
                            ? { ...s, forceFirefoxUa: !s.forceFirefoxUa }
                            : s
                        )
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[var(--cpai-text)] font-medium cursor-pointer"
                  >
                    <Flame className="w-4 h-4 text-amber-600" />
                    <span>
                      User-Agent: {activeSession.forceFirefoxUa ? 'Firefox (لاگین گوگل)' : 'Clean Chrome'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Account Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateSession}
            className="w-full max-w-md rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-[var(--cpai-text)]">
                افزودن اکانت ایزوله جدید
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-lg border border-[var(--cpai-border)] text-[var(--cpai-muted)] hover:text-[var(--cpai-text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-[14px]">
              <div>
                <label className="block font-semibold text-[var(--cpai-text)] mb-1">سرویس</label>
                <select
                  value={newProvider}
                  onChange={(e) => {
                    const p = e.target.value as InstructorProviderId;
                    setNewProvider(p);
                    const found = PROVIDER_OPTIONS.find((opt) => opt.id === p);
                    if (found) setNewUrl(found.defaultUrl);
                  }}
                  className="w-full px-3 py-2 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] text-[var(--cpai-text)]"
                >
                  {PROVIDER_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.labelFa}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[var(--cpai-text)] mb-1">
                  نام دلخواه اکانت (برای تشخیص سریع)
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="مثلاً: Claude ۳ (تست تمرین) یا Gmail شخصی"
                  className="w-full px-3 py-2 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] text-[var(--cpai-text)]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[var(--cpai-text)] mb-1">آدرس وب (URL)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] font-mono text-[13px] text-[var(--cpai-text)]"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 rounded-[10px] border border-[var(--cpai-border)] text-[var(--cpai-text)] text-[14px] font-medium cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-[10px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white text-[14px] font-semibold cursor-pointer"
              >
                ساخت سشن مجزا
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
