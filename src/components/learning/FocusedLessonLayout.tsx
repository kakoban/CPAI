import React, { useEffect, useRef, useState } from 'react';
import { Check, List, PanelRightClose, PanelRightOpen, X } from 'lucide-react';
import { Language } from '../../types/cpmai';
import {
  computeSidebarScrollTop,
  computeVisitedProgress,
  formatStepNumber,
  getStepBoundaryState,
  resolveFocusedStepKeyAction
} from '../../utils/focusedLessonEngine';

export interface FocusedStepItem {
  id: string;
  title: string;
  subtitle?: string;
  category?: string;
}

export interface FocusedViewTab {
  id: string;
  label: string;
}

export type FocusedStepDisplayMode = 'sidebar' | 'topbar';

export interface FocusedActiveModuleBridgeSnapshot {
  steps: FocusedStepItem[];
  activeStepIndex: number;
  visitedStepIndices: ReadonlySet<number>;
  onSelectStep: (index: number) => void;
  stepUnitFa?: string;
  stepUnitEn?: string;
  isStepListVisible?: boolean;
  supportsReadingMode?: boolean;
}

interface FocusedShellContextValue {
  mode: FocusedStepDisplayMode;
  hideModuleHeader: boolean;
  readingMode?: 'continuous' | 'single';
  onChangeReadingMode?: (mode: 'continuous' | 'single') => void;
  onSyncActiveModule?: (snapshot: FocusedActiveModuleBridgeSnapshot | null) => void;
}

const FocusedStepDisplayModeContext = React.createContext<FocusedShellContextValue>({
  mode: 'sidebar',
  hideModuleHeader: false
});

export const FocusedStepDisplayModeProvider: React.FC<{
  mode: FocusedStepDisplayMode;
  hideModuleHeader?: boolean;
  readingMode?: 'continuous' | 'single';
  onChangeReadingMode?: (mode: 'continuous' | 'single') => void;
  onSyncActiveModule?: (snapshot: FocusedActiveModuleBridgeSnapshot | null) => void;
  children: React.ReactNode;
}> = ({
  mode,
  hideModuleHeader = false,
  readingMode,
  onChangeReadingMode,
  onSyncActiveModule,
  children
}) => (
  <FocusedStepDisplayModeContext.Provider
    value={{ mode, hideModuleHeader, readingMode, onChangeReadingMode, onSyncActiveModule }}
  >
    {children}
  </FocusedStepDisplayModeContext.Provider>
);

export const useFocusedReadingModeContext = () => {
  const ctx = React.useContext(FocusedStepDisplayModeContext);
  return {
    readingMode: ctx.readingMode,
    onChangeReadingMode: ctx.onChangeReadingMode
  };
};

interface FocusedLessonLayoutProps {
  lang: Language;
  moduleCode?: string;
  moduleTitle: string;
  moduleSubtitle?: string;
  steps: FocusedStepItem[];
  activeStepIndex: number;
  visitedStepIndices: ReadonlySet<number>;
  onSelectStep: (index: number) => void;
  views?: FocusedViewTab[];
  activeViewId?: string;
  onSelectView?: (viewId: string) => void;
  isStepListVisible?: boolean;
  isMobileDrawerOpen: boolean;
  onToggleMobileDrawer: (open: boolean) => void;
  sidebarTitleFa?: string;
  sidebarTitleEn?: string;
  progressLabelFa?: string;
  progressLabelEn?: string;
  stepUnitFa?: string;
  stepUnitEn?: string;
  allowZeroProgress?: boolean;
  progressTestId?: string;
  headerAction?: React.ReactNode;
  pinnedStepHeader?: React.ReactNode;
  pinnedCardFooter?: React.ReactNode;
  supportsReadingMode?: boolean;
  preserveScrollOnStepChange?: boolean;
  onContentScrollContainer?: (el: HTMLDivElement | null) => void;
  children: React.ReactNode;
}

/**
 * Reusable focused single-step learning shell:
 * - Calm single-elevation surface using --cpai-* semantic tokens
 * - Right-side step sidebar on desktop (~320-340px)
 * - Accessible slide-over Drawer on mobile/tablet (<1024px) with Escape + focus return
 * - Main reading canvas constrained to ~904px readable measure
 * - Works for 0, 1, or N steps without hardcoding counts
 */
export const FocusedLessonLayout: React.FC<FocusedLessonLayoutProps> = ({
  lang,
  moduleCode,
  moduleTitle,
  moduleSubtitle,
  steps,
  activeStepIndex,
  visitedStepIndices,
  onSelectStep,
  views,
  activeViewId,
  onSelectView,
  isStepListVisible = true,
  isMobileDrawerOpen,
  onToggleMobileDrawer,
  sidebarTitleFa = 'فهرست گام‌های درس',
  sidebarTitleEn = 'Lesson Steps',
  progressLabelFa = 'گام‌های مرور‌شده در این نشست',
  progressLabelEn = 'Reviewed in this session',
  stepUnitFa = 'گام',
  stepUnitEn = 'steps',
  allowZeroProgress = false,
  progressTestId,
  headerAction,
  pinnedStepHeader,
  pinnedCardFooter,
  supportsReadingMode = false,
  preserveScrollOnStepChange = false,
  onContentScrollContainer,
  children
}) => {
  const isFa = lang === 'fa';
  const {
    mode: stepDisplayMode,
    hideModuleHeader,
    onSyncActiveModule
  } = React.useContext(FocusedStepDisplayModeContext);
  const isTopbarStepsMode = stepDisplayMode === 'topbar';
  const latestOnSelectStepRef = useRef(onSelectStep);
  latestOnSelectStepRef.current = onSelectStep;
  const drawerTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const wasDrawerOpenRef = useRef<boolean>(false);
  const desktopNavRef = useRef<HTMLElement>(null);
  const contentScrollRef = useRef<HTMLDivElement>(null);
  // Desktop right step sidebar starts OPEN by default and can be collapsed for wider reading
  const [isDesktopSidebarCollapsed, setIsDesktopSidebarCollapsed] = useState<boolean>(false);

  const boundary = getStepBoundaryState(activeStepIndex, steps.length);
  const progress = computeVisitedProgress(visitedStepIndices, steps.length);

  useEffect(() => {
    onContentScrollContainer?.(contentScrollRef.current);
    return () => onContentScrollContainer?.(null);
  }, [onContentScrollContainer]);

  // Reset reading pane scroll to top whenever active view changes (or step changes in single-step mode)
  useEffect(() => {
    const contentEl = contentScrollRef.current;
    if (contentEl && contentEl.scrollTop > 0) {
      contentEl.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeViewId]);

  useEffect(() => {
    if (preserveScrollOnStepChange) return;
    const contentEl = contentScrollRef.current;
    const outerScroll = contentEl?.closest<HTMLElement>('[data-testid="page0-content-scroll"]');
    if (outerScroll && outerScroll.scrollTop > 0) {
      outerScroll.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (contentEl && contentEl.scrollTop > 0) {
      contentEl.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [boundary.currentIndex, preserveScrollOnStepChange]);

  const stepsSignature = steps.map((s) => `${s.id}:${s.title}`).join('|');
  const visitedSignature = Array.from(visitedStepIndices).sort((a, b) => a - b).join(',');

  useEffect(() => {
    if (!onSyncActiveModule) return;
    onSyncActiveModule({
      steps,
      activeStepIndex: boundary.currentIndex,
      visitedStepIndices,
      onSelectStep: (idx: number) => latestOnSelectStepRef.current(idx),
      stepUnitFa,
      stepUnitEn,
      isStepListVisible,
      supportsReadingMode
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    onSyncActiveModule,
    stepsSignature,
    boundary.currentIndex,
    visitedSignature,
    stepUnitFa,
    stepUnitEn,
    isStepListVisible,
    supportsReadingMode
  ]);

  useEffect(() => {
    return () => {
      onSyncActiveModule?.(null);
    };
  }, [onSyncActiveModule]);

  // Keep active step visible inside the pinned desktop sidebar when sidebar step mode is active
  useEffect(() => {
    if (!isStepListVisible || isTopbarStepsMode) return;

    const navEl = desktopNavRef.current;
    if (!navEl) return;
    const activeBtn = navEl.querySelector<HTMLElement>(
      `[data-testid="focused-step-item-${boundary.stepNumber}"]`
    );
    if (!activeBtn) return;

    const itemTop = activeBtn.offsetTop - navEl.offsetTop;
    const nextScrollTop = computeSidebarScrollTop({
      itemTop,
      itemHeight: activeBtn.offsetHeight,
      scrollTop: navEl.scrollTop,
      containerHeight: navEl.clientHeight
    });
    if (nextScrollTop !== null) {
      navEl.scrollTo({ top: nextScrollTop, behavior: 'smooth' });
    }
  }, [boundary.stepNumber, isStepListVisible, isTopbarStepsMode]);

  // Move focus into mobile drawer when opened, and restore focus to trigger when closed (X01)
  useEffect(() => {
    if (isMobileDrawerOpen) {
      wasDrawerOpenRef.current = true;
      const timer = window.setTimeout(() => {
        drawerCloseRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    } else if (wasDrawerOpenRef.current) {
      wasDrawerOpenRef.current = false;
      drawerTriggerRef.current?.focus();
    }
  }, [isMobileDrawerOpen]);

  // Keyboard support: Escape closes drawer; RTL-aware ArrowLeft/ArrowRight navigates steps when not typing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        !!target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isTyping && e.key !== 'Escape') return;

      const action = resolveFocusedStepKeyAction(e.key, {
        isRtl: isFa,
        currentIndex: boundary.currentIndex,
        totalSteps: steps.length,
        isDrawerOpen: isMobileDrawerOpen
      });

      if (action.type === 'close_drawer') {
        e.preventDefault();
        onToggleMobileDrawer(false);
      } else if (action.type === 'go_to_step' && isStepListVisible && !isMobileDrawerOpen) {
        // Only hijack Home/End or Arrow keys when user isn't interacting with a form/link inside another view
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          if (e.altKey || target === document.body || target?.closest('[data-focused-reader-root="true"]')) {
            // Avoid hijacking horizontal scroll inside code blocks or tables
            if (target?.closest('pre, table')) return;
            e.preventDefault();
            onSelectStep(action.index);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isFa,
    boundary.currentIndex,
    steps.length,
    isMobileDrawerOpen,
    isStepListVisible,
    onSelectStep,
    onToggleMobileDrawer
  ]);

  const renderStepListItems = (closeOnSelect: boolean) => (
    <div className="flex flex-col min-h-0 flex-1">
      <div className="shrink-0 pb-4 mb-3 border-b border-[var(--cpai-border)] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[16px] font-bold text-[var(--cpai-text)]">
            {isFa ? sidebarTitleFa : sidebarTitleEn}
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[13px] text-[var(--cpai-muted)] tabular-nums">
              {steps.length > 0
                ? isFa
                  ? `${formatStepNumber(steps.length, 'fa')} ${stepUnitFa}`
                  : `${steps.length} ${stepUnitEn}`
                : isFa
                ? `۰ ${stepUnitFa}`
                : `0 ${stepUnitEn}`}
            </span>
            {!closeOnSelect && (
              <button
                type="button"
                data-testid="desktop-step-sidebar-collapse-btn"
                onClick={() => setIsDesktopSidebarCollapsed(true)}
                aria-expanded={true}
                title={isFa ? 'جمع‌کردن فهرست گام‌ها برای فضای بیشتر' : 'Collapse steps sidebar'}
                aria-label={isFa ? 'جمع‌کردن فهرست گام‌ها' : 'Collapse steps sidebar'}
                className="p-1.5 rounded-lg border border-transparent hover:border-[var(--cpai-border)] hover:bg-[var(--cpai-surface-subtle)] text-[var(--cpai-muted)] hover:text-[var(--cpai-primary-strong)] transition-colors cursor-pointer"
              >
                <PanelRightClose aria-hidden="true" className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Real progress bar */}
        {steps.length > 0 && (
          <div className="space-y-1.5" data-testid={progressTestId}>
            <div
              className="h-1.5 w-full rounded-full bg-[var(--cpai-surface-subtle)] overflow-hidden"
              role="progressbar"
              aria-valuenow={progress.visitedCount}
              aria-valuemin={0}
              aria-valuemax={progress.totalSteps}
              aria-label={isFa ? progressLabelFa : progressLabelEn}
            >
              <div
                className="h-full rounded-full bg-[var(--cpai-primary)] transition-all duration-200 origin-right"
                style={{
                  width: `${
                    allowZeroProgress
                      ? progress.percent
                      : Math.max(progress.percent, Math.round((1 / steps.length) * 100))
                  }%`
                }}
              />
            </div>
            <div className="flex items-center justify-between text-[13px] text-[var(--cpai-muted)] tabular-nums">
              <span>{isFa ? progressLabelFa : progressLabelEn}</span>
              <span>
                {isFa
                  ? `${formatStepNumber(progress.visitedCount, 'fa')} از ${formatStepNumber(progress.totalSteps, 'fa')}`
                  : `${progress.visitedCount} of ${progress.totalSteps}`}
              </span>
            </div>
          </div>
        )}
      </div>

      {steps.length === 0 ? (
        <p className="text-[15px] text-[var(--cpai-muted)] py-6 text-center">
          {isFa ? 'هنوز گامی برای این ماژول ثبت نشده است.' : 'No steps available for this module.'}
        </p>
      ) : (
        <nav
          ref={closeOnSelect ? undefined : desktopNavRef}
          aria-label={isFa ? 'ناوبری گام‌های ماژول' : 'Module step navigation'}
          data-testid={closeOnSelect ? 'mobile-step-list-nav' : 'desktop-step-list-nav'}
          className={`space-y-1.5 ${closeOnSelect ? '' : 'overflow-y-auto min-h-0 flex-1 pe-1'}`}
        >
          <ol className="space-y-2 pb-3">
            {steps.map((step, idx) => {
              const isActive = idx === boundary.currentIndex;
              const isVisited = visitedStepIndices.has(idx);
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectStep(idx);
                      if (closeOnSelect) onToggleMobileDrawer(false);
                    }}
                    aria-current={isActive ? 'step' : undefined}
                    data-testid={`focused-step-item-${idx + 1}`}
                    className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-[12px] border text-start transition-colors flex items-start gap-2.5 ${
                      isActive
                        ? 'bg-[var(--cpai-primary-soft)] border-[var(--cpai-primary)]/45 text-[var(--cpai-primary-strong)]'
                        : 'bg-transparent border-transparent hover:bg-[var(--cpai-surface-subtle)] text-[var(--cpai-text)]'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 mt-0.5 rounded-md text-[13px] font-semibold tabular-nums flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-[var(--cpai-primary)] text-white'
                          : isVisited
                          ? 'bg-[var(--cpai-success-bg)] text-[var(--cpai-success-text)]'
                          : 'bg-[var(--cpai-surface-subtle)] text-[var(--cpai-muted)]'
                      }`}
                    >
                      {isVisited && !isActive ? (
                        <Check aria-hidden="true" className="w-3.5 h-3.5" />
                      ) : (
                        formatStepNumber(idx + 1, lang, true)
                      )}
                    </span>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div
                        className={`text-[14px] leading-snug whitespace-normal break-words ${
                          isActive ? 'font-bold text-[var(--cpai-primary-strong)]' : 'font-medium text-[var(--cpai-text)]'
                        }`}
                      >
                        {step.title}
                      </div>
                      {step.category && (
                        <div className="text-[13px] text-[var(--cpai-muted)] leading-snug whitespace-normal break-words">
                          {step.category}
                          {isActive ? (isFa ? ' · در حال مطالعه' : ' · Current') : ''}
                        </div>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      )}
    </div>
  );

  const resolvedPinnedStepHeader = pinnedStepHeader !== undefined ? pinnedStepHeader : null;

  const hasSecondaryControls =
    !!headerAction ||
    !!(views && views.length > 1 && onSelectView) ||
    (!isTopbarStepsMode && isStepListVisible && steps.length > 0 && isDesktopSidebarCollapsed) ||
    (!isTopbarStepsMode && isStepListVisible && steps.length > 0);

  const compactInlineControlsNode = hasSecondaryControls ? (
    <div
      data-testid="focused-module-controls"
      className="flex items-center justify-between lg:justify-end gap-2 flex-wrap shrink-0"
    >
      {headerAction}

      {views && views.length > 1 && onSelectView && (
        <div
          role="tablist"
          aria-label={isFa ? 'بخش‌های این ماژول' : 'Module views'}
          className={`grid ${views.length === 2 || views.length === 4 ? 'grid-cols-2' : 'grid-cols-3'} sm:inline-flex items-stretch sm:items-center gap-1 p-1 rounded-[10px] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] w-full sm:w-auto`}
        >
          {views.map((view) => {
            const selected = view.id === activeViewId;
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={selected}
                data-testid={`focused-view-tab-${view.id}`}
                onClick={() => onSelectView(view.id)}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-[13px] leading-snug text-center transition-colors sm:whitespace-nowrap ${
                  selected
                    ? 'bg-[var(--cpai-surface)] text-[var(--cpai-primary)] font-semibold shadow-2xs border border-[var(--cpai-border)]'
                    : 'text-[var(--cpai-muted)] hover:text-[var(--cpai-text)] font-medium border border-transparent'
                }`}
              >
                {view.label}
              </button>
            );
          })}
        </div>
      )}

      {!isTopbarStepsMode && isStepListVisible && steps.length > 0 && isDesktopSidebarCollapsed && (
        <button
          type="button"
          onClick={() => setIsDesktopSidebarCollapsed(false)}
          aria-expanded={false}
          data-testid="desktop-step-sidebar-expand-btn"
          title={isFa ? 'باز کردن فهرست گام‌های درس' : 'Expand lesson steps sidebar'}
          className="hidden lg:inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[13px] font-semibold text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)] transition-colors whitespace-nowrap cursor-pointer"
        >
          <PanelRightOpen aria-hidden="true" className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
          <span>{isFa ? `فهرست ${stepUnitFa === 'گام' ? 'گام‌ها' : `${stepUnitFa}‌ها`}` : sidebarTitleEn}</span>
        </button>
      )}

      {!isTopbarStepsMode && isStepListVisible && steps.length > 0 && (
        <button
          ref={drawerTriggerRef}
          type="button"
          onClick={() => onToggleMobileDrawer(true)}
          aria-expanded={isMobileDrawerOpen}
          aria-controls="cpai-mobile-step-drawer"
          data-testid="mobile-step-drawer-trigger"
          className="lg:hidden inline-flex items-center gap-2 min-h-[36px] px-3 py-1 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[13px] font-medium text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] transition-colors whitespace-nowrap"
        >
          <List aria-hidden="true" className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
          <span>{isFa ? `فهرست ${stepUnitFa === 'گام' ? 'گام‌ها' : `${stepUnitFa}‌ها`}` : sidebarTitleEn}</span>
        </button>
      )}
    </div>
  ) : null;

  const hasCompactInlineToolbar = !!compactInlineControlsNode;

  return (
    <section
      data-focused-reader-root="true"
      data-testid="cpai-focused-reader"
      className="cpai-focused-reader flex flex-col gap-5"
    >
      {/* Large Title Card shown ONLY in unsplit multi-module flows; omitted inside split cockpit so title stays single in the Lesson Bar */}
      {!hideModuleHeader && (
        <header
          data-testid="focused-module-header"
          data-spotlight-ignore="true"
          className="rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] px-5 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 shrink-0"
        >
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2 text-[13px] text-[var(--cpai-muted)] flex-wrap">
              {moduleCode && (
                <span className="font-semibold text-[var(--cpai-primary)]">
                  {moduleCode
                    .replace(/\u200F/g, '')
                    .split(/([۰-۹0-9]+-[۰-۹0-9]+)/g)
                    .map((part, idx) =>
                      /^[۰-۹0-9]+-[۰-۹0-9]+$/.test(part) ? (
                        <bdi key={idx} dir="ltr" className="inline-block">
                          {part}
                        </bdi>
                      ) : (
                        <React.Fragment key={idx}>{part}</React.Fragment>
                      )
                    )}
                </span>
              )}
              {moduleCode && <span aria-hidden="true">·</span>}
              <span className="tabular-nums">
                {isFa
                  ? `${formatStepNumber(steps.length, 'fa')} ${stepUnitFa === 'گام' ? 'گام آموزشی' : stepUnitFa}`
                  : `${steps.length} ${stepUnitEn}`}
              </span>
              {moduleSubtitle && (
                <span data-testid="focused-module-subtitle" className="inline-flex items-center gap-2 min-w-0">
                  <span aria-hidden="true">·</span>
                  <span className="leading-snug">{moduleSubtitle}</span>
                </span>
              )}
            </div>
            <h1 className="text-[22px] sm:text-[24px] font-bold text-[var(--cpai-text)] leading-[1.45]">
              {moduleTitle}
            </h1>
          </div>

          {compactInlineControlsNode}
        </header>
      )}

      {/* Main Content Layout: Single Clean White Card Surface (Zero Inner Card Scroll) */}
      <div
        data-testid="focused-reader-body"
        className="flex flex-col lg:flex-row items-start gap-5 lg:gap-6"
      >
        {!isTopbarStepsMode && isStepListVisible && !isDesktopSidebarCollapsed && (
          <aside
            aria-label={isFa ? 'فهرست گام‌های ماژول' : 'Module steps'}
            data-testid="desktop-step-sidebar"
            className="hidden lg:flex lg:flex-col lg:sticky lg:top-0 lg:max-h-[calc(100vh-14rem)] w-[290px] xl:w-[320px] shrink-0 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] p-5"
          >
            {renderStepListItems(false)}
          </aside>
        )}

        <div className="flex-1 w-full min-w-0 flex flex-col rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)]">
          {(resolvedPinnedStepHeader || (hideModuleHeader && hasCompactInlineToolbar)) && (
            <div
              data-testid="focused-pinned-step-header"
              data-spotlight-ignore="true"
              className="px-5 sm:px-6 py-3 border-b border-[var(--cpai-border)] bg-[var(--cpai-surface)] rounded-t-[12px] space-y-2.5"
            >
              {hideModuleHeader && compactInlineControlsNode && (
                <div className="flex flex-wrap items-center justify-end gap-2">
                  {compactInlineControlsNode}
                </div>
              )}
              {resolvedPinnedStepHeader}
            </div>
          )}

          <div
            ref={contentScrollRef}
            data-testid="focused-content-scroll"
            className="w-full p-5 sm:p-6"
          >
            <div
              data-testid="focused-content-zoom-inner"
              className={`w-full mx-auto cpai-module-zoom-target ${
                isTopbarStepsMode || isDesktopSidebarCollapsed ? 'max-w-[1160px]' : 'max-w-[960px]'
              }`}
            >
              {children}
            </div>
          </div>

          {pinnedCardFooter && (
            <div
              data-testid="focused-pinned-card-footer"
              data-spotlight-ignore="true"
              className="sticky bottom-0 z-20 shrink-0 px-5 sm:px-6 py-3 border-t border-[var(--cpai-border)] bg-[var(--cpai-surface)]/95 backdrop-blur-xs rounded-b-[12px]"
            >
              {pinnedCardFooter}
            </div>
          )}
        </div>
      </div>

      {/* Accessible Slide-Over Step Drawer for Mobile & Tablet (< lg, sidebar mode only) */}
      {!isTopbarStepsMode && isStepListVisible && isMobileDrawerOpen && (
        <div
          id="cpai-mobile-step-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={isFa ? 'فهرست گام‌های درس' : 'Lesson steps drawer'}
          data-testid="mobile-step-drawer"
          className="fixed inset-0 z-50 lg:hidden flex"
        >
          <div
            aria-hidden="true"
            onClick={() => onToggleMobileDrawer(false)}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
          />
          <div className="relative z-10 ms-0 me-auto w-[min(88vw,340px)] max-w-full h-full bg-[var(--cpai-surface)] border-e border-[var(--cpai-border)] p-4 flex flex-col shadow-xl overflow-y-auto">
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--cpai-border)]">
              <span className="text-[15px] font-bold text-[var(--cpai-text)]">
                {moduleTitle}
              </span>
              <button
                ref={drawerCloseRef}
                type="button"
                onClick={() => onToggleMobileDrawer(false)}
                aria-label={isFa ? 'بستن فهرست گام‌ها' : 'Close steps drawer'}
                data-testid="mobile-step-drawer-close"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[var(--cpai-radius)] border border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] transition-colors shrink-0"
              >
                <X aria-hidden="true" className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {renderStepListItems(true)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
