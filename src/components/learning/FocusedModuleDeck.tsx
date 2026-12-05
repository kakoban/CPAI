import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Columns2, Layers } from 'lucide-react';
import { Language } from '../../types/cpmai';
import {
  clampStepIndex,
  getStepBoundaryState,
  markStepVisited
} from '../../utils/focusedLessonEngine';
import {
  FocusedLessonLayout,
  FocusedStepItem,
  FocusedViewTab,
  useFocusedReadingModeContext
} from './FocusedLessonLayout';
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
  const [localReadingMode, setLocalReadingMode] = useState<'continuous' | 'single'>('continuous');
  const { readingMode: contextReadingMode, onChangeReadingMode: contextSetReadingMode } =
    useFocusedReadingModeContext();
  const readingMode = contextReadingMode ?? localReadingMode;
  const setReadingMode = contextSetReadingMode ?? setLocalReadingMode;
  const usesContextReadingMode = !!contextSetReadingMode;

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

  const getScrollParent = useCallback(() => {
    const inner = scrollContainerRef.current;
    if (!inner) return null;
    const outer = inner.closest<HTMLElement>('[data-testid="page0-content-scroll"]');
    if (outer) return outer;
    return inner;
  }, []);

  const scrollToStepSection = useCallback((idx: number) => {
    const container = getScrollParent();
    const sectionEl = stepSectionRefs.current[idx];
    if (!container || !sectionEl) return;

    ignoreScrollSpyUntilRef.current = Date.now() + 550;
    const containerRect = container.getBoundingClientRect();
    const elRect = sectionEl.getBoundingClientRect();
    const targetTop = Math.max(0, elRect.top - containerRect.top + container.scrollTop - 16);
    container.scrollTo({ top: targetTop, behavior: 'smooth' });
  }, [getScrollParent]);

  // Scroll-spy keeps active step indicator synced while scrolling the single content area
  useEffect(() => {
    const container = getScrollParent();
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
        const thresholdY = containerRect.top + Math.min(180, Math.round(container.clientHeight * 0.28));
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
  }, [isContinuous, steps.length, onStepChange, getScrollParent]);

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
    !usesContextReadingMode && steps.length > 1 ? (
      <div className="inline-flex items-center p-1 rounded-[10px] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] shrink-0">
        <button
          type="button"
          onClick={() => setReadingMode('continuous')}
          data-testid="module-mode-continuous"
          title={isFa ? 'مرور پیوسته تمام گام‌های ماژول با اسکرول' : 'Continuous scroll across all steps'}
          className={`px-2.5 py-1 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            readingMode === 'continuous'
              ? 'bg-[var(--cpai-surface)] text-[var(--cpai-primary)] shadow-2xs border border-[var(--cpai-border)]'
              : 'text-[var(--cpai-muted)] hover:text-[var(--cpai-text)]'
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span>{isFa ? 'کل ماژول' : 'All Steps'}</span>
        </button>
        <button
          type="button"
          onClick={() => setReadingMode('single')}
          data-testid="module-mode-single"
          title={isFa ? 'تمرکز تک‌گام' : 'Single step focus'}
          className={`px-2.5 py-1 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            readingMode === 'single'
              ? 'bg-[var(--cpai-surface)] text-[var(--cpai-primary)] shadow-2xs border border-[var(--cpai-border)]'
              : 'text-[var(--cpai-muted)] hover:text-[var(--cpai-text)]'
          }`}
        >
          <Columns2 className="w-3.5 h-3.5 shrink-0" />
          <span>{isFa ? 'تک‌گام' : 'Step Focus'}</span>
        </button>
      </div>
    ) : null;

  const combinedHeaderAction =
    readingModeToggleNode || headerAction ? (
      <div className="flex items-center gap-2 flex-wrap">
        {readingModeToggleNode}
        {headerAction}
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
    <div data-testid={testId} className="flex flex-col">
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
        pinnedCardFooter={pinnedFooterNode}
        supportsReadingMode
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
                    ? 'pt-6 border-t border-[var(--cpai-border)] space-y-5'
                    : 'space-y-4'
                }
              >
                {idx > 0 && renderStepHeader && (
                  <h3 className="text-[18px] font-bold text-[var(--cpai-text)] leading-snug">
                    {step.title}
                  </h3>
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
              <p className="text-[15px] text-[var(--cpai-muted)] leading-relaxed border-b border-[var(--cpai-border)] pb-3">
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
