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
    'bg-[var(--ok-bg)] text-[var(--ok-ink)] border border-[var(--ok-border)]',
  oauth:
    'bg-[var(--cpai-surface-subtle)] text-[var(--cpai-muted)] border border-[var(--cpai-border)]',
  test_mode:
    'bg-[var(--warn-bg)] text-[var(--warn-ink)] border border-[var(--warn-border)]'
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
            <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--cpai-primary)]">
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
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[var(--cpai-radius)] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[14px] font-semibold text-[var(--cpai-primary)] transition-colors shrink-0 self-start cursor-pointer"
          >
            <ArrowRight aria-hidden="true" className="w-4 h-4" />
            <span>{isFa ? 'بازگشت به درس' : 'Back to lesson'}</span>
          </button>
        </div>

        {/* Single Clean Visual Connection Box (No CLI / No Terminal) */}
        <div className="p-5 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-[14px] font-bold text-[var(--cpai-text)]">
              مسیر اتصال در Claude.ai و نسخه دسکتاپ (بدون نیاز به نصب یا کامند پرومپت):
            </div>
            <p className="text-[13px] leading-relaxed text-[var(--cpai-muted)]">
              در پلن رایگان کلود امکان ۱ کانکتور فعال هم‌زمان و جایگزینی آزاد آن برای تست همه ابزارها، و در پلن Pro اتصال هم‌زمان نامحدود وجود دارد.
            </p>
          </div>

          <div
            dir="ltr"
            className="flex flex-wrap items-center gap-1.5 text-[13px] font-mono font-semibold text-[var(--cpai-text)] shrink-0"
          >
            <span className="px-2.5 py-1 rounded-lg bg-[var(--cpai-surface)] border border-[var(--cpai-border)]">
              Settings
            </span>
            <span aria-hidden="true" className="text-[var(--cpai-muted)]">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-[var(--cpai-surface)] border border-[var(--cpai-border)]">
              Connectors
            </span>
            <span aria-hidden="true" className="text-[var(--cpai-muted)]">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary-strong)] border border-[var(--cpai-primary)]/30">
              Add custom connector
            </span>
          </div>
        </div>
      </header>

      {/* Filter Pills + Live Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface)] border border-[var(--cpai-border)]">
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_OPTIONS.map((opt) => {
            const active = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setActiveFilter(opt.id)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[var(--cpai-primary)] text-white border-[var(--cpai-primary)]'
                    : 'bg-[var(--cpai-surface-subtle)] text-[var(--cpai-muted)] border-[var(--cpai-border)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)]'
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
            className="w-full pr-9 pl-3 py-2 text-[13px] rounded-full border border-[var(--cpai-border)] bg-[var(--cpai-bg)] text-[var(--cpai-text)] focus:outline-hidden focus:ring-2 focus:ring-[var(--cpai-primary)]"
          />
        </div>
      </div>

      {/* Cards Grid */}
      {filteredServers.length === 0 ? (
        <div className="p-8 rounded-[var(--cpai-radius)] border border-dashed border-[var(--cpai-border)] text-center text-[15px] text-[var(--cpai-muted)]">
          هیچ سروری با عبارت جستجو یا فیلتر انتخابی پیدا نشد.
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {filteredServers.map((srv) => {
            const activeTabIdx = activePromptTabs[srv.id] ?? 0;
            const activePrompt = srv.prompts[activeTabIdx] || srv.prompts[0];
            const promptCopyKey = `mcp_toolbox_prompt_${srv.id}_${activePrompt?.id || '0'}`;

            return (
              <section
                key={srv.id}
                data-testid={`remote-mcp-card-${srv.id}`}
                className={`rounded-[var(--cpai-radius)] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] p-5 sm:p-6 space-y-5 shadow-[var(--cpai-shadow)] flex flex-col justify-between ${
                  srv.featured ? 'xl:col-span-2' : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-[10px] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] flex items-center justify-center text-xl shrink-0">
                        {srv.icon}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-[18px] font-bold text-[var(--cpai-text)] leading-snug whitespace-normal break-words">
                          {srv.titleFa}
                        </h4>
                        <p className="text-[14px] text-[var(--cpai-muted)]">{srv.subtitleFa}</p>
                      </div>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-[13px] font-semibold shrink-0 ${
                        AUTH_BADGE_CLASSES[srv.authType]
                      }`}
                    >
                      {srv.authBadgeFa}
                    </span>
                  </div>

                  {/* Use-case callout */}
                  <div className="p-4 rounded-[10px] bg-[var(--cpai-surface-subtle)] border-r-2 border-[var(--cpai-primary)] text-[15px] text-[var(--cpai-text)] leading-[1.85] text-start">
                    <strong className="font-bold">کاربرد اصلی: </strong>
                    <RichInlineText text={srv.whyFa} />
                  </div>

                  {/* Remote URL Rows */}
                  <div className="space-y-2.5">
                    {srv.urls.map((entry, idx) => {
                      const urlCopyId = `mcp_toolbox_url_${srv.id}_${idx}`;
                      const isUrlCopied = copiedId === urlCopyId;
                      return (
                        <div key={entry.url} className="space-y-1">
                          <span className="block text-[13px] font-semibold text-[var(--cpai-muted)]">
                            {entry.label}
                          </span>
                          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-[10px] bg-[#0c131a] border border-[var(--cpai-border)]">
                            <code
                              dir="ltr"
                              className="allow-copy select-all text-[13px] font-mono text-[#7ee7fa] overflow-x-auto whitespace-nowrap flex-1 text-left"
                            >
                              {entry.url}
                            </code>
                            <button
                              type="button"
                              onClick={() => copyToClipboard(entry.url, urlCopyId)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[13px] font-semibold border transition-colors cursor-pointer shrink-0 ${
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
                                    : 'border-white/30 bg-black/30 text-white'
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
                  <div className="rounded-[var(--cpai-radius)] border border-[var(--cpai-border)] bg-[var(--cpai-surface-subtle)] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--cpai-primary)]">
                        <Sparkles className="w-4 h-4" />
                        <span>
                          {srv.prompts.length > 1
                            ? `پرامپت‌های تمرینی ${srv.name} (${srv.prompts.length} سناریو)`
                            : 'پرامپت تمرینی آماده اجرا'}
                        </span>
                      </span>

                      <div className="flex items-center gap-2">
                        {onLoadToSandbox && (
                          <button
                            type="button"
                            onClick={() => onLoadToSandbox(activePrompt.promptFa)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-[13px] font-semibold bg-[var(--cpai-surface)] border border-[var(--cpai-border)] hover:border-[var(--cpai-primary)] text-[var(--cpai-primary)] transition-colors cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span>ارسال به سندباکس</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => copyToClipboard(activePrompt.promptFa, promptCopyKey)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-[13px] font-semibold border transition-colors cursor-pointer ${
                            copiedId === promptCopyKey
                              ? 'border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ok-ink)]'
                              : 'bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white border-[var(--cpai-primary)]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[4px] border ${
                              copiedId === promptCopyKey
                                ? 'border-[var(--ok-ink)] bg-[var(--ok-ink)] text-white'
                                : 'border-white/35 bg-white/15 text-white'
                            }`}
                          >
                            {copiedId === promptCopyKey ? <Check className="w-2.5 h-2.5 stroke-[2.75]" /> : <Copy className="w-2.5 h-2.5" />}
                          </span>
                          <span>{copiedId === promptCopyKey ? 'کپی شد' : 'کپی پرامپت'}</span>
                        </button>
                      </div>
                    </div>

                    {srv.prompts.length > 1 && (
                      <div className="flex flex-wrap gap-2">
                        {srv.prompts.map((variant, vIdx) => {
                          const isTabActive = vIdx === activeTabIdx;
                          return (
                            <button
                              key={variant.id}
                              type="button"
                              onClick={() =>
                                setActivePromptTabs((prev) => ({ ...prev, [srv.id]: vIdx }))
                              }
                              className={`px-3 py-1.5 rounded-[10px] text-[13px] font-semibold border transition-colors cursor-pointer ${
                                isTabActive
                                  ? 'bg-[var(--cpai-primary)] text-white border-[var(--cpai-primary)]'
                                  : 'bg-[var(--cpai-surface)] text-[var(--cpai-muted)] border-[var(--cpai-border)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-text)]'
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
                      className="allow-copy select-text p-4 rounded-[10px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] text-[15px] text-[var(--cpai-text)] whitespace-pre-wrap leading-[1.85] font-sans text-start"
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
