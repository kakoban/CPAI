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
      className="py-1.5 border-b border-[var(--cpai-border)] flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-4 gap-y-1.5 text-[13.5px]"
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0 leading-relaxed">
        <span className="text-[var(--cpai-muted)] shrink-0">
          {isFa ? 'مثال‌های شخصی‌سازی‌شده برای:' : 'Customized for:'}
        </span>
        <span className="font-medium text-[var(--cpai-text)]">{ctx.trackShortFa}</span>
        <span aria-hidden="true" className="text-[var(--cpai-border)]">/</span>
        <span className="font-medium text-[var(--cpai-text)]">{ctx.disciplineShortFa}</span>
        <span aria-hidden="true" className="text-[var(--cpai-border)]">/</span>
        <span className="font-semibold text-[var(--cpai-primary-strong)]">
          {isFa ? `رده: ${ctx.roleShortFa}` : ctx.roleShortFa}
        </span>
      </div>

      {onOpenDisciplineModal && (
        <button
          type="button"
          onClick={onOpenDisciplineModal}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--cpai-primary)] hover:text-[var(--cpai-primary-strong)] hover:underline transition-colors cursor-pointer shrink-0 bg-transparent border-0 p-0"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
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
    <div className="rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] shadow-[var(--cpai-shadow)] p-5 sm:p-6 space-y-4">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-[10px] bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary)] flex items-center justify-center shrink-0 mt-0.5">
          <Bot className="w-5 h-5" />
        </div>
        <div className="space-y-1 min-w-0">
          <div className="text-[18px] font-bold text-[var(--cpai-text)] leading-snug">
            {isFa ? `انجام همین کار با هوش مصنوعی: ${title}` : `Automate with AI: ${title}`}
          </div>
          <p className="text-[16px] text-[var(--cpai-muted)] leading-[1.9]">{description}</p>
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
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-[10px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white text-[13px] font-semibold transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isFa ? 'تست در سندباکس' : 'Test in Sandbox'}</span>
          </button>
        }
      />
    </div>
  );
};
