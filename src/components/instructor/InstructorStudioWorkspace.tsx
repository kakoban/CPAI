import React, { useEffect, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Cpu,
  Laptop,
  Layers,
  RefreshCw,
  Server,
  Sliders,
  Video,
  X
} from 'lucide-react';
import { Language } from '../../types/cpmai';
import {
  DEFAULT_RAM_GUARD_CONFIG,
  InstructorAiSession,
  InstructorRamGuardConfig,
  SESSIONS_STORAGE_KEY,
  SUSPEND_PREFS_STORAGE_KEY,
  buildDefaultInstructorSessions
} from '../../utils/instructorStudioEngine';
import {
  DEFAULT_SERVER_URL,
  DesktopAppInfo,
  getServerBaseUrl,
  isTauriApp,
  resetServerBaseUrl,
  setServerBaseUrl,
  tauriGetAppInfo,
  tauriHideAllSessionWebviews,
  tauriPingServerHealth
} from '../../utils/desktopBridge';
import { MultiAccountStage } from './MultiAccountStage';
import { ClassRecorderStudio } from './ClassRecorderStudio';

interface InstructorStudioWorkspaceProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  activeLessonTitle?: string;
  activeLessonPrompt?: string;
  isExternalOverlayOpen?: boolean;
  onOpenPopout: (url: string, label: string) => void;
}

type StudioTabId = 'multi_ai' | 'recorder' | 'desktop_settings';

export const InstructorStudioWorkspace: React.FC<InstructorStudioWorkspaceProps> = ({
  isOpen,
  onClose,
  lang,
  activeLessonTitle,
  activeLessonPrompt = '',
  isExternalOverlayOpen = false,
  onOpenPopout
}) => {
  const runningInTauri = isTauriApp();
  const [activeTab, setActiveTab] = useState<StudioTabId>('multi_ai');

  const [sessions, setSessions] = useState<InstructorAiSession[]>(() => {
    try {
      const saved = localStorage.getItem(SESSIONS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return buildDefaultInstructorSessions();
  });

  const [activeSessionId, setActiveSessionId] = useState<string>(() => sessions[0]?.id || 'claude_primary');

  const [ramGuard, setRamGuard] = useState<InstructorRamGuardConfig>(() => {
    try {
      const saved = localStorage.getItem(SUSPEND_PREFS_STORAGE_KEY);
      if (saved) return { ...DEFAULT_RAM_GUARD_CONFIG, ...JSON.parse(saved) };
    } catch {
      // ignore
    }
    return DEFAULT_RAM_GUARD_CONFIG;
  });

  const [serverUrlDraft, setServerUrlDraft] = useState<string>(() =>
    getServerBaseUrl() || DEFAULT_SERVER_URL
  );
  const [appInfo, setAppInfo] = useState<DesktopAppInfo | null>(null);
  const [pingResult, setPingResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [isPinging, setIsPinging] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // ignore
    }
  }, [sessions]);

  useEffect(() => {
    try {
      localStorage.setItem(SUSPEND_PREFS_STORAGE_KEY, JSON.stringify(ramGuard));
    } catch {
      // ignore
    }
  }, [ramGuard]);

  useEffect(() => {
    if (!isOpen) {
      if (runningInTauri) {
        tauriHideAllSessionWebviews().catch(() => {});
      }
      return;
    }
    if (activeTab !== 'multi_ai' && runningInTauri) {
      tauriHideAllSessionWebviews().catch(() => {});
    }
    if (runningInTauri && !appInfo) {
      tauriGetAppInfo()
        .then((info) => {
          if (info) setAppInfo(info);
        })
        .catch(() => {});
    }
  }, [isOpen, activeTab, runningInTauri, appInfo]);

  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onEsc, true);
    return () => window.removeEventListener('keydown', onEsc, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleTestServerConnection = async () => {
    setIsPinging(true);
    setPingResult(null);
    const saved = setServerBaseUrl(serverUrlDraft);
    setServerUrlDraft(saved);

    if (runningInTauri) {
      const res = await tauriPingServerHealth(saved).catch(() => null);
      setIsPinging(false);
      if (res?.ok) {
        setPingResult({ ok: true, msg: `اتصال برقرار است (HTTP ${res.status_code})` });
      } else {
        setPingResult({
          ok: false,
          msg: res?.error || `خطا در پاسخ سرور (${res?.status_code ?? 0})`
        });
      }
      return;
    }

    try {
      const resp = await fetch(`${saved}/api/health`);
      setIsPinging(false);
      setPingResult({
        ok: resp.ok,
        msg: resp.ok ? `اتصال مستقیم برقرار است (HTTP ${resp.status})` : `کد پاسخ: ${resp.status}`
      });
    } catch {
      setIsPinging(false);
      setPingResult({
        ok: true,
        msg: 'آدرس سرور ذخیره شد (تست مستقیم کراس‌دامین در برنامه دسکتاپ Tauri بدون محدودیت CORS انجام می‌شود).'
      });
    }
  };

  return (
    <div
      data-testid="instructor-studio-workspace"
      dir={lang === 'fa' ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[70] bg-[var(--cpai-bg)] text-[var(--cpai-text)] flex flex-col overflow-hidden"
    >
      {/* Top Studio Header */}
      <header className="shrink-0 px-4 sm:px-6 py-3 bg-[var(--cpai-surface)] border-b border-[var(--cpai-border)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-10 h-10 rounded-[12px] bg-[var(--cpai-primary)] text-white flex items-center justify-center shrink-0">
            <Laptop className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-[18px] font-bold text-[var(--cpai-text)]">
                اپلیکیشن و میز کار اختصاصی مدرس (OWJ Instructor Studio)
              </h2>
              <span className="px-2 py-0.5 rounded-md text-[12.5px] font-semibold bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary-strong)] border border-[var(--cpai-primary)]/30">
                {runningInTauri ? `Tauri v2 Native (${appInfo?.platform || 'desktop'})` : 'حالت پیش‌نمایش وب'}
              </span>
            </div>
            {activeLessonTitle && (
              <div className="text-[13px] text-[var(--cpai-muted)] truncate">
                درس فعال همگام: {activeLessonTitle}
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs + Close */}
        <div className="flex items-center gap-2 flex-wrap">
          {[
            { id: 'multi_ai', label: 'اکانت‌های هم‌زمان AI و گوگل', icon: Layers },
            { id: 'recorder', label: 'ضبط استودیویی کلاس', icon: Video },
            { id: 'desktop_settings', label: 'سرور، رم و نسخه نصبی .exe', icon: Sliders }
          ].map((tab) => {
            const TabIcon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as StudioTabId)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-[13.5px] font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--cpai-primary)] border-[var(--cpai-primary)] text-white'
                    : 'bg-[var(--cpai-bg)] border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)]'
                }`}
              >
                <TabIcon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-rose-400 hover:text-rose-600 text-[13.5px] font-semibold cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>بازگشت به کلاس (Esc)</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6">
        {activeTab === 'multi_ai' && (
          <div className="h-full min-h-[540px] flex flex-col">
            <MultiAccountStage
              lang={lang}
              sessions={sessions}
              activeSessionId={activeSessionId}
              ramGuard={ramGuard}
              activeLessonPrompt={activeLessonPrompt}
              isOverlayBlocking={isExternalOverlayOpen}
              onSelectSession={setActiveSessionId}
              onUpdateSessions={setSessions}
              onOpenPopout={onOpenPopout}
            />
          </div>
        )}

        {activeTab === 'recorder' && (
          <div className="max-w-6xl mx-auto">
            <ClassRecorderStudio lang={lang} />
          </div>
        )}

        {activeTab === 'desktop_settings' && (
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Live Server URL Configuration */}
            <div className="p-5 sm:p-6 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] space-y-4">
              <div className="flex items-center gap-2 text-[18px] font-bold text-[var(--cpai-text)]">
                <Server className="w-5 h-5 text-[var(--cpai-primary)] shrink-0" />
                <span>اتصال کلاینت دسکتاپ به سرور زنده</span>
              </div>
              <p className="text-[14.5px] text-[var(--cpai-muted)] leading-relaxed">
                در نسخه نصبی ویندوز/لینوکس، رابط برنامه از روی پروتکل <code dir="ltr">tauri://localhost</code> اجرا می‌شود؛ بنابراین تمام درخواست‌های{' '}
                <code dir="ltr">/api/*</code> به نشانی زنده زیر هدایت می‌شوند:
              </p>
              <div className="space-y-2">
                <input
                  type="text"
                  dir="ltr"
                  value={serverUrlDraft}
                  onChange={(e) => setServerUrlDraft(e.target.value)}
                  className="w-full px-3 py-2 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] font-mono text-[13.5px] text-[var(--cpai-text)]"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTestServerConnection}
                    disabled={isPinging}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[var(--cpai-primary)] text-white text-[13.5px] font-semibold cursor-pointer"
                  >
                    {isPinging ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Activity className="w-4 h-4" />}
                    <span>ذخیره و تست سلامت سرور</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const def = resetServerBaseUrl();
                      setServerUrlDraft(def);
                    }}
                    className="px-3 py-2 rounded-[10px] border border-[var(--cpai-border)] text-[13.5px] font-medium cursor-pointer"
                  >
                    بازنشانی پیش‌فرض
                  </button>
                </div>
                {pingResult && (
                  <div
                    className={`p-2.5 rounded-lg text-[13px] flex items-center gap-2 ${
                      pingResult.ok
                        ? 'bg-[var(--cpai-success-bg)] text-[var(--cpai-success-text)]'
                        : 'bg-[var(--cpai-error-bg)] text-[var(--cpai-error)]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{pingResult.msg}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Memory & Multi-WebView Guard Settings */}
            <div className="p-5 sm:p-6 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] space-y-4">
              <div className="flex items-center gap-2 text-[18px] font-bold text-[var(--cpai-text)]">
                <Cpu className="w-5 h-5 text-[var(--cpai-primary)] shrink-0" />
                <span>مدیریت رم و تعلیق خودکار WebViewها</span>
              </div>
              <div className="space-y-3 text-[14px]">
                <div>
                  <label className="block font-semibold text-[var(--cpai-text)] mb-1">
                    حداکثر تب‌های فعال هم‌زمان در پس‌زمینه: {ramGuard.maxBackgroundTabs}
                  </label>
                  <input
                    type="range"
                    min={2}
                    max={10}
                    value={ramGuard.maxBackgroundTabs}
                    onChange={(e) =>
                      setRamGuard((prev) => ({ ...prev, maxBackgroundTabs: Number(e.target.value) }))
                    }
                    className="w-full accent-[#0F7B6C]"
                  />
                </div>

                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={ramGuard.autoSuspendEnabled}
                    onChange={(e) =>
                      setRamGuard((prev) => ({ ...prev, autoSuspendEnabled: e.target.checked }))
                    }
                    className="accent-[#0F7B6C]"
                  />
                  <span className="font-semibold text-[var(--cpai-text)]">
                    تعلیق خودکار اکانت‌های بدون فعالیت بعد از:
                  </span>
                </label>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={3}
                    max={120}
                    disabled={!ramGuard.autoSuspendEnabled}
                    value={ramGuard.autoSuspendMinutes}
                    onChange={(e) =>
                      setRamGuard((prev) => ({
                        ...prev,
                        autoSuspendMinutes: Math.max(3, Number(e.target.value) || 15)
                      }))
                    }
                    className="w-24 px-3 py-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] font-mono"
                  />
                  <span className="text-[var(--cpai-muted)]">دقیقه</span>
                </div>
              </div>

              <div className="p-3 rounded-[10px] bg-[var(--cpai-bg)] border border-[var(--cpai-border)] text-[13px] text-[var(--cpai-muted)] leading-relaxed">
                <strong>ساخت فایل نصبی ویندوز (.exe / .msi):</strong> از مسیر GitHub Actions (<code dir="ltr">.github/workflows/build-tauri.yml</code>) فایل‌های نصبی کم‌حجم (~۴ تا ۵ مگابایت) به‌صورت خودکار در تب <strong>Releases</strong> تولید می‌شوند.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
