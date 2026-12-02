import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Columns2, Layers } from 'lucide-react';
import { Language } from '../../types/cpmai';
import {
  clampStepIndex,
  formatStepNumber,
  getStepBoundaryState,
  markStepVisited
} from '../../utils/focusedLessonEngine';
import { FocusedLessonLayout, FocusedStepItem, FocusedViewTab } from './FocusedLessonLayout';
import { FocusedLessonFooter } from './FocusedLessonFooter';
import { LessonTakeawayCallout } from './LessonTakeawayCallout';

export interface FocusedModuleDeckStep extends FocusedStepItem {
  takeaway?: React.ReactNode;
  takeawayLabelFa?: string;
  takeawayLabelEn?: string;
  content: React.ReactNode;
}

interface FocusedModuleDeckProps {
  lang: Language;
  moduleCode?: string;
  moduleTitle: string;
  moduleSubtitle?: string;
  steps: FocusedModuleDeckStep[];
  sidebarTitleFa?: string;
  sidebarTitleEn?: string;
  stepUnitFa?: string;
  stepUnitEn?: string;
  headerAction?: React.ReactNode;
  views?: FocusedViewTab[];
  activeViewId?: string;
  onSelectView?: (viewId: string) => void;
  isStepListVisible?: boolean;
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  finalStepCta?: {
    label: string;
    onClick: () => void;
    testId?: string;
  };
  renderStepHeader?: boolean;
  onStepChange?: (index: number) => void;
  testId?: string;
}

/**
 * Reusable focused module shell for curriculum modules:
 * - Default continuous mode renders all module steps inside a single internal scroll container
 *   with live scroll-spy keeping the pinned step header & sidebar synchronized.
 * - Optional single-step toggle focuses one step at a time.
 */
export const FocusedModuleDeck: React.FC<FocusedModuleDeckProps> = ({
  lang,
  moduleCode,
  moduleTitle,
  moduleSubtitle,
  steps,
  sidebarTitleFa,
  sidebarTitleEn,
  stepUnitFa = 'گام',
  stepUnitEn = 'steps',
  headerAction,
  views,
  activeViewId,
  onSelectView,
  isStepListVisible = true,
  secondaryAction,
  finalStepCta,
  renderStepHeader = true,
  onStepChange,
  testId
}) => {
  const isFa = lang === 'fa';
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [visitedStepIndices, setVisitedStepIndices] = useState<Set<number>>(() => new Set([0]));
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);
  const [readingMode, setReadingMode] = useState<'continuous' | 'single'>('continuous');

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const stepSectionRefs = useRef<Array<HTMLElement | null>>([]);
  const ignoreScrollSpyUntilRef = useRef<number>(0);

  // Safely clamp index if step list length changes (e.g. track switch)
  useEffect(() => {
    setActiveStepIndex((prev) => clampStepIndex(prev, steps.length));
  }, [steps.length]);

  const boundary = getStepBoundaryState(activeStepIndex, steps.length);
  const currentStep = steps[boundary.currentIndex];
  const isContinuous = readingMode === 'continuous' && steps.length > 1;

  const scrollToStepSection = useCallback((idx: number) => {
    const container = scrollContainerRef.current;
    const sectionEl = stepSectionRefs.current[idx];
    if (!container || !sectionEl) return;

    ignoreScrollSpyUntilRef.current = Date.now() + 550;
    const containerRect = container.getBoundingClientRect();
    const elRect = sectionEl.getBoundingClientRect();
    const targetTop = Math.max(0, elRect.top - containerRect.top + container.scrollTop - 8);
    container.scrollTo({ top: targetTop, behavior: 'smooth' });
  }, []);

  // Scroll-spy keeps active step sidebar & pinned step banner synced while reviewing the whole module
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !isContinuous) return;

    const handleScroll = () => {
      if (Date.now() < ignoreScrollSpyUntilRef.current) return;

      const containerRect = container.getBoundingClientRect();
      const nearBottom =
        container.scrollTop + container.clientHeight >= container.scrollHeight - 28;

      let detectedIdx = 0;
      if (nearBottom) {
        detectedIdx = Math.max(0, steps.length - 1);
      } else {
        const thresholdY = containerRect.top + Math.min(165, Math.round(container.clientHeight * 0.28));
        for (let i = 0; i < steps.length; i++) {
          const el = stepSectionRefs.current[i];
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= thresholdY) {
            detectedIdx = i;
          } else {
            break;
          }
        }
      }

      setActiveStepIndex((prev) => {
        if (prev === detectedIdx) return prev;
        setVisitedStepIndices((vPrev) => markStepVisited(vPrev, detectedIdx));
        onStepChange?.(detectedIdx);
        return detectedIdx;
      });
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [isContinuous, steps.length, onStepChange]);

  const handleSelectStep = (index: number) => {
    const nextIdx = clampStepIndex(index, steps.length);
    setActiveStepIndex(nextIdx);
    setVisitedStepIndices((prev) => markStepVisited(prev, nextIdx));
    onStepChange?.(nextIdx);

    if (isContinuous) {
      scrollToStepSection(nextIdx);
    }
  };

  const readingModeToggleNode =
    steps.length > 1 ? (
      <div className="inline-flex items-center p-0.5 rounded-lg bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] shrink-0">
        <button
          type="button"
          onClick={() => setReadingMode('continuous')}
          data-testid="module-mode-continuous"
          title={isFa ? 'مرور پیوسته تمام گام‌های ماژول با اسکرول' : 'Continuous scroll across all steps'}
          className={`px-2 py-1 rounded-md text-[10.5px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
            readingMode === 'continuous'
              ? 'bg-[var(--cpai-surface)] text-[var(--cpai-primary-strong)] shadow-2xs border border-[var(--cpai-border)]'
              : 'text-[var(--cpai-muted)] hover:text-[var(--cpai-text)]'
          }`}
        >
          <Layers className="w-3 h-3 shrink-0" />
          <span>{isFa ? 'کل ماژول' : 'All Steps'}</span>
        </button>
        <button
          type="button"
          onClick={() => setReadingMode('single')}
          data-testid="module-mode-single"
          title={isFa ? 'تمرکز تک‌گام' : 'Single step focus'}
          className={`px-2 py-1 rounded-md text-[10.5px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
            readingMode === 'single'
              ? 'bg-[var(--cpai-surface)] text-[var(--cpai-primary-strong)] shadow-2xs border border-[var(--cpai-border)]'
              : 'text-[var(--cpai-muted)] hover:text-[var(--cpai-text)]'
          }`}
        >
          <Columns2 className="w-3 h-3 shrink-0" />
          <span>{isFa ? 'تک‌گام' : 'Step Focus'}</span>
        </button>
      </div>
    ) : null;

  const combinedHeaderAction = (
    <div className="flex items-center gap-1.5 flex-wrap">
      {readingModeToggleNode}
      {headerAction}
    </div>
  );

  const pinnedStepHeaderNode =
    renderStepHeader && currentStep ? (
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="min-w-0 space-y-0.5 flex-1">
          <div className="flex items-center gap-2 text-[11px] text-[var(--cpai-muted)] flex-wrap tabular-nums">
            <span className="font-bold text-[var(--cpai-primary-strong)] px-2 py-0.5 rounded-md bg-[var(--cpai-primary-soft)]">
              {isFa
                ? `${stepUnitFa} ${formatStepNumber(boundary.stepNumber, 'fa')} از ${formatStepNumber(boundary.totalSteps, 'fa')}`
                : `Step ${boundary.stepNumber} of ${boundary.totalSteps}`}
            </span>
            {currentStep.category && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate">{currentStep.category}</span>
              </>
            )}
          </div>
          <h3 className="text-sm sm:text-[17px] font-bold text-[var(--cpai-text)] leading-snug truncate">
            {currentStep.title}
          </h3>
        </div>
        {currentStep.subtitle && (
          <p className="hidden xl:block text-xs text-[var(--cpai-muted)] max-w-md truncate">
            {currentStep.subtitle}
          </p>
        )}
      </div>
    ) : undefined;

  const pinnedFooterNode =
    steps.length > 0 ? (
      <FocusedLessonFooter
        lang={lang}
        boundary={boundary}
        onPrev={() => handleSelectStep(boundary.currentIndex - 1)}
        onNext={() => handleSelectStep(boundary.currentIndex + 1)}
        secondaryAction={secondaryAction}
        finalStepCta={finalStepCta}
        stepUnitFa={stepUnitFa}
        stepUnitEn={stepUnitEn === 'steps' ? 'Step' : stepUnitEn}
        compact
      />
    ) : undefined;

  return (
    <div data-testid={testId} className="h-full min-h-0 flex flex-col flex-1">
      <FocusedLessonLayout
        lang={lang}
        moduleCode={moduleCode}
        moduleTitle={moduleTitle}
        moduleSubtitle={moduleSubtitle}
        steps={steps}
        activeStepIndex={boundary.currentIndex}
        visitedStepIndices={visitedStepIndices}
        onSelectStep={handleSelectStep}
        views={views}
        activeViewId={activeViewId}
        onSelectView={onSelectView}
        isStepListVisible={isStepListVisible}
        isMobileDrawerOpen={isMobileDrawerOpen}
        onToggleMobileDrawer={setIsMobileDrawerOpen}
        sidebarTitleFa={sidebarTitleFa}
        sidebarTitleEn={sidebarTitleEn}
        stepUnitFa={stepUnitFa}
        stepUnitEn={stepUnitEn}
        headerAction={combinedHeaderAction}
        pinnedStepHeader={pinnedStepHeaderNode}
        pinnedCardFooter={pinnedFooterNode}
        preserveScrollOnStepChange={isContinuous}
        onContentScrollContainer={(el) => {
          scrollContainerRef.current = el;
        }}
      >
        {steps.length === 0 ? (
          <p className="text-sm text-[var(--cpai-muted)] py-8 text-center">
            {isFa ? 'محتوایی برای این بخش یافت نشد.' : 'No content available for this section.'}
          </p>
        ) : isContinuous ? (
          <div className="space-y-8 pb-4">
            {steps.map((step, idx) => (
              <section
                key={step.id}
                data-step-index={idx}
                data-module-topic="true"
                ref={(el) => {
                  stepSectionRefs.current[idx] = el;
                }}
                className={
                  idx > 0
                    ? 'pt-5 border-t-2 border-dashed border-[var(--cpai-border)] space-y-5'
                    : 'space-y-4'
                }
              >
                {idx > 0 && renderStepHeader && (
                  <div className="flex items-center gap-2 flex-wrap text-xs">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary-strong)] font-bold tabular-nums">
                      <span>
                        {isFa
                          ? `${stepUnitFa} ${formatStepNumber(idx + 1, 'fa')} از ${formatStepNumber(steps.length, 'fa')}`
                          : `Step ${idx + 1} of ${steps.length}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{step.title}</span>
                    </span>
                  </div>
                )}

                <div className="space-y-5">{step.content}</div>

                {step.takeaway && (
                  <LessonTakeawayCallout
                    lang={lang}
                    labelFa={step.takeawayLabelFa}
                    labelEn={step.takeawayLabelEn}
                    text={step.takeaway}
                  />
                )}
              </section>
            ))}
          </div>
        ) : currentStep ? (
          <article className="space-y-6 pb-2">
            {renderStepHeader && currentStep.subtitle && (
              <p className="text-sm text-[var(--cpai-muted)] leading-relaxed border-b border-[var(--cpai-border)] pb-3">
                {currentStep.subtitle}
              </p>
            )}
            <div className="space-y-5">{currentStep.content}</div>
            {currentStep.takeaway && (
              <LessonTakeawayCallout
                lang={lang}
                labelFa={currentStep.takeawayLabelFa}
                labelEn={currentStep.takeawayLabelEn}
                text={currentStep.takeaway}
              />
            )}
          </article>
        ) : null}
      </FocusedLessonLayout>
    </div>
  );
};
