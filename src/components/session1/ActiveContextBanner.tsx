import React from 'react';
import { Bot, Play, SlidersHorizontal } from 'lucide-react';
import { Language } from '../../types/cpmai';
import { CopyableCodeBox } from '../learning/RichTextAndCode';
import { WorkspaceContextAdaptation } from '../../utils/workspaceContextAdaptation';

interface ActiveContextBannerProps {
  lang: Language;
  ctx: WorkspaceContextAdaptation;
  onOpenDisciplineModal?: () => void;
}

/**
 * Compact header bar inside Session 1 / Session 2 modules displaying the active
 * Company/Track, Discipline, and Organizational Role driving all live examples.
 */
export const ActiveContextBanner: React.FC<ActiveContextBannerProps> = ({
  lang,
  ctx,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  return (
    <div
      data-testid="active-context-customization-banner"
      data-presentation-hide="true"
      className="rounded-xl border border-[#1f5163]/25 dark:border-[#6fb3c6]/25 bg-[#1f5163]/[0.05] dark:bg-[#6fb3c6]/[0.07] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
    >
      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
        <span className="font-bold text-[#1f5163] dark:text-[#6fb3c6] shrink-0">
          {isFa ? 'مثال‌های شخصی‌سازی‌شده برای:' : 'Customized for:'}
        </span>
        <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#131c24] border border-[var(--cpai-border)] font-semibold text-[var(--cpai-text)]">
          {ctx.trackShortFa}
        </span>
        <span className="text-[var(--cpai-muted)]">/</span>
        <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#131c24] border border-[var(--cpai-border)] font-semibold text-[var(--cpai-text)]">
          {ctx.disciplineShortFa}
        </span>
        <span className="text-[var(--cpai-muted)]">/</span>
        <span className="px-2 py-0.5 rounded-md bg-[#1f5163]/10 dark:bg-[#6fb3c6]/15 border border-[#1f5163]/30 dark:border-[#6fb3c6]/30 font-bold text-[#1f5163] dark:text-[#6fb3c6]">
          {isFa ? `رده: ${ctx.roleShortFa}` : ctx.roleShortFa}
        </span>
      </div>

      {onOpenDisciplineModal && (
        <button
          type="button"
          onClick={onOpenDisciplineModal}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#1f5163]/35 dark:border-[#6fb3c6]/35 bg-white dark:bg-[#131c24] hover:border-[#1f5163] text-[11px] font-bold text-[#1f5163] dark:text-[#6fb3c6] transition-colors cursor-pointer shrink-0"
        >
          <SlidersHorizontal className="w-3 h-3 shrink-0" />
          <span>{isFa ? 'تغییر شرکت / دیسیپلین / رده' : 'Change Context'}</span>
        </button>
      )}
    </div>
  );
};

interface AiPromptActionCardProps {
  lang: Language;
  title: string;
  description: string;
  prompt: string;
  badge?: string;
  onLoadToSandbox: (prompt: string) => void;
}

/**
 * End-of-topic AI workflow card showing how to execute the normal/manual
 * spreadsheet, script, or Workspace task using an LLM with a tailored prompt.
 */
export const AiPromptActionCard: React.FC<AiPromptActionCardProps> = ({
  lang,
  title,
  description,
  prompt,
  badge = 'AI Workflow',
  onLoadToSandbox
}) => {
  const isFa = lang === 'fa';
  return (
    <div className="rounded-[var(--cpai-radius)] border border-indigo-500/30 bg-indigo-500/[0.04] dark:bg-indigo-950/20 p-4 space-y-3">
      <div className="flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5">
          <Bot className="w-4 h-4" />
        </div>
        <div className="space-y-1 min-w-0">
          <div className="text-xs sm:text-sm font-extrabold text-indigo-800 dark:text-indigo-300">
            {isFa ? `انجام همین کار با هوش مصنوعی: ${title}` : `Automate with AI: ${title}`}
          </div>
          <p className="text-xs text-[var(--cpai-muted)] leading-relaxed">{description}</p>
        </div>
      </div>

      <CopyableCodeBox
        code={prompt}
        title={title}
        badge={badge}
        variant="prompt"
        dir="rtl"
        lang={lang}
        copyLabel={isFa ? 'کپی پرامپت' : 'Copy Prompt'}
        extraActions={
          <button
            type="button"
            onClick={() => onLoadToSandbox(prompt)}
            className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-lg border border-indigo-500/40 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isFa ? 'تست در سندباکس' : 'Test in Sandbox'}</span>
          </button>
        }
      />
    </div>
  );
};
