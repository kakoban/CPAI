import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Cloud,
  Copy,
  Play,
  Search,
  Sparkles
} from 'lucide-react';
import { Language } from '../../types/cpmai';
import {
  REMOTE_MCP_SERVERS,
  RemoteMcpCategory,
  RemoteMcpServerCard
} from '../../data/mcp_masterclass_curriculum';
import { CopyableCodeChip, RichInlineText } from '../learning/RichTextAndCode';

interface RemoteMcpToolboxPanelProps {
  lang: Language;
  copyToClipboard: (text: string, id: string) => void;
  copiedId: string | null;
  onLoadToSandbox?: (promptText: string) => void;
  onBackToLesson: () => void;
}

const FILTER_OPTIONS: Array<{ id: 'all' | RemoteMcpCategory; labelFa: string; labelEn: string }> = [
  { id: 'all', labelFa: `همه سرورها (${REMOTE_MCP_SERVERS.length})`, labelEn: `All (${REMOTE_MCP_SERVERS.length})` },
  { id: 'instant', labelFa: '⚡ بدون لاگین (فوری)', labelEn: 'Instant (No Login)' },
  { id: 'design', labelFa: '🎨 طراحی و گرافیک', labelEn: 'Design & Slides' },
  { id: 'dev', labelFa: '💻 کدنویسی و دیتابیس', labelEn: 'Code & Database' },
  { id: 'ops', labelFa: '📊 مدیریت پروژه و داده', labelEn: 'Ops & Data' }
];

const AUTH_BADGE_CLASSES: Record<RemoteMcpServerCard['authType'], string> = {
  free_no_login:
    'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30',
  oauth:
    'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border border-cyan-500/30',
  test_mode:
    'bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30'
};

export const RemoteMcpToolboxPanel: React.FC<RemoteMcpToolboxPanelProps> = ({
  lang,
  copyToClipboard,
  copiedId,
  onLoadToSandbox,
  onBackToLesson
}) => {
  const isFa = lang === 'fa';
  const [activeFilter, setActiveFilter] = useState<'all' | RemoteMcpCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePromptTabs, setActivePromptTabs] = useState<Record<string, number>>({
    canva: 0
  });

  const filteredServers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REMOTE_MCP_SERVERS.filter((srv) => {
      const matchCat = activeFilter === 'all' || srv.categories.includes(activeFilter);
      if (!matchCat) return false;
      if (!q) return true;
      const hay = [
        srv.name,
        srv.titleFa,
        srv.subtitleFa,
        srv.authBadgeFa,
        srv.whyFa,
        ...srv.urls.map((u) => `${u.label} ${u.url}`),
        ...srv.prompts.map((p) => `${p.tabLabelFa} ${p.promptFa}`)
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [activeFilter, searchQuery]);

  return (
    <article className="space-y-6" data-testid="remote-mcp-toolbox-view">
      {/* Calm Header + UI-only No-CLI Connection Strip */}
      <header className="space-y-4 pb-5 border-b border-[var(--cpai-border)]">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 dark:text-cyan-300">
              <Cloud aria-hidden="true" className="w-4 h-4" />
              <span>
                {isFa
                  ? 'جعبه ابزار کاربردی · اتصال مستقیم ابری بدون نیاز به کامند پرومپت'
                  : 'Cloud Remote MCP Toolbox · Zero Terminal Setup'}
              </span>
            </div>
            <h3 className="cpai-lesson-title">
              {isFa
                ? 'راهنمای اتصال و اجرای Remote MCP Serverها در کلود'
                : 'Connecting & Running Remote MCP Servers in Claude'}
            </h3>
            <p className="cpai-lesson-lead">
              {isFa
                ? 'کافی است آدرس (URL) هر سرور را کپی کرده و در بخش Connectors کلود اضافه کنید، سپس پرامپت تمرینی آن را اجرا نمایید تا کلود مستقیم به ابزار متصل شود.'
                : 'Copy any Remote URL into Claude Connectors UI and run its starter prompt directly.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToLesson}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[var(--cpai-radius)] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-sm font-medium text-[var(--cpai-text)] transition-colors shrink-0 self-start cursor-pointer"
          >
            <ArrowRight aria-hidden="true" className="w-4 h-4" />
            <span>{isFa ? 'بازگشت به درس' : 'Back to lesson'}</span>
          </button>
        </div>

        {/* Single Clean Visual Connection Box (No CLI / No Terminal) */}
        <div className="p-4 rounded-2xl bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-extrabold text-[var(--cpai-text)]">
              مسیر اتصال در Claude.ai و نسخه دسکتاپ (بدون نیاز به نصب یا کامند پرومپت):
            </div>
            <p className="text-[11px] text-[var(--cpai-muted)]">
              در پلن رایگان کلود امکان ۱ کانکتور فعال هم‌زمان و جایگزینی آزاد آن برای تست همه ابزارها، و در پلن Pro اتصال هم‌زمان نامحدود وجود دارد.
            </p>
          </div>

          <div
            dir="ltr"
            className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono font-bold text-[var(--cpai-text)] shrink-0"
          >
            <span className="px-2.5 py-1 rounded-lg bg-[var(--cpai-surface)] border border-[var(--cpai-border)]">
              Settings
            </span>
            <span aria-hidden="true" className="text-[var(--cpai-muted)]">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-[var(--cpai-surface)] border border-[var(--cpai-border)]">
              Connectors
            </span>
            <span aria-hidden="true" className="text-[var(--cpai-muted)]">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary-strong)] border border-[var(--cpai-primary)]">
              Add custom connector
            </span>
          </div>
        </div>
      </header>

      {/* Filter Pills + Live Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--cpai-surface)] border border-[var(--cpai-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_OPTIONS.map((opt) => {
            const active = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setActiveFilter(opt.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[var(--cpai-text)] text-[var(--cpai-bg)] border-[var(--cpai-text)]'
                    : 'bg-[var(--cpai-bg)] text-[var(--cpai-muted)] border-[var(--cpai-border)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary-strong)]'
                }`}
              >
                {isFa ? opt.labelFa : opt.labelEn}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search aria-hidden="true" className="w-4 h-4 text-[var(--cpai-muted)] absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو (مثلاً Canva، دیتابیس، رایگان...)"
            className="w-full pr-9 pl-3 py-2 text-xs rounded-full border border-[var(--cpai-border)] bg-[var(--cpai-bg)] text-[var(--cpai-text)] focus:outline-hidden focus:ring-2 focus:ring-[var(--cpai-primary)]"
          />
        </div>
      </div>

      {/* Cards Grid */}
      {filteredServers.length === 0 ? (
        <div className="p-8 rounded-2xl border border-dashed border-[var(--cpai-border)] text-center text-sm text-[var(--cpai-muted)]">
          هیچ سروری با عبارت جستجو یا فیلتر انتخابی پیدا نشد.
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {filteredServers.map((srv) => {
            const activeTabIdx = activePromptTabs[srv.id] ?? 0;
            const activePrompt = srv.prompts[activeTabIdx] || srv.prompts[0];
            const promptCopyKey = `mcp_toolbox_prompt_${srv.id}_${activePrompt?.id || '0'}`;

            return (
              <section
                key={srv.id}
                data-testid={`remote-mcp-card-${srv.id}`}
                className={`rounded-2xl border bg-[var(--cpai-surface)] p-5 space-y-4 shadow-2xs flex flex-col justify-between ${
                  srv.featured
                    ? 'xl:col-span-2 border-amber-500/50 border-t-4 border-t-amber-500'
                    : srv.authType === 'free_no_login'
                      ? 'border-[var(--cpai-border)] border-t-4 border-t-emerald-500'
                      : 'border-[var(--cpai-border)] border-t-4 border-t-cyan-600'
                }`}
              >
                <div className="space-y-3.5">
                  {/* Card Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] flex items-center justify-center text-xl shrink-0">
                        {srv.icon}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-base font-black text-[var(--cpai-text)] truncate">
                          {srv.titleFa}
                        </h4>
                        <p className="text-xs text-[var(--cpai-muted)]">{srv.subtitleFa}</p>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                        AUTH_BADGE_CLASSES[srv.authType]
                      }`}
                    >
                      {srv.authBadgeFa}
                    </span>
                  </div>

                  {/* Use-case callout */}
                  <div className="p-3 rounded-xl bg-[var(--cpai-bg)] border-r-3 border-[var(--cpai-primary)] text-xs text-[var(--cpai-muted)] leading-relaxed">
                    <strong className="text-[var(--cpai-text)]">کاربرد اصلی: </strong>
                    <RichInlineText text={srv.whyFa} />
                  </div>

                  {/* Remote URL Rows */}
                  <div className="space-y-2">
                    {srv.urls.map((entry, idx) => {
                      const urlCopyId = `mcp_toolbox_url_${srv.id}_${idx}`;
                      const isUrlCopied = copiedId === urlCopyId;
                      return (
                        <div key={entry.url} className="space-y-1">
                          <span className="block text-[11px] font-bold text-[var(--cpai-muted)]">
                            {entry.label}
                          </span>
                          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#0c131a] border border-[var(--cpai-border)]">
                            <code
                              dir="ltr"
                              className="allow-copy select-all text-xs font-mono text-[#7ee7fa] overflow-x-auto whitespace-nowrap flex-1 text-left"
                            >
                              {entry.url}
                            </code>
                            <button
                              type="button"
                              onClick={() => copyToClipboard(entry.url, urlCopyId)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer shrink-0 ${
                                isUrlCopied
                                  ? 'border-emerald-500/70 bg-emerald-500/15 text-emerald-300'
                                  : 'border-white/15 bg-white/10 hover:bg-white/20 text-white'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[4px] border ${
                                  isUrlCopied
                                    ? 'border-emerald-500 bg-emerald-500 text-white'
                                    : 'border-white/30 bg-black/30 text-cyan-300'
                                }`}
                              >
                                {isUrlCopied ? <Check className="w-2.5 h-2.5 stroke-[2.75]" /> : <Copy className="w-2.5 h-2.5" />}
                              </span>
                              <span>{isUrlCopied ? 'کپی شد' : 'کپی لینک'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Practice Prompt Box */}
                {activePrompt && (
                  <div className="rounded-xl border border-amber-500/35 bg-amber-500/[0.06] dark:bg-amber-500/[0.08] p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-700 dark:text-amber-300">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>
                          {srv.prompts.length > 1
                            ? `پرامپت‌های تمرینی ${srv.name} (${srv.prompts.length} سناریو)`
                            : 'پرامپت تمرینی آماده اجرا'}
                        </span>
                      </span>

                      <div className="flex items-center gap-1.5">
                        {onLoadToSandbox && (
                          <button
                            type="button"
                            onClick={() => onLoadToSandbox(activePrompt.promptFa)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[var(--cpai-surface)] border border-[var(--cpai-border)] hover:border-[var(--cpai-primary)] text-[var(--cpai-text)] transition-colors cursor-pointer"
                          >
                            <Play className="w-3 h-3" />
                            <span>ارسال به سندباکس</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => copyToClipboard(activePrompt.promptFa, promptCopyKey)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                            copiedId === promptCopyKey
                              ? 'border-emerald-500/70 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : 'bg-amber-500/15 hover:bg-amber-500 hover:text-white text-amber-800 dark:text-amber-200 border-amber-500/30'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[4px] border ${
                              copiedId === promptCopyKey
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-amber-600/40 bg-white/50 dark:bg-black/20'
                            }`}
                          >
                            {copiedId === promptCopyKey ? <Check className="w-2.5 h-2.5 stroke-[2.75]" /> : <Copy className="w-2.5 h-2.5" />}
                          </span>
                          <span>{copiedId === promptCopyKey ? 'کپی شد' : 'کپی پرامپت'}</span>
                        </button>
                      </div>
                    </div>

                    {srv.prompts.length > 1 && (
                      <div className="flex flex-wrap gap-1.5">
                        {srv.prompts.map((variant, vIdx) => {
                          const isTabActive = vIdx === activeTabIdx;
                          return (
                            <button
                              key={variant.id}
                              type="button"
                              onClick={() =>
                                setActivePromptTabs((prev) => ({ ...prev, [srv.id]: vIdx }))
                              }
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                                isTabActive
                                  ? 'bg-amber-600 text-white border-amber-600'
                                  : 'bg-[var(--cpai-surface)] text-[var(--cpai-muted)] border-amber-500/25 hover:text-[var(--cpai-text)]'
                              }`}
                            >
                              {variant.tabLabelFa}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <pre
                      dir="rtl"
                      className="allow-copy select-text p-3 rounded-lg bg-[var(--cpai-surface)] border border-amber-500/25 text-xs text-[var(--cpai-text)] whitespace-pre-wrap leading-relaxed font-sans text-right"
                    >
                      {activePrompt.promptFa}
                    </pre>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </article>
  );
};
