import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Language, Theme } from './types/cpmai';
import { Page0LlmFundamentals } from './components/Page0LlmFundamentals';
import { Page1BusinessUnderstanding } from './components/Page1BusinessUnderstanding';
import { Page2ProblemIteration } from './components/Page2ProblemIteration';
import { Page3SuccessCriteria } from './components/Page3SuccessCriteria';
import { Page4CostBenefit } from './components/Page4CostBenefit';
import { Page5ExpectedRoi } from './components/Page5ExpectedRoi';
import { Page6CognitiveRequirements } from './components/Page6CognitiveRequirements';
import { Page7WhyAiSolution } from './components/Page7WhyAiSolution';
import { Page8NoncognitiveAlternatives } from './components/Page8NoncognitiveAlternatives';
import { Page9CognitiveObjectives } from './components/Page9CognitiveObjectives';
import { Page10CognitiveOutcomes } from './components/Page10CognitiveOutcomes';
import { Page11AiSuccessCriteria } from './components/Page11AiSuccessCriteria';
import { Page12AiPatterns } from './components/Page12AiPatterns';
import { Page13WhichPatternsUsed } from './components/Page13WhichPatternsUsed';
import { Page14AssessSituation } from './components/Page14AssessSituation';
import { Page15TechnologyAndSkills } from './components/Page15TechnologyAndSkills';
import { Page16ScheduleRequirements } from './components/Page16ScheduleRequirements';
import { Page17ProjectConstraintsAndModelPerformance } from './components/Page17ProjectConstraintsAndModelPerformance';
import { Page18ModelPerformanceMetrics } from './components/Page18ModelPerformanceMetrics';
import { Page19ModelPerformanceRequirements } from './components/Page19ModelPerformanceRequirements';
import { Page20AcceptableKpiPerformanceValues } from './components/Page20AcceptableKpiPerformanceValues';
import { Page21RequiredTechnologyKpis } from './components/Page21RequiredTechnologyKpis';
import { InteractivePlacementQuiz } from './components/InteractivePlacementQuiz';
import { AgentifyLanding } from './components/landing/AgentifyLanding';
import { AuthModal } from './components/AuthModal';
import { OnboardingModal } from './components/OnboardingModal';
import { ContentProtectionShield } from './components/ContentProtectionShield';
import { ClassLeaderboardModal } from './components/leaderboard/ClassLeaderboardModal';
import { AdminControlCenterModal } from './components/admin/AdminControlCenterModal';
import { AjaBrandIntro } from './components/intro/AjaBrandIntro';
import { LlmForHumansBookModal } from './components/book/LlmForHumansBookModal';
import { OwjMarkdownStudioModal } from './components/markdown-studio/OwjMarkdownStudioModal';
import { UserDashboardModal } from './components/dashboard/UserDashboardModal';
import { InstructorStudioWorkspace } from './components/instructor/InstructorStudioWorkspace';
import { apiFetch, isTauriApp } from './utils/desktopBridge';
import { openAiCompanionWindow } from './utils/companionWindow';
import {
  IndustryTrackId,
  DisciplineId,
  EngineeringRoleId,
  getSavedIndustryTrack,
  saveIndustryTrack,
  getCleanedUrlAfterTrackChange,
  getSavedDiscipline,
  saveDiscipline,
  getSavedRole,
  saveRole,
  INDUSTRY_TRACKS
} from './types/industryTrack';
import { IndustryTrackSwitcher } from './components/industry/IndustryTrackSwitcher';
import { IndustryTrackSelectorModal } from './components/industry/IndustryTrackSelectorModal';
import { DisciplineSelectorModal } from './components/industry/DisciplineSelectorModal';
import { DisciplineBadge } from './components/industry/DisciplineBadge';
import { WorkspaceSidebar } from './components/navigation/WorkspaceSidebar';
import { ContextualAiTutorSidebar } from './components/tutor/ContextualAiTutorSidebar';
import { PresenterNotesPanel } from './components/presentation/PresenterNotesPanel';
import { getDisciplineMetadata } from './data/disciplineExamplesRegistry';
import { ORBIT_MODULES_CATALOG } from './data/orbitCurriculumCatalog';
import { authApi, isAuthorizedAdminUser } from './services/authApi';
import { lmsApi } from './services/lmsApi';
import { AiQuotaState } from './utils/aiQuotaEngine';
import {
  CohortScheduleRecord,
  buildExpectedLearningSummary,
  isVerifyRouteUrl,
  getCleanedUrlAfterVerify
} from './utils/cohortScheduleEngine';
import { ProfileVerificationPage } from './components/ProfileVerificationPage';
import {
  SHOW_CPMAI_METHODOLOGY,
  sanitizeActivePage,
  resolveUserOrgTrack,
  getAllowedTracksForUser,
  coerceTrackToAllowed
} from './utils/userWorkspaceEngine';
import { UserProfile } from './types/auth';
import { SessionLockEntity } from './types/lms';
import { Footer } from './components/Footer';
import { InPlatformToolDock } from './components/tools/InPlatformToolDock';
import { ModuleToolLogosStrip } from './components/tools/ModuleToolLogosStrip';
import { ToolBrandLogo } from './components/tools/ToolBrandLogo';
import {
  CPMAI_OPEN_BUILTIN_TOOL_EVENT,
  CPMAI_OPEN_TOOL_EVENT,
  ModuleToolItem
} from './data/moduleToolsRegistry';
import { OWJ_LOGO, OWJ_LOGO_FALLBACK } from './data/logo';
import { Clock, Moon, Sun, Globe, Copy, Printer, RotateCcw, Check, BookOpen, Layers, Award, DollarSign, TrendingUp, Brain, Cpu, Boxes, Split, Target, Gauge, ShieldCheck, Network, Workflow, Calendar, HardDrive, Cloud, Calculator, Bot, Server, Sparkles, Trophy, Lock, Unlock, GraduationCap, Menu, PanelLeftClose, Home, FileCode2, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Maximize2, Minimize2, StickyNote, LayoutDashboard, Building2, ZoomIn, ZoomOut, SlidersHorizontal, Laptop } from 'lucide-react';

export type AppPage = 'landing' | 'quiz' | 'verify' | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21;

const WORKBOOK_SESSION_META: Record<number, { titleFa: string; titleEn: string; groupFa: string; groupEn: string }> = {
  0: { titleFa: 'ماژول ۰: مبانی LLM، پرامپت و کارگاه ۵ جلسه‌ای', titleEn: 'Module 0: LLM & Prompting Workshop', groupFa: 'آماده‌سازی فنی', groupEn: 'Technical Foundation' },
  1: { titleFa: 'جلسه ۱: درک کسب‌وکار و اهداف تجاری', titleEn: 'Session 1: Business Understanding', groupFa: 'گروه ۱ · اهداف کسب‌وکار', groupEn: 'Task Group 1 · Objectives' },
  2: { titleFa: 'جلسه ۲: تعریف مسئله در این تکرار', titleEn: 'Session 2: Problem Iteration', groupFa: 'گروه ۱ · اهداف کسب‌وکار', groupEn: 'Task Group 1 · Objectives' },
  3: { titleFa: 'جلسه ۳: معیارهای عینی موفقیت', titleEn: 'Session 3: Success Criteria', groupFa: 'گروه ۱ · اهداف کسب‌وکار', groupEn: 'Task Group 1 · Objectives' },
  4: { titleFa: 'جلسه ۴: تحلیل هزینه-فایده و بودجه', titleEn: 'Session 4: Cost-Benefit Analysis', groupFa: 'گروه ۱ · اهداف کسب‌وکار', groupEn: 'Task Group 1 · Objectives' },
  5: { titleFa: 'جلسه ۵: برآورد نرخ بازگشت سرمایه (ROI)', titleEn: 'Session 5: Expected ROI', groupFa: 'گروه ۱ · اهداف کسب‌وکار', groupEn: 'Task Group 1 · Objectives' },
  6: { titleFa: 'جلسه ۶: نیازمندی‌های شناختی پروژه', titleEn: 'Session 6: Cognitive Requirements', groupFa: 'گروه ۲ · الزامات شناختی', groupEn: 'Task Group 2 · Cognitive Needs' },
  7: { titleFa: 'جلسه ۷: ضرورت راهکار شناختی (چرا AI؟)', titleEn: 'Session 7: Why AI Solution', groupFa: 'گروه ۲ · الزامات شناختی', groupEn: 'Task Group 2 · Cognitive Needs' },
  8: { titleFa: 'جلسه ۸: بخش‌های سنتی و غیرشناختی', titleEn: 'Session 8: Noncognitive Alternatives', groupFa: 'گروه ۲ · الزامات شناختی', groupEn: 'Task Group 2 · Cognitive Needs' },
  9: { titleFa: 'جلسه ۹: اهداف اختصاصی شناختی', titleEn: 'Session 9: Cognitive Objectives', groupFa: 'گروه ۲ · الزامات شناختی', groupEn: 'Task Group 2 · Cognitive Needs' },
  10: { titleFa: 'جلسه ۱۰: خروجی‌های مورد انتظار شناختی', titleEn: 'Session 10: Cognitive Outcomes', groupFa: 'گروه ۲ · الزامات شناختی', groupEn: 'Task Group 2 · Cognitive Needs' },
  11: { titleFa: 'جلسه ۱۱: معیارهای موفقیت پروژه AI', titleEn: 'Session 11: AI Success Criteria', groupFa: 'گروه ۳ · الگوهای AI', groupEn: 'Task Group 3 · AI Patterns' },
  12: { titleFa: 'جلسه ۱۲: الگوهای هفت‌گانه شناختی', titleEn: 'Session 12: 7 AI Patterns', groupFa: 'گروه ۳ · الگوهای AI', groupEn: 'Task Group 3 · AI Patterns' },
  13: { titleFa: 'جلسه ۱۳: انتخاب و توجیه الگوهای AI', titleEn: 'Session 13: Patterns Selection', groupFa: 'گروه ۳ · الگوهای AI', groupEn: 'Task Group 3 · AI Patterns' },
  14: { titleFa: 'جلسه ۱۴: ارزیابی وضعیت و نیازمندی‌ها', titleEn: 'Session 14: Assess Situation', groupFa: 'گروه ۴ · ارزیابی و منابع', groupEn: 'Task Group 4 · Assess Situation' },
  15: { titleFa: 'جلسه ۱۵: فناوری‌ها و مهارت‌های لازم', titleEn: 'Session 15: Technology & Skills', groupFa: 'گروه ۴ · ارزیابی و منابع', groupEn: 'Task Group 4 · Assess Situation' },
  16: { titleFa: 'جلسه ۱۶: مایل‌استون‌ها و زمان‌بندی', titleEn: 'Session 16: Schedule Requirements', groupFa: 'گروه ۴ · ارزیابی و منابع', groupEn: 'Task Group 4 · Assess Situation' },
  17: { titleFa: 'جلسه ۱۷: محدودیت‌ها و مرزهای عملکرد', titleEn: 'Session 17: Boundaries & Constraints', groupFa: 'گروه ۵ · سنجه‌های مدل', groupEn: 'Task Group 5 · Model Metrics' },
  18: { titleFa: 'جلسه ۱۸: سنجه‌ها و متریک‌های ارزیابی', titleEn: 'Session 18: Performance Metrics', groupFa: 'گروه ۵ · سنجه‌های مدل', groupEn: 'Task Group 5 · Model Metrics' },
  19: { titleFa: 'جلسه ۱۹: الزامات عملکرد در برابر خط مبنا', titleEn: 'Session 19: Requirements vs Baseline', groupFa: 'گروه ۵ · سنجه‌های مدل', groupEn: 'Task Group 5 · Model Metrics' },
  20: { titleFa: 'جلسه ۲۰: مقادیر قابل‌قبول KPI مدل', titleEn: 'Session 20: Acceptable KPI Values', groupFa: 'گروه ۶ · KPIهای نهایی', groupEn: 'Task Group 6 · Target KPIs' },
  21: { titleFa: 'جلسه ۲۱: شاخص‌های زیرساخت و فناوری', titleEn: 'Session 21: Required Technology KPIs', groupFa: 'گروه ۶ · KPIهای نهایی', groupEn: 'Task Group 6 · Target KPIs' },
};

const STORAGE_KEY = 'cpmai-workbook-21pages-with-page0-v1';
const LEGACY_KEY_21 = 'cpmai-workbook-21pages-v1';
const LEGACY_KEY_20 = 'cpmai-workbook-20pages-v1';
const LEGACY_KEY_19 = 'cpmai-workbook-19pages-v1';
const LEGACY_KEY_18 = 'cpmai-workbook-18pages-v1';
const LEGACY_KEY_17 = 'cpmai-workbook-17pages-v1';
const LEGACY_KEY_16 = 'cpmai-workbook-16pages-v1';
const LEGACY_KEY_15 = 'cpmai-workbook-15pages-v1';
const LEGACY_KEY_14 = 'cpmai-workbook-14pages-v1';
const LEGACY_KEY_13 = 'cpmai-workbook-13pages-v1';
const LEGACY_KEY_12 = 'cpmai-workbook-12pages-v1';
const LEGACY_KEY_11 = 'cpmai-workbook-11pages-v1';
const LEGACY_KEY_10 = 'cpmai-workbook-10pages-v1';
const LEGACY_KEY_9 = 'cpmai-workbook-9pages-v1';
const LEGACY_KEY_8 = 'cpmai-workbook-8pages-v1';
const LEGACY_KEY_7 = 'cpmai-workbook-7pages-v1';
const LEGACY_KEY_6 = 'cpmai-workbook-6pages-v1';
const LEGACY_KEY_5 = 'cpmai-workbook-5pages-v1';
const LEGACY_KEY_4 = 'cpmai-workbook-4pages-v1';
const LEGACY_KEY_3 = 'cpmai-workbook-3pages-v1';
const LEGACY_KEY_2 = 'cpmai-workbook-2pages-v1';
const LEGACY_KEY = 'cpmai-wb-p1-v1';

export default function App() {
  const [page, setPage] = useState<AppPage>(() => {
    try {
      if (typeof window !== 'undefined') {
        if (isVerifyRouteUrl(window.location.pathname, window.location.search)) {
          return 'verify';
        }
        const searchParams = new URLSearchParams(window.location.search);
        const urlPage = searchParams.get('page');
        if (urlPage === 'landing' || urlPage === 'quiz' || urlPage === 'verify') return urlPage;
        if (urlPage !== null) {
          const num = parseInt(urlPage, 10);
          if (!isNaN(num) && num >= 0 && num <= 21) {
            return sanitizeActivePage(num) as AppPage;
          }
        }
        if (searchParams.get('autostart') === '1') {
          return 0;
        }
      }
    } catch {}
    return 'landing'; // Default to Initial Landing Page when typing URL
  });
  const [verifyBannerDismissed, setVerifyBannerDismissed] = useState<boolean>(false);
  const [lang, setLang] = useState<Language>('fa');
  const [theme, setTheme] = useState<Theme>('light');
  // AJA Cinematic Brand Intro (Shown on replay or explicit user request)
  const [showBrandIntro, setShowBrandIntro] = useState<boolean>(false);

  // Google OAuth / GIS Authentication State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = authApi.getSavedUser();
      if (saved) {
        if (isAuthorizedAdminUser(saved)) saved.role = 'admin';
        return saved;
      }
    } catch {}
    return null;
  });

  // LMS & Cohort State
  const [sessionLocks, setSessionLocks] = useState<SessionLockEntity[]>([]);
  const [isLeaderboardModalOpen, setIsLeaderboardModalOpen] = useState<boolean>(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState<boolean>(false);
  const [isMarkdownStudioOpen, setIsMarkdownStudioOpen] = useState<boolean>(false);
  const [isInstructorStudioOpen, setIsInstructorStudioOpen] = useState<boolean>(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState<boolean>(false);
  const [myCohort, setMyCohort] = useState<CohortScheduleRecord | null>(null);
  const [searchedCohort, setSearchedCohort] = useState<CohortScheduleRecord | null>(null);
  const [isCohortLoading, setIsCohortLoading] = useState<boolean>(false);
  const [dashboardModuleJump, setDashboardModuleJump] = useState<{ moduleId: string; nonce: number } | null>(null);
  const [industryTrack, setIndustryTrack] = useState<IndustryTrackId>(() => getSavedIndustryTrack());
  const [isIndustryModalOpen, setIsIndustryModalOpen] = useState<boolean>(false);
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineId>(() => getSavedDiscipline(getSavedIndustryTrack()));
  const [activeRole, setActiveRole] = useState<EngineeringRoleId>(() => getSavedRole());
  const [isDisciplineModalOpen, setIsDisciplineModalOpen] = useState<boolean>(false);
  // Foldable & Collapsible sidebar state (default closed per user requirement)
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  // Collapsible persistent bottom navigation panel (default collapsed on v2)
  const [isBottomNavOpen, setIsBottomNavOpen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('cpmai_bottom_nav_open_v2');
      if (saved !== null) return saved === 'true';
    } catch {}
    return false;
  });

  const activeCohort = searchedCohort || myCohort;

  const isAdmin = isAuthorizedAdminUser(currentUser);

  const userOrgTrack = useMemo(
    () =>
      resolveUserOrgTrack({
        cohort: activeCohort,
        currentUser,
        savedTrack: industryTrack
      }),
    [activeCohort, currentUser, industryTrack]
  );

  const allowedTracks = useMemo(
    () => getAllowedTracksForUser(userOrgTrack, isAdmin),
    [userOrgTrack, isAdmin]
  );

  const loadMyCohort = useCallback(async () => {
    if (!currentUser) {
      setMyCohort(null);
      return;
    }
    setIsCohortLoading(true);
    try {
      const res = await lmsApi.fetchMyCohortRoadmap();
      if (res?.assigned && res.cohort) {
        setMyCohort(res.cohort);
      } else {
        setMyCohort(null);
      }
    } catch {
      setMyCohort(null);
    } finally {
      setIsCohortLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    loadMyCohort();
    const handleSchedulesUpdated = () => {
      loadMyCohort();
    };
    window.addEventListener('cpmai_cohort_schedules_updated', handleSchedulesUpdated);
    return () => {
      window.removeEventListener('cpmai_cohort_schedules_updated', handleSchedulesUpdated);
    };
  }, [loadMyCohort]);

  // Keep active track within allowed tracks (Admins have access to all tracks)
  useEffect(() => {
    if (!allowedTracks.includes(industryTrack)) {
      const coerced = coerceTrackToAllowed(industryTrack, userOrgTrack, isAdmin);
      setIndustryTrack(coerced);
      saveIndustryTrack(coerced);
      const fallbackDisc = getSavedDiscipline(coerced);
      setActiveDiscipline(fallbackDisc);
      saveDiscipline(fallbackDisc);
    }
  }, [allowedTracks, industryTrack, userOrgTrack, isAdmin]);

  // Keep methodology pages (1..21) hidden when SHOW_CPMAI_METHODOLOGY is disabled
  useEffect(() => {
    if (!SHOW_CPMAI_METHODOLOGY && typeof page === 'number' && page >= 1 && page <= 21) {
      setPage(0);
    }
  }, [page]);

  const toggleBottomNav = () => {
    setIsBottomNavOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('cpmai_bottom_nav_open_v2', next.toString());
      } catch {}
      return next;
    });
  };

  const navigateToPage = (target: AppPage) => {
    const safeTarget = sanitizeActivePage(target) as AppPage;
    setPage(safeTarget);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToModuleFromDashboard = (moduleId: string) => {
    setPage(0);
    setDashboardModuleJump({ moduleId, nonce: Date.now() });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const nextVal = !prev;
      if (nextVal && typeof window !== 'undefined' && window.innerWidth < 1440) {
        setIsTutorOpen(false);
      }
      try {
        localStorage.setItem('cpmai_sidebar_open', nextVal.toString());
      } catch {}
      return nextVal;
    });
  };

  // Contextual AI Tutor Sidebar state (always closed on initial entry)
  const [isTutorOpen, setIsTutorOpen] = useState<boolean>(false);
  const [aiQuota, setAiQuota] = useState<AiQuotaState | null>(null);

  const toggleTutor = () => {
    setIsTutorOpen((prev) => {
      const nextVal = !prev;
      if (nextVal && typeof window !== 'undefined' && window.innerWidth < 1440) {
        setIsSidebarOpen(false);
      }
      return nextVal;
    });
  };

  // Projector Presentation Mode state (hides navigation chrome and scales full module content cleanly)
  const [isPresentationMode, setIsPresentationMode] = useState<boolean>(false);
  const [presentationZoom, setPresentationZoom] = useState<number>(1.05);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState<boolean>(false);
  const [isPresenterNotesOpen, setIsPresenterNotesOpen] = useState<boolean>(false);
  const [activePage0ModuleTitle, setActivePage0ModuleTitle] = useState<string>('');
  const [isUtilityMenuOpen, setIsUtilityMenuOpen] = useState<boolean>(false);
  const utilityMenuRef = React.useRef<HTMLDivElement | null>(null);
  const wasNativeFullscreenRef = React.useRef<boolean>(false);
  const suppressFullscreenExitRef = React.useRef<boolean>(false);

  useEffect(() => {
    if (!isUtilityMenuOpen) return;
    const handleOutside = (e: PointerEvent) => {
      if (utilityMenuRef.current && !utilityMenuRef.current.contains(e.target as Node)) {
        setIsUtilityMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsUtilityMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isUtilityMenuOpen]);

  const stepPresentationZoom = (delta: number) => {
    setPresentationZoom((prev) => Number(Math.min(1.6, Math.max(0.8, prev + delta)).toFixed(2)));
  };

  // Unified In-Platform Side/Overlay Tool Dock & Persistent Popout Window Registry
  const [activeToolDock, setActiveToolDock] = useState<{
    tool: ModuleToolItem;
    mode: 'side' | 'overlay';
  } | null>(null);
  const popoutWindowsRef = React.useRef<Record<string, Window>>({});
  const [activePopoutTools, setActivePopoutTools] = useState<ModuleToolItem[]>([]);

  const togglePresentationMode = () => {
    setIsPresentationMode((prev) => {
      const next = !prev;
      if (next) {
        setIsSidebarOpen(false);
        setIsTutorOpen(false);
        setIsBottomNavOpen(false);
        try {
          if (typeof document !== 'undefined' && document.documentElement.requestFullscreen && !document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
          }
        } catch {}
      } else {
        try {
          if (typeof document !== 'undefined' && document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          }
        } catch {}
      }
      return next;
    });
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-presentation', isPresentationMode ? 'true' : 'false');
    document.documentElement.style.setProperty(
      '--cpai-module-zoom',
      isPresentationMode ? String(presentationZoom) : '1'
    );
    if (!isPresentationMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPresentationMode(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      const isTyping =
        !!target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (!isTyping && (e.key === 'n' || e.key === 'N')) {
        setIsPresenterNotesOpen((prev) => !prev);
      }
    };
    const handleFullscreenChange = () => {
      const isFs = Boolean(document.fullscreenElement);
      setIsNativeFullscreen(isFs);
      if (isFs) {
        wasNativeFullscreenRef.current = true;
      } else if (wasNativeFullscreenRef.current) {
        wasNativeFullscreenRef.current = false;
        if (suppressFullscreenExitRef.current) {
          suppressFullscreenExitRef.current = false;
          return;
        }
        setIsPresentationMode(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [isPresentationMode]);

  useEffect(() => {
    return () => {
      if (typeof document !== 'undefined') {
        document.documentElement.removeAttribute('data-presentation');
        document.documentElement.style.removeProperty('--cpai-module-zoom');
      }
    };
  }, []);

  const handleSelectIndustryTrack = (track: IndustryTrackId) => {
    const safeTrack = coerceTrackToAllowed(track, userOrgTrack, isAdmin);
    setIndustryTrack(safeTrack);
    saveIndustryTrack(safeTrack);
    if (typeof window !== 'undefined') {
      const nextUrl = getCleanedUrlAfterTrackChange(window.location.pathname, window.location.search);
      if (nextUrl !== window.location.pathname + window.location.search) {
        window.history.replaceState({}, '', nextUrl);
      }
    }
    const fallbackDisc = getSavedDiscipline(safeTrack);
    setActiveDiscipline(fallbackDisc);
    saveDiscipline(fallbackDisc);
    showToast(
      lang === 'fa'
        ? `حوزه تخصصی به «${INDUSTRY_TRACKS[safeTrack].shortTitleFa}» تغییر یافت.`
        : `Industry track switched to "${INDUSTRY_TRACKS[safeTrack].shortTitleEn}".`
    );
  };

  const handleSelectDiscipline = (disc: DisciplineId) => {
    const meta = getDisciplineMetadata(disc);
    if (isAdmin && meta.trackId !== industryTrack) {
      setIndustryTrack(meta.trackId);
      saveIndustryTrack(meta.trackId);
    }
    setActiveDiscipline(disc);
    saveDiscipline(disc);
    showToast(
      lang === 'fa'
        ? `دیسیپلین تخصصی به «${meta.shortTitleFa}» تنظیم شد.`
        : `Discipline updated to "${meta.shortTitleEn}".`
    );
  };

  const handleSelectRole = (role: EngineeringRoleId) => {
    setActiveRole(role);
    saveRole(role);
  };

  const isUserAdmin = (user: UserProfile | null): boolean => {
    return isAuthorizedAdminUser(user);
  };

  const [adminBypassLock, setAdminBypassLock] = useState<boolean>(false);
  const [isPage0ModuleViewportLocked, setIsPage0ModuleViewportLocked] = useState<boolean>(false);
  const [isPage0OrbitEntryVisible, setIsPage0OrbitEntryVisible] = useState<boolean>(false);

  useEffect(() => {
    if (page !== 0) {
      setIsPage0ModuleViewportLocked(false);
      setIsPage0OrbitEntryVisible(false);
    }
  }, [page]);

  const releaseFullscreenTrapForSideWindow = () => {
    if (typeof document !== 'undefined' && document.fullscreenElement) {
      suppressFullscreenExitRef.current = true;
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handlePopoutOpened = (tool: ModuleToolItem, popup: Window | null) => {
    // Release OS fullscreen lock cleanly (while KEEPING isPresentationMode=true!) so clicking back on the slide never buries Gemini/external windows
    releaseFullscreenTrapForSideWindow();
    if (!popup) return;
    popoutWindowsRef.current[tool.id] = popup;
    setActivePopoutTools((prev) =>
      prev.some((t) => t.id === tool.id) ? prev : [...prev, tool]
    );
    window.setTimeout(() => {
      try {
        if (!popup.closed) popup.focus();
      } catch {
        // ignore cross-origin focus error
      }
    }, 90);
  };

  const bringPopoutToFront = (tool: ModuleToolItem) => {
    releaseFullscreenTrapForSideWindow();
    const existing = popoutWindowsRef.current[tool.id];
    if (existing && !existing.closed) {
      try {
        existing.focus();
        return;
      } catch {
        // fallback to reopen
      }
    }
    if (!tool.url.startsWith('http')) return;
    const availW = window.screen.availWidth || window.innerWidth || 1366;
    const availH = window.screen.availHeight || window.innerHeight || 768;
    const width = Math.min(640, Math.round(availW * 0.46));
    const height = Math.round(availH * 0.9);
    const left = Math.max(0, availW - width - 20);
    const reopened = window.open(
      tool.url,
      `cpmai_tool_${tool.id}`,
      `width=${width},height=${height},left=${left},top=30,resizable=yes,scrollbars=yes`
    );
    if (reopened) {
      handlePopoutOpened(tool, reopened);
    }
  };

  useEffect(() => {
    const pruneClosedPopouts = () => {
      setActivePopoutTools((prev) => {
        const next = prev.filter((t) => {
          const w = popoutWindowsRef.current[t.id];
          if (!w || w.closed) {
            delete popoutWindowsRef.current[t.id];
            return false;
          }
          return true;
        });
        return next.length === prev.length ? prev : next;
      });
    };

    window.addEventListener('focus', pruneClosedPopouts);
    const interval = window.setInterval(pruneClosedPopouts, 2500);
    return () => {
      window.removeEventListener('focus', pruneClosedPopouts);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const onOpenTool = (evt: Event) => {
      const detail = (evt as CustomEvent<{ tool?: ModuleToolItem; preferredMode?: 'side' | 'overlay' }>).detail;
      if (!detail?.tool) return;
      const defaultMode: 'side' | 'overlay' =
        detail.preferredMode || (typeof window !== 'undefined' && window.innerWidth >= 1024 ? 'side' : 'overlay');
      setActiveToolDock({ tool: detail.tool, mode: defaultMode });
      const existingWin = popoutWindowsRef.current[detail.tool.id];
      if (existingWin && !existingWin.closed) {
        try {
          existingWin.focus();
        } catch {}
      }
    };

    const onOpenBuiltIn = (evt: Event) => {
      const detail = (evt as CustomEvent<{ action?: string }>).detail;
      if (detail?.action === 'markdown_studio') {
        setIsMarkdownStudioOpen(true);
      }
    };

    window.addEventListener(CPMAI_OPEN_TOOL_EVENT, onOpenTool);
    window.addEventListener(CPMAI_OPEN_BUILTIN_TOOL_EVENT, onOpenBuiltIn);
    return () => {
      window.removeEventListener(CPMAI_OPEN_TOOL_EVENT, onOpenTool);
      window.removeEventListener(CPMAI_OPEN_BUILTIN_TOOL_EVENT, onOpenBuiltIn);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.style.setProperty(
      '--cpai-module-zoom',
      isPresentationMode ? String(presentationZoom) : '1'
    );
  }, [isPresentationMode, presentationZoom]);

  const isViewportScrollLocked = page === 0 && isPage0ModuleViewportLocked;
  const shouldSealOuterViewport = isViewportScrollLocked;

  const refreshCurriculumLocks = () => {
    lmsApi.fetchCurriculumLocks().then((res) => {
      if (res?.locks && res.locks.length > 0) {
        setSessionLocks(res.locks);
      }
    }).catch(() => {});
  };

  // Run on mount and listen to lock updates
  useEffect(() => {
    refreshCurriculumLocks();
    const handleUpdate = () => refreshCurriculumLocks();
    window.addEventListener('cpmai_curriculum_locks_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('cpmai_curriculum_locks_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  useEffect(() => {
    try {
      if (page !== 'verify') {
        localStorage.setItem('cpmai_active_page_v1', page.toString());
      }
      if (typeof window !== 'undefined') {
        if (page === 'verify') {
          if (!isVerifyRouteUrl(window.location.pathname, window.location.search)) {
            const url = new URL(window.location.href);
            url.searchParams.set('page', 'verify');
            window.history.replaceState({}, '', url.toString());
          }
        } else {
          const cleaned = getCleanedUrlAfterVerify(
            window.location.pathname,
            window.location.search
          );
          const url = new URL(cleaned, window.location.origin);
          if (page === 'landing') {
            url.searchParams.delete('page');
          } else {
            url.searchParams.set('page', page.toString());
          }
          window.history.replaceState({}, '', url.toString());
        }
      }
    } catch {}
  }, [page]);

  useEffect(() => {
    const saved = authApi.getSavedUser();
    if (saved) {
      if (isAuthorizedAdminUser(saved)) {
        saved.role = 'admin';
      }
      setCurrentUser(saved);
    }
    authApi.fetchCurrentUser().then((u) => {
      if (u) {
        if (isAuthorizedAdminUser(u)) {
          u.role = 'admin';
        }
        setCurrentUser(u);
      } else if (!authApi.getToken()) {
        setCurrentUser(null);
      }
    });
  }, []);

  useEffect(() => {
    if (!currentUser) {
      setAiQuota(null);
      setIsTutorOpen(false);
      return;
    }
    refreshCurriculumLocks();
    let active = true;
    lmsApi.fetchAiTutorQuota().then((q) => {
      if (active && q) setAiQuota(q);
    });
    const onQuotaUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<AiQuotaState>).detail;
      if (detail) setAiQuota(detail);
    };
    window.addEventListener('cpmai_ai_quota_updated', onQuotaUpdated);
    return () => {
      active = false;
      window.removeEventListener('cpmai_ai_quota_updated', onQuotaUpdated);
    };
  }, [currentUser]);

  const isSessionLocked = (sessionNum: number): boolean => {
    if (sessionNum <= 1) return false; // Sessions 0 & 1 always accessible
    if (adminBypassLock && isUserAdmin(currentUser)) return false; // Explicit admin bypass only

    // 1. Check in sessionLocks state
    const lock = sessionLocks.find((l) => l.sessionNum === sessionNum);
    if (lock) {
      return !lock.isUnlocked;
    }

    // 2. Check local admin overrides
    try {
      const raw = localStorage.getItem('cpmai_admin_session_locks');
      if (raw) {
        const localLocks = JSON.parse(raw);
        if (localLocks[sessionNum] !== undefined) {
          return !localLocks[sessionNum];
        }
      }
    } catch {}

    // Default for sessions >= 2 is locked until explicitly unlocked by admin
    return true;
  };

  // Strict full-platform authentication: unauthenticated users are gated before rendering any view.
  useEffect(() => {
    if (!currentUser) {
      setIsTutorOpen(false);
    }
  }, [currentUser]);

  // Page 0 state (Applied LLM Fundamentals & Prompting Toolkit Sandbox)
  const [page0Content, setPage0Content] = useState('');

  // Page 1 state
  const [read, setRead] = useState(false);
  const [story, setStory] = useState('');
  const [bg, setBg] = useState('');
  const [obj, setObj] = useState('');
  const [qs, setQs] = useState<string[]>([]);
  const [ans, setAns] = useState<Record<number, number>>({});

  // Page 2 state (What problem are you solving with AI in this iteration?)
  const [page2Content, setPage2Content] = useState('');

  // Page 3 state (What are the objective measures of success for this project iteration?)
  const [page3Content, setPage3Content] = useState('');

  // Page 4 state (Subtask: Cost-Benefit Analysis: What is the cost and time budget for this project?)
  const [page4Content, setPage4Content] = useState('');

  // Page 5 state (What is the expected ROI for this project?)
  const [page5Content, setPage5Content] = useState('');

  // Page 6 state (Task Group: Cognitive Project Requirements / Task: Cognitive Requirements - Slide 16)
  const [page6Content, setPage6Content] = useState('');

  // Page 7 state (Why is an AI solution needed for this project? - Slide 17)
  const [page7Content, setPage7Content] = useState('');

  // Page 8 state (Noncognitive Technologies & Alternatives - Slide 18)
  const [page8Content, setPage8Content] = useState('');

  // Page 9 state (Cognitive Objectives: Enumerate the specific objectives - Slide 19)
  const [page9Content, setPage9Content] = useState('');

  // Page 10 state (Cognitive Outcomes: Goals, Criteria, Subjective Judgment - Slide 20)
  const [page10Content, setPage10Content] = useState('');

  // Page 11 state (AI Success Criteria: Unique Capabilities & Skeptic Proof - Slide 21)
  const [page11Content, setPage11Content] = useState('');

  // Page 12 state (AI Patterns: The Seven Patterns of AI as Accelerators - Slide 22)
  const [page12Content, setPage12Content] = useState('');

  // Page 13 state (Which patterns are being used in this project? - Slide 23)
  const [page13Content, setPage13Content] = useState('');

  // Page 14 state (Task Group: Assess Situation / Tasks: Resource Requirements & Schedule Requirements - Slide 24)
  const [page14Content, setPage14Content] = useState('');

  // Page 15 state (Task Group: Assess Situation / Task: Resource Requirements - Technology & Skills Inventory - Slide 25)
  const [page15Content, setPage15Content] = useState('');

  // Page 16 state (Task Group: Assess Situation / Task: Schedule Requirements - Slide 26)
  const [page16Content, setPage16Content] = useState('');

  // Page 17 state (Slide 27: Project Constraints & Acceptable Model Performance Values)
  const [page17Content, setPage17Content] = useState('');

  // Page 18 state (Slide 28: Figure 3 Confusion Matrix & Acceptable Model Performance Values)
  const [page18Content, setPage18Content] = useState('');

  // Page 19 state (Slide 29: Desired Performance Metrics & Sensitivities)
  const [page19Content, setPage19Content] = useState('');

  // Page 20 state (Slide 30: Task Acceptable KPI Performance Values)
  const [page20Content, setPage20Content] = useState('');

  // Page 21 state (Slide 31: Required Technology KPIs)
  const [page21Content, setPage21Content] = useState('');

  const [toastMsg, setToastMsg] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [cloudStatus, setCloudStatus] = useState<'idle' | 'synced' | 'error'>('idle');

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem(LEGACY_KEY_21) ||
        localStorage.getItem(LEGACY_KEY_20) ||
        localStorage.getItem(LEGACY_KEY_19) ||
        localStorage.getItem(LEGACY_KEY_18) ||
        localStorage.getItem(LEGACY_KEY_17) ||
        localStorage.getItem(LEGACY_KEY_16) ||
        localStorage.getItem(LEGACY_KEY_15) ||
        localStorage.getItem(LEGACY_KEY_14) ||
        localStorage.getItem(LEGACY_KEY_13) ||
        localStorage.getItem(LEGACY_KEY_12) ||
        localStorage.getItem(LEGACY_KEY_11) ||
        localStorage.getItem(LEGACY_KEY_10) ||
        localStorage.getItem(LEGACY_KEY_9) ||
        localStorage.getItem(LEGACY_KEY_8) ||
        localStorage.getItem(LEGACY_KEY_7) ||
        localStorage.getItem(LEGACY_KEY_6) ||
        localStorage.getItem(LEGACY_KEY_5) ||
        localStorage.getItem(LEGACY_KEY_4) ||
        localStorage.getItem(LEGACY_KEY_3) ||
        localStorage.getItem(LEGACY_KEY_2) ||
        localStorage.getItem(LEGACY_KEY);

      if (stored) {
        const d = JSON.parse(stored);
        if (d.lang) setLang(d.lang);
        if (d.theme) setTheme(d.theme);
        if (d.page0Content) setPage0Content(d.page0Content);
        if (d.read !== undefined) setRead(d.read);
        if (d.story) setStory(d.story);
        if (d.bg) setBg(d.bg);
        if (d.obj) setObj(d.obj);
        if (Array.isArray(d.qs)) setQs(d.qs);
        if (d.ans) setAns(d.ans);
        if (d.page2Content) setPage2Content(d.page2Content);
        if (d.page3Content) setPage3Content(d.page3Content);
        if (d.page4Content) setPage4Content(d.page4Content);
        if (d.page5Content) setPage5Content(d.page5Content);
        if (d.page6Content) setPage6Content(d.page6Content);
        if (d.page7Content) setPage7Content(d.page7Content);
        if (d.page8Content) setPage8Content(d.page8Content);
        if (d.page9Content) setPage9Content(d.page9Content);
        if (d.page10Content) setPage10Content(d.page10Content);
        if (d.page11Content) setPage11Content(d.page11Content);
        if (d.page12Content) setPage12Content(d.page12Content);
        if (d.page13Content) setPage13Content(d.page13Content);
        if (d.page14Content) setPage14Content(d.page14Content);
        if (d.page15Content) setPage15Content(d.page15Content);
        if (d.page16Content) setPage16Content(d.page16Content);
        if (d.page17Content) setPage17Content(d.page17Content);
        if (d.page18Content) setPage18Content(d.page18Content);
        if (d.page19Content) setPage19Content(d.page19Content);
        if (d.page20Content) setPage20Content(d.page20Content);
        if (d.page21Content) setPage21Content(d.page21Content);
      }
    } catch {
      // Ignore parse error
    }
  }, []);

  // Save to localStorage on state changes
  useEffect(() => {
    const data = {
      page,
      lang,
      theme,
      page0Content,
      read,
      story,
      bg,
      obj,
      qs,
      ans,
      page2Content,
      page3Content,
      page4Content,
      page5Content,
      page6Content,
      page7Content,
      page8Content,
      page9Content,
      page10Content,
      page11Content,
      page12Content,
      page13Content,
      page14Content,
      page15Content,
      page16Content,
      page17Content,
      page18Content,
      page19Content,
      page20Content,
      page21Content
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Storage unavailable
    }
  }, [page, lang, theme, page0Content, read, story, bg, obj, qs, ans, page2Content, page3Content, page4Content, page5Content, page6Content, page7Content, page8Content, page9Content, page10Content, page11Content, page12Content, page13Content, page14Content, page15Content, page16Content, page17Content, page18Content, page19Content, page20Content, page21Content]);

  // Sync document language, direction, and theme
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    document.title = lang === 'fa'
      ? 'کتاب کار CPMAI · فاز اول (درک کسب‌وکار) | مشاوران مدیریت کسب و کار اوج'
      : 'CPMAI Workbook · Phase I: Business Understanding | OWJ Business Council';
  }, [lang, theme]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  const handleOnboardingComplete = (updatedUser: UserProfile) => {
    setCurrentUser(updatedUser);
    refreshCurriculumLocks();
    const levelName =
      updatedUser.aiLevel === 'beginner'
        ? (lang === 'fa' ? 'مقدماتی' : 'Beginner')
        : updatedUser.aiLevel === 'intermediate'
        ? (lang === 'fa' ? 'متوسط' : 'Intermediate')
        : (lang === 'fa' ? 'پیشرفته' : 'Advanced');

    showToast(
      lang === 'fa'
        ? `اطلاعات با موفقیت ثبت شد. آزمون سطح‌سنجی متناسب با سطح ${levelName} برای شما آماده است.`
        : `Profile saved. Placement quiz calibrated to ${levelName} track is ready!`
    );
    setPage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    authApi.logout();
    setCurrentUser(null);
    setAiQuota(null);
    setIsTutorOpen(false);
    setPage('landing');
    showToast(
      lang === 'fa'
        ? 'با موفقیت از حساب خود خارج شدید.'
        : 'Signed out successfully.'
    );
  };

  const handleCopyAll = () => {
    let fullText = lang === 'fa'
      ? `=== کتاب کار CPMAI: فاز اول درک کسب‌وکار ===\nمشاوران مدیریت کسب و کار اوج (owjbc.com)\n\n`
      : `=== CPMAI Workbook: Phase I Business Understanding ===\nOWJ Business Council (owjbc.com)\n\n`;

    // Page 0
    if (page0Content.trim()) {
      fullText += lang === 'fa'
        ? `--- صفحه ۰: پیش‌نویس کارگاه پرامپت LLM ---\n${page0Content}\n\n`
        : `--- Page 0: LLM Prompt Sandbox Draft ---\n${page0Content}\n\n`;
    }

    // Page 1
    fullText += lang === 'fa' ? `--- صفحه ۱: اهداف کسب‌وکار ---\n` : `--- Page 1: Determine Business Objectives ---\n`;
    fullText += `${lang === 'fa' ? 'داستان کاربر اسپرینت:' : 'Sprint User Story:'} ${story || 'N/A'}\n\n`;
    fullText += `${lang === 'fa' ? 'پس‌زمینه کسب‌وکار:' : 'Background:'}\n${bg || 'N/A'}\n\n`;
    fullText += `${lang === 'fa' ? 'هدف اصلی کسب‌وکار:' : 'Primary Business Objective:'}\n${obj || 'N/A'}\n\n`;
    fullText += `${lang === 'fa' ? 'پرسش‌های کسب‌وکاری مرتبط:' : 'Related Business Questions:'}\n`;
    if (qs.length > 0) {
      qs.forEach((q, i) => {
        fullText += `  ${i + 1}. ${q}\n`;
      });
    } else {
      fullText += `  (موردی ثبت نشده است)\n`;
    }

    // Page 2
    fullText += `\n` + (lang === 'fa'
      ? `--- صفحه ۲: حل چه مسئله‌ای با هوش مصنوعی در این تکرار؟ ---\nWhat problem are you solving with AI in this iteration?\n\n`
      : `--- Page 2: What problem are you solving with AI in this iteration? ---\n\n`);
    fullText += (page2Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + `\n\n`;

    // Page 3
    fullText += lang === 'fa'
      ? `--- صفحه ۳: معیارهای موفقیت کسب‌وکار در این تکرار ---\nWhat are the objective measures of success for this project iteration?\n\n`
      : `--- Page 3: Determine Business Success Criteria ---\nWhat are the objective measures of success for this project iteration?\n\n`;
    fullText += (page3Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + `\n\n`;

    // Page 4
    fullText += lang === 'fa'
      ? `--- صفحه ۴: تحلیل هزینه-فایده و بودجه (اسلاید ۱۴) ---\nSubtask: Cost-Benefit Analysis\nWhat is the cost and time budget for this project?\n\n`
      : `--- Page 4: Subtask: Cost-Benefit Analysis (Slide 14) ---\nWhat is the cost and time budget for this project?\n\n`;
    fullText += (page4Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + `\n\n`;

    // Page 5
    fullText += lang === 'fa'
      ? `--- صفحه ۵: برآورد نرخ بازگشت سرمایه (ROI) پروژه (اسلاید ۱۵) ---\nWhat is the expected ROI for this project?\n\n`
      : `--- Page 5: Expected ROI for this project (Slide 15) ---\nWhat is the expected ROI for this project?\n\n`;
    fullText += (page5Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + `\n\n`;

    // Page 6
    fullText += lang === 'fa'
      ? `--- صفحه ۶: الزامات پروژه‌های شناختی و خط مبنای اکتشافی (اسلاید ۱۶) ---\nTask Group: Cognitive Project Requirements / Task: Cognitive Requirements\n\n`
      : `--- Page 6: Task Group: Cognitive Project Requirements / Task: Cognitive Requirements (Slide 16) ---\n\n`;
    fullText += (page6Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + `\n\n`;

    // Page 7
    fullText += lang === 'fa'
      ? `--- صفحه ۷: چرا برای این پروژه به یک راه‌حل هوش مصنوعی نیاز است؟ (اسلاید ۱۷) ---\nWhy is an AI solution needed for this project?\n\n`
      : `--- Page 7: Why is an AI solution needed for this project? (Slide 17) ---\n\n`;
    fullText += (page7Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + `\n\n`;

    // Page 8
    fullText += lang === 'fa'
      ? `--- صفحه ۸: مؤلفه‌های غیرشناختی و جایگزین‌های اتوماسیون (اسلاید ۱۸) ---\nTask: Cognitive Requirements\nپرسش ۱: What are the noncognitive (non-AI) portions of this project that will be used in conjunction with the cognitive components?\nپرسش ۲: Are non-cognitive automation alternatives possible for this iteration? If so, why are they not being used for this project iteration?\n\n`
      : `--- Page 8: Noncognitive Portions & Automation Alternatives (Slide 18) ---\nTask: Cognitive Requirements\nQuestion 1: What are the noncognitive (non-AI) portions of this project that will be used in conjunction with the cognitive components?\nQuestion 2: Are non-cognitive automation alternatives possible for this iteration? If so, why are they not being used for this project iteration?\n\n`;
    fullText += (page8Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + `\n\n`;

    // Page 9
    fullText += lang === 'fa'
      ? `--- صفحه ۹: اهداف شناختی پروژه (اسلاید ۱۹) ---\nTask Group: Cognitive Project Requirements\nTask: Cognitive Requirements\nCognitive objectives: Enumerate the specific objectives\n\n`
      : `--- Page 9: Cognitive Objectives (Slide 19) ---\nTask Group: Cognitive Project Requirements\nTask: Cognitive Requirements\nCognitive objectives: Enumerate the specific objectives\n\n`;
    fullText += (page9Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + `\n\n`;

    // Page 10
    fullText += lang === 'fa'
      ? `--- صفحه ۱۰: نتایج و دستاوردهای شناختی (اسلاید ۲۰) ---\nTask Group: Cognitive Project Requirements\nTask: Cognitive Requirements\nCognitive outcomes: Detail specific outcomes, criteria & subjective judgments\n\n`
      : `--- Page 10: Cognitive Outcomes (Slide 20) ---\nTask Group: Cognitive Project Requirements\nTask: Cognitive Requirements\nCognitive outcomes: Detail specific outcomes, criteria & subjective judgments\n\n`;
    fullText += (page10Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + '\n\n';

    // Page 11
    fullText += lang === 'fa'
      ? `--- صفحه ۱۱: معیارهای موفقیت هوش مصنوعی (اسلاید ۲۱) ---\nTask Group: Cognitive Project Requirements\nTask: Cognitive Requirements / AI Success Criteria\nAI success criteria: Criteria for success, unique capabilities, superiority dimensions & satisfying skeptics\n\n`
      : `--- Page 11: AI Success Criteria (Slide 21) ---\nTask Group: Cognitive Project Requirements\nTask: Cognitive Requirements / AI Success Criteria\nAI success criteria: Criteria for success, unique capabilities, superiority dimensions & satisfying skeptics\n\n`;
    fullText += (page11Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + '\n\n';

    // Page 12
    fullText += lang === 'fa'
      ? `--- صفحه ۱۲: الگوهای هوش مصنوعی (اسلاید ۲۲) ---\nTask Group: Cognitive Project Requirements\nTask: Cognitive Requirements / AI Patterns (Figure 2: The Seven Patterns of AI)\nAI Patterns: Which patterns used, determination rationale & similar leverageable assets\n\n`
      : `--- Page 12: AI Patterns (Slide 22) ---\nTask Group: Cognitive Project Requirements\nTask: Cognitive Requirements / AI Patterns (Figure 2: The Seven Patterns of AI)\nAI Patterns: Which patterns used, determination rationale & similar leverageable assets\n\n`;
    fullText += (page12Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + '\n\n';

    // Page 13
    fullText += lang === 'fa'
      ? `--- صفحه ۱۳: تعیین الگوهای پروژه (اسلاید ۲۳) ---\nTask Group: Cognitive Project Requirements\nTask: Cognitive Requirements / Which patterns are being used in this project?\nAI Patterns Breakdown: Primary & secondary patterns, pipeline synergy, scope elimination & toolkits\n\n`
      : `--- Page 13: Which Patterns are Being Used (Slide 23) ---\nTask Group: Cognitive Project Requirements\nTask: Cognitive Requirements / Which patterns are being used in this project?\nAI Patterns Breakdown: Primary & secondary patterns, pipeline synergy, scope elimination & toolkits\n\n`;
    fullText += (page13Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + '\n\n';

    // Page 14
    fullText += lang === 'fa'
      ? `--- صفحه ۱۴: ارزیابی وضعیت — نیازمندی‌های منابع و زمان‌بندی (اسلاید ۲۴) ---\nTask Group: Assess Situation\nTask: Resource Requirements & Task: Schedule Requirements\nResources: Personnel/Skills, Compute/GPU hardware, Software/Data stack, Budget\nSchedule: Agile sprint cadence, CPMAI 6-phase stage-gates, Hard deadlines, Critical path dependencies\n\n`
      : `--- Page 14: Assess Situation — Resource & Schedule Requirements (Slide 24) ---\nTask Group: Assess Situation\nTask: Resource Requirements & Task: Schedule Requirements\nResources: Personnel/Skills, Compute/GPU hardware, Software/Data stack, Budget\nSchedule: Agile sprint cadence, CPMAI 6-phase stage-gates, Hard deadlines, Critical path dependencies\n\n`;
    fullText += (page14Content || '(محتوایی در بوم ثبت نشده است / No content entered)') + '\n\n';

    // Page 15
    fullText += lang === 'fa'
      ? `--- صفحه ۱۵: سیاهه منابع فناوری و مهارت‌های مورد نیاز (اسلاید ۲۵) ---\nTask Group: Assess Situation\nTask: Resource Requirements — Technology Resources & Skills Inventory\nTechnology: Hardware, AI/NLP Frameworks, Cloud Hosting, APIs & CI/CD\nSkills: Core ML/NLP, Solutions Architecture, Domain SME, Agile PM, Skill Gaps\n\n`
      : `--- Page 15: Technology Resources & Skills Inventory (Slide 25) ---\nTask Group: Assess Situation\nTask: Resource Requirements — Technology Resources & Skills Inventory\nTechnology: Hardware, AI/NLP Frameworks, Cloud Hosting, APIs & CI/CD\nSkills: Core ML/NLP, Solutions Architecture, Domain SME, Agile PM, Skill Gaps\n\n`;
    fullText += page15Content || '(محتوایی در بوم ثبت نشده است / No content entered)';

    // Page 16
    fullText += '\n\n' + (lang === 'fa'
      ? `--- صفحه ۱۶: الزامات زمان‌بندی و وابستگی‌های پروژه (اسلاید ۲۶) ---\nTask Group: Assess Situation\nTask: Schedule Requirements\nSchedule: 4-Month MVP, 2-to-4-week agile sprints, pilot testing\nConstraints: Budget < $1M, API dependencies, CCPA data permissions\n\n`
      : `--- Page 16: Task: Schedule Requirements (Slide 26) ---\nTask Group: Assess Situation\nTask: Schedule Requirements\nSchedule: 4-Month MVP, 2-to-4-week agile sprints, pilot testing\nConstraints: Budget < $1M, API dependencies, CCPA data permissions\n\n`);
    fullText += page16Content || '(محتوایی در بوم ثبت نشده است / No content entered)';

    // Page 17
    fullText += '\n\n' + (lang === 'fa'
      ? `--- صفحه ۱۷: محدودیت‌های تکمیلی و مقادیر عملکرد مدل (اسلاید ۲۷) ---\nTask Group: AI System Performance and Operation\nTask: Acceptable Model Performance Values\nConstraints: Budget limits, data volume/noise, legacy API rate limits, CCPA privacy, seasonal peak freeze\nPerformance: Probabilistic error awareness & baseline thresholds\n\n`
      : `--- Page 17: Project Constraints & Model Performance Values (Slide 27) ---\nTask Group: AI System Performance and Operation\nTask: Acceptable Model Performance Values\nConstraints: Budget limits, data volume/noise, legacy API rate limits, CCPA privacy, seasonal peak freeze\nPerformance: Probabilistic error awareness & baseline thresholds\n\n`);
    fullText += page17Content || '(محتوایی در بوم ثبت نشده است / No content entered)';

    // Page 18
    fullText += '\n\n' + (lang === 'fa'
      ? `--- صفحه ۱۸: ماتریس درهم‌ریختگی و مقادیر قابل قبول عملکرد مدل (اسلاید ۲۸) ---\nTask Group: AI System Performance and Operation\nTask: Acceptable Model Performance Values (Figure 3 Confusion Matrix)\nArtifacts: Accuracy, Precision, Recall, F1 Score, Max False Positive Rate\n\n`
      : `--- Page 18: Confusion Matrix & Model Performance Values (Slide 28) ---\nTask Group: AI System Performance and Operation\nTask: Acceptable Model Performance Values (Figure 3 Confusion Matrix)\nArtifacts: Accuracy, Precision, Recall, F1 Score, Max False Positive Rate\n\n`);
    fullText += page18Content || '(محتوایی در بوم ثبت نشده است / No content entered)';

    // Page 19
    fullText += '\n\n' + (lang === 'fa'
      ? `--- صفحه ۱۹: سنجه‌های مطلوب عملکرد و حساسیت‌ها (اسلاید ۲۹) ---\nTask Group: AI System Performance and Operation\nTask: Acceptable Model Performance Values (Slide 29)\nArtifact: Maximum Acceptable False Negative Rate (FNR)\nQ1: Desired / Required Performance Metrics\nQ2: Sensitivities to False Positives/Negatives & GenAI Inaccuracies\n\n`
      : `--- Page 19: Desired Performance Metrics & Sensitivities (Slide 29) ---\nTask Group: AI System Performance and Operation\nTask: Acceptable Model Performance Values (Slide 29)\nArtifact: Maximum Acceptable False Negative Rate (FNR)\nQ1: Desired / Required Performance Metrics\nQ2: Sensitivities to False Positives/Negatives & GenAI Inaccuracies\n\n`);
    fullText += page19Content || '(محتوایی در بوم ثبت نشده است / No content entered)';

    // Page 20
    fullText += '\n\n' + (lang === 'fa'
      ? `--- صفحه ۲۰: مقادیر قابل قبول سنجه‌های کلیدی عملکرد کسب‌وکار (اسلاید ۳۰) ---\nTask Group: AI System Performance and Operation\nTask: Acceptable KPI Performance Values (Slide 30)\nArtifacts: Required Business KPIs (Efficiency, CSAT, Error Reduction, Revenue)\nFinancial ROI & Cost Savings Estimation\n\n`
      : `--- Page 20: Acceptable Business KPI Performance Values (Slide 30) ---\nTask Group: AI System Performance and Operation\nTask: Acceptable KPI Performance Values (Slide 30)\nArtifacts: Required Business KPIs (Efficiency, CSAT, Error Reduction, Revenue)\nFinancial ROI & Cost Savings Estimation\n\n`);
    fullText += page20Content || '(محتوایی در بوم ثبت نشده است / No content entered)';

    // Page 21
    fullText += '\n\n' + (lang === 'fa'
      ? `--- صفحه ۲۱: سنجه‌های کلیدی عملکرد فناوری (اسلاید ۳۱) ---\nTask Group: AI System Performance and Operation\nTask: Acceptable KPI Performance Values — Required Technology KPIs (Slide 31)\nArtifacts: Latency SLAs, Cloud FinOps, Throughput, Error Rates, High Availability\n\n`
      : `--- Page 21: Required Technology KPIs (Slide 31) ---\nTask Group: AI System Performance and Operation\nTask: Acceptable KPI Performance Values — Required Technology KPIs (Slide 31)\nArtifacts: Latency SLAs, Cloud FinOps, Throughput, Error Rates, High Availability\n\n`);
    fullText += page21Content || '(محتوایی در بوم ثبت نشده است / No content entered)';

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullText).then(() => {
        showToast(lang === 'fa' ? 'پاسخ‌های هر ۲۱ صفحه کپی شد!' : 'Workbook answers for all 21 pages copied!');
      });
    }
  };

  const handleReset = () => {
    const confirmMsg = lang === 'fa'
      ? 'آیا از پاک کردن تمام پاسخ‌های واردشده در کتاب کار اطمینان دارید؟'
      : 'Clear all responses in the workbook?';
    if (!window.confirm(confirmMsg)) return;

    setRead(false);
    setStory('');
    setBg('');
    setObj('');
    setQs([]);
    setAns({});
    setPage2Content('');
    setPage3Content('');
    setPage4Content('');
    setPage5Content('');
    setPage6Content('');
    setPage7Content('');
    setPage8Content('');
    setPage9Content('');
    setPage10Content('');
    setPage11Content('');
    setPage12Content('');
    setPage13Content('');
    setPage14Content('');
    setPage15Content('');
    setPage16Content('');
    setPage17Content('');
    showToast(lang === 'fa' ? 'تمام پاسخ‌ها پاک شدند' : 'Workbook reset');
  };

  const handleSyncToCloud = async () => {
    setIsSyncing(true);
    try {
      const payload = {
        projectTitle: story || 'XYZ Company Customer Support Chatbot',
        organization: 'OWJ Business Council',
        studentName: 'CPMAI Practitioner',
        language: lang,
        theme: theme,
        pages: [
          { pageNumber: 1, contentText: `${story}\n\n${bg}\n\n${obj}`, contentJson: { story, bg, obj, qs }, isCompleted: true },
          { pageNumber: 2, contentText: page2Content, contentJson: { content: page2Content }, isCompleted: !!page2Content },
          { pageNumber: 3, contentText: page3Content, contentJson: { content: page3Content }, isCompleted: !!page3Content },
          { pageNumber: 4, contentText: page4Content, contentJson: { content: page4Content }, isCompleted: !!page4Content },
          { pageNumber: 5, contentText: page5Content, contentJson: { content: page5Content }, isCompleted: !!page5Content },
          { pageNumber: 6, contentText: page6Content, contentJson: { content: page6Content }, isCompleted: !!page6Content },
          { pageNumber: 7, contentText: page7Content, contentJson: { content: page7Content }, isCompleted: !!page7Content },
          { pageNumber: 8, contentText: page8Content, contentJson: { content: page8Content }, isCompleted: !!page8Content },
          { pageNumber: 9, contentText: page9Content, contentJson: { content: page9Content }, isCompleted: !!page9Content },
          { pageNumber: 10, contentText: page10Content, contentJson: { content: page10Content }, isCompleted: !!page10Content },
          { pageNumber: 11, contentText: page11Content, contentJson: { content: page11Content }, isCompleted: !!page11Content },
          { pageNumber: 12, contentText: page12Content, contentJson: { content: page12Content }, isCompleted: !!page12Content },
          { pageNumber: 13, contentText: page13Content, contentJson: { content: page13Content }, isCompleted: !!page13Content },
          { pageNumber: 14, contentText: page14Content, contentJson: { content: page14Content }, isCompleted: !!page14Content },
          { pageNumber: 15, contentText: page15Content, contentJson: { content: page15Content }, isCompleted: !!page15Content },
          { pageNumber: 16, contentText: page16Content, contentJson: { content: page16Content }, isCompleted: !!page16Content },
          { pageNumber: 17, contentText: page17Content, contentJson: { content: page17Content }, isCompleted: !!page17Content },
        ]
      };

      const res = await apiFetch('/api/workbooks/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setCloudStatus('synced');
        showToast(lang === 'fa' ? '✓ اطلاعات با پایگاه داده Neon همگام‌سازی شد.' : '✓ Synced with Neon PostgreSQL cloud database.');
      } else {
        setCloudStatus('error');
        showToast(lang === 'fa' ? 'خطا در ارتباط با سرور ابری' : 'Failed to sync with cloud database');
      }
    } catch {
      setCloudStatus('error');
      showToast(lang === 'fa' ? 'خطا در اتصال به اینترنت یا پایگاه داده' : 'Network/database connection error');
    } finally {
      setIsSyncing(false);
    }
  };

  // Compute live draft content of the currently selected workbook page for grounding the AI Tutor
  const getActivePageDraft = (): string => {
    switch (page) {
      case 0:
        return page0Content;
      case 1: {
        const parts: string[] = [];
        if (story.trim()) parts.push(`Sprint User Story: ${story}`);
        if (bg.trim()) parts.push(`Background: ${bg}`);
        if (obj.trim()) parts.push(`Primary Business Objective: ${obj}`);
        if (qs.length > 0) parts.push(`Business Questions:\n${qs.map((q, i) => `${i + 1}. ${q}`).join('\n')}`);
        return parts.join('\n\n');
      }
      case 2:
        return page2Content;
      case 3:
        return page3Content;
      case 4:
        return page4Content;
      case 5:
        return page5Content;
      case 6:
        return page6Content;
      case 7:
        return page7Content;
      case 8:
        return page8Content;
      case 9:
        return page9Content;
      case 10:
        return page10Content;
      case 11:
        return page11Content;
      case 12:
        return page12Content;
      case 13:
        return page13Content;
      case 14:
        return page14Content;
      case 15:
        return page15Content;
      case 16:
        return page16Content;
      case 17:
        return page17Content;
      case 18:
        return page18Content;
      case 19:
        return page19Content;
      case 20:
        return page20Content;
      case 21:
        return page21Content;
      default:
        return '';
    }
  };

  // Strict Full-Platform Mandatory Login Gate: NO platform UI is accessible without authentication
  if (!currentUser) {
    return (
      <AuthModal
        isOpen={true}
        blockingGate={true}
        verificationContext={page === 'verify'}
        onClose={() => {}}
        lang={lang}
        currentUser={null}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setIsAuthModalOpen(false);
          showToast(
            lang === 'fa'
              ? `خوش آمدید، ${user.displayName || user.email}`
              : `Welcome, ${user.displayName || user.email}`
          );
          if (page === 'landing' && user.isOnboarded) {
            setPage(0);
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onLogout={handleLogout}
      />
    );
  }

  // Dedicated Shareable Profile & Organization Verification Route (/verify or ?verify=1)
  if (page === 'verify') {
    return (
      <ProfileVerificationPage
        currentUser={currentUser}
        myCohort={myCohort}
        onVerificationComplete={(updatedUser, cohort) => {
          setCurrentUser(updatedUser);
          setVerifyBannerDismissed(true);
          if (cohort) {
            setMyCohort(cohort);
            setSearchedCohort(null);
          } else {
            loadMyCohort();
          }
          const nextTrack = resolveUserOrgTrack({
            cohort: cohort || null,
            currentUser: updatedUser,
            savedTrack: industryTrack
          });
          if (!isAdmin && nextTrack !== industryTrack) {
            setIndustryTrack(nextTrack);
            saveIndustryTrack(nextTrack);
            const nextDisc = getSavedDiscipline(nextTrack);
            setActiveDiscipline(nextDisc);
            saveDiscipline(nextDisc);
          }
          showToast('مشخصات و سازمان شما با موفقیت تأیید و ثبت شد.');
        }}
        onBackToPlatform={() => {
          setPage(currentUser.isOnboarded ? 0 : 'landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  // Agentify Enterprise Hero Landing Page (Pure English & Login-gated)
  // AJA Cinematic Brand Intro (Unseen Studio Inspired Experience)
  if (showBrandIntro) {
    return (
      <AjaBrandIntro
        onComplete={() => setShowBrandIntro(false)}
      />
    );
  }

  if (page === 'landing') {
    return (
      <>
        <AgentifyLanding
          onReplayIntro={() => setShowBrandIntro(true)}
          onOpenBookModal={() => setIsBookModalOpen(true)}
          onOpenMarkdownStudio={() => setIsMarkdownStudioOpen(true)}
          currentTrack={industryTrack}
          allowedTracks={allowedTracks}
          onSelectTrack={handleSelectIndustryTrack}
          onOpenTrackModal={() => setIsIndustryModalOpen(true)}
          onEnterApp={() => {
            setPage(0);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          currentUser={currentUser}
          onGoToQuiz={() => {
            setPage('quiz');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {/* User Authentication Modal (Admin & Google) */}
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          lang={lang}
          currentUser={currentUser}
          onOpenVerifyPage={() => {
            setIsAuthModalOpen(false);
            setPage('verify');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onLoginSuccess={(user) => {
            setCurrentUser(user);
            showToast(
              lang === 'fa'
                ? `خوش آمدید، ${user.displayName || user.email}`
                : `Welcome, ${user.displayName || user.email}`
            );
            if (user.isOnboarded) {
              setPage(0);
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onLogout={handleLogout}
        />

        {/* Mandatory Post-Registration Onboarding Modal */}
        {currentUser && !currentUser.isOnboarded && (
          <OnboardingModal
            isOpen={true}
            currentUser={currentUser}
            onComplete={handleOnboardingComplete}
            onLogout={handleLogout}
            lang={lang}
            industryTrack={industryTrack}
          />
        )}

        {/* Class Leaderboard Modal */}
        <ClassLeaderboardModal
          isOpen={isLeaderboardModalOpen}
          onClose={() => setIsLeaderboardModalOpen(false)}
          currentUser={currentUser}
          lang={lang}
        />

        {/* Admin Control Center Modal (Admin Only) */}
        {isUserAdmin(currentUser) && isAdminModalOpen && (
          <AdminControlCenterModal
            isOpen={isAdminModalOpen}
            onClose={() => {
              setIsAdminModalOpen(false);
              refreshCurriculumLocks();
            }}
            currentUser={currentUser}
            lang={lang}
          />
        )}

        <OwjMarkdownStudioModal
          isOpen={isMarkdownStudioOpen}
          onClose={() => setIsMarkdownStudioOpen(false)}
          lang={lang}
        />

        {(isUserAdmin(currentUser) || isTauriApp()) && (
          <InstructorStudioWorkspace
            isOpen={isInstructorStudioOpen}
            onClose={() => setIsInstructorStudioOpen(false)}
            lang={lang}
            activeLessonTitle={activePage0ModuleTitle || (typeof page === 'number' ? WORKBOOK_SESSION_META[page]?.titleFa : '')}
            activeLessonPrompt={page0Content}
            isExternalOverlayOpen={
              isAuthModalOpen ||
              isAdminModalOpen ||
              isDashboardOpen ||
              isMarkdownStudioOpen ||
              isBookModalOpen ||
              isIndustryModalOpen ||
              isDisciplineModalOpen ||
              isLeaderboardModalOpen
            }
            onOpenPopout={(url, label) => {
              releaseFullscreenTrapForSideWindow();
              openAiCompanionWindow(url, `owj_instructor_${label.replace(/\s+/g, '_')}`, true);
            }}
          />
        )}

        {/* LLM For Humans Book Modal */}
        <LlmForHumansBookModal
          isOpen={isBookModalOpen}
          onClose={() => setIsBookModalOpen(false)}
          industryTrack={industryTrack}
        />

        {/* Industry Track Selector Modal */}
        <IndustryTrackSelectorModal
          isOpen={isIndustryModalOpen}
          onClose={() => setIsIndustryModalOpen(false)}
          currentTrack={industryTrack}
          onSelectTrack={handleSelectIndustryTrack}
          allowedTracks={allowedTracks}
          orgTrackId={userOrgTrack}
          organizationLabel={activeCohort?.title}
        />

        {/* Discipline & Role Selector Modal */}
        <DisciplineSelectorModal
          isOpen={isDisciplineModalOpen}
          onClose={() => setIsDisciplineModalOpen(false)}
          currentTrack={industryTrack}
          currentDiscipline={activeDiscipline}
          currentRole={activeRole}
          onSelectDiscipline={handleSelectDiscipline}
          onSelectRole={handleSelectRole}
          onSelectTrack={isAdmin ? handleSelectIndustryTrack : undefined}
          isAdmin={isAdmin}
          lang={lang}
        />
      </>
    );
  }

  const utilityDropdownNode = isUtilityMenuOpen && (
    <div
      data-testid="topbar-utility-menu"
      dir={lang === 'fa' ? 'rtl' : 'ltr'}
      className="absolute top-full end-0 mt-2 w-72 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[0_8px_24px_rgba(31,35,40,0.08)] p-4 space-y-3.5 z-50 text-[13px] text-[var(--cpai-text)]"
    >
      <div className="font-bold text-[14px] text-[var(--cpai-text)] pb-2 border-b border-[var(--cpai-border)]">
        {lang === 'fa' ? 'تنظیمات و ابزارهای نمایش' : 'Display & View Controls'}
      </div>

      {isPresentationMode && (
        <div
          data-testid="presentation-zoom-controls"
          className="flex items-center justify-between gap-2"
          title={lang === 'fa' ? 'زوم کل ماژول در حالت ارائه' : 'Zoom Entire Module'}
        >
          <span className="text-[13px] font-medium text-[var(--cpai-muted)]">
            {lang === 'fa' ? 'بزرگ‌نمایی' : 'Module Zoom'}
          </span>
          <div className="inline-flex items-center gap-1 p-1 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface-subtle)]">
            <button
              type="button"
              data-testid="presentation-zoom-out"
              onClick={() => stepPresentationZoom(-0.1)}
              disabled={presentationZoom <= 0.8}
              className="p-1.5 rounded-lg text-[var(--cpai-text)] hover:bg-[var(--cpai-surface)] disabled:opacity-35 cursor-pointer"
              title={lang === 'fa' ? 'کوچک‌نمایی' : 'Zoom out'}
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-testid="presentation-zoom-reset"
              onClick={() => setPresentationZoom(1.05)}
              dir="ltr"
              className="px-2 py-0.5 text-[13px] font-mono font-bold text-[var(--cpai-primary)] hover:bg-[var(--cpai-surface)] rounded-md cursor-pointer tabular-nums"
              title={lang === 'fa' ? 'بازگشت به ۱۰۵٪' : 'Reset zoom to 105%'}
            >
              {Math.round(presentationZoom * 100)}%
            </button>
            <button
              type="button"
              data-testid="presentation-zoom-in"
              onClick={() => stepPresentationZoom(0.1)}
              disabled={presentationZoom >= 1.6}
              className="p-1.5 rounded-lg text-[var(--cpai-text)] hover:bg-[var(--cpai-surface)] disabled:opacity-35 cursor-pointer"
              title={lang === 'fa' ? 'بزرگ‌نمایی' : 'Zoom in'}
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'))}
          className="flex items-center justify-center gap-2 min-h-[38px] px-3 py-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] hover:border-[var(--cpai-primary)] text-[13px] font-medium text-[var(--cpai-text)] transition-colors cursor-pointer"
        >
          <Globe className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
          <span>{lang === 'fa' ? 'زبان: EN' : 'Language: فا'}</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          className="flex items-center justify-center gap-2 min-h-[38px] px-3 py-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] hover:border-[var(--cpai-primary)] text-[13px] font-medium text-[var(--cpai-text)] transition-colors cursor-pointer"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
              <span>{lang === 'fa' ? 'حالت روشن' : 'Light Mode'}</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
              <span>{lang === 'fa' ? 'حالت تاریک' : 'Dark Mode'}</span>
            </>
          )}
        </button>
      </div>

      <button
        type="button"
        onClick={() => {
          try {
            if (typeof document !== 'undefined') {
              if (document.fullscreenElement) {
                document.exitFullscreen?.().catch(() => {});
              } else {
                document.documentElement.requestFullscreen?.().catch(() => {});
              }
            }
          } catch {}
          setIsUtilityMenuOpen(false);
        }}
        className="w-full flex items-center justify-between gap-2 min-h-[38px] px-3 py-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] hover:border-[var(--cpai-primary)] text-[13px] font-medium text-[var(--cpai-text)] transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <Maximize2 className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
          <span>
            {isNativeFullscreen
              ? lang === 'fa' ? 'خروج از تمام‌صفحه مرورگر' : 'Exit Browser Fullscreen'
              : lang === 'fa' ? 'تمام‌صفحه مرورگر (F11)' : 'Browser Fullscreen'}
          </span>
        </span>
      </button>

      {isPresentationMode && (
        <button
          type="button"
          onClick={() => {
            setIsPresenterNotesOpen((prev) => !prev);
            setIsUtilityMenuOpen(false);
          }}
          data-testid="presenter-notes-toggle"
          aria-pressed={isPresenterNotesOpen}
          className={`w-full flex items-center justify-between gap-2 min-h-[38px] px-3 py-1.5 rounded-[10px] border text-[13px] font-medium transition-colors cursor-pointer ${
            isPresenterNotesOpen
              ? 'bg-[var(--cpai-primary-soft)] border-[var(--cpai-primary)] text-[var(--cpai-primary-strong)]'
              : 'bg-[var(--cpai-bg)] border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)]'
          }`}
        >
          <span className="flex items-center gap-2">
            <StickyNote className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
            <span>{lang === 'fa' ? 'یادداشت مدرس (N)' : 'Presenter Notes (N)'}</span>
          </span>
        </button>
      )}

      {(isUserAdmin(currentUser) || isTauriApp()) && (
        <button
          type="button"
          data-testid="utility-instructor-studio-btn"
          onClick={() => {
            setIsInstructorStudioOpen(true);
            setIsUtilityMenuOpen(false);
          }}
          className="w-full flex items-center justify-between gap-2 min-h-[38px] px-3 py-1.5 rounded-[10px] border border-[var(--cpai-primary)]/40 bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary-strong)] text-[13px] font-semibold transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Laptop className="w-4 h-4 shrink-0" />
            <span>{lang === 'fa' ? 'استودیو مدرس (اکانت AI + ضبط)' : 'Instructor Studio'}</span>
          </span>
        </button>
      )}

      {isPresentationMode && activePopoutTools.length > 0 && (
        <div className="pt-2 border-t border-[var(--cpai-border)] space-y-1.5">
          <div className="text-[13px] font-semibold text-[var(--cpai-muted)]">
            {lang === 'fa' ? 'پنجره‌های باز:' : 'Open Windows:'}
          </div>
          {activePopoutTools.map((pt) => (
            <button
              key={pt.id}
              type="button"
              data-testid={`bring-popout-front-${pt.id}`}
              onClick={() => {
                bringPopoutToFront(pt);
                setIsUtilityMenuOpen(false);
              }}
              className="w-full inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] bg-[var(--cpai-primary-soft)] border border-[var(--cpai-primary)]/30 text-[var(--cpai-primary-strong)] text-[13px] font-medium cursor-pointer"
            >
              <ToolBrandLogo toolId={pt.id} className="w-4 h-4 shrink-0" />
              <span>{lang === 'fa' ? `جلو آوردن ${pt.nameEn}` : pt.nameEn}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div
      className={`${
        shouldSealOuterViewport
          ? isPresentationMode
            ? 'h-[100dvh] overflow-hidden'
            : 'md:h-[100dvh] md:overflow-hidden min-h-[100dvh]'
          : 'min-h-[100dvh]'
      } bg-[var(--cpai-bg)] text-[var(--cpai-text)] transition-colors flex flex-col selection:bg-[var(--cpai-primary-soft)] selection:text-[var(--cpai-primary)]`}
    >
      {/* OWJ Content Protection Shield (Anti-Copy, Anti-Print, Anti-Snipping with Smart Prompt Whitelist) */}
      <ContentProtectionShield lang={lang} isAdmin={isUserAdmin(currentUser)} />

      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 w-full bg-[var(--cpai-surface)] border-b border-[var(--cpai-border)] transition-colors">
        {isPresentationMode ? (
          <div className="w-full px-4 sm:px-6 min-h-14 py-2 flex items-center justify-between gap-4 flex-nowrap">
            {/* Module Title Only */}
            <div className="min-w-0 flex-1">
              <h1 className="text-[18px] sm:text-[20px] font-bold text-[var(--cpai-text)] whitespace-normal break-words leading-snug">
                {page === 'quiz'
                  ? (lang === 'fa' ? 'آزمون سطح‌سنجی هوش مصنوعی' : 'AI Readiness Placement Quiz')
                  : page === 0
                  ? (activePage0ModuleTitle || (lang === 'fa' ? WORKBOOK_SESSION_META[0].titleFa : WORKBOOK_SESSION_META[0].titleEn))
                  : typeof page === 'number'
                  ? (lang === 'fa' ? WORKBOOK_SESSION_META[page]?.titleFa : WORKBOOK_SESSION_META[page]?.titleEn)
                  : ''}
              </h1>
            </div>

            {/* Small Utility Menu + Exit Presentation CTA Only */}
            <div className="flex items-center gap-2.5 shrink-0">
              <div ref={utilityMenuRef} className="relative">
                <button
                  type="button"
                  data-testid="presentation-utility-menu-btn"
                  aria-expanded={isUtilityMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setIsUtilityMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] hover:border-[var(--cpai-primary)] text-[13px] font-medium text-[var(--cpai-text)] transition-colors cursor-pointer whitespace-nowrap"
                  title={lang === 'fa' ? 'تنظیمات نمایش (زوم، زبان، حالت تاریک، تمام‌صفحه)' : 'Display Tools (Zoom, Language, Theme, Fullscreen)'}
                >
                  <SlidersHorizontal className="w-4 h-4 text-[var(--cpai-muted)] shrink-0" />
                  <span>{lang === 'fa' ? 'تنظیمات' : 'View'}</span>
                </button>
                {utilityDropdownNode}
              </div>

              <button
                type="button"
                onClick={togglePresentationMode}
                data-testid="presentation-mode-toggle"
                aria-pressed={true}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-[12px] text-[13.5px] font-semibold transition-colors bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white dark:text-[#0F1417] cursor-pointer shrink-0 whitespace-nowrap"
                title={lang === 'fa' ? 'خروج از حالت ارائه (Esc)' : 'Exit Presentation Mode (Esc)'}
              >
                <Minimize2 className="w-4 h-4 shrink-0" />
                <span>{lang === 'fa' ? 'خروج از حالت ارائه' : 'Exit Presentation'}</span>
              </button>
            </div>
          </div>
        ) : (
        <div className="w-full max-w-[1750px] mx-auto px-4 sm:px-6 min-h-15 py-1.5 flex items-center justify-between gap-3 flex-nowrap">
          {/* Section 1: Brand & Landing */}
          <div className="flex items-center gap-2.5 shrink-0">
            {SHOW_CPMAI_METHODOLOGY && (
              <button
                type="button"
                onClick={toggleSidebar}
                className={`flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[12px] border transition-colors cursor-pointer shrink-0 ${
                  isSidebarOpen
                    ? 'border-[var(--cpai-primary)] bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary-strong)]'
                    : 'border-[var(--cpai-border)] bg-[var(--cpai-bg)] hover:border-[var(--cpai-primary)] text-[var(--cpai-text)]'
                }`}
                title={lang === 'fa' ? 'نمایش / پنهان‌سازی سایدبار سرفصل‌ها' : 'Toggle Curriculum Sidebar'}
              >
                <Menu className="w-4 h-4 shrink-0" />
                <span className="text-[13px] font-semibold whitespace-nowrap hidden sm:inline">
                  {lang === 'fa' ? (isSidebarOpen ? 'بستن فهرست' : 'سرفصل‌ها') : (isSidebarOpen ? 'Hide' : 'Curriculum')}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setPage('landing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 group shrink-0 select-none cursor-pointer text-right bg-transparent border-none p-0"
              title={lang === 'fa' ? 'بازگشت به لندینگ پیج اولیه' : 'Back to Landing Page'}
            >
              <div className="bg-[var(--cpai-surface)] p-1 rounded-[10px] border border-[var(--cpai-border)] shrink-0 flex items-center justify-center">
                <img
                  src={OWJ_LOGO}
                  alt="OWJ"
                  className="h-6 w-auto min-w-[32px] max-w-[58px] object-contain shrink-0"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = OWJ_LOGO_FALLBACK;
                  }}
                />
              </div>
              <div className="hidden 2xl:flex flex-col shrink-0 text-start">
                <span className="font-bold text-[14px] text-[var(--cpai-text)] whitespace-nowrap group-hover:text-[var(--cpai-primary)] transition-colors">
                  {lang === 'fa' ? 'آکادمی هوش مصنوعی اوج' : 'OWJ AI Academy'}
                </span>
                <span className="text-[13px] text-[var(--cpai-muted)] whitespace-nowrap">
                  {lang === 'fa' ? 'مشاوران مدیریت اوج' : 'OWJ Business Council'}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setPage('landing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[var(--cpai-text)] hover:text-[var(--cpai-primary)] text-[13px] font-medium transition-colors cursor-pointer shrink-0"
              title={lang === 'fa' ? 'بازگشت به صفحه اصلی' : 'Back to Landing Page'}
            >
              <Home className="w-4 h-4 text-[var(--cpai-muted)] shrink-0" />
              <span className="hidden xl:inline">{lang === 'fa' ? 'صفحه اصلی' : 'Home'}</span>
            </button>
          </div>

          {/* Section 2: Active Track & Discipline */}
          <div className="flex items-center gap-2 shrink-0 min-w-0">
            <IndustryTrackSwitcher
              currentTrack={industryTrack}
              allowedTracks={allowedTracks}
              onSelectTrack={handleSelectIndustryTrack}
              onOpenSelectorModal={() => setIsIndustryModalOpen(true)}
              variant="dropdown"
              className="shrink-0"
            />
            <DisciplineBadge
              currentTrack={industryTrack}
              currentDiscipline={activeDiscipline}
              currentRole={activeRole}
              onClick={() => setIsDisciplineModalOpen(true)}
              lang={lang}
              className="shrink-0 hidden md:inline-flex"
            />
          </div>

          {/* Section 3: Calm Primary Navigation Controls + Single Utility Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsDashboardOpen(true)}
              data-testid="open-user-dashboard-btn"
              className="flex items-center gap-2 min-h-[38px] px-3.5 py-1.5 rounded-[12px] text-[13.5px] font-semibold transition-colors bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white dark:text-[#0F1417] cursor-pointer shrink-0 whitespace-nowrap"
              title={lang === 'fa' ? 'داشبورد کاربری و پیشرفت' : 'Open User Dashboard'}
            >
              {currentUser?.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.displayName}
                  className="w-5 h-5 rounded-md object-cover border border-white/40 shrink-0"
                />
              ) : (
                <LayoutDashboard className="w-4 h-4 shrink-0" />
              )}
              <span>{lang === 'fa' ? 'داشبورد من' : 'Dashboard'}</span>
              {activeCohort && (
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md bg-white/15 dark:bg-black/15 text-[13px] font-bold tabular-nums">
                  {buildExpectedLearningSummary(
                    activeCohort.reviewedModules,
                    activeCohort.nextModules
                  ).totalReviewedModules.toLocaleString('fa-IR')}/
                  {ORBIT_MODULES_CATALOG.length.toLocaleString('fa-IR')}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={toggleTutor}
              data-testid="ai-tutor-toggle-btn"
              className={`flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[12px] text-[13px] font-semibold transition-colors border cursor-pointer shrink-0 whitespace-nowrap ${
                isTutorOpen
                  ? 'bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary-strong)] border-[var(--cpai-primary)]'
                  : 'bg-[var(--cpai-surface)] text-[var(--cpai-text)] border-[var(--cpai-border)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)]'
              }`}
              title={lang === 'fa' ? 'مربی هوشمند AI' : 'CPMAI AI Tutor'}
            >
              <Bot className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
              <span className="hidden lg:inline whitespace-nowrap">
                {lang === 'fa' ? 'مربی هوشمند' : 'AI Tutor'}
              </span>
              {aiQuota && (
                <span
                  data-testid="navbar-ai-quota-badge"
                  className={`px-1.5 py-0.5 rounded-md text-[13px] font-semibold tabular-nums ${
                    aiQuota.isExhausted
                      ? 'bg-[var(--cpai-error-bg)] text-[var(--cpai-error)]'
                      : aiQuota.isUnlimited
                      ? 'bg-[var(--cpai-warning-bg)] text-[var(--cpai-warning-text)]'
                      : 'bg-[var(--cpai-surface-subtle)] text-[var(--cpai-muted)]'
                  }`}
                >
                  {aiQuota.isUnlimited
                    ? lang === 'fa'
                      ? 'نامحدود'
                      : '∞'
                    : lang === 'fa'
                    ? `${aiQuota.remaining.toLocaleString('fa-IR')}/${aiQuota.limit.toLocaleString('fa-IR')}`
                    : `${aiQuota.remaining}/${aiQuota.limit}`}
                </span>
              )}
            </button>

            {isUserAdmin(currentUser) && (
              <button
                type="button"
                onClick={() => setIsAdminModalOpen(true)}
                className="flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[12px] text-[13px] font-medium transition-colors border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)] cursor-pointer shrink-0 whitespace-nowrap"
                title={lang === 'fa' ? 'مدیریت دوره' : 'Admin Control Center'}
              >
                <ShieldCheck className="w-4 h-4 text-[var(--cpai-muted)] shrink-0" />
                <span className="hidden xl:inline whitespace-nowrap">{lang === 'fa' ? 'مدیریت' : 'Admin'}</span>
              </button>
            )}

            {(isUserAdmin(currentUser) || isTauriApp()) && (
              <button
                type="button"
                data-testid="open-instructor-studio-btn"
                onClick={() => setIsInstructorStudioOpen(true)}
                className="flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[12px] text-[13px] font-semibold transition-colors border border-[var(--cpai-primary)]/40 bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary-strong)] hover:bg-[var(--cpai-primary)] hover:text-white cursor-pointer shrink-0 whitespace-nowrap"
                title={lang === 'fa' ? 'استودیو اختصاصی مدرس (چنداکانتی AI + ضبط کلاس)' : 'OWJ Instructor Studio'}
              >
                <Laptop className="w-4 h-4 shrink-0" />
                <span className="hidden lg:inline whitespace-nowrap">
                  {lang === 'fa' ? 'استودیو مدرس' : 'Instructor App'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={togglePresentationMode}
              data-testid="presentation-mode-toggle"
              aria-pressed={false}
              className="flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[12px] text-[13px] font-semibold transition-colors border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)] cursor-pointer shrink-0 whitespace-nowrap"
              title={lang === 'fa' ? 'حالت ارائه پرژکتور' : 'Presentation Mode'}
            >
              <Maximize2 className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
              <span className="hidden md:inline whitespace-nowrap">{lang === 'fa' ? 'حالت ارائه' : 'Present'}</span>
            </button>

            {!currentUser && (
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-[13px] font-semibold rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <span>{lang === 'fa' ? 'ورود' : 'Sign In'}</span>
              </button>
            )}

            {/* Compact Overflow Utility Menu (Language, Theme, Browser Fullscreen) */}
            <div ref={utilityMenuRef} className="relative shrink-0">
              <button
                type="button"
                data-testid="topbar-utility-menu-btn"
                aria-expanded={isUtilityMenuOpen}
                aria-haspopup="menu"
                onClick={() => setIsUtilityMenuOpen((prev) => !prev)}
                className="inline-flex items-center justify-center min-h-[38px] min-w-[38px] p-2 rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[var(--cpai-muted)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)] transition-colors cursor-pointer"
                title={lang === 'fa' ? 'تنظیمات نمایش (زبان، حالت تاریک، تمام‌صفحه)' : 'Display Settings'}
                aria-label={lang === 'fa' ? 'تنظیمات نمایش' : 'Display Settings'}
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
              {utilityDropdownNode}
            </div>
          </div>
        </div>
        )}
      </header>

      {/* Workspace Body Layout (Sidebar + Main Workspace Area + Side Tool Dock) */}
      <div
        className={`flex-1 flex w-full mx-auto relative ${
          shouldSealOuterViewport
            ? isPresentationMode
              ? 'min-h-0 overflow-hidden '
              : 'md:min-h-0 md:overflow-hidden '
            : ''
        }${isPresentationMode ? 'max-w-none' : 'max-w-[1750px]'}`}
      >
        {/* Responsive Workspace Sidebar (Hidden while SHOW_CPMAI_METHODOLOGY is false) */}
        {SHOW_CPMAI_METHODOLOGY && !isPresentationMode && (
          <WorkspaceSidebar
            page={page}
            onSelectPage={setPage}
            lang={lang}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            isSessionLocked={isSessionLocked}
            onOpenBookModal={() => setIsBookModalOpen(true)}
            onOpenMarkdownStudio={() => setIsMarkdownStudioOpen(true)}
            industryTrack={industryTrack}
            disciplineId={activeDiscipline}
          />
        )}

        {/* Main Content Area */}
        <main className={`flex-1 w-full mx-auto min-w-0 transition-all duration-300 ${
          shouldSealOuterViewport
            ? isPresentationMode
              ? 'min-h-0 overflow-hidden flex flex-col '
              : 'md:min-h-0 md:overflow-hidden flex flex-col '
            : ''
        }${
          typeof page === 'number' && page >= 1 && page <= 21 ? 'cpmai-workbook-stage ' : ''
        }${
          isPresentationMode
            ? page === 0
              ? 'max-w-none px-4 sm:px-6 py-4 presentation-main'
              : 'max-w-6xl px-4 sm:px-8 lg:px-12 py-6 presentation-main'
            : page === 0
            ? isViewportScrollLocked
              ? 'max-w-[1720px] px-4 sm:px-6 lg:px-8 py-5'
              : 'max-w-[1520px] p-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6'
            : 'max-w-5xl p-4 sm:p-7 lg:p-10'
        }`}>
          {toastMsg && (
            <div className="mb-4 p-3 rounded-lg bg-[#e3f2ea] text-[#2f7d5b] dark:bg-[#173025] dark:text-[#63c496] text-xs sm:text-sm font-medium flex items-center gap-2 animate-fade-in">
              <Check className="w-4 h-4 shrink-0" />
              <span>{toastMsg}</span>
            </div>
          )}

          {currentUser &&
            !isUserAdmin(currentUser) &&
            !currentUser.organizationConfirmed &&
            !verifyBannerDismissed &&
            !isPresentationMode && (
              <div
                data-testid="org-verify-reminder-banner"
                className="mb-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 dark:bg-amber-500/15 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                  <Building2 className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5 sm:mt-0" />
                  <p className="text-amber-950 dark:text-amber-100 leading-relaxed">
                    <strong>تکمیل و تدقیق سازمان شرکت‌کننده:</strong>{' '}
                    لطفاً جهت قرارگیری دقیق در کلاس خود و جلوگیری از خطای دسته‌بندی خودکار، سازمان و مشخصات خود را تأیید فرمایید.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setPage('verify');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] transition-colors cursor-pointer"
                  >
                    تدقیق و تأیید مشخصات
                  </button>
                  <button
                    type="button"
                    onClick={() => setVerifyBannerDismissed(true)}
                    className="px-2 py-1.5 rounded-xl text-amber-800 dark:text-amber-200 hover:bg-amber-500/15 font-bold text-[11px] transition-colors cursor-pointer"
                  >
                    بعداً
                  </button>
                </div>
              </div>
            )}

        {/* Readiness Placement Quiz View */}
        {page === 'quiz' && (
          <InteractivePlacementQuiz
            lang={lang}
            currentUser={currentUser}
            disciplineId={activeDiscipline}
            industryTrack={industryTrack}
            onOpenLeaderboard={() => setIsLeaderboardModalOpen(true)}
            onNavigateToPage={(targetPage) => {
              setPage(targetPage as AppPage);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCloseQuiz={() => {
              setPage(0);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 0: Applied LLM Fundamentals & Prompting Toolkit */}
        {page === 0 && (
          <Page0LlmFundamentals
            lang={lang}
            content={page0Content}
            onChangeContent={setPage0Content}
            onGoToPage1={() => {
              navigateToPage(1);
            }}
            onOpenQuiz={() => {
              setPage('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            industryTrack={industryTrack}
            disciplineId={activeDiscipline}
            roleId={activeRole}
            isAdmin={isUserAdmin(currentUser)}
            isPresentationMode={isPresentationMode}
            presentationZoom={presentationZoom}
            onStepPresentationZoom={stepPresentationZoom}
            currentUser={currentUser}
            onOpenAuth={() => setIsAuthModalOpen(true)}
            onOpenAiTutor={() => setIsTutorOpen(true)}
            aiQuota={aiQuota}
            onModuleViewportLockChange={setIsPage0ModuleViewportLocked}
            onOrbitEntryVisibleChange={setIsPage0OrbitEntryVisible}
            onActiveModuleTitleChange={setActivePage0ModuleTitle}
            activeCohort={activeCohort}
            onOpenDashboard={() => setIsDashboardOpen(true)}
            onOpenDisciplineModal={() => setIsDisciplineModalOpen(true)}
            hideMethodologyCta={!SHOW_CPMAI_METHODOLOGY}
            externalModuleJump={dashboardModuleJump}
          />
        )}

        {/* Sleek Top CPMAI Workbook Step & Progress Bar (Pages 1 to 21) */}
        {!isPresentationMode && typeof page === 'number' && page >= 1 && page <= 21 && (
          <div className="mb-6 rounded-2xl bg-white dark:bg-[#131c24] border border-slate-200 dark:border-slate-800 px-4 sm:px-5 py-3.5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-1 rounded-lg bg-[#1f5163] dark:bg-[#6fb3c6] text-white dark:text-[#0b1117] text-[11px] font-mono font-bold shrink-0">
                  {lang === 'fa' ? `${page} از ۲۱` : `${page} / 21`}
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-slate-500 dark:text-slate-400 leading-snug">
                    {lang === 'fa' ? WORKBOOK_SESSION_META[page]?.groupFa : WORKBOOK_SESSION_META[page]?.groupEn}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {lang === 'fa' ? WORKBOOK_SESSION_META[page]?.titleFa : WORKBOOK_SESSION_META[page]?.titleEn}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <ModuleToolLogosStrip lang={lang} moduleKey="workbook" compact />
                <button
                  type="button"
                  onClick={() => navigateToPage((page - 1) as AppPage)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#18232e] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#1f5163] transition-colors cursor-pointer"
                >
                  {lang === 'fa' ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
                  <span>{lang === 'fa' ? 'صفحه قبل' : 'Prev'}</span>
                </button>
                {page < 21 && (
                  <button
                    type="button"
                    onClick={() => navigateToPage((page + 1) as AppPage)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1f5163] hover:bg-[#163d4b] dark:bg-[#6fb3c6] dark:hover:bg-[#5ca3b8] text-white dark:text-[#0b1117] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>{lang === 'fa' ? 'صفحه بعد' : 'Next'}</span>
                    {lang === 'fa' ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>
            </div>

            <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1f5163] dark:bg-[#6fb3c6] transition-all duration-300"
                style={{ width: `${Math.round((page / 21) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Page 1 (Matching Image 1) */}
        {page === 1 && (
          <Page1BusinessUnderstanding
            lang={lang}
            industryTrack={industryTrack}
            disciplineId={activeDiscipline}
            read={read}
            onToggleRead={setRead}
            story={story}
            onChangeStory={setStory}
            bg={bg}
            onChangeBg={setBg}
            obj={obj}
            onChangeObj={setObj}
            qs={qs}
            onAddQ={(newQuestion) => setQs(prev => [...prev, newQuestion])}
            onRemoveQ={(index) => setQs(prev => prev.filter((_, i) => i !== index))}
            ans={ans}
            onSelectAns={(qIdx, oIdx) => setAns(prev => ({ ...prev, [qIdx]: oIdx }))}
            onGoToPage0={() => {
              setPage(0);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage2={() => {
              setPage(2);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Curriculum Drip Gating for Locked Sessions */}
        {typeof page === 'number' && page >= 2 && isSessionLocked(page) ? (
          <div className="max-w-2xl mx-auto py-10 px-2 animate-fadeIn">
            <div className="rounded-2xl bg-white dark:bg-[#131c24] border border-slate-200 dark:border-slate-800 p-7 sm:p-8 text-center space-y-6 shadow-sm">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center justify-center">
                <Lock className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                  محتوای آموزشی قطره‌ای (Curriculum Drip Gating)
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  دسترسی به جلسه {page} در حال حاضر قفل است
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                  جهت همگامی یادگیری در کارگاه و طبق متدولوژی استقرار CPMAI، این جلسه پس از تدریس استاد در کلاس باز خواهد شد.
                </p>
              </div>

              {/* Admin Guidance & Bypass Button */}
              {isUserAdmin(currentUser) && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#18232e] border border-slate-200 dark:border-slate-700 text-right space-y-2 max-w-lg mx-auto">
                    <div className="flex items-center gap-2 text-xs font-bold text-purple-700 dark:text-purple-300">
                      <ShieldCheck className="w-4 h-4" />
                      <span>پیام برای مدیر ارشد (شما):</span>
                    </div>
                    <p className="text-[11px] text-purple-900/80 dark:text-purple-200/80 leading-relaxed">
                      این جلسه در حال حاضر برای دانشجویان این دوره قفل است. برای باز کردن عمومی آن به بخش «مرکز فرماندهی › مدیریت دسترسی قطره‌ای» مراجعه کنید، یا برای مشاهده موقت محتوا با مجوز ادمین دکمه زیر را بزنید.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => setAdminBypassLock(true)}
                        className="flex-1 py-2 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span>مشاهده محتوا با دسترسی ویژه ادمین (Bypass)</span>
                      </button>
                      <button
                        onClick={() => setIsAdminModalOpen(true)}
                        className="py-2 px-3 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 text-purple-700 dark:text-purple-300 font-bold text-xs transition-all cursor-pointer border border-purple-500/30"
                      >
                        تنظیمات قفل‌ها در پنل
                      </button>
                    </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => navigateToPage(1)}
                  className="px-5 py-2.5 rounded-xl bg-[#1f5163] hover:bg-[#163d4b] dark:bg-[#6fb3c6] dark:text-[#0b1117] text-white font-bold text-xs transition-all shadow-xs cursor-pointer"
                >
                  بازگشت به جلسه ۱ (درک کسب‌وکار)
                </button>
                <button
                  onClick={() => navigateToPage('quiz')}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#18232e] hover:border-[#1f5163] text-slate-800 dark:text-slate-100 font-bold text-xs transition-all cursor-pointer"
                >
                  شرکت در آزمون سطح‌سنجی
                </button>
                <button
                  onClick={() => setIsLeaderboardModalOpen(true)}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition-all shadow-xs cursor-pointer"
                >
                  مشاهده جدول رتبه‌بندی کلاس 🏆
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Page 2 (Matching Image 2) */}
            {page === 2 && (
          <Page2ProblemIteration
            lang={lang}
            industryTrack={industryTrack}
            disciplineId={activeDiscipline}
            content={page2Content}
            onChangeContent={setPage2Content}
            onGoToPage1={() => {
              setPage(1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage3={() => {
              setPage(3);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 3 (Matching Image 3) */}
        {page === 3 && (
          <Page3SuccessCriteria
            lang={lang}
            industryTrack={industryTrack}
            disciplineId={activeDiscipline}
            content={page3Content}
            onChangeContent={setPage3Content}
            onGoToPage2={() => {
              setPage(2);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage4={() => {
              setPage(4);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 4 (Matching Slide 14: Subtask: Cost-Benefit Analysis) */}
        {page === 4 && (
          <Page4CostBenefit
            lang={lang}
            industryTrack={industryTrack}
            disciplineId={activeDiscipline}
            content={page4Content}
            onChangeContent={setPage4Content}
            onGoToPage3={() => {
              setPage(3);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage5={() => {
              setPage(5);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 5 (Matching Slide 15: What is the expected ROI for this project?) */}
        {page === 5 && (
          <Page5ExpectedRoi
            lang={lang}
            industryTrack={industryTrack}
            disciplineId={activeDiscipline}
            content={page5Content}
            onChangeContent={setPage5Content}
            onGoToPage4={() => {
              setPage(4);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage6={() => {
              setPage(6);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 6 (Matching Slide 16: Task Group: Cognitive Project Requirements / Task: Cognitive Requirements) */}
        {page === 6 && (
          <Page6CognitiveRequirements
            lang={lang}
            content={page6Content}
            onChangeContent={setPage6Content}
            onGoToPage5={() => {
              setPage(5);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage7={() => {
              setPage(7);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 7 (Matching Slide 17: Why is an AI solution needed for this project?) */}
        {page === 7 && (
          <Page7WhyAiSolution
            lang={lang}
            content={page7Content}
            onChangeContent={setPage7Content}
            onGoToPage6={() => {
              setPage(6);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage8={() => {
              setPage(8);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 8 (Matching Slide 18: Task: Cognitive Requirements - Noncognitive portions & Automation alternatives) */}
        {page === 8 && (
          <Page8NoncognitiveAlternatives
            lang={lang}
            content={page8Content}
            onChangeContent={setPage8Content}
            onGoToPage7={() => {
              setPage(7);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage9={() => {
              setPage(9);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 9 (Matching Slide 19: Task: Cognitive Requirements - Cognitive objectives: Enumerate the specific objectives) */}
        {page === 9 && (
          <Page9CognitiveObjectives
            lang={lang}
            content={page9Content}
            onChangeContent={setPage9Content}
            onGoToPage8={() => {
              setPage(8);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage10={() => {
              setPage(10);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 10 (Matching Slide 20: Task Group: Cognitive Project Requirements / Task: Cognitive Requirements - Cognitive outcomes) */}
        {page === 10 && (
          <Page10CognitiveOutcomes
            lang={lang}
            content={page10Content}
            onChangeContent={setPage10Content}
            onGoToPage9={() => {
              setPage(9);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage11={() => {
              setPage(11);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 11 (Matching Slide 21: Task Group: Cognitive Project Requirements / Task: Cognitive Requirements / AI Success Criteria) */}
        {page === 11 && (
          <Page11AiSuccessCriteria
            lang={lang}
            content={page11Content}
            onChangeContent={setPage11Content}
            onGoToPage10={() => {
              setPage(10);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage12={() => {
              setPage(12);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 12 (Matching Slide 22: Task Group: Cognitive Project Requirements / Task: Cognitive Requirements - AI Patterns: Figure 2) */}
        {page === 12 && (
          <Page12AiPatterns
            lang={lang}
            content={page12Content}
            onChangeContent={setPage12Content}
            onGoToPage11={() => {
              setPage(11);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage13={() => {
              setPage(13);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 13 (Matching Slide 23: Task Group: Cognitive Project Requirements / Task: Cognitive Requirements - Which patterns are being used in this project?) */}
        {page === 13 && (
          <Page13WhichPatternsUsed
            lang={lang}
            content={page13Content}
            onChangeContent={setPage13Content}
            onGoToPage12={() => {
              setPage(12);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage14={() => {
              setPage(14);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 14 (Matching Slide 24: Task Group: Assess Situation / Tasks: Resource Requirements & Schedule Requirements) */}
        {page === 14 && (
          <Page14AssessSituation
            lang={lang}
            content={page14Content}
            onChangeContent={setPage14Content}
            onGoToPage13={() => {
              setPage(13);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage15={() => {
              setPage(15);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 15 (Matching Slide 25: Task Group: Assess Situation / Task: Resource Requirements - Technology Resources & Skills Inventory) */}
        {page === 15 && (
          <Page15TechnologyAndSkills
            lang={lang}
            content={page15Content}
            onChangeContent={setPage15Content}
            onGoToPage14={() => {
              setPage(14);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage16={() => {
              setPage(16);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 16 (Matching Slide 26: Task Group: Assess Situation / Task: Schedule Requirements) */}
        {page === 16 && (
          <Page16ScheduleRequirements
            lang={lang}
            content={page16Content}
            onChangeContent={setPage16Content}
            onGoToPage15={() => {
              setPage(15);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage17={() => {
              setPage(17);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 17 (Matching Slide 27: Project Constraints & Task: Acceptable Model Performance Values) */}
        {page === 17 && (
          <Page17ProjectConstraintsAndModelPerformance
            lang={lang}
            content={page17Content}
            onChangeContent={setPage17Content}
            onGoToPage16={() => {
              setPage(16);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage18={() => {
              setPage(18);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 18 (Matching Slide 28: Figure 3 Confusion Matrix & Task: Acceptable Model Performance Values) */}
        {page === 18 && (
          <Page18ModelPerformanceMetrics
            lang={lang}
            content={page18Content}
            onChangeContent={setPage18Content}
            onGoToPage17={() => {
              setPage(17);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage19={() => {
              setPage(19);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 19 (Matching Slide 29: Desired Performance Metrics & Sensitivities) */}
        {page === 19 && (
          <Page19ModelPerformanceRequirements
            lang={lang}
            content={page19Content}
            onChangeContent={setPage19Content}
            onGoToPage18={() => {
              setPage(18);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage20={() => {
              setPage(20);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 20 (Matching Slide 30: Task Acceptable KPI Performance Values) */}
        {page === 20 && (
          <Page20AcceptableKpiPerformanceValues
            lang={lang}
            content={page20Content}
            onChangeContent={setPage20Content}
            onGoToPage19={() => {
              setPage(19);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPage21={() => {
              setPage(21);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Page 21 (Matching Slide 31: Required Technology KPIs) */}
        {page === 21 && (
          <Page21RequiredTechnologyKpis
            lang={lang}
            content={page21Content}
            onChangeContent={setPage21Content}
            onGoToPage20={() => {
              setPage(20);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
          </>
        )}

        {/* Persistent, Collapsible Bottom Quick Navigation Panel (Hidden while SHOW_CPMAI_METHODOLOGY is false) */}
        {!isPresentationMode && !isViewportScrollLocked && (
        <>
        {SHOW_CPMAI_METHODOLOGY && (
        <section
          aria-label={lang === 'fa' ? 'ناوبری سریع پایین صفحه' : 'Bottom Quick Navigation'}
          className="mt-8 rounded-2xl bg-white dark:bg-[#131c24] border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden"
        >
          <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={typeof page !== 'number' || page <= 0}
                onClick={() => typeof page === 'number' && page > 0 && navigateToPage((page - 1) as AppPage)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#18232e] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#1f5163] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                {lang === 'fa' ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
                <span>{lang === 'fa' ? 'قبلی' : 'Prev'}</span>
              </button>

              <button
                type="button"
                disabled={typeof page !== 'number' || page >= 21}
                onClick={() => typeof page === 'number' && page < 21 && navigateToPage((page + 1) as AppPage)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1f5163] hover:bg-[#163d4b] dark:bg-[#6fb3c6] dark:hover:bg-[#5ca3b8] text-white dark:text-[#0b1117] text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <span>{lang === 'fa' ? 'بعدی' : 'Next'}</span>
                {lang === 'fa' ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="text-[13px] font-bold text-slate-700 dark:text-slate-200 leading-snug max-w-md">
              {page === 'quiz'
                ? (lang === 'fa' ? 'آزمون سطح‌سنجی هوش مصنوعی' : 'AI Readiness Placement Quiz')
                : typeof page === 'number'
                ? (lang === 'fa' ? WORKBOOK_SESSION_META[page]?.titleFa : WORKBOOK_SESSION_META[page]?.titleEn)
                : ''}
            </div>

            <button
              type="button"
              onClick={toggleBottomNav}
              aria-expanded={isBottomNavOpen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#18232e] hover:border-[#1f5163] text-xs font-bold text-[#1f5163] dark:text-[#6fb3c6] cursor-pointer transition-colors"
            >
              <span>{lang === 'fa' ? 'فهرست سریع مباحث و جلسات' : 'Quick Jump to All Sessions'}</span>
              {isBottomNavOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {isBottomNavOpen && (
            <div className="p-4 pt-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0f1720]/70 space-y-4 animate-fade-in">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateToPage(0)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    page === 0
                      ? 'bg-[#1f5163] text-white border-[#1f5163] dark:bg-[#6fb3c6] dark:text-[#0b1117]'
                      : 'bg-white dark:bg-[#131c24] text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#1f5163]'
                  }`}
                >
                  {lang === 'fa' ? '۰ · مبانی LLM و کارگاه ۵ جلسه‌ای' : '0 · LLM Fundamentals & Prompting'}
                </button>
                <button
                  type="button"
                  onClick={() => navigateToPage('quiz')}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    page === 'quiz'
                      ? 'bg-[#1f5163] text-white border-[#1f5163] dark:bg-[#6fb3c6] dark:text-[#0b1117]'
                      : 'bg-white dark:bg-[#131c24] text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#1f5163]'
                  }`}
                >
                  {lang === 'fa' ? 'آزمون تعیین سطح و گواهینامه' : 'Placement Quiz'}
                </button>
              </div>

              <div>
                <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-2">
                  {lang === 'fa' ? 'جلسات ۱ تا ۲۱ (فاز اول CPMAI: درک کسب‌وکار)' : 'CPMAI Phase I Sessions (1–21)'}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
                  {Array.from({ length: 21 }, (_, idx) => idx + 1).map((sessionNum) => {
                    const locked = isSessionLocked(sessionNum);
                    const isActive = page === sessionNum;
                    const meta = WORKBOOK_SESSION_META[sessionNum];
                    return (
                      <button
                        key={sessionNum}
                        type="button"
                        onClick={() => navigateToPage(sessionNum as AppPage)}
                        className={`p-2 rounded-xl border text-start transition-all cursor-pointer flex items-center justify-between gap-1.5 ${
                          isActive
                            ? 'bg-[#1f5163] text-white border-[#1f5163] dark:bg-[#6fb3c6] dark:text-[#0b1117] shadow-xs'
                            : locked
                            ? 'bg-slate-100/70 dark:bg-[#131c24]/60 text-slate-400 dark:text-slate-500 border-slate-200/70 dark:border-slate-800 hover:border-slate-300'
                            : 'bg-white dark:bg-[#131c24] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#1f5163]'
                        }`}
                        title={lang === 'fa' ? meta?.titleFa : meta?.titleEn}
                      >
                        <span className="text-[13px] font-bold leading-snug">
                          {lang === 'fa' ? `جلسه ${sessionNum}` : `S${sessionNum}`}
                        </span>
                        {locked && !isActive && <Lock className="w-3 h-3 shrink-0 opacity-70" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>
        )}

        {/* Reset Option and Auto-save indicator (Only shown for methodology workbook mode; Cloud Sync lives in User Dashboard) */}
        {SHOW_CPMAI_METHODOLOGY && (
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#2f7d5b]" />
              <span>{lang === 'fa' ? 'پاسخ‌های شما روی همین دستگاه ذخیره می‌شود.' : 'Your answers automatically save on this device.'}</span>
            </span>

            <button
              onClick={handleSyncToCloud}
              disabled={isSyncing}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#2f7d5b]/10 hover:bg-[#2f7d5b]/20 text-[#2f7d5b] dark:text-[#52b788] border border-[#2f7d5b]/30 transition-colors cursor-pointer text-xs font-medium"
              title={lang === 'fa' ? 'همگام‌سازی و ذخیره پاسخ‌ها در پایگاه داده ابری Neon' : 'Sync and save responses to Neon Cloud Database'}
            >
              <Cloud className="w-3.5 h-3.5" />
              <span>
                {isSyncing
                  ? (lang === 'fa' ? 'در حال ذخیره ابری...' : 'Syncing to cloud...')
                  : cloudStatus === 'synced'
                  ? (lang === 'fa' ? '✓ همگام با دیتابیس ابری نئون' : '✓ Synced with Neon DB')
                  : (lang === 'fa' ? 'ذخیره در پایگاه داده ابری نئون' : 'Save to Neon Cloud DB')}
              </span>
            </button>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-[#b3432f] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'fa' ? 'پاک کردن کل کتاب کار' : 'Clear all'}</span>
          </button>
        </div>
        )}

        {/* Footer with OWJ Council & PMI Copyright (Normal Scrolling Flow) */}
        <Footer lang={lang} />
        </>
        )}

        {/* Google OAuth & User Authentication Modal */}
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          lang={lang}
          currentUser={currentUser}
          onOpenVerifyPage={() => {
            setIsAuthModalOpen(false);
            setPage('verify');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onLoginSuccess={(user) => {
            setCurrentUser(user);
            showToast(
              lang === 'fa'
                ? `خوش آمدید، ${user.displayName || user.email}`
                : `Welcome, ${user.displayName || user.email}`
            );
          }}
          onLogout={handleLogout}
        />

        {/* Mandatory Post-Registration Onboarding Modal */}
        {currentUser && !currentUser.isOnboarded && (
          <OnboardingModal
            isOpen={true}
            currentUser={currentUser}
            onComplete={handleOnboardingComplete}
            onLogout={handleLogout}
            lang={lang}
            industryTrack={industryTrack}
          />
        )}

        {/* Class Leaderboard Modal */}
        <ClassLeaderboardModal
          isOpen={isLeaderboardModalOpen}
          onClose={() => setIsLeaderboardModalOpen(false)}
          currentUser={currentUser}
          lang={lang}
        />

        {/* Admin Control Center Modal (Admin Only) */}
        {isUserAdmin(currentUser) && isAdminModalOpen && (
          <AdminControlCenterModal
            isOpen={isAdminModalOpen}
            onClose={() => {
              setIsAdminModalOpen(false);
              refreshCurriculumLocks();
            }}
            currentUser={currentUser}
            lang={lang}
          />
        )}

        <OwjMarkdownStudioModal
          isOpen={isMarkdownStudioOpen}
          onClose={() => setIsMarkdownStudioOpen(false)}
          lang={lang}
        />

        {(isUserAdmin(currentUser) || isTauriApp()) && (
          <InstructorStudioWorkspace
            isOpen={isInstructorStudioOpen}
            onClose={() => setIsInstructorStudioOpen(false)}
            lang={lang}
            activeLessonTitle={activePage0ModuleTitle || (typeof page === 'number' ? WORKBOOK_SESSION_META[page]?.titleFa : '')}
            activeLessonPrompt={page0Content}
            isExternalOverlayOpen={
              isAuthModalOpen ||
              isAdminModalOpen ||
              isDashboardOpen ||
              isMarkdownStudioOpen ||
              isBookModalOpen ||
              isIndustryModalOpen ||
              isDisciplineModalOpen ||
              isLeaderboardModalOpen
            }
            onOpenPopout={(url, label) => {
              releaseFullscreenTrapForSideWindow();
              openAiCompanionWindow(url, `owj_instructor_${label.replace(/\s+/g, '_')}`, true);
            }}
          />
        )}

        {/* LLM For Humans Book Modal */}
        <LlmForHumansBookModal
          isOpen={isBookModalOpen}
          onClose={() => setIsBookModalOpen(false)}
          industryTrack={industryTrack}
        />

        {/* Industry Track Selector Modal (Strictly 2 Options: User's Org + Home & Family) */}
        <IndustryTrackSelectorModal
          isOpen={isIndustryModalOpen}
          onClose={() => setIsIndustryModalOpen(false)}
          currentTrack={industryTrack}
          onSelectTrack={handleSelectIndustryTrack}
          allowedTracks={allowedTracks}
          orgTrackId={userOrgTrack}
          organizationLabel={activeCohort?.title}
        />

        {/* Discipline & Role Selector Modal */}
        <DisciplineSelectorModal
          isOpen={isDisciplineModalOpen}
          onClose={() => setIsDisciplineModalOpen(false)}
          currentTrack={industryTrack}
          currentDiscipline={activeDiscipline}
          currentRole={activeRole}
          onSelectDiscipline={handleSelectDiscipline}
          onSelectRole={handleSelectRole}
          onSelectTrack={isAdmin ? handleSelectIndustryTrack : undefined}
          isAdmin={isAdmin}
          lang={lang}
        />

        {/* Consolidated User Dashboard Modal */}
        <UserDashboardModal
          isOpen={isDashboardOpen}
          onClose={() => setIsDashboardOpen(false)}
          lang={lang}
          theme={theme}
          onToggleLang={() => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'))}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          currentUser={currentUser}
          myCohort={myCohort}
          searchedCohort={searchedCohort}
          isCohortLoading={isCohortLoading}
          onRefreshCohort={loadMyCohort}
          onSetSearchedCohort={setSearchedCohort}
          industryTrack={industryTrack}
          orgTrackId={userOrgTrack}
          onSelectTrack={handleSelectIndustryTrack}
          onOpenTrackModal={() => setIsIndustryModalOpen(true)}
          activeDiscipline={activeDiscipline}
          onSelectDiscipline={handleSelectDiscipline}
          onOpenDisciplineModal={() => setIsDisciplineModalOpen(true)}
          aiQuota={aiQuota}
          onOpenAiTutor={() => setIsTutorOpen(true)}
          onOpenLeaderboard={() => setIsLeaderboardModalOpen(true)}
          onOpenMarkdownStudio={() => setIsMarkdownStudioOpen(true)}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onOpenAdmin={() => setIsAdminModalOpen(true)}
          isAdmin={isUserAdmin(currentUser)}
          onSelectModule={handleJumpToModuleFromDashboard}
          onSyncToCloud={handleSyncToCloud}
          isSyncing={isSyncing}
          cloudStatus={cloudStatus}
        />
        </main>

        {/* Side-by-Side In-Platform Tool Dock (Desktop Split Mode; Preserves Presentation Fullscreen) */}
        {activeToolDock && activeToolDock.mode === 'side' && (
          <div className="hidden lg:flex h-full min-h-0">
            <InPlatformToolDock
              lang={lang}
              tool={activeToolDock.tool}
              displayMode="side"
              onChangeDisplayMode={(nextMode) =>
                setActiveToolDock((prev) => (prev ? { ...prev, mode: nextMode } : null))
              }
              onSelectTool={(nextTool) =>
                setActiveToolDock((prev) => (prev ? { ...prev, tool: nextTool } : null))
              }
              onClose={() => setActiveToolDock(null)}
              sandboxPrompt={page0Content}
              onBeforePopout={releaseFullscreenTrapForSideWindow}
              onPopoutOpened={handlePopoutOpened}
              hasActivePopout={activePopoutTools.some((t) => t.id === activeToolDock.tool.id)}
              onFocusPopout={() => bringPopoutToFront(activeToolDock.tool)}
            />
          </div>
        )}

        {/* Contextual CPMAI AI Tutor Sidebar (Only mounted when explicitly opened) */}
        {!isPresentationMode && isTutorOpen && (
          <ContextualAiTutorSidebar
            isOpen={isTutorOpen}
            onClose={() => setIsTutorOpen(false)}
            page={page}
            lang={lang}
            industryTrack={industryTrack}
            disciplineId={activeDiscipline}
            roleId={activeRole}
            activePageDraft={getActivePageDraft()}
            initialQuota={aiQuota}
            onQuotaChange={setAiQuota}
          />
        )}
      </div>

      {/* Compact Viewport Footer Directly Visible on First Screen (Orbit Hub at 100% Zoom) */}
      {page === 0 && isPage0OrbitEntryVisible && !isPresentationMode && (
        <Footer lang={lang} compact />
      )}

      {/* Floating Overlay In-Platform Tool Dock (Always works in Presentation Mode & Mobile) */}
      {activeToolDock && (
        <div className={activeToolDock.mode === 'overlay' ? 'block' : 'lg:hidden'}>
          <InPlatformToolDock
            lang={lang}
            tool={activeToolDock.tool}
            displayMode="overlay"
            onChangeDisplayMode={(nextMode) =>
              setActiveToolDock((prev) => (prev ? { ...prev, mode: nextMode } : null))
            }
            onSelectTool={(nextTool) =>
              setActiveToolDock((prev) => (prev ? { ...prev, tool: nextTool } : null))
            }
            onClose={() => setActiveToolDock(null)}
            sandboxPrompt={page0Content}
            onBeforePopout={releaseFullscreenTrapForSideWindow}
            onPopoutOpened={handlePopoutOpened}
            hasActivePopout={activePopoutTools.some((t) => t.id === activeToolDock.tool.id)}
            onFocusPopout={() => bringPopoutToFront(activeToolDock.tool)}
          />
        </div>
      )}

      {/* Private Presenter Notes Floating Panel (Presentation Mode Only) */}
      {isPresentationMode && isPresenterNotesOpen && (
        <PresenterNotesPanel
          page={page}
          sessionTitle={
            page === 'quiz'
              ? (lang === 'fa' ? 'آزمون سطح‌سنجی هوش مصنوعی' : 'AI Readiness Placement Quiz')
              : typeof page === 'number'
              ? (lang === 'fa' ? WORKBOOK_SESSION_META[page]?.titleFa : WORKBOOK_SESSION_META[page]?.titleEn) || ''
              : ''
          }
          lang={lang}
          onClose={() => setIsPresenterNotesOpen(false)}
        />
      )}
    </div>
  );
}
