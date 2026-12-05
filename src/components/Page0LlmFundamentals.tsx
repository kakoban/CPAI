import React, { useState, useRef, useEffect, useLayoutEffect, useMemo, startTransition } from 'react';
import { Language } from '../types/cpmai';
import {
  Sparkles,
  ExternalLink,
  Copy,
  Check,
  Terminal,
  Zap,
  ShieldAlert,
  FileText,
  Layers,
  ArrowRight,
  ArrowLeft,
  MessageSquare,
  Code,
  FolderKanban,
  CheckCircle2,
  Info,
  Lightbulb,
  Play,
  RotateCcw,
  RotateCw,
  Bot,
  Scale,
  Building2,
  Factory,
  Train,
  FileSpreadsheet,
  ListChecks,
  BookCheck,
  AlertCircle,
  Download,
  Table,
  Database,
  Eye,
  ScrollText,
  BookmarkCheck,
  FileCheck2,
  Shield,
  Target,
  Users,
  Volume2,
  VolumeX,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  GripVertical,
  LayoutGrid,
  GitBranch,
  FolderTree,
  Rocket,
  Globe,
  BookOpen,
  AlertTriangle,
  Landmark,
  X as CloseIcon,
  Compass,
  List as ListIcon,
  ListTree,
  Maximize2,
  ZoomIn,
  ZoomOut,
  PanelRightClose,
  PanelRightOpen,
  ClipboardCheck,
  FlaskConical,
  ScanSearch,
  Calendar,
  Lock,
  Columns2
} from 'lucide-react';
import { createPortal } from 'react-dom';
import {
  FocusedActiveModuleBridgeSnapshot,
  FocusedStepDisplayModeProvider
} from './learning/FocusedLessonLayout';
import { AiToolsRadialModal } from './tools/AiToolsRadialModal';
import { getToolsForModule } from '../data/moduleToolsRegistry';
import { formatStepNumber } from '../utils/focusedLessonEngine';
import { SectionSpotlightZoom } from './common/SectionSpotlightZoom';
import { getDatasetsForTrack } from '../data/engineering_sample_datasets';
import {
  DEFAULT_ORBIT_SESSION_ORDER,
  computeOrbitNodePosition,
  computeOrbitStepDeg,
  getTopOrbitIndex,
  moveOrbitSessionInOrder,
  normalizeOrbitDeg,
  sanitizeOrbitSessionOrder,
  sortSessionsByOrbitOrder,
  stepOrbitSessionInOrder
} from '../utils/orbitLayout';
import { lmsApi } from '../services/lmsApi';
import { getContractsForTrack } from '../data/engineering_sample_contracts';
import { Page0EngineeringMasterclass } from './Page0EngineeringMasterclass';
import { NotebookLmWorkshop } from './NotebookLmWorkshop';
import { PayaHoldingArtifactSimulator } from './PayaHoldingArtifactSimulator';
import { HrArtifactsCanvasWorkshop } from './HrArtifactsCanvasWorkshop';
import { ClaudeEnterpriseConnectors } from './connectors/ClaudeEnterpriseConnectors';
import { SecurityGuardrailsModule } from './safety/SecurityGuardrailsModule';
import { ObsidianBrainSkillsWorkshop } from './obsidian/ObsidianBrainSkillsWorkshop';
import { DatabaseCrudWorkshop } from './DatabaseCrudWorkshop';
import { Session5OrchestrationModule, Session5VibeCodingModule } from './session5/Session5Capstones';
import { Session1MicrosoftOfficeModule } from './session1/Session1MicrosoftOfficeModule';
import {
  Session1WsIntroModule,
  Session1DriveArchiveModule,
  Session1SheetsFormsModule,
  Session1CalendarDocsModule,
  Session1AppsScriptModule,
  Session1ColabRegressionModule
} from './session1/Session1GoogleWorkspaceModules';
import {
  getWorkspaceAdaptation,
  resolveEffectiveDisciplineForTrack
} from '../utils/workspaceContextAdaptation';
import {
  Session2MarkdownMermaidModule,
  Session2GitDccModule,
  Session2StaticDeployModule,
  Session2GithubOpsModule
} from './session2/Session2GithubDccModules';
import { ContractsAndGemsModule } from './session3/ContractsAndGemsModule';
import {
  Session2PromptDefinitionModule,
  Session2RctoPromptingModule,
  Session2AiToolsModule,
  Session2PromptLibraryModule,
  Session2AdvancedFeaturesModule,
  Session2EngineeringDashboardsModule
} from './session2/Session2Modules';
import { LayoutDashboard } from 'lucide-react';
import {
  CohortScheduleRecord,
  OrbitCohortHighlights,
  computeOrbitCohortHighlights,
  isModuleReviewedByCohort,
  resolveEffectiveModuleCompletion
} from '../utils/cohortScheduleEngine';
import { AiQuotaState } from '../utils/aiQuotaEngine';
import { UserProfile } from '../types/auth';
import { ModuleExercisesView } from './ModuleExercisesView';
import {
  getModuleExerciseDeck,
  getTotalModuleExercisesCount,
  getCompletedExercisesCountForModule
} from '../data/moduleExercises';
import {
  DiagramWrapper,
  PipelineArchitectureDiagram,
  VisualTableComparisonDiagram,
  GitHubDccWorkflowDiagram,
  GitHubAnnotatedUiMockup,
  ContractAuditArchitectureDiagram,
  RctoFrameworkDiagram
} from './visuals/EngineeringVisualDiagrams';
import { getSessionCurriculumForTrack } from '../data/session1_and_5_curriculum';
import { OWJ_LOGO, OWJ_LOGO_FALLBACK } from '../data/logo';
import { IndustryTrackId, DisciplineId, EngineeringRoleId } from '../types/industryTrack';
import { getRoleDisplayMeta } from '../utils/disciplineAdaptation';
import { openAiCompanionWindow } from '../utils/companionWindow';
import {
  getDisciplineMetadata,
  getDisciplinePromptShowcase
} from '../data/disciplineExamplesRegistry';
import {
  playTactileSound,
  isTactileSoundEnabled,
  setTactileSoundEnabled
} from '../utils/uiSoundEffects';
import {
  ModuleTopicAnchor,
  dedupeAndFilterSectionAnchors,
  computeActiveSectionIndex,
  computeIntraModuleNextAction,
  computeIntraModulePrevAction,
  resolveNextOrbitTargetAfterModule
} from '../utils/moduleSectionStepper';

interface Page0Props {
  lang: Language;
  content: string;
  onChangeContent: (val: string) => void;
  onGoToPage1: () => void;
  onOpenQuiz?: () => void;
  industryTrack?: IndustryTrackId;
  disciplineId?: DisciplineId;
  roleId?: EngineeringRoleId;
  isAdmin?: boolean;
  isPresentationMode?: boolean;
  presentationZoom?: number;
  onStepPresentationZoom?: (delta: number) => void;
  currentUser?: UserProfile | null;
  onOpenAuth?: () => void;
  onOpenAiTutor?: () => void;
  aiQuota?: AiQuotaState | null;
  onModuleViewportLockChange?: (locked: boolean) => void;
  onOrbitEntryVisibleChange?: (visible: boolean) => void;
  onActiveModuleTitleChange?: (title: string) => void;
  activeCohort?: CohortScheduleRecord | null;
  onOpenDashboard?: () => void;
  onOpenDisciplineModal?: () => void;
  hideMethodologyCta?: boolean;
  externalModuleJump?: { moduleId: string; nonce: number } | null;
}

interface PromptItem {
  id: string;
  titleFa: string;
  titleEn: string;
  categoryFa: string;
  categoryEn: string;
  descriptionFa: string;
  descriptionEn: string;
  promptFa: string;
  promptEn: string;
  targetTools: string[];
}

interface RctoPillarExample {
  roleFa: string;
  roleEn: string;
  contextFa: string;
  contextEn: string;
  taskFa: string;
  taskEn: string;
  outputFa: string;
  outputEn: string;
}

const TRACK_RCTO_PILLARS: Record<IndustryTrackId, RctoPillarExample> = {
  CIVIL_INFRA: {
    roleFa: '«تو مهندس ارشد ژئوتکنیک و ناظر مقیم احداث خط مترو بر مبنای نشریه ۴۳۱۱ هستی...»',
    roleEn: '"You are a Lead Geotechnical Engineer and resident metro inspector adhering to Circular 4311..."',
    contextFa: '«دستگاه TBM در حال نزدیک شدن به تقاطع با لوله گاز پرفشار شهری در عمق ۱۸ متری است و داده‌های انکلینومتر نشست ۳ میلی‌متری را نشان می‌دهند...»',
    contextEn: '"The TBM drive is approaching a high-pressure municipal gas main at 18m depth with inclinometers recording 3mm settlement..."',
    taskFa: '«ریسک فرونشست را ارزیابی، پارامترهای بهینه فشار سینه کار را تعیین و دستور کار فوری برای شیفت بعد صادر کن...»',
    taskEn: '"Assess subsidence risk, calculate optimal face-support pressure, and prescribe immediate excavation instructions..."',
    outputFa: '«پاسخ را در یک جدول فنی ۴ ستونه شامل: [پارامتر TBM | مقدار فعلی | حد مجاز استاندارد | اقدام اصلاحی کارگاه] بدون مقدمه بنویس.»',
    outputEn: '"Output a 4-column engineering table: [TBM Parameter | Current Telemetry | Allowable Limit | Site Action Plan] without preamble."'
  },
  ENERGY_PETRO: {
    roleFa: '«تو مهندس ارشد فرآیند و هماهنگ‌کننده جلسات HAZOP در پالایشگاه میعانات گازی هستی...»',
    roleEn: '"You are a Lead Process Engineer and HAZOP coordinator at a gas condensate refinery..."',
    contextFa: '«افت فشار در مبدل‌های حرارتی پیش‌گرمایش به ۳.۲ بار رسیده و دمای ورودی به کوره ۵ درجه کاهش یافته که ریسک کک‌گرفتگی و شات‌دان ایجاد کرده است...»',
    contextEn: '"Preheat train heat exchanger differential pressure hit 3.2 bar with a 5°C furnace inlet drop, risking emergency coking trips..."',
    taskFa: '«علت هیدرولیکی رسوب را تحلیل، زمان بحرانی شستشو با حلال را پیش‌بینی و پروتکل پیشگیری از مشعل‌سوزی را تدوین کن...»',
    taskEn: '"Analyze hydraulic fouling kinetics, forecast descaling timeline, and formulate flaring mitigation protocols..."',
    outputFa: '«پاسخ را در یک ماتریس ایمنی فرآیندی شامل: [تجهیز بحرانی | انحراف فشار/دما | پیامد HAZOP | دستور اقدام اتاق کنترل] ارائه بده.»',
    outputEn: '"Output as a process safety matrix: [Critical Equipment | Deviation | HAZOP Consequence | CCR Action Directive]."'
  },
  GENERAL_EVERYDAY: {
    roleFa: '«تو مشاور و مربی هوشمند اقتصاد خانوار و برنامه‌ریزی زندگی خانوادگی هستی...»',
    roleEn: '"You are a Smart Family Lifestyle & Household Economics Coach..."',
    contextFa: '«خانواده ما ۴ نفره است و ماهانه نزدیک به ۲۵٪ از خریدهای سوپرمارکت و میوه به دلیل فراموشی در یخچال دور ریخته می‌شود...»',
    contextEn: '"Our 4-person family currently discards nearly 25% of fresh supermarket groceries due to pantry disorganization..."',
    taskFa: '«با تحلیل اقلام پرمصرف، ۵ ترفند سریع برای صفر کردن دورریز، برنامه غذایی با باقیمانده‌ها و روش پس‌انداز بودجه برای سفر تابستانی پیشنهاد بده...»',
    taskEn: '"Identify high-spoilage items, propose 5 quick zero-waste hacks, a leftover meal plan, and a vacation micro-savings rule..."',
    outputFa: '«پاسخ را در قالب یک جدول کاربردی و دوستانه شامل: [قلم مصرفی / دغدغه | راهکار هوشمند روزمره | صرفه‌جویی ریالی ماهانه | اقدام عملی همین امروز] بنویس.»',
    outputEn: '"Output as a friendly, actionable household table: [Item / Concern | Smart Everyday Hack | Monthly Savings | Immediate Today Action]."'
  },
  PAYA_SAMAN_PARS: {
    roleFa: '«تو مدیر ارشد PMO و تحلیلگر قراردادهای EPC+F / BOT در ستاد هلدینگ پایا سامان پارس هستی...»',
    roleEn: '"You are Senior Portfolio PMO and EPC+F / BOT Contracts Lead at Paya Saman Pars Holding..."',
    contextFa: '«گزارش‌های ۶۳ پروژه در ۱۴ شرکت تابعه دو بال (رامان، جنرال مکانیک، دی، ملی ساختمان، تابیران، آتی‌ساز، خانه و شهر صنعتی کاوه) پراکنده است و برخی فیلدهای پورتال خالی مانده‌اند...»',
    contextEn: '"Progress reports across 63 projects and 14 subsidiaries in both wings (civil contracting + housing & Kaveh SEZ) are fragmented with unpopulated portal detail fields..."',
    taskFa: '«گلوگاه‌های دو بال و تداخل ناوگان سنگین را تحلیل کن و بدون حدس زدن فیلدهای مفقود، برنامه اقدام کنسرسیومی پیشنهاد بده...»',
    taskEn: '"Diagnose dual-wing delays and heavy fleet conflicts without fabricating missing portal fields, and prescribe consortium actions..."',
    outputFa: '«پاسخ را در جدول ۴ ستونه: [پروژه / شرکت تابعه | گلوگاه یا خلأ داده | اثر بر قرارداد EPC+F/BOT | اقدام اصلاحی با مسئول] بدون مقدمه‌چینی بنویس.»',
    outputEn: '"Output as a 4-column executive table: [Project / Subsidiary | Bottleneck or Data Gap | EPC+F/BOT Impact | Corrective Action & Owner]."'
  }
};

interface OtherLlmPlatform {
  id: 'deepseek' | 'qwen' | 'perplexity' | 'grok' | 'mistral' | 'meta_llama';
  name: string;
  company: string;
  url: string;
  domainLabel: string;
  badgeFa: string;
  badgeEn: string;
  descFa: string;
  descEn: string;
  modelsFa: string;
  modelsEn: string;
  accentHex: string;
  bgTintClass: string;
}

const OTHER_LLM_PLATFORMS: OtherLlmPlatform[] = [
  {
    id: 'deepseek',
    name: 'DeepSeek',
    company: 'DeepSeek AI',
    url: 'https://chat.deepseek.com',
    domainLabel: 'chat.deepseek.com',
    badgeFa: 'استدلال عمیق و متن‌باز',
    badgeEn: 'Open-Weight & Reasoning',
    descFa: 'مدل قدرتمند استدلال گام‌به‌گام (R1) و مکالمه سریع (V3)؛ فوق‌العاده قوی در منطق مهندسی، ریاضیات، کدنویسی و تحلیل داده با دسترسی وب رایگان.',
    descEn: 'Open-weight reasoning powerhouse (R1) and flagship chat (V3), excelling at logic, engineering math, coding, and free web access.',
    modelsFa: 'DeepSeek-R1 · DeepSeek-V3',
    modelsEn: 'DeepSeek-R1 · DeepSeek-V3',
    accentHex: '#4D6BFE',
    bgTintClass: 'bg-[#4D6BFE]/10 border-[#4D6BFE]/25 text-[#4D6BFE]'
  },
  {
    id: 'qwen',
    name: 'Qwen (کوئن)',
    company: 'Alibaba Cloud',
    url: 'https://chat.qwen.ai',
    domainLabel: 'chat.qwen.ai',
    badgeFa: 'قدرتمند در فارسی و کد',
    badgeEn: 'Multilingual & Coding',
    descFa: 'خانواده مدل‌های چندزبانه و متن‌باز علی‌بابا با تسلط چشمگیر بر زبان فارسی، قابلیت Artifacts، جستجوی وب و ابزارهای تخصصی کد و بینایی.',
    descEn: "Alibaba's flagship multilingual & open-weight family with strong Persian fluency, web search, Artifacts, and specialized coder/vision models.",
    modelsFa: 'Qwen3 · Qwen2.5-Max · Qwen-Coder',
    modelsEn: 'Qwen3 · Qwen2.5-Max · Qwen-Coder',
    accentHex: '#615CED',
    bgTintClass: 'bg-[#615CED]/10 border-[#615CED]/25 text-[#615CED]'
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    company: 'Perplexity AI',
    url: 'https://www.perplexity.ai',
    domainLabel: 'perplexity.ai',
    badgeFa: 'تحقیق با منبع دقیق',
    badgeEn: 'Cited Live Research',
    descFa: 'موتور پژوهش و پاسخگویی متصل به وب زنده که کنار هر ادعا لینک منبع معتبر ارائه می‌دهد و ریسک توهم را در بررسی استانداردها و بازار به حداقل می‌رساند.',
    descEn: 'Live AI research engine that cites verifiable web sources inline, drastically reducing hallucination in standards & market research.',
    modelsFa: 'Sonar · Deep Research',
    modelsEn: 'Sonar · Deep Research',
    accentHex: '#20808D',
    bgTintClass: 'bg-[#20808D]/10 border-[#20808D]/25 text-[#20808D]'
  },
  {
    id: 'grok',
    name: 'Grok',
    company: 'xAI',
    url: 'https://grok.com',
    domainLabel: 'grok.com',
    badgeFa: 'رصد زنده و DeepSearch',
    badgeEn: 'Real-Time & DeepSearch',
    descFa: 'دسترسی آنی به اخبار و نبض لحظه‌ای پلتفرم X، مجهز به حالت استدلال عمیق (Think) و جستجوی چندمنبعی برای رصد سریع رقبا و بازار.',
    descEn: 'Real-time intelligence paired with Think reasoning mode and multi-source DeepSearch for rapid market & news tracking.',
    modelsFa: 'Grok 3 · DeepSearch · Think',
    modelsEn: 'Grok 3 · DeepSearch · Think',
    accentHex: '#475569',
    bgTintClass: 'bg-slate-500/10 border-slate-500/25 text-slate-700 dark:text-slate-300'
  },
  {
    id: 'mistral',
    name: 'Le Chat (Mistral)',
    company: 'Mistral AI',
    url: 'https://chat.mistral.ai',
    domainLabel: 'chat.mistral.ai',
    badgeFa: 'سرعت بالا و اروپایی',
    badgeEn: 'European Speed & Privacy',
    descFa: 'پرچم‌دار هوش مصنوعی اروپا با سرعت پاسخ‌گویی استثنایی (Flash Answers)، کدنویسی دقیق، تحلیل سند و رعایت سخت‌گیرانه حریم خصوصی GDPR.',
    descEn: 'Leading European LLM lab known for ultra-fast Flash Answers, strong coding/OCR, and strict enterprise data privacy.',
    modelsFa: 'Mistral Large · Codestral · Pixtral',
    modelsEn: 'Mistral Large · Codestral · Pixtral',
    accentHex: '#FA520F',
    bgTintClass: 'bg-[#FA520F]/10 border-[#FA520F]/25 text-[#FA520F]'
  },
  {
    id: 'meta_llama',
    name: 'Meta AI (Llama)',
    company: 'Meta',
    url: 'https://www.meta.ai',
    domainLabel: 'meta.ai',
    badgeFa: 'استاندارد استقرار داخلی',
    badgeEn: 'Open-Source Standard',
    descFa: 'محبوب‌ترین استاندارد مدل‌های متن‌باز جهان؛ پایه اصلی بسیاری از استقرارهای خصوصی و آفلاین هوش مصنوعی روی سرورهای داخلی سازمان‌ها (On-Premise).',
    descEn: 'The global open-weight benchmark powering private, air-gapped, and on-premise enterprise AI deployments.',
    modelsFa: 'Llama 4 · Llama 3.3',
    modelsEn: 'Llama 4 · Llama 3.3',
    accentHex: '#0668E1',
    bgTintClass: 'bg-[#0668E1]/10 border-[#0668E1]/25 text-[#0668E1]'
  }
];

const renderOtherLlmLogo = (id: OtherLlmPlatform['id']) => {
  switch (id) {
    case 'deepseek':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-label="DeepSeek">
          <path
            fill="#4D6BFE"
            d="M19.8 11.4c-1.1-2.8-3.8-4.6-6.9-4.6-2.4 0-4.6 1.1-6 3-.7-.4-1.5-.6-2.4-.5-1.4.2-2.5 1.3-2.5 2.7 0 .8.4 1.5 1 2-.1.5-.1 1-.1 1.5 0 3.1 2.9 5.5 7.4 5.5 5 0 9.6-3.1 10.6-7.6.2-.7-.4-1.5-1.1-2zm-5.2 2.4a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z"
          />
          <path
            fill="#93A8FF"
            d="M12.3 5.5c.8-1.4 2.3-2.3 3.9-2.4-.5 1.3-.4 2.7.2 3.8-1.3-.7-2.7-1.2-4.1-1.4z"
          />
        </svg>
      );
    case 'qwen':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-label="Qwen">
          <defs>
            <linearGradient id="qwenGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#615CED" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <path
            fill="url(#qwenGrad)"
            d="M12 2.2 14.9 7l5.5 1-3.9 4 .9 5.5-5.4-2.6L6.6 17.5l.9-5.5L3.6 8 9.1 7 12 2.2z"
          />
          <circle cx="12" cy="11.2" r="2.6" fill="#ffffff" />
          <path d="M13.6 13l3.6 3.8" stroke="#615CED" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'perplexity':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-label="Perplexity">
          <g fill="none" stroke="#20808D" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
            <path d="M12 2.5v19M4.5 7l7.5 4.8L19.5 7M4.5 17l7.5-4.8 7.5 4.8" />
            <rect x="6" y="4.5" width="12" height="15" rx="1.5" />
          </g>
        </svg>
      );
    case 'grok':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#111827] dark:text-[#f1f5f9]" aria-label="Grok">
          <circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M5.5 18.5 18.8 5.2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'mistral':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-label="Mistral AI">
          <rect x="3" y="4" width="3.6" height="3.2" fill="#FFD700" />
          <rect x="17.4" y="4" width="3.6" height="3.2" fill="#FFD700" />
          <rect x="3" y="7.8" width="7.2" height="3.2" fill="#FFAF00" />
          <rect x="13.8" y="7.8" width="7.2" height="3.2" fill="#FFAF00" />
          <rect x="3" y="11.6" width="18" height="3.2" fill="#FF8205" />
          <rect x="3" y="15.4" width="3.6" height="4.2" fill="#FA520F" />
          <rect x="10.2" y="15.4" width="3.6" height="4.2" fill="#FA520F" />
          <rect x="17.4" y="15.4" width="3.6" height="4.2" fill="#FA520F" />
        </svg>
      );
    case 'meta_llama':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-label="Meta AI">
          <path
            fill="none"
            stroke="#0668E1"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.2 14.5c0-4 2.4-7.2 4.9-7.2 1.9 0 3.1 1.7 3.9 3.6.8-1.9 2-3.6 3.9-3.6 2.5 0 4.9 3.2 4.9 7.2 0 2.5-1.3 4.2-3.2 4.2-1.9 0-3.3-1.8-5.6-6.2-2.3 4.4-3.7 6.2-5.6 6.2-1.9 0-3.2-1.7-3.2-4.2z"
          />
        </svg>
      );
  }
};

type OrbitSessionId = 's1' | 's_dcc' | 's2' | 's_nlm' | 's3' | 's4' | 's_db' | 's5';

interface OrbitSessionNode {
  id: OrbitSessionId;
  numFa: string;
  hoursFa: string;
  titleFa: string;
  titleEn: string;
  modules: {
    id: string;
    num?: string;
    titleFa?: string;
    titleEn?: string;
  }[];
}

interface OrbitRoadmapHubProps {
  lang: Language;
  sessions: OrbitSessionNode[];
  activeSessionId: OrbitSessionId;
  completedSessions: Record<string, boolean>;
  progressPct?: number;
  compactSplit?: boolean;
  isAdmin: boolean;
  viewMode?: 'orbit' | 'tree';
  onToggleViewMode?: () => void;
  activeModuleId?: string | null;
  paneViewMode?: 'lesson' | 'exercise';
  onCollapseSidebar?: () => void;
  onSelectSession: (id: OrbitSessionId) => void;
  onOpenSession: (id: OrbitSessionId) => void;
  onToggleComplete: (id: string, e: React.MouseEvent) => void;
  widgetHidden?: boolean;
  onRestoreWidget?: () => void;
  cohortHighlights?: OrbitCohortHighlights | null;
  onOpenModule?: (moduleId: string) => void;
  onOpenModuleExercise?: (moduleId: string) => void;
  isModuleDone?: (moduleId: string, sessionId?: string) => boolean;
  activeModuleSteps?: FocusedActiveModuleBridgeSnapshot | null;
  onSelectStep?: (stepIndex: number) => void;
  isReorderMode?: boolean;
  onToggleReorderMode?: () => void;
  reorderSaveStatus?: 'idle' | 'saving' | 'saved' | 'error';
  onMoveSessionOrder?: (sourceId: OrbitSessionId, targetIndex: number) => void;
  onStepSessionOrder?: (sourceId: OrbitSessionId, delta: -1 | 1) => void;
  onResetSessionOrder?: () => void;
}

const ORBIT_W = 960;
const ORBIT_H = 740;
const ORBIT_R = 288;
const ORBIT_RING_R = 94;
const ORBIT_RING_C = 2 * Math.PI * ORBIT_RING_R;

/**
 * Rotatable radial/orbital roadmap around the OWJ hub (dynamically distributed nodes)
 * with a transitional toggle to a compact top-to-bottom 2-level hierarchical tree sidebar.
 */
const OrbitRoadmapHub: React.FC<OrbitRoadmapHubProps> = ({
  lang,
  sessions,
  activeSessionId,
  completedSessions,
  progressPct,
  compactSplit = false,
  isAdmin,
  viewMode = 'orbit',
  onToggleViewMode,
  activeModuleId,
  paneViewMode = 'lesson',
  onCollapseSidebar,
  onSelectSession,
  onOpenSession,
  onToggleComplete,
  widgetHidden,
  onRestoreWidget,
  cohortHighlights,
  onOpenModule,
  onOpenModuleExercise,
  isModuleDone,
  activeModuleSteps,
  onSelectStep,
  isReorderMode = false,
  onToggleReorderMode,
  reorderSaveStatus = 'idle',
  onMoveSessionOrder,
  onStepSessionOrder,
  onResetSessionOrder
}) => {
  const isTreeView = viewMode === 'tree';
  const count = sessions.length;
  const stepDeg = computeOrbitStepDeg(count);
  const baseAngles = sessions.map((_, i) => i * stepDeg);
  const stageW = ORBIT_W;
  const stageH = compactSplit ? ORBIT_H : 735;
  const stageR = compactSplit ? ORBIT_R : 284;
  const CX = stageW / 2;
  const CY = stageH / 2;

  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [draggedSessionId, setDraggedSessionId] = useState<OrbitSessionId | null>(null);
  const [dragOverSessionId, setDragOverSessionId] = useState<OrbitSessionId | null>(null);
  const [expandedTreeSessionIds, setExpandedTreeSessionIds] = useState<Record<string, boolean>>(() =>
    activeSessionId ? { [activeSessionId]: true } : {}
  );
  const [stageScale, setStageScale] = useState(1);

  // Keep ONLY the active session expanded when switching sessions so inactive sessions stay 1-row summaries
  useEffect(() => {
    if (!isTreeView || !activeSessionId) return;
    setExpandedTreeSessionIds({ [activeSessionId]: true });
  }, [isTreeView, activeSessionId]);
  const rotationRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const desktopContainerRef = useRef<HTMLDivElement | null>(null);
  const stageOuterRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const suppressClickRef = useRef(false);
  const dragRef = useRef<{
    pointerId: number;
    lastAngle: number;
    accum: number;
    startRotation: number;
    moved: boolean;
  } | null>(null);

  useLayoutEffect(() => {
    if (compactSplit || isTreeView || typeof window === 'undefined') {
      setStageScale(1);
      return;
    }

    const updateScale = () => {
      const container = desktopContainerRef.current;
      const outer = stageOuterRef.current;
      if (!container || !outer) return;

      const availW = container.clientWidth;
      if (availW <= 0) return;

      const rect = outer.getBoundingClientRect();
      // Measure top offset relative to initial scroll=0 viewport so the entire orbit, controls & bottom footer fit cleanly at 100% zoom
      const initialTop = Math.max(0, rect.top + window.scrollY);
      const reservedBelow = 112; // rotation controls (~40px) + compact footer (~40px) + padding
  const availH = Math.max(260, window.innerHeight - initialTop - reservedBelow);

      const scaleByW = availW / stageW;
      const scaleByH = availH / stageH;
      const next = Math.max(0.45, Math.min(1, scaleByW, scaleByH));
      setStageScale((prev) => (Math.abs(prev - next) < 0.005 ? prev : next));
    };

    updateScale();
    let cancelled = false;
    if (typeof document !== 'undefined' && 'fonts' in document && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) updateScale();
      }).catch(() => {});
    }

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && desktopContainerRef.current) {
      ro = new ResizeObserver(updateScale);
      ro.observe(desktopContainerRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [compactSplit, isTreeView, stageW, stageH, cohortHighlights]);

  const applyRotation = (deg: number) => {
    rotationRef.current = deg;
    setRotation(deg);
  };

  const stopAnimation = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const animateTo = (target: number) => {
    stopAnimation();
    const from = rotationRef.current;
    const delta = target - from;
    if (Math.abs(delta) < 0.5) {
      applyRotation(target);
      return;
    }
    const duration = 650;
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      applyRotation(from + delta * eased);
      rafRef.current = t < 1 ? requestAnimationFrame(step) : null;
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => () => stopAnimation(), []);

  const indexAtTop = (rot: number) => getTopOrbitIndex(rot, count);

  // Keep the active session spun to 12 o'clock (paused during admin reorder so nudged cards visibly move slots).
  useEffect(() => {
    if (isReorderMode) return;
    const idx = sessions.findIndex((s) => s.id === activeSessionId);
    if (idx < 0) return;
    const desired = -baseAngles[idx];
    const cur = rotationRef.current;
    animateTo(cur + normalizeOrbitDeg(desired - cur));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSessionId, isReorderMode, sessions]);

  const settleAt = (target: number) => {
    animateTo(target);
    const sess = sessions[indexAtTop(target)];
    if (sess && sess.id !== activeSessionId) {
      playTactileSound('thock');
      onSelectSession(sess.id);
    }
  };

  const rotateByStep = (dir: 1 | -1) => {
    const snapped = Math.round(rotationRef.current / stepDeg) * stepDeg;
    settleAt(snapped + dir * stepDeg);
  };

  const pointerAngle = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientX - cx, -(clientY - cy)) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isAdmin && isReorderMode) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    suppressClickRef.current = false;
    dragRef.current = {
      pointerId: e.pointerId,
      lastAngle: pointerAngle(e.clientX, e.clientY),
      accum: 0,
      startRotation: rotationRef.current,
      moved: false
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const a = pointerAngle(e.clientX, e.clientY);
    drag.accum += normalizeOrbitDeg(a - drag.lastAngle);
    drag.lastAngle = a;
    if (!drag.moved && Math.abs(drag.accum) > 4) {
      drag.moved = true;
      suppressClickRef.current = true;
      stopAnimation();
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore capture errors
      }
    }
    if (drag.moved) {
      applyRotation(drag.startRotation + drag.accum);
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    if (!drag.moved) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore release errors
    }
    settleAt(Math.round(rotationRef.current / stepDeg) * stepDeg);
  };

  const completedCount = sessions.filter((s) => !!completedSessions[s.id]).length;
  const totalModules = sessions.reduce((acc, s) => acc + s.modules.length, 0);
  const resolvedPct =
    typeof progressPct === 'number'
      ? progressPct
      : count > 0
      ? Math.round((completedCount / count) * 100)
      : 0;
  const progress = Math.max(0, Math.min(1, resolvedPct / 100));

  const renderHub = (size: 'default' | 'small' | 'compact') => (
    <div
      dir={lang === 'fa' ? 'rtl' : 'ltr'}
      className={`relative flex items-center justify-center shrink-0 ${
        size === 'compact' ? 'w-[120px] h-[120px]' : size === 'small' ? 'w-48 h-48' : 'w-[180px] h-[180px]'
      }`}
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
        <circle cx="100" cy="100" r={ORBIT_RING_R} fill="none" stroke="#f1d9d4" strokeWidth="6" />
        <circle
          cx="100"
          cy="100"
          r={ORBIT_RING_R}
          fill="none"
          stroke="#10b981"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={ORBIT_RING_C}
          strokeDashoffset={ORBIT_RING_C * (1 - progress)}
          style={{ transition: 'stroke-dashoffset 600ms ease' }}
        />
      </svg>
      <div
        className={`rounded-full bg-white/90 dark:bg-[#201729] backdrop-blur-md shadow-xl border border-white/70 dark:border-[#382645] flex flex-col items-center justify-center relative z-10 pointer-events-none ${
          size === 'compact' ? 'w-[102px] h-[102px] gap-1' : size === 'small' ? 'w-44 h-44 gap-2' : 'w-40 h-40 gap-1.5'
        }`}
      >
        <img
          src={OWJ_LOGO}
          alt="OWJ Business Council"
          draggable={false}
          className={`h-auto object-contain ${size === 'compact' ? 'w-16' : size === 'small' ? 'w-28' : 'w-24'}`}
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.src = OWJ_LOGO_FALLBACK;
          }}
        />
        <span
          dir={lang === 'fa' ? 'rtl' : 'ltr'}
          className={`rounded-full bg-[#1d4f69]/10 text-[#1d4f69] dark:text-[#9cc9e0] font-black inline-flex items-center gap-1 whitespace-nowrap ${
            size === 'compact' ? 'px-1.5 py-0.5 text-[8.5px]' : 'px-2 py-0.5 text-[10px]'
          }`}
        >
          {lang === 'fa' ? (
            <>
              <span style={{ unicodeBidi: 'isolate' }}>۲۵ ساعت</span>
              <span aria-hidden="true" className="opacity-60">·</span>
              <span style={{ unicodeBidi: 'isolate' }}>{totalModules.toLocaleString('fa-IR')} ماژول</span>
            </>
          ) : (
            <span>25h · {totalModules} modules</span>
          )}
        </span>
        <span dir="ltr" className={`font-mono font-bold text-emerald-600 tabular-nums ${size === 'compact' ? 'text-[9px]' : 'text-[10px]'}`}>
          {resolvedPct}%
        </span>
        {cohortHighlights && size !== 'compact' && (
          <span
            className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold leading-tight max-w-[160px] ${
              cohortHighlights.isClassDayToday
                ? 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200 border border-amber-300/80'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {cohortHighlights.isClassDayToday
              ? lang === 'fa'
                ? `امروز · ${cohortHighlights.weekdayFa}`
                : 'Today is Class Day'
              : cohortHighlights.weekdayFa}
          </span>
        )}
      </div>
    </div>
  );

  const renderCard = (sess: OrbitSessionNode, slotIdx: number) => {
    const isSessActive = activeSessionId === sess.id;
    const isCompleted = !!completedSessions[sess.id];
    const sessionHighlight = cohortHighlights?.bySession?.[sess.id];
    const isCohortCurrent = !!sessionHighlight?.isCurrentClassSession;
    const isCohortFullyReviewed = !!sessionHighlight?.isFullyReviewedByAdmin;
    const isCohortPartiallyReviewed = !!sessionHighlight?.isPartiallyReviewedByAdmin;
    const isEffectiveDone = isCompleted || isCohortFullyReviewed;
    const assignedNums = sessionHighlight?.nextModules?.map((m) => m.num).join('، ') || '';
    const canReorderCard = isAdmin && isReorderMode;
    const isDraggedCard = draggedSessionId === sess.id;
    const isDropTarget = dragOverSessionId === sess.id && draggedSessionId !== sess.id;

    return (
      <div
        role="button"
        tabIndex={0}
        draggable={canReorderCard}
        data-testid={`orbit-node-${sess.id}`}
        data-cohort-current={isCohortCurrent ? 'true' : 'false'}
        data-cohort-reviewed={isCohortFullyReviewed ? 'true' : 'false'}
        data-orbit-slot={slotIdx}
        onDragStart={(e) => {
          if (!canReorderCard) return;
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', sess.id);
          setDraggedSessionId(sess.id);
        }}
        onDragOver={(e) => {
          if (!canReorderCard) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          if (dragOverSessionId !== sess.id) {
            setDragOverSessionId(sess.id);
          }
        }}
        onDragLeave={() => {
          if (dragOverSessionId === sess.id) {
            setDragOverSessionId(null);
          }
        }}
        onDrop={(e) => {
          if (!canReorderCard) return;
          e.preventDefault();
          e.stopPropagation();
          const sourceId = (draggedSessionId || e.dataTransfer.getData('text/plain')) as OrbitSessionId;
          setDraggedSessionId(null);
          setDragOverSessionId(null);
          if (sourceId && sourceId !== sess.id) {
            onMoveSessionOrder?.(sourceId, slotIdx);
          }
        }}
        onDragEnd={() => {
          setDraggedSessionId(null);
          setDragOverSessionId(null);
        }}
        onClick={() => {
          if (suppressClickRef.current) return;
          if (canReorderCard) {
            onSelectSession(sess.id);
            return;
          }
          onOpenSession(sess.id);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (canReorderCard) {
              onSelectSession(sess.id);
              return;
            }
            onOpenSession(sess.id);
          }
        }}
        dir="rtl"
        className={`rounded-2xl border text-right transition-[background,box-shadow,transform,border-color,opacity] duration-200 flex flex-col select-none w-full overflow-hidden ${
          canReorderCard ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
        } ${
          isDraggedCard ? 'opacity-50 scale-95' : ''
        } ${
          isDropTarget
            ? 'ring-4 ring-amber-400 border-amber-500 scale-[1.03] shadow-xl'
            : ''
        } ${
          compactSplit ? 'p-2 gap-1' : 'p-3 gap-1.5'
        } ${
          isSessActive
            ? `bg-gradient-to-br from-purple-600 via-fuchsia-600 to-orange-500 text-white ${
                compactSplit ? 'scale-[1.01] ring-2' : 'scale-105 ring-4'
              } ${
                isCohortCurrent
                  ? 'ring-amber-300 dark:ring-amber-500/80 border-amber-200/70 shadow-xl'
                  : isEffectiveDone
                    ? 'ring-emerald-300 dark:ring-emerald-600/80 border-emerald-200/70 shadow-xl'
                    : 'ring-purple-200 dark:ring-purple-900 border-transparent shadow-xl'
              }`
            : isCohortCurrent
            ? 'bg-gradient-to-br from-amber-50 via-white to-orange-50/90 dark:from-amber-950/45 dark:via-[#23192b] dark:to-orange-950/35 text-amber-950 dark:text-amber-50 border-amber-400 dark:border-amber-500/80 ring-2 ring-amber-300/70 dark:ring-amber-500/40 shadow-md hover:shadow-lg'
            : isEffectiveDone
            ? 'bg-gradient-to-br from-emerald-50 via-emerald-50/90 to-teal-50/80 dark:from-emerald-950/55 dark:via-emerald-900/35 dark:to-teal-950/40 text-emerald-950 dark:text-emerald-50 border-emerald-500/80 dark:border-emerald-500/70 ring-1 ring-emerald-400/50 shadow-sm hover:shadow-md'
            : isCohortPartiallyReviewed
            ? 'bg-gradient-to-br from-emerald-50/50 via-white to-white dark:from-emerald-950/20 dark:via-[#201729] dark:to-[#201729] text-[#261a1d] dark:text-[#faedf3] border-emerald-300/80 dark:border-emerald-700/60 shadow-xs hover:shadow-md'
            : 'bg-white dark:bg-[#201729] text-[#261a1d] dark:text-[#faedf3] border-[#ecdcd8] dark:border-[#382645] shadow-xs hover:shadow-md hover:border-[#e0533c]/50'
        }`}
      >
        {canReorderCard && (
          <div
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            className={`flex items-center justify-between gap-1 rounded-lg px-1.5 py-0.5 text-[10px] font-black border ${
              isSessActive
                ? 'bg-black/25 border-white/30 text-white'
                : 'bg-amber-50 dark:bg-amber-950/50 border-amber-300/80 dark:border-amber-700/70 text-amber-900 dark:text-amber-100'
            }`}
          >
            <div className="flex items-center gap-1 min-w-0">
              <GripVertical className="w-3.5 h-3.5 shrink-0 opacity-85" />
              <span>
                {lang === 'fa' ? `جایگاه ${(slotIdx + 1).toLocaleString('fa-IR')}` : `#${slotIdx + 1}`}
              </span>
            </div>
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                data-testid={`orbit-move-prev-${sess.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onStepSessionOrder?.(sess.id, -1);
                }}
                title={lang === 'fa' ? 'انتقال یک پله به عقب' : 'Move backward'}
                className={`p-0.5 rounded transition-colors cursor-pointer ${
                  isSessActive ? 'hover:bg-white/25' : 'hover:bg-amber-200/80 dark:hover:bg-amber-800/70'
                }`}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                data-testid={`orbit-move-next-${sess.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onStepSessionOrder?.(sess.id, 1);
                }}
                title={lang === 'fa' ? 'انتقال یک پله به جلو' : 'Move forward'}
                className={`p-0.5 rounded transition-colors cursor-pointer ${
                  isSessActive ? 'hover:bg-white/25' : 'hover:bg-amber-200/80 dark:hover:bg-amber-800/70'
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
        {isCohortCurrent && cohortHighlights && (
          <div className="flex items-center justify-between gap-1 min-w-0">
            <span
              data-testid="orbit-current-session-badge"
              data-session-id={sess.id}
              data-is-today={cohortHighlights.isClassDayToday ? 'true' : 'false'}
              className={`inline-flex items-center gap-1 rounded-full font-black whitespace-nowrap shrink-0 ${
                compactSplit ? 'px-1.5 py-0.5 text-[8px]' : 'px-2 py-0.5 text-[9.5px]'
              } ${
                isSessActive
                  ? 'bg-amber-300 text-slate-950 shadow-xs'
                  : 'bg-amber-500 text-white shadow-xs'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse shrink-0" />
              <span>{lang === 'fa' ? cohortHighlights.nodeBadgeFa : cohortHighlights.nodeBadgeEn}</span>
            </span>
            {assignedNums && !compactSplit && (
              <span
                className={`text-[9px] font-mono font-extrabold leading-tight ${
                  isSessActive ? 'text-amber-100' : 'text-amber-800 dark:text-amber-300'
                }`}
              >
                {lang === 'fa' ? `ماژول ${assignedNums}` : assignedNums}
              </span>
            )}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-1 min-w-0">
          <span
            dir={lang === 'fa' ? 'rtl' : 'ltr'}
            className={`font-bold inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 ${
              compactSplit ? 'text-[9px]' : 'text-[10px] gap-1'
            } ${isSessActive ? 'text-white/90' : isEffectiveDone ? 'text-emerald-800/80 dark:text-emerald-200/80' : 'text-[#755e66] dark:text-[#ad99ab]'}`}
          >
            {lang === 'fa' ? (
              <>
                <span style={{ unicodeBidi: 'isolate' }}>{sess.hoursFa}</span>
                <span aria-hidden="true" className="opacity-65">·</span>
                <span style={{ unicodeBidi: 'isolate' }}>{sess.modules.length.toLocaleString('fa-IR')} ماژول</span>
              </>
            ) : (
              <span>
                {sess.id === 's_nlm' || sess.id === 's_db' ? 'Workshop' : '4h'} · {sess.modules.length} mod
              </span>
            )}
          </span>
          {isAdmin ? (
            <button
              type="button"
              onClick={(e) => onToggleComplete(sess.id, e)}
              title={isEffectiveDone ? 'لغو وضعیت تکمیل (ویژه ادمین)' : 'ثبت به عنوان تکمیل‌شده / سبز کردن (ویژه ادمین)'}
              className={`rounded-full font-black flex items-center gap-0.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                compactSplit ? 'px-1.5 py-0.5 text-[8.5px]' : 'px-2 py-0.5 text-[10px] gap-1'
              } ${
                isEffectiveDone
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : isSessActive
                  ? 'bg-white/25 text-white hover:bg-white/35'
                  : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#755e66] dark:text-[#ad99ab] hover:bg-emerald-500/20 hover:text-emerald-700'
              }`}
            >
              <CheckCircle2 className={compactSplit ? 'w-2.5 h-2.5 shrink-0' : 'w-3 h-3 shrink-0'} />
              <span>
                {isCohortFullyReviewed
                  ? lang === 'fa' ? 'طی شده' : 'Done'
                  : isCompleted
                  ? lang === 'fa' ? 'تکمیل شد' : 'Done'
                  : compactSplit
                  ? lang === 'fa' ? 'تکمیل' : 'Done'
                  : lang === 'fa' ? '✓ سبز کردن' : '✓ Done'}
              </span>
            </button>
          ) : isCohortFullyReviewed ? (
            <span
              data-testid="orbit-reviewed-session-badge"
              data-locked-reviewed="true"
              title={lang === 'fa' ? 'طی‌شده توسط کلاس (تأیید مدرس · قابل مرور)' : 'Completed in class (Instructor verified · Click to review)'}
              className={`rounded-full font-black flex items-center gap-1 whitespace-nowrap shrink-0 shadow-2xs ${
                compactSplit ? 'px-1.5 py-0.5 text-[8px]' : 'px-2 py-0.5 text-[9.5px]'
              } ${
                isSessActive
                  ? 'bg-emerald-400 text-slate-950'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              <CheckCircle2 className={compactSplit ? 'w-2.5 h-2.5 shrink-0' : 'w-3 h-3 shrink-0'} />
              <span>{lang === 'fa' ? 'طی شده · مرور' : 'Done · Review'}</span>
            </span>
          ) : isCompleted ? (
            <span className={`rounded-full font-black flex items-center gap-1 bg-emerald-600 text-white whitespace-nowrap shrink-0 ${
              compactSplit ? 'px-1.5 py-0.5 text-[8.5px]' : 'px-2 py-0.5 text-[10px]'
            }`}>
              <CheckCircle2 className={compactSplit ? 'w-2.5 h-2.5 shrink-0' : 'w-3 h-3 shrink-0'} />
              <span>{lang === 'fa' ? 'تکمیل‌شده' : 'Done'}</span>
            </span>
          ) : isCohortPartiallyReviewed && sessionHighlight ? (
            <span
              data-testid="orbit-partial-reviewed-badge"
              className={`rounded-full font-extrabold flex items-center gap-1 whitespace-nowrap shrink-0 ${
                compactSplit ? 'px-1.5 py-0.5 text-[8px]' : 'px-2 py-0.5 text-[9px]'
              } ${
                isSessActive
                  ? 'bg-emerald-300/25 text-emerald-50 border border-emerald-200/40'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200 border border-emerald-300/70'
              }`}
            >
              <CheckCircle2 className={compactSplit ? 'w-2.5 h-2.5 shrink-0' : 'w-2.5 h-2.5 shrink-0'} />
              <span>
                {lang === 'fa'
                  ? `${sessionHighlight.reviewedModulesCount.toLocaleString('fa-IR')} از ${sessionHighlight.totalSessionModulesCount.toLocaleString('fa-IR')} طی شده`
                  : `${sessionHighlight.reviewedModulesCount}/${sessionHighlight.totalSessionModulesCount} Done`}
              </span>
            </span>
          ) : null}
        </div>
        <div className={`font-extrabold leading-snug ${compactSplit ? 'text-[10.5px]' : 'text-xs'}`}>{lang === 'fa' ? sess.titleFa : sess.titleEn}</div>
      </div>
    );
  };

  const toggleTreeExpand = (sessId: OrbitSessionId, e: React.MouseEvent) => {
    e.stopPropagation();
    playTactileSound('switch');
    setExpandedTreeSessionIds((prev) => ({ ...prev, [sessId]: !prev[sessId] }));
  };

  const renderViewModeToggleBtn = () => {
    if (!onToggleViewMode) return null;
    return (
      <button
        type="button"
        data-testid="orbit-view-mode-toggle"
        onClick={(e) => {
          e.stopPropagation();
          onToggleViewMode();
        }}
        aria-pressed={isTreeView}
        aria-label={
          isTreeView
            ? lang === 'fa'
              ? 'بازگشت به نمای مداری دایره‌ای'
              : 'Switch back to circular orbit roadmap'
            : lang === 'fa'
              ? 'تغییر به نمای درختی ساده از بالا به پایین'
              : 'Switch to minimal top-to-bottom tree list'
        }
        title={
          isTreeView
            ? lang === 'fa'
              ? 'بازگشت انیمیشنی به مدار دایره‌ای دوره'
              : 'Switch back to circular orbit roadmap'
            : lang === 'fa'
              ? 'نمای ساده و درختی (از بالا به پایین طبق ترتیب ادمین)'
              : 'Switch to minimal top-to-bottom tree list'
        }
        className={`group inline-flex items-center gap-1.5 min-h-[34px] rounded-[10px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cpai-focus)] select-none whitespace-nowrap px-2.5 py-1 text-[13px] font-semibold ${
          isTreeView
            ? 'bg-[var(--cpai-surface)] border-[var(--cpai-border)] text-[var(--cpai-primary)] hover:border-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-soft)]'
            : 'bg-[var(--cpai-surface)] border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)]'
        }`}
      >
        <span
          className="inline-flex items-center justify-center rounded-md p-0.5 text-[var(--cpai-primary)] shrink-0"
        >
          <Eye className="w-4 h-4" aria-hidden="true" />
        </span>
        <span className="h-3.5 w-px bg-[var(--cpai-border)]" aria-hidden="true" />
        {isTreeView ? (
          <>
            <Compass className="w-4 h-4 shrink-0 text-[var(--cpai-primary)]" aria-hidden="true" />
            <span>{lang === 'fa' ? 'مدار دایره‌ای' : 'Orbit'}</span>
          </>
        ) : (
          <>
            <ListTree className="w-4 h-4 shrink-0 text-[var(--cpai-primary)]" aria-hidden="true" />
            <span>{lang === 'fa' ? 'نمای درختی' : 'Tree List'}</span>
          </>
        )}
      </button>
    );
  };

  if (isTreeView) {
    return (
      <div
        dir="rtl"
        data-testid="orbit-tree-container"
        className={
          compactSplit
            ? 'h-full min-h-0 flex flex-col overflow-hidden animate-fadeIn'
            : 'rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] p-5 h-full min-h-0 flex flex-col overflow-hidden animate-fadeIn'
        }
      >
        {/* Calm Two-Row Tree Header Strip (Prevents Title Truncation / Mid-Word Break) */}
        <div className="shrink-0 pb-3 border-b border-[var(--cpai-border)] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <FolderTree className="w-4.5 h-4.5 text-[var(--cpai-primary)] shrink-0" aria-hidden="true" />
              <span className="text-[15px] font-bold text-[var(--cpai-text)] whitespace-nowrap">
                {lang === 'fa' ? 'فهرست دوره' : 'Course Tree'}
              </span>
              <span
                dir="ltr"
                aria-label={lang === 'fa' ? `پیشرفت ${resolvedPct} درصد` : `Progress ${resolvedPct}%`}
                className="px-2 py-0.5 rounded-md bg-[var(--cpai-success-bg)] border border-[var(--cpai-success-border)] text-[var(--cpai-success-text)] font-mono text-[13px] font-semibold tabular-nums shrink-0 whitespace-nowrap"
              >
                {resolvedPct}%
              </span>
            </div>

            {onCollapseSidebar && (
              <button
                type="button"
                data-testid="collapse-orbit-pane-btn"
                onClick={onCollapseSidebar}
                aria-label={lang === 'fa' ? 'بستن فهرست دوره' : 'Collapse course tree sidebar'}
                title={lang === 'fa' ? 'بستن سایدبار درختی' : 'Collapse sidebar'}
                className="min-h-[34px] p-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[var(--cpai-muted)] hover:text-[var(--cpai-primary)] transition-colors cursor-pointer shrink-0"
              >
                <PanelRightClose className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap">
            {renderViewModeToggleBtn()}
            {isAdmin && onToggleReorderMode && (
              <button
                type="button"
                data-testid="tree-reorder-toggle-btn"
                aria-pressed={isReorderMode}
                onClick={onToggleReorderMode}
                title={
                  isReorderMode
                    ? lang === 'fa'
                      ? 'پایان چیدمان'
                      : 'Done Reordering'
                    : lang === 'fa'
                    ? 'تغییر ترتیب بالا به پایین'
                    : 'Reorder Tree'
                }
                className={`min-h-[34px] px-2.5 py-1 rounded-[10px] border text-[13px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cpai-focus)] ${
                  isReorderMode
                    ? 'bg-amber-600 border-amber-600 text-white'
                    : 'bg-[var(--cpai-surface)] border-[var(--cpai-border)] text-[var(--cpai-warning-text)] hover:border-amber-500'
                }`}
              >
                <ArrowUpDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isReorderMode ? (lang === 'fa' ? 'پایان' : 'Done') : lang === 'fa' ? 'چیدمان' : 'Order'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Slim Compact Admin Reorder Strip in Tree Mode */}
        {isAdmin && isReorderMode && (
          <div
            data-testid="tree-reorder-admin-banner"
            className="mt-3 shrink-0 rounded-[12px] border border-[var(--cpai-warning-border)] bg-[var(--cpai-warning-bg)] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[13px]"
          >
            <span className="font-semibold text-[var(--cpai-warning-text)]">
              {lang === 'fa'
                ? 'بکشید یا با ▲ و ▼ ترتیب را تغییر دهید'
                : 'Drag or use ▲/▼ to reorder'}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <span
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="font-semibold text-[13px] whitespace-nowrap"
              >
                {reorderSaveStatus === 'saving' && (
                  <span className="text-[var(--cpai-warning-text)]">
                    {lang === 'fa' ? 'در حال ذخیره...' : 'Saving...'}
                  </span>
                )}
                {reorderSaveStatus === 'saved' && (
                  <span className="text-[var(--cpai-success-text)]">
                    {lang === 'fa' ? 'ذخیره شد' : 'Saved'}
                  </span>
                )}
              </span>
              {onResetSessionOrder && (
                <button
                  type="button"
                  data-testid="orbit-reorder-reset-btn"
                  onClick={onResetSessionOrder}
                  className="px-2.5 py-1 rounded-lg border border-[var(--cpai-warning-border)] bg-[var(--cpai-surface)] hover:bg-[var(--cpai-warning-bg)] text-[var(--cpai-warning-text)] font-semibold text-[13px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'fa' ? 'پیش‌فرض' : 'Reset'}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Slim Compact Cohort Pill inside Minimal Tree Column */}
        {cohortHighlights && (
          <div
            data-testid="tree-cohort-compact-bar"
            className={`mt-3 shrink-0 rounded-[12px] border px-3 py-2 flex items-center justify-between gap-2 text-[13px] ${
              cohortHighlights.isClassDayToday
                ? 'bg-[var(--cpai-warning-bg)] border-[var(--cpai-warning-border)] text-[var(--cpai-warning-text)]'
                : 'bg-[var(--cpai-surface-subtle)] border-[var(--cpai-border)] text-[var(--cpai-text)]'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Calendar className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" aria-hidden="true" />
              <span
                className="font-semibold leading-snug whitespace-normal break-words"
                title={lang === 'fa' ? cohortHighlights.bannerTitleFa : cohortHighlights.bannerTitleEn}
              >
                {lang === 'fa' ? cohortHighlights.bannerTitleFa : cohortHighlights.bannerTitleEn}
              </span>
            </div>
            {cohortHighlights.primaryCurrentSessionId &&
              activeSessionId !== cohortHighlights.primaryCurrentSessionId && (
                <button
                  type="button"
                  data-testid="orbit-jump-to-today-session-btn"
                  onClick={() => onOpenSession(cohortHighlights.primaryCurrentSessionId!)}
                  className="px-2.5 py-1 rounded-lg bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white text-[13px] font-semibold shrink-0 whitespace-nowrap inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Target className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{lang === 'fa' ? 'جلسه جاری' : 'Current'}</span>
                </button>
              )}
          </div>
        )}

        {/* Single-Scroll Vertical Tree List (Large Readable Titles & Soft Brand Active Highlight) */}
        <div
          role="tree"
          aria-label={lang === 'fa' ? 'فهرست درختی جلسات دوره' : 'Vertical Course Tree'}
          data-testid="orbit-tree-view"
          className="mt-3 flex-1 min-h-0 overflow-y-auto pe-1 py-1"
        >
          <div className="space-y-3">
            {sessions.map((sess, slotIdx) => {
              const isSessActive = activeSessionId === sess.id;
              const isCompleted = !!completedSessions[sess.id];
              const sessionHighlight = cohortHighlights?.bySession?.[sess.id];
              const isCohortCurrent = !!sessionHighlight?.isCurrentClassSession;
              const isCohortFullyReviewed = !!sessionHighlight?.isFullyReviewedByAdmin;
              const isCohortPartiallyReviewed = !!sessionHighlight?.isPartiallyReviewedByAdmin;
              const isEffectiveDone = isCompleted || isCohortFullyReviewed;
              const canReorderCard = isAdmin && isReorderMode;
              const isDraggedCard = draggedSessionId === sess.id;
              const isDropTarget = dragOverSessionId === sess.id && draggedSessionId !== sess.id;
              const isExpanded = !!expandedTreeSessionIds[sess.id];

              return (
                <div
                  key={sess.id}
                  role="treeitem"
                  aria-selected={isSessActive}
                  aria-expanded={sess.modules.length > 0 ? isExpanded : undefined}
                  draggable={canReorderCard}
                  data-testid={`tree-node-${sess.id}`}
                  data-orbit-slot={slotIdx}
                  data-cohort-current={isCohortCurrent ? 'true' : 'false'}
                  onDragStart={(e) => {
                    if (!canReorderCard) return;
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/plain', sess.id);
                    setDraggedSessionId(sess.id);
                  }}
                  onDragOver={(e) => {
                    if (!canReorderCard) return;
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                    if (dragOverSessionId !== sess.id) {
                      setDragOverSessionId(sess.id);
                    }
                  }}
                  onDragLeave={() => {
                    if (dragOverSessionId === sess.id) {
                      setDragOverSessionId(null);
                    }
                  }}
                  onDrop={(e) => {
                    if (!canReorderCard) return;
                    e.preventDefault();
                    e.stopPropagation();
                    const sourceId = (draggedSessionId || e.dataTransfer.getData('text/plain')) as OrbitSessionId;
                    setDraggedSessionId(null);
                    setDragOverSessionId(null);
                    if (sourceId && sourceId !== sess.id) {
                      onMoveSessionOrder?.(sourceId, slotIdx);
                    }
                  }}
                  onDragEnd={() => {
                    setDraggedSessionId(null);
                    setDragOverSessionId(null);
                  }}
                  className="relative"
                >
                  {isSessActive || isExpanded ? (
                  <div
                    className={`rounded-[12px] border px-3.5 py-3 transition-[background-color,border-color,opacity] duration-150 flex items-start justify-between gap-2 ${
                      canReorderCard ? 'cursor-grab active:cursor-grabbing' : ''
                    } ${isDraggedCard ? 'opacity-50 scale-[0.98]' : ''} ${
                      isDropTarget ? 'ring-2 ring-amber-400 border-amber-500' : ''
                    } ${
                      isSessActive
                        ? 'bg-[var(--cpai-primary-soft)] border-[var(--cpai-primary)]/45'
                        : isCohortCurrent
                        ? 'bg-[var(--cpai-warning-bg)] border-[var(--cpai-warning-border)]'
                        : isEffectiveDone
                        ? 'bg-[var(--cpai-success-bg)]/60 border-[var(--cpai-success-border)]'
                        : 'bg-[var(--cpai-surface)] border-[var(--cpai-border)] hover:border-[var(--cpai-primary)]/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedTreeSessionIds({ [sess.id]: true });
                        if (canReorderCard) {
                          onSelectSession(sess.id);
                          return;
                        }
                        onOpenSession(sess.id);
                      }}
                      aria-current={isSessActive ? 'step' : undefined}
                      className="min-w-0 flex-1 text-right space-y-1.5 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cpai-focus)]"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-[13px]">
                        <span
                          dir="ltr"
                          className={`px-2 py-0.5 rounded-md font-mono font-bold tabular-nums whitespace-nowrap shrink-0 ${
                            isSessActive
                              ? 'bg-[var(--cpai-primary)] text-white dark:text-[#0F1417]'
                              : 'bg-[var(--cpai-surface-subtle)] text-[var(--cpai-text)] border border-[var(--cpai-border)]'
                          }`}
                        >
                          {lang === 'fa' ? (slotIdx + 1).toLocaleString('fa-IR') : slotIdx + 1}
                        </span>
                        <span className="font-medium text-[var(--cpai-muted)] whitespace-nowrap">
                          {sess.numFa} · {sess.hoursFa}
                        </span>
                        {isCohortCurrent && cohortHighlights && (
                          <span className="px-2 py-0.5 rounded-md bg-[var(--cpai-warning-bg)] border border-[var(--cpai-warning-border)] text-[var(--cpai-warning-text)] font-semibold text-[13px] whitespace-nowrap shrink-0">
                            {cohortHighlights.isClassDayToday ? (lang === 'fa' ? 'امروز' : 'Today') : lang === 'fa' ? 'این هفته' : 'Current'}
                          </span>
                        )}
                        {!isCohortCurrent && isEffectiveDone && (
                          <CheckCircle2 className="w-4 h-4 text-[var(--cpai-success-text)] shrink-0" aria-hidden="true" />
                        )}
                        {!isCohortCurrent && !isEffectiveDone && isCohortPartiallyReviewed && sessionHighlight && (
                          <span className="text-[13px] font-semibold text-[var(--cpai-success-text)] whitespace-nowrap shrink-0">
                            {lang === 'fa'
                              ? `${sessionHighlight.reviewedModulesCount.toLocaleString('fa-IR')}/${sessionHighlight.totalSessionModulesCount.toLocaleString('fa-IR')}`
                              : `${sessionHighlight.reviewedModulesCount}/${sessionHighlight.totalSessionModulesCount}`}
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-[15px] font-bold leading-snug whitespace-normal break-words ${
                          isSessActive ? 'text-[var(--cpai-primary-strong)]' : 'text-[var(--cpai-text)]'
                        }`}
                      >
                        {lang === 'fa' ? sess.titleFa : sess.titleEn}
                      </div>
                    </button>

                    <div
                      className="flex items-center gap-1 shrink-0 pt-0.5"
                      onPointerDown={(e) => e.stopPropagation()}
                    >
                      {canReorderCard ? (
                        <>
                          <GripVertical className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" aria-hidden="true" />
                          <button
                            type="button"
                            data-testid={`tree-move-up-${sess.id}`}
                            disabled={slotIdx === 0}
                            onClick={() => onMoveSessionOrder?.(sess.id, slotIdx - 1)}
                            aria-label={lang === 'fa' ? `انتقال ${sess.numFa} به ردیف بالاتر` : `Move ${sess.titleEn} up`}
                            title={lang === 'fa' ? 'انتقال به بالا' : 'Move up'}
                            className="p-1.5 rounded-lg hover:bg-[var(--cpai-warning-bg)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed text-[var(--cpai-warning-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cpai-focus)]"
                          >
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            data-testid={`tree-move-down-${sess.id}`}
                            disabled={slotIdx === sessions.length - 1}
                            onClick={() => onMoveSessionOrder?.(sess.id, slotIdx + 1)}
                            aria-label={lang === 'fa' ? `انتقال ${sess.numFa} به ردیف پایین‌تر` : `Move ${sess.titleEn} down`}
                            title={lang === 'fa' ? 'انتقال به پایین' : 'Move down'}
                            className="p-1.5 rounded-lg hover:bg-[var(--cpai-warning-bg)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed text-[var(--cpai-warning-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cpai-focus)]"
                          >
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </>
                      ) : (
                        <>
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={(e) => onToggleComplete(sess.id, e)}
                              aria-label={isEffectiveDone ? `لغو وضعیت تکمیل ${sess.numFa}` : `ثبت تکمیل ${sess.numFa}`}
                              aria-pressed={isEffectiveDone}
                              title={isEffectiveDone ? 'لغو تکمیل' : 'ثبت تکمیل‌شده'}
                              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                                isEffectiveDone
                                  ? 'text-[var(--cpai-success-text)] hover:bg-[var(--cpai-success-bg)]'
                                  : 'text-[var(--cpai-muted)] hover:text-[var(--cpai-success-text)] hover:bg-[var(--cpai-success-bg)]'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                          {sess.modules.length > 0 && (
                            <button
                              type="button"
                              data-testid={`tree-expand-${sess.id}`}
                              onClick={(e) => toggleTreeExpand(sess.id, e)}
                              aria-label={lang === 'fa' ? `نمایش زیرشاخه‌های ${sess.numFa}` : `Toggle modules for ${sess.titleEn}`}
                              aria-expanded={isExpanded}
                              title={lang === 'fa' ? 'بستن زیرشاخه درس‌ها' : 'Collapse modules'}
                              className="p-1.5 rounded-lg text-[var(--cpai-muted)] hover:text-[var(--cpai-primary)] hover:bg-[var(--cpai-surface-subtle)] transition-colors cursor-pointer"
                            >
                              <ChevronDown
                                aria-hidden="true"
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  isExpanded ? 'rotate-180 text-[var(--cpai-primary)]' : ''
                                }`}
                              />
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                  ) : (
                  /* Inactive Collapsed Session: Clean Single Row with Lesson Counter */
                  <div
                    className={`rounded-[12px] border px-3 py-2.5 transition-[background-color,border-color,opacity] duration-150 flex items-center justify-between gap-2 ${
                      canReorderCard ? 'cursor-grab active:cursor-grabbing' : ''
                    } ${isDraggedCard ? 'opacity-50 scale-[0.98]' : ''} ${
                      isDropTarget ? 'ring-2 ring-amber-400 border-amber-500' : ''
                    } ${
                      isCohortCurrent
                        ? 'bg-[var(--cpai-warning-bg)] border-[var(--cpai-warning-border)]'
                        : isEffectiveDone
                        ? 'bg-[var(--cpai-success-bg)]/50 border-[var(--cpai-success-border)]'
                        : 'bg-[var(--cpai-surface)] border-[var(--cpai-border)] hover:border-[var(--cpai-primary)]/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedTreeSessionIds({ [sess.id]: true });
                        if (canReorderCard) {
                          onSelectSession(sess.id);
                          return;
                        }
                        onOpenSession(sess.id);
                      }}
                      className="min-w-0 flex-1 text-right flex items-center gap-2 cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cpai-focus)]"
                    >
                      <span
                        dir="ltr"
                        className="w-6 h-6 rounded-md bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] text-[13px] font-mono font-bold tabular-nums text-[var(--cpai-text)] flex items-center justify-center shrink-0"
                      >
                        {lang === 'fa' ? (slotIdx + 1).toLocaleString('fa-IR') : slotIdx + 1}
                      </span>
                      <span className="text-[14px] font-semibold text-[var(--cpai-text)] leading-snug whitespace-normal break-words">
                        {lang === 'fa' ? sess.titleFa : sess.titleEn}
                      </span>
                    </button>

                    <div
                      className="flex items-center gap-1.5 shrink-0"
                      onPointerDown={(e) => e.stopPropagation()}
                    >
                      {canReorderCard ? (
                        <>
                          <GripVertical className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" aria-hidden="true" />
                          <button
                            type="button"
                            data-testid={`tree-move-up-${sess.id}`}
                            disabled={slotIdx === 0}
                            onClick={() => onMoveSessionOrder?.(sess.id, slotIdx - 1)}
                            aria-label={lang === 'fa' ? `انتقال ${sess.numFa} به ردیف بالاتر` : `Move ${sess.titleEn} up`}
                            className="p-1 rounded-lg hover:bg-[var(--cpai-warning-bg)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed text-[var(--cpai-warning-text)]"
                          >
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            data-testid={`tree-move-down-${sess.id}`}
                            disabled={slotIdx === sessions.length - 1}
                            onClick={() => onMoveSessionOrder?.(sess.id, slotIdx + 1)}
                            aria-label={lang === 'fa' ? `انتقال ${sess.numFa} به ردیف پایین‌تر` : `Move ${sess.titleEn} down`}
                            className="p-1 rounded-lg hover:bg-[var(--cpai-warning-bg)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed text-[var(--cpai-warning-text)]"
                          >
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </>
                      ) : (
                        <>
                          {isEffectiveDone && (
                            <CheckCircle2 className="w-4 h-4 text-[var(--cpai-success-text)] shrink-0" aria-hidden="true" />
                          )}
                          {sess.modules.length > 0 && (
                            <span className="px-2 py-0.5 rounded-md bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] text-[13px] font-medium text-[var(--cpai-muted)] tabular-nums whitespace-nowrap">
                              {lang === 'fa'
                                ? `${formatStepNumber(sess.modules.length, 'fa')} درس`
                                : `${sess.modules.length}`}
                            </span>
                          )}
                          {sess.modules.length > 0 && (
                            <button
                              type="button"
                              data-testid={`tree-expand-${sess.id}`}
                              onClick={(e) => toggleTreeExpand(sess.id, e)}
                              aria-label={lang === 'fa' ? `نمایش درس‌های ${sess.numFa}` : `Expand modules for ${sess.titleEn}`}
                              aria-expanded={false}
                              className="p-1 rounded-lg text-[var(--cpai-muted)] hover:text-[var(--cpai-primary)] hover:bg-[var(--cpai-surface-subtle)] transition-colors cursor-pointer"
                            >
                              <ChevronDown className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                  )}

                  {/* Level 2: Modules (Under Expanded Session) & Level 3: Steps (Under Active Module Only) */}
                  {isExpanded && sess.modules.length > 0 && (
                    <div
                      role="group"
                      aria-label={lang === 'fa' ? `ماژول‌های ${sess.numFa}` : `${sess.titleEn} modules`}
                      className="mr-3 pr-3 mt-2 space-y-1.5 border-r-2 border-[var(--cpai-border)] animate-fadeIn"
                    >
                      {sess.modules.map((mod) => {
                        const isModActive = activeModuleId === mod.id;
                        const modCompleted = isModuleDone ? isModuleDone(mod.id, sess.id) : false;
                        const showModSteps =
                          isModActive &&
                          !!activeModuleSteps &&
                          activeModuleSteps.isStepListVisible !== false &&
                          activeModuleSteps.steps.length > 0;

                        return (
                          <div key={mod.id} className="space-y-1">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <button
                                type="button"
                                data-testid={`tree-module-leaf-${mod.id}`}
                                aria-current={isModActive && paneViewMode === 'lesson' ? 'page' : undefined}
                                onClick={() => (onOpenModule ? onOpenModule(mod.id) : onSelectSession(sess.id))}
                                className={`flex-1 min-w-0 text-right rounded-[10px] px-3 py-2 text-[13.5px] leading-snug border flex items-center justify-between gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cpai-focus)] ${
                                  isModActive && paneViewMode === 'lesson'
                                    ? 'bg-[var(--cpai-primary)] text-white border-[var(--cpai-primary)] font-semibold'
                                    : isModActive
                                    ? 'bg-[var(--cpai-primary-soft)] border-[var(--cpai-primary)] text-[var(--cpai-primary-strong)] font-semibold'
                                    : modCompleted
                                    ? 'bg-[var(--cpai-success-bg)]/60 border-[var(--cpai-success-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] font-medium'
                                    : 'bg-[var(--cpai-surface)] hover:bg-[var(--cpai-primary-soft)]/50 border-[var(--cpai-border)] text-[var(--cpai-text)] font-medium'
                                }`}
                              >
                                <span className="flex items-start gap-2 min-w-0">
                                  <span
                                    className={`font-mono font-semibold text-[13px] shrink-0 whitespace-nowrap mt-0.5 ${
                                      isModActive && paneViewMode === 'lesson'
                                        ? 'text-white/95'
                                        : 'text-[var(--cpai-primary)]'
                                    }`}
                                    dir="ltr"
                                  >
                                    {mod.num || '•'}
                                  </span>
                                  <span className="leading-snug whitespace-normal break-words">
                                    {lang === 'fa' ? mod.titleFa || mod.id : mod.titleEn || mod.id}
                                  </span>
                                </span>
                                {modCompleted && (
                                  <CheckCircle2
                                    className={`w-4 h-4 shrink-0 ${
                                      isModActive && paneViewMode === 'lesson'
                                        ? 'text-white'
                                        : 'text-[var(--cpai-success-text)]'
                                    }`}
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                              {onOpenModuleExercise && (
                                <button
                                  type="button"
                                  data-testid={`tree-module-ex-${mod.id}`}
                                  onClick={() => onOpenModuleExercise(mod.id)}
                                  aria-label={lang === 'fa' ? `تمرین ${mod.titleFa || mod.id}` : `Exercise for ${mod.titleEn || mod.id}`}
                                  title={lang === 'fa' ? `تمرین عملی: ${mod.titleFa || mod.id}` : `Exercise: ${mod.titleEn || mod.id}`}
                                  className={`w-8 h-8 rounded-[10px] border inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                                    isModActive && paneViewMode === 'exercise'
                                      ? 'bg-[var(--cpai-primary)] text-white border-[var(--cpai-primary)]'
                                      : 'bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-soft)] border-[var(--cpai-border)] text-[var(--cpai-muted)] hover:text-[var(--cpai-primary)]'
                                  }`}
                                >
                                  <FlaskConical className="w-4 h-4" aria-hidden="true" />
                                </button>
                              )}
                            </div>

                            {/* Level 3: Steps of Active Lesson ONLY (Frameless, Thin Vertical Line, Indent) */}
                            {showModSteps && activeModuleSteps && (
                              <ol
                                role="group"
                                aria-label={lang === 'fa' ? 'گام‌های درس فعال' : 'Active lesson steps'}
                                data-testid={`tree-module-steps-${mod.id}`}
                                className="mt-1 mb-1.5 ms-2.5 ps-3 border-s border-[var(--cpai-border)] space-y-0.5 animate-fadeIn"
                              >
                                {activeModuleSteps.steps.map((step, sIdx) => {
                                  const isStepActive = sIdx === activeModuleSteps.activeStepIndex;
                                  const isStepVisited = activeModuleSteps.visitedStepIndices.has(sIdx);
                                  return (
                                    <li key={step.id}>
                                      <button
                                        type="button"
                                        data-testid={`tree-step-item-${sIdx + 1}`}
                                        aria-current={isStepActive ? 'step' : undefined}
                                        onClick={() => {
                                          if (onSelectStep) {
                                            onSelectStep(sIdx);
                                          } else {
                                            activeModuleSteps.onSelectStep(sIdx);
                                          }
                                        }}
                                        className={`w-full py-1.5 px-2 rounded-md text-start text-[13.5px] leading-snug flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                          isStepActive
                                            ? 'text-[var(--cpai-primary-strong)] font-bold bg-[var(--cpai-primary-soft)]/70'
                                            : 'text-[var(--cpai-muted)] hover:text-[var(--cpai-text)] hover:bg-[var(--cpai-surface-subtle)] font-normal'
                                        }`}
                                      >
                                        <span className="flex items-start gap-1.5 min-w-0">
                                          <span
                                            className={`font-mono tabular-nums shrink-0 ${
                                              isStepActive ? 'text-[var(--cpai-primary)] font-bold' : 'text-[var(--cpai-muted)]'
                                            }`}
                                          >
                                            {formatStepNumber(sIdx + 1, lang)}.
                                          </span>
                                          <span className="whitespace-normal break-words">{step.title}</span>
                                        </span>
                                        {isStepVisited && (
                                          <Check
                                            aria-hidden="true"
                                            className={`w-3.5 h-3.5 shrink-0 ${
                                              isStepActive ? 'text-[var(--cpai-primary)]' : 'text-[var(--cpai-primary)]/75'
                                            }`}
                                          />
                                        )}
                                      </button>
                                    </li>
                                  );
                                })}
                              </ol>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className={`rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] transition-all duration-300 ${
        compactSplit ? 'p-3' : 'p-4 sm:p-5'
      }`}
    >
      {/* Admin Orbit Section Reordering Banner */}
      {isAdmin && isReorderMode && !compactSplit && (
        <div
          data-testid="orbit-reorder-admin-banner"
          className="mb-3 rounded-2xl border border-amber-300 dark:border-amber-700/80 bg-gradient-to-l from-amber-50 via-white to-orange-50/70 dark:from-amber-950/45 dark:via-[#23192b] dark:to-orange-950/35 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-xs"
        >
          <div className="flex items-center gap-2 min-w-0 text-xs">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500 text-white font-black text-[10.5px] shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'fa' ? 'حالت ویرایش ترتیب بخش‌ها' : 'Admin Reorder Mode'}</span>
            </span>
            <span className="font-semibold text-slate-700 dark:text-slate-200 leading-relaxed">
              {lang === 'fa'
                ? 'باکس‌های پیرامون را بکشید و روی باکس دیگر رها کنید (Drag & Drop) یا از دکمه‌های ◀ و ▶ داخل هر باکس استفاده کنید؛ ترتیب جدید خودکار برای همه ذخیره می‌شود.'
                : 'Drag cards onto another slot or use the arrow buttons to reorder sessions; changes save automatically for all learners.'}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {reorderSaveStatus === 'saving' && (
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                {lang === 'fa' ? 'در حال ذخیره...' : 'Saving...'}
              </span>
            )}
            {reorderSaveStatus === 'saved' && (
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                {lang === 'fa' ? '✓ ترتیب ذخیره شد' : '✓ Saved'}
              </span>
            )}
            {reorderSaveStatus === 'error' && (
              <span className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                {lang === 'fa' ? 'ذخیره محلی (خطای سرور)' : 'Saved locally'}
              </span>
            )}
            {onResetSessionOrder && (
              <button
                type="button"
                data-testid="orbit-reorder-reset-btn"
                onClick={onResetSessionOrder}
                className="px-2.5 py-1 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-[#1a1222] hover:bg-amber-50 text-amber-900 dark:text-amber-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{lang === 'fa' ? 'بازگردانی پیش‌فرض' : 'Reset Default'}</span>
              </button>
            )}
            {onToggleReorderMode && (
              <button
                type="button"
                onClick={onToggleReorderMode}
                className="px-2.5 py-1 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-extrabold cursor-pointer transition-colors"
              >
                {lang === 'fa' ? 'پایان ویرایش' : 'Done'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Contextual Today / Current-Week Cohort Banner Directly Inside Orbit Hub */}
      {cohortHighlights && !compactSplit && (
        <div
          data-testid="orbit-cohort-today-banner"
          data-is-class-day={cohortHighlights.isClassDayToday ? 'true' : 'false'}
          className={`mb-2 rounded-xl border px-3 py-1.5 flex flex-col gap-1 transition-colors ${
            cohortHighlights.isClassDayToday
              ? 'bg-gradient-to-l from-amber-50 via-white to-emerald-50/70 dark:from-amber-950/35 dark:via-[#211728] dark:to-emerald-950/25 border-amber-300 dark:border-amber-700/70 shadow-xs'
              : 'bg-white/90 dark:bg-[#22172b]/90 border-[#ecd7dc] dark:border-[#3d2a4c]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-black shrink-0 ${
                  cohortHighlights.isClassDayToday
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'bg-[#1f5163]/12 text-[#1f5163] dark:bg-[#6fb3c6]/15 dark:text-[#8fd0e2]'
                }`}
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {cohortHighlights.isClassDayToday
                    ? lang === 'fa'
                      ? 'امروز روز کلاس شماست'
                      : 'Today is Your Class'
                    : cohortHighlights.weekdayFa}
                </span>
              </span>
              <span className="text-[13px] font-bold text-[var(--cpai-text)] leading-snug whitespace-normal break-words">
                {lang === 'fa' ? cohortHighlights.bannerTitleFa : cohortHighlights.bannerTitleEn}
              </span>
            </div>

            {cohortHighlights.primaryCurrentSessionId &&
              activeSessionId !== cohortHighlights.primaryCurrentSessionId && (
                <button
                  type="button"
                  data-testid="orbit-jump-to-today-session-btn"
                  onClick={() => onSelectSession(cohortHighlights.primaryCurrentSessionId!)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-[13px] font-bold shadow-xs transition-colors cursor-pointer shrink-0"
                >
                  <Target className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {cohortHighlights.isClassDayToday
                      ? lang === 'fa'
                        ? 'تمرکز روی جلسه امروز'
                        : "Focus Today's Session"
                      : lang === 'fa'
                        ? 'تمرکز روی جلسه هفته جاری'
                        : "Focus This Week's Session"}
                  </span>
                </button>
              )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
              {lang === 'fa' ? cohortHighlights.bannerSubtitleFa : cohortHighlights.bannerSubtitleEn}
            </p>
            {cohortHighlights.currentModules.length > 0 && onOpenModule && (
              <div className="flex flex-wrap items-center gap-1.5">
                {cohortHighlights.currentModules.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    data-testid={`orbit-banner-module-${mod.id}`}
                    onClick={() => onOpenModule(mod.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100/90 hover:bg-amber-200 dark:bg-amber-900/40 dark:hover:bg-amber-900/60 border border-amber-300/80 dark:border-amber-700/70 text-amber-950 dark:text-amber-100 text-[13px] font-semibold transition-colors cursor-pointer text-start"
                  >
                    <span className="font-mono shrink-0">{mod.num}</span>
                    <span className="leading-snug whitespace-normal break-words">{lang === 'fa' ? mod.titleFa : mod.titleEn}</span>
                    <ArrowLeft className="w-3 h-3 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Desktop / tablet: rotatable radial pentagon orbit + top-left transitional Eye toggle */}
      <div ref={desktopContainerRef} className="hidden md:block relative">
        {onToggleViewMode && (
          <div className="absolute top-1 left-1 z-30">
            {renderViewModeToggleBtn()}
          </div>
        )}
        <div
          ref={stageOuterRef}
          dir="ltr"
          className="relative mx-auto"
          style={
            compactSplit
              ? { width: '100%', maxWidth: 500 }
              : { width: Math.round(stageW * stageScale), height: Math.round(stageH * stageScale) }
          }
        >
        <div
          ref={stageRef}
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(e) => {
            if (suppressClickRef.current) {
              e.stopPropagation();
              e.preventDefault();
              suppressClickRef.current = false;
            }
          }}
          className={`relative select-none ${compactSplit ? 'mx-auto w-full max-w-[500px]' : 'origin-top-left'} ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={
            compactSplit
              ? { aspectRatio: `${stageW} / ${stageH}`, touchAction: 'pan-y' }
              : {
                  width: stageW,
                  height: stageH,
                  transform: `scale(${stageScale})`,
                  transformOrigin: 'top left',
                  touchAction: 'pan-y'
                }
          }
        >
          <svg viewBox={`0 0 ${stageW} ${stageH}`} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            <circle
              cx={CX}
              cy={CY}
              r={stageR}
              fill="none"
              stroke="#e0533c"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              strokeDasharray="4 8"
              transform={`rotate(${rotation} ${CX} ${CY})`}
            />
            {sessions.map((sess, i) => {
              const { x, y } = computeOrbitNodePosition(i, count, rotation, CX, CY, stageR);
              const isActive = activeSessionId === sess.id;
              const isCohortFullyReviewed = !!cohortHighlights?.bySession?.[sess.id]?.isFullyReviewedByAdmin;
              const isDone = !!completedSessions[sess.id] || isCohortFullyReviewed;
              const isCohortCurrent = !!cohortHighlights?.bySession?.[sess.id]?.isCurrentClassSession;
              const stroke = isActive
                ? isCohortCurrent
                  ? '#f59e0b'
                  : isDone
                    ? '#10b981'
                    : '#c026d3'
                : isCohortCurrent
                  ? '#f59e0b'
                  : isDone
                    ? '#10b981'
                    : '#e5cfcb';
              return (
                <line
                  key={sess.id}
                  x1={CX}
                  y1={CY}
                  x2={x}
                  y2={y}
                  stroke={stroke}
                  strokeWidth={isActive || isCohortCurrent ? 3 : isDone ? 2.5 : 2}
                  strokeLinecap="round"
                  strokeDasharray={isActive || isCohortCurrent ? '7 6' : isDone ? undefined : '3 6'}
                >
                  {(isActive || isCohortCurrent) && (
                    <animate attributeName="stroke-dashoffset" from="26" to="0" dur="1s" repeatCount="indefinite" />
                  )}
                </line>
              );
            })}
          </svg>

          <div className="absolute z-10" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
            {renderHub(compactSplit ? 'compact' : 'default')}
          </div>

          {sessions.map((sess, i) => {
            const { x, y } = computeOrbitNodePosition(i, count, rotation, CX, CY, stageR);
            return (
              <div
                key={sess.id}
                className={`absolute ${activeSessionId === sess.id ? 'z-30' : 'z-20'}`}
                style={{
                  left: `${(x / stageW) * 100}%`,
                  top: `${(y / stageH) * 100}%`,
                  width: compactSplit ? '22.5%' : '19.8%',
                  transform: 'translate(-50%, -50%)'
                }}
              >
                {renderCard(sess, i)}
              </div>
            );
          })}
        </div>
        </div>

        {/* Rotation controls */}
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => rotateByStep(1)}
            className="px-3 py-1.5 rounded-full bg-white dark:bg-[#201729] border border-gray-300 dark:border-[#382645] hover:bg-orange-50 hover:border-orange-200 text-[#0A101D] dark:text-[#faedf3] text-[11px] font-bold flex items-center gap-1.5 shadow-xs hover:shadow-md active:scale-95 transition-all cursor-pointer"
            title={lang === 'fa' ? 'چرخش ساعتگرد (جلسه قبل)' : 'Rotate clockwise (previous session)'}
          >
            <RotateCw className="w-3.5 h-3.5 text-[#e0533c]" />
            <span>{lang === 'fa' ? 'جلسه قبل' : 'Previous'}</span>
          </button>
          <span className="text-[10px] text-[#755e66] dark:text-[#ad99ab]">
            {isAdmin && isReorderMode
              ? lang === 'fa'
                ? 'حالت چیدمان فعال است: باکس‌های پیرامون را بکشید و رها کنید یا با ◀ و ▶ جابه‌جا کنید'
                : 'Reorder mode active: drag boxes onto another slot or use arrow buttons'
              : lang === 'fa'
              ? 'مدار را با ماوس بچرخانید؛ با کلیک روی هر جلسه، محتوای آن باز می‌شود'
              : 'Drag to rotate; click a session to open its content'}
          </span>
          <button
            type="button"
            onClick={() => rotateByStep(-1)}
            className="px-3 py-1.5 rounded-full bg-white dark:bg-[#201729] border border-gray-300 dark:border-[#382645] hover:bg-orange-50 hover:border-orange-200 text-[#0A101D] dark:text-[#faedf3] text-[11px] font-bold flex items-center gap-1.5 shadow-xs hover:shadow-md active:scale-95 transition-all cursor-pointer"
            title={lang === 'fa' ? 'چرخش پادساعتگرد (جلسه بعد)' : 'Rotate counter-clockwise (next session)'}
          >
            <span>{lang === 'fa' ? 'جلسه بعد' : 'Next'}</span>
            <RotateCcw className="w-3.5 h-3.5 text-[#e0533c]" />
          </button>
          {widgetHidden && onRestoreWidget && (
            <button
              type="button"
              onClick={onRestoreWidget}
              className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-[#e0533c]/15 border border-orange-200 dark:border-[#e0533c]/40 text-orange-800 dark:text-orange-200 text-[11px] font-bold flex items-center gap-1.5 hover:bg-orange-100 active:scale-95 transition-all cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{lang === 'fa' ? 'نمایش ویجت همراه' : 'Show floating map'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile: hub on top, then vertical timeline */}
      <div className="md:hidden flex flex-col items-center gap-4">
        {onToggleViewMode && (
          <div className="w-full flex justify-end">
            {renderViewModeToggleBtn()}
          </div>
        )}
        {renderHub('small')}
        <div className="w-full relative pr-5 space-y-3">
          <span
            className="absolute right-1.5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#e0533c]/60 to-[#c026d3]/30 rounded-full"
            aria-hidden="true"
          />
          {sessions.map((sess, i) => {
            const isActive = activeSessionId === sess.id;
            const isDone = !!completedSessions[sess.id];
            return (
              <div key={sess.id} className="relative">
                <span
                  className={`absolute -right-[19px] top-4 w-3.5 h-3.5 rounded-full border-2 border-white ${
                    isActive ? 'bg-fuchsia-600' : isDone ? 'bg-emerald-500' : 'bg-[#e0533c]/50'
                  }`}
                  aria-hidden="true"
                />
                {renderCard(sess, i)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};


interface FloatingOrbitModule {
  id: string;
  num: string;
  titleFa: string;
  titleEn: string;
}

interface FloatingOrbitSession extends OrbitSessionNode {
  modules: FloatingOrbitModule[];
}

interface FloatingOrbitWidgetProps {
  lang: Language;
  sessions: FloatingOrbitSession[];
  activeSessionId: OrbitSessionNode['id'];
  activeTab: string | null;
  completedSessions: Record<string, boolean>;
  showModules: boolean;
  onToggleShowModules: (next: boolean) => void;
  isBigOrbitCollapsed?: boolean;
  onRestoreBigOrbit?: () => void;
  onOpenSession: (id: OrbitSessionNode['id']) => void;
  onOpenModule: (moduleId: string) => void;
  onOpenModuleExercise?: (moduleId: string) => void;
  activePaneMode?: 'lesson' | 'exercise';
  onBackToMap: () => void;
  onClose: () => void;
}

const WIDGET_SIZE = 156;
const WIDGET_NODE_R = 55;
const WIDGET_RING_R = 74;
const WIDGET_RING_C = 2 * Math.PI * WIDGET_RING_R;
const WIDGET_POS_KEY = 'cpmai_orbit_widget_pos_v1';
const WIDGET_FA_DIGITS = ['۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸'];
const ORBIT_WIDGET_GLYPHS: Record<OrbitSessionId, { fa: string; en: string }> = {
  s1: { fa: '۱', en: '1' },
  s_dcc: { fa: '۲', en: '2' },
  s2: { fa: '۳', en: '3' },
  s_nlm: { fa: 'N', en: 'N' },
  s3: { fa: '۴', en: '4' },
  s4: { fa: '۵', en: '5' },
  s_db: { fa: 'D', en: 'D' },
  s5: { fa: '۶', en: '6' }
};

const clampWidgetPos = (x: number, y: number) => {
  const maxX = Math.max(8, window.innerWidth - WIDGET_SIZE - 8);
  const maxY = Math.max(8, window.innerHeight - WIDGET_SIZE - 8);
  return { x: Math.min(Math.max(8, x), maxX), y: Math.min(Math.max(8, y), maxY) };
};

/**
 * Small draggable, dismissible mini-orbit that follows the reader while scrolling
 * through the chapters. Click a node to jump to that session's content, open the
 * module list to jump to a specific module, or click the OWJ hub to return to the full map.
 */
const FloatingOrbitWidget: React.FC<FloatingOrbitWidgetProps> = ({
  lang,
  sessions,
  activeSessionId,
  activeTab,
  completedSessions,
  showModules,
  onToggleShowModules,
  isBigOrbitCollapsed = false,
  onRestoreBigOrbit,
  onOpenSession,
  onOpenModule,
  onOpenModuleExercise,
  activePaneMode = 'lesson',
  onBackToMap,
  onClose
}) => {
  const [pos, setPos] = useState<{ x: number; y: number }>(() => {
    try {
      const saved = localStorage.getItem(WIDGET_POS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed?.x === 'number' && typeof parsed?.y === 'number') {
          return clampWidgetPos(parsed.x, parsed.y);
        }
      }
    } catch {
      // ignore storage error
    }
    return clampWidgetPos(20, Math.max(100, window.innerHeight - WIDGET_SIZE - 28));
  });
  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState(0);
  const rotationRef = useRef(0);
  const suppressClickRef = useRef(false);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    const onResize = () => setPos((p) => clampWidgetPos(p.x, p.y));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const stepDeg = computeOrbitStepDeg(sessions.length);

  // Spin the active session to 12 o'clock (shortest path).
  useEffect(() => {
    const idx = sessions.findIndex((s) => s.id === activeSessionId);
    if (idx < 0) return;
    const desired = -idx * stepDeg;
    const next = rotationRef.current + normalizeOrbitDeg(desired - rotationRef.current);
    rotationRef.current = next;
    setRotation(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSessionId, sessions]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    suppressClickRef.current = false;
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: pos.x,
      originY: pos.y,
      moved: false
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) > 5) {
      d.moved = true;
      suppressClickRef.current = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore capture errors
      }
    }
    if (d.moved) setPos(clampWidgetPos(d.originX + dx, d.originY + dy));
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    dragRef.current = null;
    if (!d.moved) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore release errors
    }
    const finalPos = clampWidgetPos(d.originX + e.clientX - d.startX, d.originY + e.clientY - d.startY);
    setPos(finalPos);
    try {
      localStorage.setItem(WIDGET_POS_KEY, JSON.stringify(finalPos));
    } catch {
      // ignore storage error
    }
  };

  const activeIdx = Math.max(0, sessions.findIndex((s) => s.id === activeSessionId));
  const activeSess = sessions[activeIdx];
  const completedCount = sessions.filter((s) => !!completedSessions[s.id]).length;
  const progress = sessions.length ? completedCount / sessions.length : 0;
  const openUp = pos.y > window.innerHeight / 2;
  const onLeftHalf = pos.x + WIDGET_SIZE / 2 < window.innerWidth / 2;
  const digit = (i: number) => (lang === 'fa' ? WIDGET_FA_DIGITS[i] ?? String(i + 1) : String(i + 1));

  return createPortal(
    <div
      dir="rtl"
      className="fixed z-[90] select-none animate-fadeIn"
      style={{ left: pos.x, top: pos.y, width: WIDGET_SIZE, touchAction: 'none' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClickCapture={(e) => {
        if (suppressClickRef.current) {
          e.stopPropagation();
          e.preventDefault();
          suppressClickRef.current = false;
        }
      }}
    >
      <div
        className={`relative rounded-full bg-white/95 dark:bg-[#1a1222]/95 backdrop-blur-md border border-[#f3e1e4] dark:border-[#382645] shadow-2xl transition-transform ${
          isDragging ? 'cursor-grabbing scale-105' : 'cursor-grab'
        }`}
        style={{ width: WIDGET_SIZE, height: WIDGET_SIZE }}
        title={lang === 'fa' ? 'نقشه همراه — برای جابه‌جایی بکشید' : 'Floating map — drag to move'}
      >
        {/* Progress ring */}
        <svg viewBox={`0 0 ${WIDGET_SIZE} ${WIDGET_SIZE}`} className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" aria-hidden="true">
          <circle cx={WIDGET_SIZE / 2} cy={WIDGET_SIZE / 2} r={WIDGET_RING_R} fill="none" stroke="#f1d9d4" strokeWidth="4" />
          <circle
            cx={WIDGET_SIZE / 2}
            cy={WIDGET_SIZE / 2}
            r={WIDGET_RING_R}
            fill="none"
            stroke="#10b981"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={WIDGET_RING_C}
            strokeDashoffset={WIDGET_RING_C * (1 - progress)}
            style={{ transition: 'stroke-dashoffset 600ms ease' }}
          />
          <circle
            cx={WIDGET_SIZE / 2}
            cy={WIDGET_SIZE / 2}
            r={WIDGET_NODE_R}
            fill="none"
            stroke="#e0533c"
            strokeOpacity="0.3"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        </svg>

        {/* Center hub: back to full map */}
        <button
          type="button"
          onClick={onBackToMap}
          title={lang === 'fa' ? 'بازگشت به نقشه کامل دوره' : 'Back to the full roadmap'}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white dark:bg-[#201729] border border-[#ecdcd8] dark:border-[#382645] shadow-md flex items-center justify-center hover:ring-2 hover:ring-[#e0533c]/40 transition-all cursor-pointer"
        >
          <img
            src={OWJ_LOGO}
            alt="OWJ"
            draggable={false}
            className="w-10 h-auto object-contain pointer-events-none"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = OWJ_LOGO_FALLBACK;
            }}
          />
        </button>

        {/* Session nodes (rotating orbit, labels kept upright) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transform: `rotate(${rotation}deg)`, transition: 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          {sessions.map((sess, i) => {
            const { x, y } = computeOrbitNodePosition(i, sessions.length, 0, WIDGET_SIZE / 2, WIDGET_SIZE / 2, WIDGET_NODE_R);
            const isActive = sess.id === activeSessionId;
            const isDone = !!completedSessions[sess.id];
            const nodeGlyph =
              ORBIT_WIDGET_GLYPHS[sess.id]?.[lang === 'fa' ? 'fa' : 'en'] || digit(i);
            return (
              <button
                key={sess.id}
                type="button"
                onClick={() => onOpenSession(sess.id)}
                title={lang === 'fa' ? sess.titleFa : sess.titleEn}
                className={`pointer-events-auto absolute w-7 h-7 -ml-3.5 -mt-3.5 rounded-full text-[11px] font-black flex items-center justify-center border-2 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-br from-purple-600 via-fuchsia-600 to-orange-500 text-white border-white ring-2 ring-purple-300 shadow-md'
                    : isDone
                    ? 'bg-emerald-500 text-white border-white shadow-xs'
                    : 'bg-white dark:bg-[#201729] text-[#261a1d] dark:text-[#faedf3] border-[#ecdcd8] dark:border-[#382645] hover:border-[#e0533c]'
                }`}
                style={{
                  left: x,
                  top: y,
                  transform: `rotate(${-rotation}deg)`,
                  transition: 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms'
                }}
              >
                {nodeGlyph}
              </button>
            );
          })}
        </div>

        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          title={lang === 'fa' ? 'بستن ویجت (از نقشه اصلی دوباره باز می‌شود)' : 'Hide widget'}
          className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white dark:bg-[#201729] border border-gray-300 dark:border-[#382645] text-[#755e66] dark:text-[#ad99ab] hover:text-[#e0533c] hover:border-[#e0533c]/50 shadow-xs flex items-center justify-center cursor-pointer"
        >
          <CloseIcon className="w-3.5 h-3.5" />
        </button>

        {/* Module list toggle */}
        <button
          type="button"
          onClick={() => onToggleShowModules(!showModules)}
          data-testid="floating-orbit-modules-toggle"
          className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[10px] font-black flex items-center gap-1 whitespace-nowrap shadow-md border cursor-pointer transition-colors ${
            showModules
              ? 'bg-gradient-to-r from-[#e0533c] to-[#c026d3] text-white border-transparent'
              : 'bg-white dark:bg-[#201729] text-[#261a1d] dark:text-[#faedf3] border-gray-300 dark:border-[#382645] hover:bg-orange-50'
          }`}
        >
          <ListIcon className="w-3 h-3" />
          <span>
            {lang === 'fa'
              ? activeSess?.id === 's_nlm'
                ? 'ماژول‌های NotebookLM'
                : activeSess?.id === 's_db'
                ? 'کارگاه دیتابیس'
                : `ماژول‌های ${activeSess?.numFa || digit(activeIdx)}`
              : activeSess?.id === 's_nlm'
              ? 'NotebookLM'
              : activeSess?.id === 's_db'
              ? 'Database Lab'
              : `Session ${ORBIT_WIDGET_GLYPHS[activeSess?.id || 's1']?.en || activeIdx + 1}`}
          </span>
        </button>
      </div>

      {showModules && activeSess && (
        <div
          data-testid="floating-orbit-modules-dropdown"
          className={`absolute w-64 p-3 rounded-2xl bg-white/95 dark:bg-[#1a1222]/95 backdrop-blur-md border border-[#f3e1e4] dark:border-[#382645] shadow-2xl space-y-2 cursor-default ${
            openUp ? 'bottom-full mb-3' : 'top-full mt-5'
          } ${onLeftHalf ? 'left-0' : 'right-0'}`}
          style={{ touchAction: 'pan-y' }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="text-[11px] font-extrabold leading-snug text-[#261a1d] dark:text-[#faedf3]">
              {lang === 'fa' ? activeSess.titleFa : activeSess.titleEn}
            </div>
            {isBigOrbitCollapsed && onRestoreBigOrbit && (
              <button
                type="button"
                onClick={onRestoreBigOrbit}
                className="px-2 py-0.5 rounded-lg bg-[#1f5163]/10 text-[#1f5163] dark:text-[#6fb3c6] text-[10px] font-bold whitespace-nowrap cursor-pointer hover:bg-[#1f5163]/20"
              >
                {lang === 'fa' ? 'مدار بزرگ' : 'Full Orbit'}
              </button>
            )}
          </div>
          <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto">
            {activeSess.modules.map((m) => {
              const isCurrent = activeTab === m.id;
              return (
                <div key={m.id} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onOpenModule(m.id)}
                    className={`flex-1 min-w-0 px-3 py-2 rounded-[10px] text-right text-[13px] flex items-center gap-2 border transition-colors cursor-pointer ${
                      isCurrent && activePaneMode !== 'exercise'
                        ? 'bg-[var(--cpai-primary)] text-white border-[var(--cpai-primary)]'
                        : 'bg-[var(--cpai-surface)] text-[var(--cpai-text)] border-[var(--cpai-border)] hover:border-[var(--cpai-primary)]'
                    }`}
                  >
                    <span
                      dir="ltr"
                      className={`px-2 py-0.5 rounded-md text-[13px] font-semibold font-mono shrink-0 ${
                        isCurrent && activePaneMode !== 'exercise'
                          ? 'bg-white/20 text-white'
                          : 'bg-[var(--cpai-surface-subtle)] text-[var(--cpai-primary)]'
                      }`}
                    >
                      {m.num}
                    </span>
                    <span className="font-semibold leading-snug whitespace-normal break-words">{lang === 'fa' ? m.titleFa : m.titleEn}</span>
                  </button>
                  {onOpenModuleExercise && (
                    <button
                      type="button"
                      onClick={() => onOpenModuleExercise(m.id)}
                      data-testid={`floating-mod-ex-btn-${m.id}`}
                      aria-label={lang === 'fa' ? `تمرین عملی ماژول ${m.num}` : `Practice Module ${m.num}`}
                      title={lang === 'fa' ? `تمرین عملی ماژول ${m.num}` : `Practice Module ${m.num}`}
                      className={`w-8 h-8 rounded-[10px] border inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                        isCurrent && activePaneMode === 'exercise'
                          ? 'bg-[var(--cpai-primary)] text-white border-[var(--cpai-primary)]'
                          : 'bg-[var(--cpai-surface)] text-[var(--cpai-muted)] border-[var(--cpai-border)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)]'
                      }`}
                    >
                      <FlaskConical className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>,
    document.body
  );
};

export const Page0LlmFundamentals: React.FC<Page0Props> = ({
  lang,
  content,
  onChangeContent,
  onGoToPage1,
  onOpenQuiz,
  industryTrack = 'CIVIL_INFRA',
  disciplineId,
  roleId = 'technical_engineer',
  isAdmin = false,
  isPresentationMode = false,
  presentationZoom = 1,
  onStepPresentationZoom,
  currentUser = null,
  onOpenAuth,
  onOpenAiTutor,
  aiQuota = null,
  onModuleViewportLockChange,
  onOrbitEntryVisibleChange,
  onActiveModuleTitleChange,
  activeCohort = null,
  onOpenDashboard,
  onOpenDisciplineModal,
  hideMethodologyCta = false,
  externalModuleJump = null
}) => {
  const effectiveDiscipline: DisciplineId = resolveEffectiveDisciplineForTrack(
    industryTrack || 'CIVIL_INFRA',
    disciplineId
  );
  const workspaceAdaptation = getWorkspaceAdaptation(
    industryTrack || 'CIVIL_INFRA',
    effectiveDiscipline,
    roleId
  );

  const trackDatasets = getDatasetsForTrack(industryTrack);
  const trackContracts = getContractsForTrack(industryTrack);
  const sessionCurriculum = getSessionCurriculumForTrack(industryTrack);

  const discMeta = getDisciplineMetadata(effectiveDiscipline);
  const disciplinePromptPair = getDisciplinePromptShowcase(effectiveDiscipline, roleId);
  const [activeSessionId, setActiveSessionId] = useState<OrbitSessionId>('s1');
  const [activeTab, setActiveTab] = useState<
    | null
    | 'all'
    | 's1_ws_intro'
    | 's1_office_evm'
    | 's1_drive_archive'
    | 's1_sheets_forms'
    | 's1_calendar_docs'
    | 's1_apps_script'
    | 's1_colab_ml'
    | 's2_markdown_mermaid'
    | 's2_git_dcc'
    | 's2_static_deploy'
    | 's2_github_ops'
    | 'prompt_definition'
    | 'prompting'
    | 'tools'
    | 'prompts_library'
    | 'advanced_features'
    | 'engineering_dashboards'
    | 'notebooklm'
    | 'hr_interactive_tools'
    | 'contracts_and_gems'
    | 'skills_lab'
    | 'mcp_lab'
    | 'connectors'
    | 'safety'
    | 'obsidian_brain'
    | 's5_orchestration'
    | 'masterclass'
    | 's5_database_crud'
    | 's5_vibecoding'
  >('s1_ws_intro');
  const [orbitSessionOrder, setOrbitSessionOrder] = useState<string[]>(() => {
    try {
      const cached = localStorage.getItem('cpmai_orbit_session_order_v1');
      if (cached) return sanitizeOrbitSessionOrder(JSON.parse(cached));
    } catch {
      // ignore storage error
    }
    return [...DEFAULT_ORBIT_SESSION_ORDER];
  });
  const [orbitViewMode, setOrbitViewMode] = useState<'orbit' | 'tree'>(() => {
    try {
      return localStorage.getItem('cpmai_orbit_view_mode_v1') === 'tree' ? 'tree' : 'orbit';
    } catch {
      return 'orbit';
    }
  });
  const [readingMode, setReadingMode] = useState<'continuous' | 'single'>('continuous');
  const [activeStepsBridge, setActiveStepsBridge] = useState<FocusedActiveModuleBridgeSnapshot | null>(null);
  const [isTreeDrawerOpen, setIsTreeDrawerOpen] = useState<boolean>(false);
  const [isAiToolsModalOpen, setIsAiToolsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!isTreeDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsTreeDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTreeDrawerOpen]);
  const [isOrbitReorderMode, setIsOrbitReorderMode] = useState<boolean>(false);
  const [orbitReorderSaveStatus, setOrbitReorderSaveStatus] = useState<
    'idle' | 'saving' | 'saved' | 'error'
  >('idle');

  useEffect(() => {
    let active = true;
    lmsApi.fetchOrbitSessionOrder().then((serverOrder) => {
      if (active && Array.isArray(serverOrder) && serverOrder.length > 0) {
        setOrbitSessionOrder(sanitizeOrbitSessionOrder(serverOrder));
      }
    });
    const onOrderUpdated = (evt: Event) => {
      const detail = (evt as CustomEvent<{ order?: string[] }>).detail;
      if (detail?.order) {
        setOrbitSessionOrder(sanitizeOrbitSessionOrder(detail.order));
      }
    };
    window.addEventListener('cpmai_orbit_order_updated', onOrderUpdated);
    return () => {
      active = false;
      window.removeEventListener('cpmai_orbit_order_updated', onOrderUpdated);
    };
  }, []);

  const persistOrbitOrder = async (nextRawOrder: string[]) => {
    const cleanOrder = sanitizeOrbitSessionOrder(nextRawOrder);
    playTactileSound('thock');
    setOrbitSessionOrder(cleanOrder);
    try {
      localStorage.setItem('cpmai_orbit_session_order_v1', JSON.stringify(cleanOrder));
    } catch {
      // ignore storage error
    }
    if (!isAdmin) return;
    setOrbitReorderSaveStatus('saving');
    const result = await lmsApi.saveAdminOrbitSessionOrder(cleanOrder);
    if (result.success) {
      if (result.order) {
        setOrbitSessionOrder(sanitizeOrbitSessionOrder(result.order));
      }
      setOrbitReorderSaveStatus('saved');
    } else {
      setOrbitReorderSaveStatus('error');
    }
  };

  const handleMoveSessionOrder = (sourceId: OrbitSessionId, targetIndex: number) => {
    if (!isAdmin) return;
    const next = moveOrbitSessionInOrder(orbitSessionOrder, sourceId, targetIndex);
    void persistOrbitOrder(next);
  };

  const handleStepSessionOrder = (sourceId: OrbitSessionId, delta: -1 | 1) => {
    if (!isAdmin) return;
    const next = stepOrbitSessionInOrder(orbitSessionOrder, sourceId, delta);
    void persistOrbitOrder(next);
  };

  const handleResetSessionOrder = () => {
    if (!isAdmin) return;
    void persistOrbitOrder([...DEFAULT_ORBIT_SESSION_ORDER]);
  };
  const selectedOrgCohort = activeCohort;
  const orbitCohortHighlights = useMemo(
    () => computeOrbitCohortHighlights(selectedOrgCohort),
    [selectedOrgCohort]
  );
  const lastExternalJumpNonceRef = useRef<number>(0);
  const autoFocusedCohortSigRef = useRef<string>('');
  const [isSandboxOpen, setIsSandboxOpen] = useState<boolean>(false);
  const [paneViewMode, setPaneViewMode] = useState<'lesson' | 'exercise'>('lesson');
  const [moduleExDoneMap, setModuleExDoneMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('cpmai_page0_module_ex_done_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [moduleExChecksMap, setModuleExChecksMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('cpmai_page0_module_ex_checks_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [moduleExNotesMap, setModuleExNotesMap] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('cpmai_page0_module_ex_notes_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleModuleExDone = (exId: string) => {
    playTactileSound('success');
    setModuleExDoneMap((prev) => {
      const next = { ...prev, [exId]: !prev[exId] };
      try {
        localStorage.setItem('cpmai_page0_module_ex_done_v1', JSON.stringify(next));
      } catch {
        // ignore storage error
      }
      return next;
    });
  };

  const toggleModuleExCheck = (checkKey: string) => {
    playTactileSound('switch');
    setModuleExChecksMap((prev) => {
      const next = { ...prev, [checkKey]: !prev[checkKey] };
      try {
        localStorage.setItem('cpmai_page0_module_ex_checks_v1', JSON.stringify(next));
      } catch {
        // ignore storage error
      }
      return next;
    });
  };

  const updateModuleExNote = (exId: string, val: string) => {
    setModuleExNotesMap((prev) => {
      const next = { ...prev, [exId]: val };
      try {
        localStorage.setItem('cpmai_page0_module_ex_notes_v1', JSON.stringify(next));
      } catch {
        // ignore storage error
      }
      return next;
    });
  };

  const [completedSessions, setCompletedSessions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('cpmai_page0_completed_sessions_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('cpmai_page0_completed_modules_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const getModuleCompletionState = (moduleId: string, sessionId?: string) =>
    resolveEffectiveModuleCompletion({
      moduleId,
      sessionId,
      localCompletedModules: completedModules,
      localCompletedSessions: completedSessions,
      cohort: selectedOrgCohort,
      isAdmin: !!isAdmin
    });

  const isModuleCompleted = (moduleId: string, sessionId?: string) =>
    getModuleCompletionState(moduleId, sessionId).isCompleted;

  const isModuleLockedByCohort = (moduleId: string) =>
    isModuleReviewedByCohort(moduleId, selectedOrgCohort) && !isAdmin;

  const toggleModuleCompletion = (moduleId: string, sessionId: string) => {
    // Admin-reviewed cohort modules stay locked green/done for students (reviewable, not uncheckable).
    if (isModuleLockedByCohort(moduleId)) {
      return;
    }
    playTactileSound('success');
    const currentlyDone = isModuleCompleted(moduleId, sessionId);
    const nextVal = !currentlyDone;
    const sess = FIVE_SESSIONS.find((s) => s.id === sessionId);

    setCompletedModules((prev) => {
      const next = { ...prev };
      if (!nextVal && completedSessions[sessionId] && sess) {
        // Preserve other modules in that session before clearing session-wide flag
        sess.modules.forEach((m) => {
          if (m.id !== moduleId) next[m.id] = true;
        });
      }
      next[moduleId] = nextVal;
      try {
        localStorage.setItem('cpmai_page0_completed_modules_v1', JSON.stringify(next));
      } catch {
        // ignore storage error
      }

      if (sess) {
        const allDone = sess.modules.every((m) => !!next[m.id]);
        setCompletedSessions((prevSess) => {
          if (!!prevSess[sessionId] === allDone) return prevSess;
          const nextSess = { ...prevSess, [sessionId]: allDone };
          try {
            localStorage.setItem('cpmai_page0_completed_sessions_v1', JSON.stringify(nextSess));
          } catch {
            // ignore storage error
          }
          return nextSess;
        });
      }
      return next;
    });
  };

  const toggleSessionCompletion = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAdmin) return;
    playTactileSound('success');
    const nextSessVal = !completedSessions[sessionId];
    setCompletedSessions((prev) => {
      const next = { ...prev, [sessionId]: nextSessVal };
      try {
        localStorage.setItem('cpmai_page0_completed_sessions_v1', JSON.stringify(next));
      } catch {
        // ignore storage error
      }
      return next;
    });
    const sess = FIVE_SESSIONS.find((s) => s.id === sessionId);
    if (sess) {
      setCompletedModules((prevMods) => {
        const nextMods = { ...prevMods };
        sess.modules.forEach((m) => {
          nextMods[m.id] = nextSessVal;
        });
        try {
          localStorage.setItem('cpmai_page0_completed_modules_v1', JSON.stringify(nextMods));
        } catch {
          // ignore storage error
        }
        return nextMods;
      });
    }
  };

  const downloadTextFile = (fileName: string, textContent: string, mime = 'text/plain;charset=utf-8;') => {
    playTactileSound('success');
    const blob = new Blob([textContent], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => isTactileSoundEnabled());
  const [isQuickDrawerOpen, setIsQuickDrawerOpen] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sandboxCopied, setSandboxCopied] = useState(false);
  const [selectedDatasetId, setSelectedDatasetId] = useState<string>('metro_station_tbm');
  const [csvCopied, setCsvCopied] = useState(false);
  const [promptWithDataCopiedId, setPromptWithDataCopiedId] = useState<string | null>(null);
  const [selectedContractId, setSelectedContractId] = useState<string>('metro_tunnel_contract');
  const [contractCopied, setContractCopied] = useState(false);
  const [instructionCopiedId, setInstructionCopiedId] = useState<string | null>(null);

  const navPillsRef = useRef<HTMLDivElement | null>(null);
  const chapterStartRef = useRef<HTMLDivElement | null>(null);
  const contentPaneRef = useRef<HTMLDivElement | null>(null);
  const [isOrbitWidgetHidden, setIsOrbitWidgetHidden] = useState<boolean>(true);
  const [isWidgetModulesOpen, setIsWidgetModulesOpen] = useState<boolean>(false);
  const userSelectedModuleRef = useRef<boolean>(false);
  const [isOrbitHubView, setIsOrbitHubView] = useState<boolean>(() => orbitViewMode !== 'tree');
  const [hasLaunchedLesson, setHasLaunchedLesson] = useState<boolean>(() => orbitViewMode === 'tree');
  const [isOrbitPaneCollapsed, setIsOrbitPaneCollapsed] = useState<boolean>(() => orbitViewMode !== 'tree');

  // Automatically focus the learner's current/today class session when their cohort schedule loads
  // (and in persistent Tree View, align the initial open lesson until the user picks a module manually).
  useEffect(() => {
    if (!orbitCohortHighlights?.primaryCurrentSessionId || userSelectedModuleRef.current) return;
    const sig = `${orbitCohortHighlights.cohortId}:${orbitCohortHighlights.primaryCurrentSessionId}:${orbitCohortHighlights.currentModules
      .map((m) => m.id)
      .join(',')}`;
    if (autoFocusedCohortSigRef.current === sig) return;
    autoFocusedCohortSigRef.current = sig;
    setActiveSessionId(orbitCohortHighlights.primaryCurrentSessionId);
    if (orbitViewMode === 'tree' && !isOrbitHubView) {
      const firstCohortModId =
        orbitCohortHighlights.currentModules[0]?.id ||
        FIVE_SESSIONS.find((s) => s.id === orbitCohortHighlights.primaryCurrentSessionId)?.modules[0]?.id;
      if (firstCohortModId) {
        setActiveTab(firstCohortModId as typeof activeTab);
      }
    }
  }, [orbitCohortHighlights, orbitViewMode, isOrbitHubView]);
  const [isSpotlightPickMode, setIsSpotlightPickMode] = useState<boolean>(false);
  const [showOrbitNavHint, setShowOrbitNavHint] = useState<boolean>(() => {
    try {
      return localStorage.getItem('cpmai_page0_orbit_hint_dismissed_v1') !== 'true';
    } catch {
      return true;
    }
  });

  const dismissOrbitNavHint = () => {
    setShowOrbitNavHint(false);
    try {
      localStorage.setItem('cpmai_page0_orbit_hint_dismissed_v1', 'true');
    } catch {
      // ignore storage errors
    }
  };

  const TRACK_METAPHORS = {
    CIVIL_INFRA: {
      trackLabelFa: 'راه و ابنیه (مترو و عمرانی)',
      driveFa: 'Drive: میز مشترک کارگاه و گزارش‌های روزانه',
      githubFa: 'GitHub: دفتر فنی و سیستم کنترل مدارک (DCC)',
      skillFa: 'Skill: دستورالعمل اجرایی کارگاهی (WI)',
      mcpFa: 'MCP: پایپ‌لاین اتصال داده‌های کارگاه به مغز AI'
    },
    ENERGY_PETRO: {
      trackLabelFa: 'نفت، گاز و پتروشیمی (EPC)',
      driveFa: 'Drive: میز کار واحد و اکسل‌های MTO/MDR',
      githubFa: 'GitHub: آرشیو فنی و کنترل ریویژن مدارک (DCC)',
      skillFa: 'Skill: روش اجرایی استاندارد پالایشگاه (SOP / WI)',
      mcpFa: 'MCP: پایپ‌لاین انتقال خوراک داده (Data Pipeline) به واحد AI'
    },
    GENERAL_EVERYDAY: {
      trackLabelFa: 'روزمره، خانواده و کسب‌وکار فردی',
      driveFa: 'Drive: پوشه مشترک اسناد و بودجه خانواده',
      githubFa: 'GitHub: آلبوم نسخه‌دار اسناد و قالب‌های دائمی',
      skillFa: 'Skill: دستور پخت و چک‌لیست استاندارد روزانه',
      mcpFa: 'MCP: پایپ‌لاین ارتباطی هوشمند بین AI، فایل‌ها و تقویم'
    },
    PAYA_SAMAN_PARS: {
      trackLabelFa: 'هلدینگ پایا سامان پارس (دو بال و ۶۳ پروژه)',
      driveFa: 'Drive: پوشه مشترک گزارش‌های ۱۴ شرکت تابعه و شهر صنعتی کاوه',
      githubFa: 'GitHub: مخزن DCC هلدینگ و مهارت‌های ممیزی EPC+F/BOT',
      skillFa: 'Skill: دستورالعمل استاندارد کنترل پورتفوی دو بال و تکمیل پورتال',
      mcpFa: 'MCP: پایپ‌لاین اتصال مستقیم گزارش‌های ۱۴ شرکت به کلود و گیت‌هاب'
    }
  } as const;

  const activeTrackMetaphor =
    TRACK_METAPHORS[industryTrack || 'CIVIL_INFRA'] || TRACK_METAPHORS.CIVIL_INFRA;

  const activeRctoPillars =
    TRACK_RCTO_PILLARS[industryTrack || 'CIVIL_INFRA'] || TRACK_RCTO_PILLARS.CIVIL_INFRA;

  type ModuleTabId = Exclude<typeof activeTab, null | 'all'>;
  interface SessionModuleMeta {
    id: ModuleTabId;
    sessionId: OrbitSessionId;
    num: string;
    titleFa: string;
    subFa: string;
    titleEn: string;
    subEn: string;
  }
  interface CurriculumSessionGroup {
    id: OrbitSessionId;
    numFa: string;
    hoursFa: string;
    titleFa: string;
    titleEn: string;
    metaphorFa: string;
    modules: SessionModuleMeta[];
  }

  const BASE_SESSIONS: CurriculumSessionGroup[] = [
    {
      id: 's1' as const,
      numFa: 'جلسه ۱',
      hoursFa: '۵ ساعت',
      titleFa: 'ترکیب هوشمند مایکروسافت و گوگل؛ از اکسل و VBA تا ورک‌اسپیس',
      titleEn: 'Session 1: Smart Mix of Microsoft Office (Excel/VBA) & Google Workspace',
      metaphorFa: `مخاطب فعال: ${workspaceAdaptation.disciplineShortFa} (${workspaceAdaptation.roleShortFa}) · مایکروسافت: اکسل EVM، ماکرو VBA (ChrW) و JS آفلاین · گوگل: ${workspaceAdaptation.profile.rootFolderName}، IMPORTRANGE/QUERY و Apps Script + پرامپت AI`,
      modules: [
        {
          id: 's1_ws_intro' as const,
          sessionId: 's1' as const,
          num: '۱-۱',
          titleFa: 'دموی ۱۵ دقیقه‌ای خروجی نهایی و معماری ترکیبی آفیس و گوگل',
          subFa: `چشم‌انداز خط تولید اتوماتیک در ${workspaceAdaptation.disciplineShortFa} + پرامپت AI (۳۰ دقیقه)`,
          titleEn: '15-Min Final Demo & Office + Workspace Architecture',
          subEn: 'Automated Pipeline Vision & Office + Google Tool Roles (30 min)'
        },
        {
          id: 's1_office_evm' as const,
          sessionId: 's1' as const,
          num: '۱-۲',
          titleFa: 'خودکارسازی اکسل و آفیس (EVM، ماکرو VBA و جاوااسکریپت + AI)',
          subFa: 'فرمول‌های PV/EV/CPI/SPI/TCPI، یونیکد فارسی ChrW، JS آفلاین، Office Scripts و ۱۱ تمرین (۶۰ دقیقه)',
          titleEn: 'Excel & Office EVM Automation (VBA, JS + AI)',
          subEn: '5-Package EVM, Persian Unicode VBA, Offline HTML+JS, Office Scripts & 11 Exercises (60 min)'
        },
        {
          id: 's1_drive_archive' as const,
          sessionId: 's1' as const,
          num: '۱-۳',
          titleFa: 'گوگل درایو؛ معماری آرشیو و همگام‌سازی',
          subFa: `درختواره استاندارد «${workspaceAdaptation.profile.rootFolderName}»، دسترسی‌ها، نسخه‌بندی و پرامپت AI (۵۰ دقیقه)`,
          titleEn: 'Google Drive: Archive & Desktop Sync',
          subEn: 'Shared Drives, Permissions, Versions & Sync (50 min)'
        },
        {
          id: 's1_sheets_forms' as const,
          sessionId: 's1' as const,
          num: '۱-۴',
          titleFa: 'گوگل شیت و فرمز؛ از اکسل جزیره‌ای تا دیتابیس ماشین‌خوان',
          subFa: `تمیزسازی جدول ${workspaceAdaptation.disciplineShortFa}، فرم ورود داده، IMPORTRANGE + QUERY و پرامپت AI (۶۰ دقیقه)`,
          titleEn: 'Google Sheets & Forms: Machine-Readable DB',
          subEn: 'Flat Table, Data Validation, IMPORTRANGE, QUERY & Forms (60 min)'
        },
        {
          id: 's1_calendar_docs' as const,
          sessionId: 's1' as const,
          num: '۱-۵',
          titleFa: 'کلندر، جیمیل، داکس و اسلایدز؛ دفتر کار یکپارچه',
          subFa: `نمودارهای زنده برای ${workspaceAdaptation.roleShortFa}، Smart Chips (@) و فیلتر Gmail + پرامپت AI (۴۵ دقیقه)`,
          titleEn: 'Calendar, Gmail, Docs & Slides Connected Office',
          subEn: 'Live Slides Charts, Smart Chips, Milestones & Gmail Filters (45 min)'
        },
        {
          id: 's1_apps_script' as const,
          sessionId: 's1' as const,
          num: '۱-۶',
          titleFa: 'گوگل اپس‌اسکریپت (Apps Script)؛ اتوماسیون با AI',
          subFa: `پوشه‌ساز خودکار و ایمیل/تقویم هشدار «${workspaceAdaptation.profile.menuNameFa}» بدون کدنویسی دستی (۵۵ دقیقه)`,
          titleEn: 'Google Apps Script Automation with AI',
          subEn: 'Custom Sheet Menus, Drive Folders, Email/Calendar Triggers (55 min)'
        },
        {
          id: 's1_colab_ml' as const,
          sessionId: 's1' as const,
          num: '۱-۷',
          titleFa: 'گوگل کولب (Colab)؛ پیش‌بینی مصرف انرژی با رگرسیون خطی (فصل ۷)',
          subFa: 'آموزش Scikit-Learn روی دمای هوای دماوند (بویلر و چیلر) و رسم نمودار پیش‌بینی (۵۰ دقیقه)',
          titleEn: 'Google Colab: Energy Load Forecasting with Scikit-Learn',
          subEn: 'Simple Linear Regression on Damavand Boiler Gas & Chiller Power (50 min)'
        }
      ]
    },
    {
      id: 's_dcc' as const,
      numFa: 'جلسه ۲',
      hoursFa: '۴ ساعت',
      titleFa: 'مستندسازی ماشین‌خوان، گیت‌هاب (DCC) و دیپلوی استاتیک',
      titleEn: 'Session 2: Machine-Readable Docs, GitHub (DCC) & Static Deploy',
      metaphorFa: `Markdown: زبان بدون نویز AI برای ${workspaceAdaptation.disciplineShortFa} · GitHub: مخزن ${workspaceAdaptation.profile.repoSlug} (سطح ${workspaceAdaptation.roleShortFa}) · Static Deploy: انتشار آنلاین داشبورد · Issues & Releases: مدیریت موارد و نسخه‌ها`,
      modules: [
        {
          id: 's2_markdown_mermaid' as const,
          sessionId: 's_dcc' as const,
          num: '۲-۱',
          titleFa: 'زبان Markdown؛ زبان مشترک مهندس، AI و وب',
          subFa: 'چرا فایل Word پر از نویز است؟ مستندسازی ساختاری و نمودارسازی (۴۵ دقیقه)',
          titleEn: 'Markdown (.md) & Mermaid Diagrams',
          subEn: '.md Structure, Mermaid Workflows & README.md (45 min)'
        },
        {
          id: 's2_git_dcc' as const,
          sessionId: 's_dcc' as const,
          num: '۲-۲',
          titleFa: 'گیت و گیت‌هاب به زبان دفتر فنی و DCC',
          subFa: 'Repo (بایگانی) · Commit (ثبت Rev) · Branch & PR (ممیزی تغییر) (۶۵ دقیقه)',
          titleEn: 'Git & GitHub as Engineering DCC',
          subEn: 'Repo, Commit, Diff, Branch, Pull Request & GitHub Desktop (65 min)'
        },
        {
          id: 's2_static_deploy' as const,
          sessionId: 's_dcc' as const,
          num: '۲-۳',
          titleFa: 'دیپلوی پروژه‌های استاتیک (انتشار آنلاین بدون سرور)',
          subFa: 'تبدیل خروجی‌های HTML/داشبورد AI به لینک زنده روی وب (۶۵ دقیقه)',
          titleEn: 'Static Project Deployment (Pages, Vercel & Netlify)',
          subEn: 'HTML Portals, GitHub Pages, Vercel/Netlify & Auto-Deploy (65 min)'
        },
        {
          id: 's2_github_ops' as const,
          sessionId: 's_dcc' as const,
          num: '۲-۴',
          titleFa: 'سایر کاربردهای گیت‌هاب در سطح پروژه‌های استاتیک',
          subFa: 'پانچ‌لیست (Issues)، فریز نسخه (Releases)، الگوها و امنیت (۶۵ دقیقه)',
          titleEn: 'GitHub Issues, Releases, Templates & Security',
          subEn: 'Kanban Issues, ZIP Releases, Templates, Wiki & .gitignore (65 min)'
        }
      ]
    },
    {
      id: 's2' as const,
      numFa: 'جلسه ۳',
      hoursFa: '۴ ساعت',
      titleFa: 'کالبدشکافی LLMها، پرامپت‌نویسی و میز کار',
      titleEn: 'Session 3: LLMs, RCTO Prompting, Gems, Projects & Artifacts',
      metaphorFa: 'استخدام «مشاوران مقیم» (Gems/Projects) و ساخت «ابزارهای محاسباتی و داشبورد» (Artifacts/Canvas)',
      modules: [
        {
          id: 'prompt_definition' as const,
          sessionId: 's2' as const,
          num: '۳-۱',
          titleFa: 'پرامپت چیست؟ (تعریف و آناتومی)',
          subFa: 'ورودی دقیق ← خروجی دقیق · Zero-Shot تا مهندسی پرامپت',
          titleEn: 'What is a Prompt? (Anatomy)',
          subEn: 'Instruction, Context & Constraints'
        },
        {
          id: 'prompting' as const,
          sessionId: 's2' as const,
          num: '۳-۲',
          titleFa: 'فرمول طلایی مهندسی پرامپت (RCTO)',
          subFa: 'چارچوب ۴ مرحله‌ای Role, Context, Task, Output',
          titleEn: 'RCTO Prompt Framework',
          subEn: 'Role, Context, Task, Output'
        },
        {
          id: 'tools' as const,
          sessionId: 's2' as const,
          num: '۳-۳',
          titleFa: 'غول‌های هوش مصنوعی و LLMهای مطرح',
          subFa: 'ChatGPT · Claude · Gemini · DeepSeek · Qwen و ...',
          titleEn: 'AI Giants & Leading LLMs',
          subEn: 'ChatGPT, Claude, Gemini, DeepSeek, Qwen & more'
        },
        {
          id: 'prompts_library' as const,
          sessionId: 's2' as const,
          num: '۳-۴',
          titleFa: 'کتابخانه پرامپت‌های آماده دیسیپلین‌ها',
          subFa: 'پرامپت‌های تخصصی و روزمره قابل کپی',
          titleEn: 'Ready Prompt Library',
          subEn: 'Copyable Domain Prompts'
        },
        {
          id: 'advanced_features' as const,
          sessionId: 's2' as const,
          num: '۳-۵',
          titleFa: 'میز کار هوشمند: Gems و Projects',
          subFa: 'ساخت مشاور مقیم با دانش پایه اختصاصی',
          titleEn: 'Gems & Claude Projects',
          subEn: 'Custom Knowledge Workspaces'
        },
        {
          id: 'engineering_dashboards' as const,
          sessionId: 's2' as const,
          num: '۳-۶',
          titleFa: 'ساخت داشبورد و ابزار در Artifacts و Canvas',
          subFa: 'تولید نرم‌افزار و نمودار بدون کدنویسی',
          titleEn: 'Artifacts & Canvas Lab',
          subEn: 'Interactive Dashboards & Calculators'
        }
      ]
    },
    {
      id: 's_nlm' as const,
      numFa: 'بخش NotebookLM',
      hoursFa: 'کارگاه مجزا',
      titleFa: 'کارگاه تخصصی و مجزای Google NotebookLM',
      titleEn: 'Dedicated Google NotebookLM & HR Workflow',
      metaphorFa: 'تحلیل اسناد بدون توهم در NotebookLM و ساخت ابزارهای تعاملی منابع انسانی با ترکیب Gemini و Claude',
      modules: [
        {
          id: 'notebooklm' as const,
          sessionId: 's_nlm' as const,
          num: 'NLM',
          titleFa: 'کارگاه جامع Google NotebookLM',
          subFa: 'قابلیت‌های Studio، ماتریس ۷ دپارتمان، پادکست و تمرینات عملی',
          titleEn: 'Google NotebookLM Complete Lab',
          subEn: 'Zero-Hallucination Document Synthesis'
        },
        {
          id: 'hr_interactive_tools' as const,
          sessionId: 's_nlm' as const,
          num: 'HR',
          titleFa: 'ابزار تعاملی منابع انسانی و اداری (NotebookLM + Gemini + Claude)',
          subFa: 'ورک‌فلو ۳ مرحله‌ای از تحلیل مستندات تا ساخت ۵ اپلیکیشن تعاملی HR',
          titleEn: 'Interactive HR & Admin Tools (NotebookLM + Gemini + Claude)',
          subEn: '3-Stage Workflow: NotebookLM → Gemini Canvas → Claude Artifacts'
        }
      ]
    },
    {
      id: 's3' as const,
      numFa: 'جلسه ۴',
      hoursFa: '۴ ساعت',
      titleFa: 'ممیزی قراردادها و معماری مهارت‌ها (AI Skills)',
      titleEn: 'Session 4: Contract Claims Audit & AI Skills (SKILL.md)',
      metaphorFa: `${activeTrackMetaphor.skillFa} · اتصال دانش قراردادی به دستورالعمل گام‌به‌گام و مخزن GitHub`,
      modules: [
        {
          id: 'contracts_and_gems' as const,
          sessionId: 's3' as const,
          num: '۴-۱',
          titleFa: 'کارگاه ممیزی قراردادها و ادعاها',
          subFa: 'نشریه ۴۳۱۱، فیدیک و سیستم‌های خبره',
          titleEn: 'Contracts & Claims Lab',
          subEn: 'FIDIC & EPC Clauses Audit'
        },
        {
          id: 'skills_lab' as const,
          sessionId: 's3' as const,
          num: '۴-۲',
          titleFa: 'معماری AI Skills (استاندارد SKILL.md)',
          subFa: 'ساخت مهارت دائمی در Claude و اتصال در Gemini',
          titleEn: 'AI Skills (SKILL.md) Lab',
          subEn: 'SOPs, Trap Testing & Live Skill Builder'
        }
      ]
    },
    {
      id: 's4' as const,
      numFa: 'جلسه ۵',
      hoursFa: '۴ ساعت',
      titleFa: 'انقلاب MCP، امنیت و مغز دوم Obsidian',
      titleEn: 'Session 5: MCP Piping, Connectors, Security & Obsidian Second Brain',
      metaphorFa: `${activeTrackMetaphor.mcpFa} · پایان دوران کپی-پیست دستی`,
      modules: [
        {
          id: 'mcp_lab' as const,
          sessionId: 's4' as const,
          num: '۵-۱',
          titleFa: 'پروتکل MCP و سرورهای ابری آماده (Remote MCP)',
          subFa: 'اتصال با لینک · بدون کامند پرومپت · ۱۱ سرور ابری کلود',
          titleEn: 'Cloud Remote MCP Servers',
          subEn: 'Zero-CLI Cloud Connectors · DeepWiki, Canva, Notion & DBs'
        },
        {
          id: 'connectors' as const,
          sessionId: 's4' as const,
          num: '۵-۲',
          titleFa: 'کانکتورهای گوگل، Slack و Workspace',
          subFa: 'اتصال زنده به ایمیل، درایو و تقویم',
          titleEn: 'Workspace & Tool Connectors',
          subEn: 'Google Drive, Gmail, Calendar & Slack'
        },
        {
          id: 'safety' as const,
          sessionId: 's4' as const,
          num: '۵-۳',
          titleFa: 'خطوط قرمز امنیتی، حفاظت از توکن و توهم',
          subFa: 'امنیت PAT گیت‌هاب، دسترسی پوشه و Human-in-the-Loop',
          titleEn: 'Security & Token Guardrails',
          subEn: 'PAT Safety, Least Privilege & Verification'
        },
        {
          id: 'obsidian_brain' as const,
          sessionId: 's4' as const,
          num: '۵-۴',
          titleFa: 'مغز دوم Obsidian + اتصال Claude و Hermes',
          subFa: 'حافظه دائمی رایگان روی هارد شخصی',
          titleEn: 'Obsidian Second Brain',
          subEn: '13-Chapter Vault + Claude & Hermes Course'
        }
      ]
    },
    {
      id: 's_db' as const,
      numFa: 'بخش دیتابیس',
      hoursFa: 'کارگاه مجزا',
      titleFa: 'کارگاه تخصصی پایگاه داده، CPMAI و CRUD',
      titleEn: 'Dedicated Database, Schema & CRUD Workshop',
      metaphorFa:
        'ساختارسازی داده بدون PII بر اساس فاز سوم CPMAI، شناخت ۸ خانواده دیتابیس، حذف نرم و مینی‌اپ زنده CRUD',
      modules: [
        {
          id: 's5_database_crud' as const,
          sessionId: 's_db' as const,
          num: 'DB',
          titleFa: 'ساختارسازی داده، انتخاب پایگاه داده و عملیات دائمی (CRUD)',
          subFa: '۸ خانواده دیتابیس، قوانین CPMAI، حذف نرم و مینی‌اپ زنده CRUD',
          titleEn: 'Data Structuring, Database Selection & Persistent CRUD',
          subEn: 'PMI-CPMAI Phase III · 8 DB Families, Soft Delete & Live CRUD Lab'
        }
      ]
    },
    {
      id: 's5' as const,
      numFa: 'جلسه ۶',
      hoursFa: '۴ ساعت',
      titleFa: 'ارکستراسیون کامل و پل ورود به Vibe Coding',
      titleEn: 'Session 6: Full Orchestration, Masterclass & Bridge to Vibe Coding',
      metaphorFa: 'خط تولید تمام‌اتوماتیک: خواندن داده با MCP ← پردازش با Skill ← ساخت داشبورد Artifact ← ثبت در GitHub',
      modules: [
        {
          id: 's5_orchestration' as const,
          sessionId: 's5' as const,
          num: '۶-۱',
          titleFa: 'پروژه جامع End-to-End (ترکیب تمام ابزارها)',
          subFa: 'Drive + MCP + Skill + Artifact + GitHub Pages',
          titleEn: 'End-to-End Capstone Project',
          subEn: 'Full Automated Engineering Workflow'
        },
        {
          id: 'masterclass' as const,
          sessionId: 's5' as const,
          num: '۶-۲',
          titleFa: 'مسترکلاس مهندسی پیشرفته با LLM',
          subFa: 'تکنیک‌های پیشرفته استدلال و تحلیل فنی',
          titleEn: 'Advanced Engineering Masterclass',
          subEn: 'Deep Technical Reasoning Workflows'
        },
        {
          id: 's5_vibecoding' as const,
          sessionId: 's5' as const,
          num: '۶-۳',
          titleFa: 'پل ورود به Vibe Coding؛ فردا چه می‌کنیم؟',
          subFa: 'انتقال مغز AI، اسکیل‌ها و MCP به محیط IDE حرفه‌ای',
          titleEn: 'Bridge to Vibe Coding',
          subEn: 'From Chat Artifacts to Full-Stack Apps in IDE'
        }
      ]
    }
  ];

  const FIVE_SESSIONS = useMemo(
    () => sortSessionsByOrbitOrder(BASE_SESSIONS, orbitSessionOrder),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [orbitSessionOrder, activeTrackMetaphor, effectiveDiscipline, roleId, lang]
  );

  const MODULE_NAV_ITEMS = FIVE_SESSIONS.flatMap((s) => s.modules);

  const completedModulesCount = MODULE_NAV_ITEMS.filter((m) =>
    isModuleCompleted(m.id, m.sessionId)
  ).length;
  const page0ProgressPct = MODULE_NAV_ITEMS.length
    ? Math.round((completedModulesCount / MODULE_NAV_ITEMS.length) * 100)
    : 0;

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setTactileSoundEnabled(next);
    if (next) {
      playTactileSound('thock');
    }
  };

  const getActiveScrollContainer = React.useCallback((): HTMLElement | null => {
    const outer = contentPaneRef.current;
    if (!outer) return null;
    if (typeof window !== 'undefined') {
      const inner = outer.querySelector<HTMLElement>('[data-testid="focused-content-scroll"]');
      if (inner && window.getComputedStyle(inner).overflowY === 'auto') {
        return inner;
      }
    }
    return outer;
  }, []);

  const scrollContentPaneToTop = () => {
    const activeContainer = getActiveScrollContainer();
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && activeContainer) {
      activeContainer.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetEl = activeContainer || chapterStartRef.current || navPillsRef.current;
    if (targetEl && 'scrollTo' in targetEl && targetEl.scrollTop > 0) {
      targetEl.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTabClick = (
    tab: typeof activeTab,
    e?: React.MouseEvent<HTMLButtonElement>,
    scrollToTop = false
  ) => {
    playTactileSound('thock');
    userSelectedModuleRef.current = true;
    setActiveTab(tab);
    setIsSpotlightPickMode(false);
    if (tab === 'all') {
      setPaneViewMode('lesson');
      setIsOrbitHubView(false);
      setIsOrbitPaneCollapsed(true);
      setHasLaunchedLesson(true);
    } else if (tab) {
      const found = MODULE_NAV_ITEMS.find((m) => m.id === tab);
      if (found) setActiveSessionId(found.sessionId);
      setPaneViewMode('lesson');
      // Retract circular orbit to full width in Orbit mode, but keep persistent Tree sidebar open in Tree mode
      setHasLaunchedLesson(true);
      setIsOrbitHubView(false);
      if (orbitViewMode !== 'tree') {
        setIsOrbitPaneCollapsed(true);
      }
    }
    setIsQuickDrawerOpen(false);
    if (scrollToTop || (tab !== 'all' && typeof window !== 'undefined' && window.innerWidth >= 1280)) {
      setTimeout(() => {
        scrollContentPaneToTop();
      }, 60);
    }
  };

  const openModuleExercise = (targetModuleId?: typeof activeTab) => {
    playTactileSound('thock');
    userSelectedModuleRef.current = true;
    const currentSessObj = FIVE_SESSIONS.find((s) => s.id === activeSessionId) || FIVE_SESSIONS[0];
    const resolvedModuleId =
      targetModuleId && targetModuleId !== 'all'
        ? targetModuleId
        : activeTab && activeTab !== 'all'
        ? activeTab
        : currentSessObj.modules[0].id;
    const found = MODULE_NAV_ITEMS.find((m) => m.id === resolvedModuleId);
    if (found) setActiveSessionId(found.sessionId);
    setActiveTab(resolvedModuleId);
    setPaneViewMode('exercise');
    setHasLaunchedLesson(true);
    setIsOrbitHubView(false);
    if (orbitViewMode !== 'tree') {
      setIsOrbitPaneCollapsed(true);
    }
    setIsSpotlightPickMode(false);
    setIsQuickDrawerOpen(false);
    setTimeout(() => {
      scrollContentPaneToTop();
    }, 60);
  };

  const handleOpenSession = (
    sessionId: OrbitSessionId,
    scrollToChapter = true
  ) => {
    playTactileSound('thock');
    userSelectedModuleRef.current = true;
    setActiveSessionId(sessionId);
    const targetSession = FIVE_SESSIONS.find((s) => s.id === sessionId);
    // In Orbit Hub, clicking a session previews its modules beside the orbit.
    // In Tree Cockpit, clicking a session opens its first module in the main pane while keeping the Tree sidebar open.
    if ((!isOrbitHubView || orbitViewMode === 'tree') && targetSession && targetSession.modules.length > 0) {
      const alreadyInSession = targetSession.modules.some((m) => m.id === activeTab);
      if (!alreadyInSession || orbitViewMode !== 'tree') {
        setActiveTab(targetSession.modules[0].id);
        setPaneViewMode('lesson');
      }
      setHasLaunchedLesson(true);
      if (orbitViewMode === 'tree') {
        setIsOrbitHubView(false);
      } else {
        setIsOrbitPaneCollapsed(true);
      }
    }
    setIsQuickDrawerOpen(false);
    if ((!isOrbitHubView || orbitViewMode === 'tree') && scrollToChapter) {
      setTimeout(() => {
        scrollContentPaneToTop();
      }, 140);
    }
  };

  const currentModuleIdx = MODULE_NAV_ITEMS.findIndex((m) => m.id === activeTab);
  const currentModuleMeta = currentModuleIdx >= 0 ? MODULE_NAV_ITEMS[currentModuleIdx] : null;
  const activeSessionObj = FIVE_SESSIONS.find((s) => s.id === activeSessionId) || FIVE_SESSIONS[0];
  const currentModuleTools = useMemo(() => {
    if (!currentModuleMeta) return [];
    return getToolsForModule(
      currentModuleMeta.num,
      lang === 'fa' ? currentModuleMeta.titleFa : currentModuleMeta.titleEn
    );
  }, [currentModuleMeta, lang]);

  useEffect(() => {
    if (!onActiveModuleTitleChange) return;
    if (isOrbitHubView) {
      onActiveModuleTitleChange(
        lang === 'fa' ? activeSessionObj.titleFa : activeSessionObj.titleEn
      );
      return;
    }
    if (currentModuleMeta) {
      onActiveModuleTitleChange(
        `${currentModuleMeta.num} · ${lang === 'fa' ? currentModuleMeta.titleFa : currentModuleMeta.titleEn}`
      );
      return;
    }
    onActiveModuleTitleChange('');
  }, [onActiveModuleTitleChange, isOrbitHubView, currentModuleMeta, activeSessionObj, lang]);

  const toggleOrbitViewMode = () => {
    playTactileSound('switch');
    const next = orbitViewMode === 'orbit' ? 'tree' : 'orbit';
    try {
      localStorage.setItem('cpmai_orbit_view_mode_v1', next);
    } catch {
      // ignore storage error
    }
    startTransition(() => {
      setOrbitViewMode(next);
      if (next === 'tree') {
        setIsOrbitHubView(false);
        setIsOrbitPaneCollapsed(false);
        setHasLaunchedLesson(true);
        setIsSpotlightPickMode(false);
        const activeTabInSession = activeSessionObj.modules.some((m) => m.id === activeTab);
        if (!activeTab || activeTab === 'all' || !activeTabInSession) {
          const fallbackMod = activeSessionObj.modules[0]?.id || MODULE_NAV_ITEMS[0]?.id || 's1_ws_intro';
          setActiveTab(fallbackMod as typeof activeTab);
        }
      } else {
        setIsOrbitHubView(true);
        setIsOrbitPaneCollapsed(true);
      }
    });
  };

  const [moduleTopicAnchors, setModuleTopicAnchors] = useState<ModuleTopicAnchor[]>([]);
  const [activeTopicIdx, setActiveTopicIdx] = useState<number>(0);

  const isSingleModuleScrollLocked =
    activeTab !== 'all' && !isOrbitHubView && activeTab !== null;
  const isOrbitEntryVisible = activeTab !== 'all' && isOrbitHubView;
  const isPage0FrameLocked =
    isOrbitEntryVisible || isSingleModuleScrollLocked;

  // Lock outer document/body scroll across normal desktop, fullscreen & Presentation Mode so ONLY inner container scrolls
  useEffect(() => {
    onModuleViewportLockChange?.(isPage0FrameLocked);
    onOrbitEntryVisibleChange?.(isOrbitEntryVisible);
    if (typeof document === 'undefined' || typeof window === 'undefined') return;

    const syncDesktopOverflowLock = () => {
      const shouldLock = isPage0FrameLocked && (window.innerWidth >= 768 || isPresentationMode);
      if (shouldLock) {
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        if (window.scrollY > 0) window.scrollTo({ top: 0 });
      } else {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
      }
    };

    syncDesktopOverflowLock();
    window.addEventListener('resize', syncDesktopOverflowLock);

    return () => {
      window.removeEventListener('resize', syncDesktopOverflowLock);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      onModuleViewportLockChange?.(false);
      onOrbitEntryVisibleChange?.(false);
    };
  }, [isPage0FrameLocked, isOrbitEntryVisible, isPresentationMode, onModuleViewportLockChange, onOrbitEntryVisibleChange]);

  const computeCurrentModuleAnchors = React.useCallback((): ModuleTopicAnchor[] => {
    const container = getActiveScrollContainer();
    if (!container || !isSingleModuleScrollLocked) return [];

    const containerRect = container.getBoundingClientRect();
    const candidates = Array.from(
      container.querySelectorAll<HTMLElement>(
        '[data-module-topic], section, h2, h3'
      )
    ).filter((el) => {
      if (el.closest('[data-spotlight-ignore="true"]')) return false;
      const rect = el.getBoundingClientRect();
      return rect.height > 8 && rect.width > 40;
    });

    const rawAnchors = candidates.map((el) => {
      const rect = el.getBoundingClientRect();
      const top = Math.max(0, Math.round(rect.top - containerRect.top + container.scrollTop - 12));
      const label = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
      return { top, label };
    });

    let anchors = dedupeAndFilterSectionAnchors(rawAnchors, 140);

    // Ensure scrollable modules with few semantic headings still step cleanly through vertical pages
    const maxScrollable = Math.max(0, container.scrollHeight - container.clientHeight);
    if (anchors.length <= 1 && maxScrollable > 180) {
      const stepPx = Math.max(260, Math.round(container.clientHeight * 0.72));
      const synthetic: Array<{ top: number; label: string }> = [{ top: 0, label: 'بخش ۱' }];
      for (let pos = stepPx; pos < maxScrollable - 60; pos += stepPx) {
        synthetic.push({ top: pos, label: `بخش ${synthetic.length + 1}` });
      }
      synthetic.push({ top: maxScrollable, label: `بخش ${synthetic.length + 1}` });
      anchors = dedupeAndFilterSectionAnchors(synthetic, 120);
    }

    if (anchors.length === 0) {
      anchors = [
        {
          index: 0,
          top: 0,
          label: currentModuleMeta?.titleFa || 'بخش ۱'
        }
      ];
    }

    return anchors;
  }, [isSingleModuleScrollLocked, currentModuleMeta?.titleFa]);

  // Re-scan intra-module topic anchors whenever module/view changes or DOM updates
  useEffect(() => {
    if (!isSingleModuleScrollLocked) {
      setModuleTopicAnchors([]);
      setActiveTopicIdx(0);
      return;
    }

    setActiveTopicIdx(0);
    const refreshAnchors = () => {
      const nextAnchors = computeCurrentModuleAnchors();
      setModuleTopicAnchors(nextAnchors);
      const container = getActiveScrollContainer();
      if (container) {
        const idx = computeActiveSectionIndex(
          container.scrollTop,
          nextAnchors,
          container.scrollHeight,
          container.clientHeight
        );
        setActiveTopicIdx(idx);
      }
    };

    const t1 = window.setTimeout(refreshAnchors, 80);
    const t2 = window.setTimeout(refreshAnchors, 320);

    const outerContainer = contentPaneRef.current;
    const innerContainer = getActiveScrollContainer();
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        refreshAnchors();
      });
      if (outerContainer) resizeObserver.observe(outerContainer);
      if (innerContainer && innerContainer !== outerContainer) resizeObserver.observe(innerContainer);
    }

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      resizeObserver?.disconnect();
    };
  }, [isSingleModuleScrollLocked, activeTab, paneViewMode, computeCurrentModuleAnchors, getActiveScrollContainer]);

  // Sync active intra-module topic indicator as user scrolls inside the module (capture catches inner focused-content-scroll)
  useEffect(() => {
    const outer = contentPaneRef.current;
    if (!outer || !isSingleModuleScrollLocked) return;

    const handleInnerScroll = () => {
      const container = getActiveScrollContainer();
      if (!container) return;
      const anchors = moduleTopicAnchors.length > 0 ? moduleTopicAnchors : computeCurrentModuleAnchors();
      if (!anchors.length) return;
      const idx = computeActiveSectionIndex(
        container.scrollTop,
        anchors,
        container.scrollHeight,
        container.clientHeight
      );
      setActiveTopicIdx(idx);
    };

    outer.addEventListener('scroll', handleInnerScroll, { passive: true, capture: true });
    return () => outer.removeEventListener('scroll', handleInnerScroll, true);
  }, [isSingleModuleScrollLocked, moduleTopicAnchors, computeCurrentModuleAnchors, getActiveScrollContainer]);

  const finishCurrentModuleToOrbit = () => {
    playTactileSound('success');
    if (orbitViewMode === 'tree') {
      const nextIdx =
        currentModuleIdx >= 0 ? (currentModuleIdx + 1) % MODULE_NAV_ITEMS.length : 0;
      const nextMod = MODULE_NAV_ITEMS[nextIdx];
      if (nextMod) {
        handleTabClick(nextMod.id, undefined, true);
        return;
      }
    }
    const nextOrbitTarget = resolveNextOrbitTargetAfterModule(
      FIVE_SESSIONS,
      activeTab && activeTab !== 'all' ? activeTab : 's1_ws_intro'
    );
    setActiveSessionId(nextOrbitTarget.nextSessionId as OrbitSessionId);
    setIsSpotlightPickMode(false);
    setIsOrbitHubView(true);
    setIsOrbitPaneCollapsed(true);
  };

  const handlePrevModuleTopic = () => {
    const anchors = moduleTopicAnchors.length > 0 ? moduleTopicAnchors : computeCurrentModuleAnchors();
    const { canStepPrev, targetIdx } = computeIntraModulePrevAction(activeTopicIdx);
    if (!canStepPrev) {
      scrollContentPaneToTop();
      return;
    }
    playTactileSound('thock');
    setActiveTopicIdx(targetIdx);
    const targetAnchor = anchors[targetIdx];
    const activeContainer = getActiveScrollContainer();
    if (activeContainer && targetAnchor) {
      activeContainer.scrollTo({ top: targetAnchor.top, behavior: 'smooth' });
    }
  };

  const handleNextModuleTopic = () => {
    const anchors = moduleTopicAnchors.length > 0 ? moduleTopicAnchors : computeCurrentModuleAnchors();
    if (anchors.length !== moduleTopicAnchors.length) {
      setModuleTopicAnchors(anchors);
    }
    const action = computeIntraModuleNextAction(activeTopicIdx, anchors.length);
    if (action.action === 'finish_to_orbit') {
      finishCurrentModuleToOrbit();
      return;
    }
    playTactileSound('thock');
    setActiveTopicIdx(action.targetIdx);
    const targetAnchor = anchors[action.targetIdx];
    const activeContainer = getActiveScrollContainer();
    if (activeContainer && targetAnchor) {
      activeContainer.scrollTo({ top: targetAnchor.top, behavior: 'smooth' });
    }
  };

  const totalModuleTopics = Math.max(1, moduleTopicAnchors.length);
  const isAtFirstModuleTopic = activeTopicIdx <= 0;
  const isAtLastModuleTopic = activeTopicIdx >= totalModuleTopics - 1;

  React.useEffect(() => {
    if (!externalModuleJump || externalModuleJump.nonce === lastExternalJumpNonceRef.current) return;
    lastExternalJumpNonceRef.current = externalModuleJump.nonce;
    handleTabClick(externalModuleJump.moduleId as typeof activeTab, undefined, true);
  }, [externalModuleJump]);

  React.useEffect(() => {
    const handleBuiltInTool = (evt: Event) => {
      const detail = (evt as CustomEvent<{ action?: string }>).detail;
      if (detail?.action === 'prompt_sandbox') {
        setIsSandboxOpen(true);
      }
    };
    window.addEventListener('cpmai:open-built-in-tool', handleBuiltInTool);
    return () => window.removeEventListener('cpmai:open-built-in-tool', handleBuiltInTool);
  }, []);

  React.useEffect(() => {
    const nextDs = getDatasetsForTrack(industryTrack);
    const nextCt = getContractsForTrack(industryTrack);
    if (industryTrack === 'PAYA_SAMAN_PARS') {
      setSelectedDatasetId('paya_holding_portfolio');
      setSelectedContractId('paya_epcf_consortium_contract');
    } else if (industryTrack === 'ENERGY_PETRO') {
      setSelectedDatasetId(
        nextDs.find((d) => d.id === 'oil_gas_pipeline_epc')?.id || nextDs[0]?.id || 'metro_station_tbm'
      );
      setSelectedContractId(
        nextCt.find((c) => c.id === 'oil_gas_epc_contract')?.id || nextCt[0]?.id || 'metro_tunnel_contract'
      );
    } else {
      setSelectedDatasetId(nextDs[0]?.id || 'metro_station_tbm');
      setSelectedContractId(nextCt[0]?.id || 'metro_tunnel_contract');
    }
  }, [industryTrack]);

  const copyToClipboard = (text: string, id: string) => {
    playTactileSound('success');
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const copySandboxToClipboard = () => {
    if (!content) return;
    playTactileSound('success');
    navigator.clipboard.writeText(content);
    setSandboxCopied(true);
    setTimeout(() => setSandboxCopied(false), 2500);
  };

  const loadPromptToSandbox = (promptText: string) => {
    playTactileSound('switch');
    onChangeContent(promptText);
    setIsSandboxOpen(true);
    const isDesktopSplit =
      typeof window !== 'undefined' && window.innerWidth >= 1280 && activeTab !== 'all';
    if (!isDesktopSplit) {
      setTimeout(() => {
        const sandboxEl = document.getElementById('prompt-sandbox');
        if (sandboxEl) {
          sandboxEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 60);
    }
  };

  const openCompanionWindow = (url: string, targetName = 'ai_companion') => {
    playTactileSound('switch');
    openAiCompanionWindow(url, targetName);
  };

  const PROMPT_LIBRARY: PromptItem[] = [
    {
      id: `discipline_custom_${discMeta.id}`,
      titleFa: `پرامپت تخصصی دیسیپلین: ${discMeta.titleFa}`,
      titleEn: `Discipline Engineering Prompt: ${discMeta.titleEn}`,
      categoryFa:
        discMeta.trackId === 'CIVIL_INFRA'
          ? 'مگاپروژه‌های راه و ابنیه'
          : discMeta.trackId === 'ENERGY_PETRO'
          ? 'نفت، گاز و پتروشیمی'
          : discMeta.trackId === 'PAYA_SAMAN_PARS'
          ? 'هلدینگ پایا سامان پارس'
          : 'سبک زندگی و خانواده',
      categoryEn:
        discMeta.trackId === 'CIVIL_INFRA'
          ? 'Civil & Infrastructure'
          : discMeta.trackId === 'ENERGY_PETRO'
          ? 'Oil & Gas EPCC'
          : discMeta.trackId === 'PAYA_SAMAN_PARS'
          ? 'Paya Saman Pars Holding'
          : 'Lifestyle & Everyday AI',
      descriptionFa: `پرامپت مهندسی‌شده RCTO با استانداردهای ${discMeta.governingStandardsFa[0]} و تحلیل شاخص‌های ${discMeta.performanceMetricsFa.slice(0, 2).join(' و ')}.`,
      descriptionEn: `Engineered RCTO prompt customized for ${discMeta.governingStandardsEn[0]} and ${discMeta.performanceMetricsEn.slice(0, 2).join(', ')}.`,
      promptFa: disciplinePromptPair.engineeredPromptFa,
      promptEn: disciplinePromptPair.engineeredPromptEn,
      targetTools: ['Claude 3.5 / 3.7', 'ChatGPT-4o', 'Gemini Pro']
    },
    {
      id: 'meeting_summary',
      titleFa: 'خلاصه‌سازی جلسه و استخراج اکشن‌آیتم‌ها',
      titleEn: 'Executive Meeting Summary & Action Items',
      categoryFa: 'مدیریت و عملیات',
      categoryEn: 'Management & Ops',
      descriptionFa: 'تبدیل یادداشت‌های نامنظم جلسه به یک گزارش حرفه‌ای با وظایف، مسئولان و ضرب‌الاجل‌ها.',
      descriptionEn: 'Transform raw meeting transcripts/notes into structured summaries with owners and deadlines.',
      promptFa: `تو یک مدیر دفتر ارشد و هماهنگ‌کننده اجرایی بسیار منظم هستی.
من در ادامه متن یا یادداشت‌های خام جلسه‌ای درباره [موضوع جلسه مثلاً: بازبینی اسپرینت شماره ۴] را قرار می‌دهم.

وظیفه تو این است که خروجی را در قالب زیر به زبان فارسی روان و حرفه‌ای استخراج کنی:
۱. خلاصه اجرایی جلسه در حداکثر ۳ بولت‌پوینت کلیدی
۲. تصمیمات قطعی اتخاذ شده (Decisions Made)
۳. جدول اکشن‌آیتم‌ها (Action Items Table) شامل ۴ ستون: [عنوان اقدام | فرد مسئول | ضرب‌الاجل زمانی | پیش‌نیازها]
۴. موضوعات بلاتکلیف یا ریسک‌های نیازمند پیگیری در جلسه بعد

متن یادداشت‌های جلسه:
[متن یا صورت‌جلسه خام خود را اینجا جای‌گذاری کنید]`,
      promptEn: `You are an elite Chief of Staff and Executive Coordinator.
Below are the raw notes from a meeting regarding [Meeting Topic, e.g., Sprint 4 Review].

Please produce a crisp executive brief with the following structure:
1. Executive Summary in 3 concise bullet points.
2. Definite Decisions Made.
3. Action Items Table with 4 columns: [Action Item | Owner | Due Date | Dependencies].
4. Open Issues / Risks requiring follow-up in the next sync.

Meeting Notes:
[Paste raw notes or transcript here]`,
      targetTools: ['ChatGPT', 'Claude', 'Gemini']
    },
    {
      id: 'business_email',
      titleFa: 'تدوین ایمیل رسمی سازمانی و پیگیری تعهدات',
      titleEn: 'Executive Business Follow-up Email',
      categoryFa: 'ارتباطات حرفه‌ای',
      categoryEn: 'Professional Comms',
      descriptionFa: 'نگارش ایمیل با لحن محترمانه، قاطع و سازمانی برای پیگیری قرارداد یا تصمیم مدیران بدون بی‌ادبی.',
      descriptionEn: 'Draft polished, respectful yet firm executive emails to follow up on contracts or deliverables.',
      promptFa: `تو متخصص ارتباطات تجاری و مکاتبات دیپلماتیک سازمانی هستی.
شرایط: دیروز جلسه‌ای با [نام مخاطب / مشتری / مدیر] درباره [موضوع توافق مثلاً: تایید نهایی بودجه خرید نرم‌افزار] داشتیم و قرار بود تا امروز عصر نظرشان را اعلام کنند. هنوز پاسخی دریافت نشده است.

وظیفه:
یک ایمیل پیگیری در حداکثر ۲ تا ۳ پاراگراف کوتاه با مشخصات زیر بنویس:
- لحن: کاملاً محترمانه، حرفه‌ای، محکم و تشکرآمیز (بدون چاپلوسی یا لحن تهاجمی).
- یادآوری ارزش: اشاره کوتاه به اینکه تایید به موقع، به حفظ زمان‌بندی پروژه تا [تاریخ هدف] کمک می‌کند.
- دعوت به اقدام (CTA) مشخص: تعیین زمان برای یک مکالمه تلفنی ۱۰ دقیقه‌ای در صورت وجود هرگونه ابهام.
- ارائه ۲ گزینه برای خط موضوع (Subject Line) جذاب و تمیز.`,
      promptEn: `You are an expert in corporate communications and executive negotiation.
Context: Yesterday we met with [Client Name / Manager] regarding [Topic, e.g., Final Software Budget Approval]. They intended to confirm by today, but we have not yet heard back.

Task:
Draft a concise 2-3 paragraph follow-up email:
- Tone: Highly courteous, respectful, firm, and value-oriented (not passive-aggressive).
- Value proposition: Gently note that confirming this week ensures our launch milestone on [Target Date].
- Clear Call to Action (CTA): Propose a brief 10-minute touchpoint if anything needs clarifying.
- Provide 2 compelling Subject Line variations.`,
      targetTools: ['ChatGPT', 'Claude', 'Gemini']
    },
    {
      id: 'project_charter_redflags',
      titleFa: 'تهیه منشور پروژه (Project Charter) با پرچم قرمز و ترکیب کارگاه کارفرما',
      titleEn: '1-Page Project Charter with Red-Flag Gaps & Stakeholder Questions',
      categoryFa: 'مدیریت پروژه و نیازمندی‌ها',
      categoryEn: 'PM & Requirements',
      descriptionFa: 'تدوین منشور یک‌صفحه‌ای (یا تبدیل متن کارگاه کارفرما به نیازمندی‌ها) با پرچم‌گذاری ابهامات برای جلسه بعد.',
      descriptionEn: 'Generate a 1-page charter or structured specs from client transcripts with explicit red-flag missing-info markers.',
      promptFa: `[Role] تو تحلیلگر ارشد کسب‌وکار (Business Analyst) و مدیر پروژه باتجربه هستی.
[Context] در ادامه متن یادداشت جلسه کارفرما / راهنمای نگارش نیازمندی‌های سازمان ما آورده شده است:
[متن ضبط جلسه ۳ ساعته کارفرما یا خلاصه آن + در صورت نیاز راهنمای سازمانی را اینجا بگذارید]

[Task]
۱. یک منشور پروژه (Project Charter) یک‌صفحه‌ای شامل هدف، محدوده (Scope)، اقلام خارج از محدوده، ذی‌نفعان کلیدی و ریسک‌های اولیه بنویس.
۲. در هر بخشی که اطلاعات دقیق در متن نیست، عدد حدس نزن و با علامت [پرچم قرمز: اطلاعات ناقص] مشخص کن.
۳. در پایان، فهرست ۵ سوال دقیق و اولویت‌دار را بنویس که در جلسه بعدی باید از کارفرما بپرسیم تا پرچم‌های قرمز برطرف شوند.`,
      promptEn: `[Role] You are a seasoned Business Analyst and Project Manager.
[Context] Below is our meeting transcript/company requirements standard:
[Paste client workshop transcript and optional company requirements guide]

[Task]
1. Draft a crisp 1-page Project Charter (Objectives, In-Scope, Out-of-Scope, Key Stakeholders, Initial Risks).
2. Never invent missing facts—mark every gap explicitly with [RED FLAG: Missing Information].
3. Generate the top 5 clarifying stakeholder questions for our next session to close all red flags.`,
      targetTools: ['Claude', 'Gemini', 'ChatGPT']
    },
    {
      id: 'schedule_4step_breakdown',
      titleFa: 'خرد کردن «تهیه زمان‌بندی پروژه» در ۴ گام متوالی AI',
      titleEn: '4-Step Project Schedule Builder (List, Sequence, Duration, Availability)',
      categoryFa: 'برنامه‌ریزی و زمان‌بندی',
      categoryEn: 'Scheduling & Planning',
      descriptionFa: 'شکستن یکباره خواستن زمان‌بندی به ۴ مرحله دقیق: فهرست کارها ← توالی ← مدت ← بررسی دسترس‌پذیری تیم.',
      descriptionEn: 'Break schedule drafting into 4 structured passes instead of one vague prompt.',
      promptFa: `[Role] تو برنامه‌ریز ارشد پروژه (Planning Engineer) هستی.
[Context] پروژه [نام پروژه] را با محدوده [توضیح کوتاه محدوده و محدودیت نفرات] پیش رو داریم.

[Task] به جای تولید یکباره جدول نهایی، دقیقاً در ۴ مرحله متوالی پیش برو (پس از مرحله ۱ و ۲ منتظر تایید من بمان یا بخش‌ها را تفکیک‌شده تحویل بده):
گام ۱: فهرست‌کردن تمام بسته‌های کاری و فعالیت‌های ضروری (WBS List).
گام ۲: تعیین روابط پیش‌نیاز و توالی منطقی اجرای فعالیت‌ها (Sequencing).
گام ۳: برآورد خوش‌بینانه، واقع‌بینانه و محتاطانه مدت‌زمان هر بخش.
گام ۴: انطباق زمان‌بندی با دسترس‌پذیری واقعی نفرات کلیدی تیم (بررسی تعطیلات و تداخل کاری هم‌زمان) و معرفی گلوگاه‌های مسیر بحرانی.`,
      promptEn: `[Role] You are a Senior Planning Engineer.
[Context] Project [Name], Scope [Brief scope & resource constraints].

[Task] Break schedule creation into 4 explicit steps instead of one generic output:
Step 1: List all required deliverables and activities cleanly.
Step 2: Sequence logical dependencies (FS/SS).
Step 3: Estimate duration ranges (Optimistic / Realistic / Pessimistic).
Step 4: Cross-check against real team member availability and flag critical bottlenecks.`,
      targetTools: ['Claude', 'ChatGPT', 'Gemini']
    },
    {
      id: 'project_wbs',
      titleFa: 'شکست ساختار کار (WBS) و طراحی اسپرینت چابک',
      titleEn: 'Agile WBS & Sprint Breakdown',
      categoryFa: 'مدیریت پروژه چابک',
      categoryEn: 'Agile Project Mgmt',
      descriptionFa: 'تجزیه یک هدف بزرگ کسب‌وکاری به بسته‌های کاری شفاف، معیارهای پذیرش (DoD) و اسپرینت‌های ۲ هفته‌ای.',
      descriptionEn: 'Break down a major business initiative into clear work packages, Definition of Done, and 2-week sprints.',
      promptFa: `تو یک اسکرام‌مستر و مشاور مدیریت پروژه چابک با گواهینامه PMP و CPMAI هستی.
پروژه ما: [شرح کوتاه پروژه مثلاً: راه‌اندازی ربات پاسخگوی هوشمند سوالات پرسنلی منابع انسانی].
مدت زمان کل: [مثلاً ۶ هفته در قالب ۳ اسپرینت ۲ هفته‌ای].

وظیفه:
۱. تجزیه ساختار کار (WBS) در ۳ سطح (فازها، بسته‌های کاری، و وظایف عملیاتی).
۲. برای هر اسپرینت، هدف اسپرینت (Sprint Goal)، خروجی کلیدی (Deliverable) و داستان‌های کاربر نمونه (User Stories با فرمت As a... I want... So that...) ارائه بده.
۳. تعریف انجام کار (Definition of Done - DoD) را به صورت شفاف مشخص کن.
۴. بزرگ‌ترین وابستگی‌ها (Dependencies) میان تیم فنی و کسب‌وکار را هایلایت کن.
پاسخ را در جداول منظم و با دسته‌بندی منطقی ارائه بده.`,
      promptEn: `You are an Agile Project Manager and CPMAI certified advisor.
Project: [Brief project description, e.g., Internal HR Policy AI Chatbot for 5,000 employees].
Timeline: [e.g., 6 weeks split into 3 two-week sprints].

Task:
1. Generate a 3-tier Work Breakdown Structure (WBS: Phases, Work Packages, Tasks).
2. For each sprint, outline the Sprint Goal, Key Deliverable, and 2 sample User Stories in standard agile format (As a... I want... So that...).
3. Specify the Definition of Done (DoD).
4. Highlight the top 3 cross-functional dependencies between technical engineering and business stakeholders.
Format using clean markdown tables.`,
      targetTools: ['Claude', 'ChatGPT']
    },
    {
      id: 'devils_advocate',
      titleFa: 'وکیل مدافع شیطان: نقد بی‌رحمانه و مدیریت ریسک',
      titleEn: "Devil's Advocate & Critical Decision Stress-Testing",
      categoryFa: 'استراتژی و تصمیم‌گیری',
      categoryEn: 'Strategy & Risks',
      descriptionFa: 'آزمون استرس تصمیمات؛ هوش مصنوعی نقایص پنهان، خطاهای شناختی و آسیب‌پذیری‌های برنامه را آشکار می‌کند.',
      descriptionEn: 'Stress-test strategic assumptions; AI pinpoints blind spots, cognitive biases, and failure modes.',
      promptFa: `از این لحظه نقش "وکیل مدافع شیطان" (Devil's Advocate) و منتقد سخت‌گیر استراتژیک را بازی کن. هدف تو زیر سوال بردن خوش‌بینی‌های افراطی و آشکار کردن نقاط کور تصمیم ماست.

ایده یا تصمیم پیشنهادی ما:
[تصمیم خود را بنویسید، مثلاً: می‌خواهیم بخش پشتیبانی مشتریان را کاملاً به هوش مصنوعی بسپاریم و تیم انسانی را به یک نفر اپراتور ناظر تقلیل دهیم].

لطفاً:
۱. ۵ دلیل اصلی که چرا این تصمیم ممکن است با شکستی سنگین مواجه شود را فهرست کن.
۲. ۳ ریسک پنهان (عملیاتی، مالی، رضایت مشتری، یا حقوقی/امنیتی) که معمولاً نادیده گرفته می‌شوند را تشریح کن.
۳. اگر رقیب سرسخت ما این تصمیم را می‌دید، چطور از این نقطه ضعف علیه ما سوءاستفاده می‌کرد؟
۴. سه پیش‌شرط ایمنی (Guardrails) که بدون آن‌ها اجرای این تصمیم خودکشی سازمانی است را بیان کن.
صادق، صریح و بدون تعارف باش.`,
      promptEn: `Act as a ruthless Devil's Advocate and battle-tested executive risk assessor. Your goal is to shatter our confirmation bias and uncover latent operational vulnerabilities.

Our Proposed Decision:
[Insert decision, e.g., Fully replace Level 1 customer support with GenAI agents, cutting human staff by 80%].

Deliverables:
1. Top 5 brutal failure scenarios where this decision collapses.
2. 3 subtle blind spots (operational, financial, reputational, or legal) teams routinely overlook.
3. How an aggressive competitor could exploit this move against us.
4. 3 non-negotiable guardrails/mitigations required before giving a green light.
Be ruthlessly candid and analytical.`,
      targetTools: ['Claude', 'ChatGPT', 'Gemini']
    },
    {
      id: 'data_analyzer',
      titleFa: 'تحلیل داده‌ها و گزارش آماری برای تصمیم‌گیران',
      titleEn: 'Data Insights & Metric Interpretation',
      categoryFa: 'داده و هوش تجاری',
      categoryEn: 'Data & Analytics',
      descriptionFa: 'ارسال داده‌های خام، جدول اکسل یا خروجی دیتابیس برای دریافت تحلیل روندی، ناهنجاری‌ها و توصیه‌ها.',
      descriptionEn: 'Feed raw CSV/tables to extract trend shifts, statistical anomalies, and tactical business takeaways.',
      promptFa: `تو یک تحلیل‌گر ارشد کسب‌وکار و دانشمند داده هستی.
من داده‌های زیر را در اختیارت قرار می‌دهم. این داده‌ها مربوط به [شرح داده مثلاً: عملکرد فروش و تیکت‌های پشتیبانی در ۳ ماه گذشته] است.

وظایف تو:
۱. تحلیل روندهای کلیدی (Trend Analysis): چه تغییرات معناداری در داده‌ها دیده می‌شود؟
۲. کشف ناهنجاری‌ها (Outliers & Anomalies): چه نقاط غیرعادی یا نگران‌کننده‌ای وجود دارد؟
۳. فرضیه‌سازی و علت‌یابی اولیه: محتمل‌ترین دلایل وقوع این الگوها چیست؟
۴. سه توصیه عملیاتی مشخص برای بهبود شاخص‌ها در ماه آینده.
پاسخ را خلاصه، مجهز به اعداد و بدون کلی‌گویی ارائه کن.

داده‌ها:
[داده‌ها یا جدول خود را اینجا الصاق کنید]`,
      promptEn: `You are a Senior Business Intelligence and Data Science Lead.
Below is a data snapshot related to [Data description, e.g., Q3 Customer Support Tickets and Resolution times].

Your tasks:
1. Primary Trend Analysis: Highlight significant directional shifts.
2. Anomaly & Outlier Detection: Pinpoint suspicious spikes or drops.
3. Root-Cause Hypotheses: Propose 2-3 logical drivers explaining the numbers.
4. 3 actionable tactical recommendations for next month's sprint.
Keep it quantitative, concise, and focused on ROI.

Data:
[Paste table or CSV here]`,
      targetTools: ['ChatGPT', 'Claude', 'Gemini']
    },
    {
      id: 'meta_prompter',
      titleFa: 'مهندسی متقابل پرامپت: ارتقادهنده پرامپت با خودِ هوش مصنوعی',
      titleEn: 'Meta-Prompt: Prompt Engineering Coach',
      categoryFa: 'ابزار پرامپت‌نویسی',
      categoryEn: 'Prompt Mastery',
      descriptionFa: 'یک پرامپت ساده به هوش مصنوعی بدهید تا خودش آن را با تکنیک‌های پیشرفته بازنویسی و کامل کند.',
      descriptionEn: 'Feed a rough prompt to the LLM and let it engineer an optimized, high-precision version for you.',
      promptFa: `تو یک مهندس ارشد پرامپت (Lead Prompt Engineer) هستی.
من یک درخواست ساده در ذهن دارم که می‌خواهم از یک هوش مصنوعی بپرسم، اما می‌دانم که ناقص است.

درخواست ساده من این است:
"[درخواست خام خود را بنویسید، مثلاً: می‌خواهم یک استراتژی بازاریابی برای خدمات ابری بنویسم]"

وظیفه تو این است:
۱. پرامپت خام من را به یک "سوپرپرامپت" استاندارد با متدولوژی RCTO (شامل نقش مشخص، پس‌زمینه کسب‌وکار، وظایف گام‌به‌گام و محدودیت‌های خروجی) ارتقا دهی.
۲. جایگاه‌هایی که من باید اطلاعات اختصاصی سازمانم را در آن پر کنم با علامت [کروشه] مشخص کن.
۳. سه سوال هوشمندانه از من بپرس که اگر به آن‌ها جواب دهم، کیفیت پاسخ خروجی چند برابر می‌شود.`,
      promptEn: `You are an elite Prompt Engineer.
I have a rough, unoptimized idea that I want to ask an AI, but it lacks structure.

My rough prompt is:
"[Insert rough idea, e.g., Help me design a B2B SaaS onboarding sequence]"

Your task:
1. Transform my rough idea into a production-grade prompt using the RCTO framework (Role, Context, Step-by-step Task, Output format & Constraints).
2. Insert explicit [brackets] for organizational variables I should customize.
3. Ask me 3 sharp clarifying questions that, once answered, would make the output 10x more relevant.`,
      targetTools: ['ChatGPT', 'Claude', 'Gemini']
    },
    {
      id: 'contract_claims',
      titleFa: 'تحلیل تاخیرات، ادعاها (Claims) و تدوین لایحه دفاعیه (ماده ۳۰ پیمان / فیدیک)',
      titleEn: 'Contractual Claim & Delay Analysis (Clause 30 / FIDIC)',
      categoryFa: 'حقوقی و دعاوی پیمانکاری',
      categoryEn: 'Legal & Contract Claims',
      descriptionFa: 'انطباق مستندات تاخیرات با ماده ۳۰ شرایط عمومی پیمان یا فیدیک، تعیین مسئولیت تاخیر و تنظیم پیش‌نویس لایحه دفاعیه در آرتیفکت.',
      descriptionEn: 'Map delays to Clause 30/FIDIC, determine critical path liability, and generate an executive claim brief.',
      promptFa: `تو سرپرست ارشد امور قراردادها و دعاوی فنی (Claims Manager) با تسلط کامل بر شرایط عمومی پیمان (نشریه ۴۳۱۱) و قراردادهای فیدیک (FIDIC) هستی.

اطلاعات و مستندات پروژه:
- موضوع ادعا: [مثلاً تاخیر ۲ ماهه در تحویل زمین، تداخل تاسیسات معارض شهری و عدم ابلاغ نقشه‌های فونداسیون]
- مستندات و مکاتبات کارگاهی: [تاریخ تحویل موقت، شماره نامه‌های اخطار پیمانکار، صورت‌جلسات کارگاهی و گزارش‌های روزانه]

وظایف تحلیلی:
۱. انطباق حقوقی و زمانی با ماده ۳۰ شرایط عمومی پیمان (یا بند ۸.۴ فیدیک): آیا این تاخیرات در زمره تاخیرات مجاز (Excusable Delays) قرار می‌گیرند؟
۲. تحلیل مسیر بحرانی (Critical Path Impact): انحراف ایجاد شده بر زمان‌بندی کل پروژه را تخمین بزن.
۳. استخراج ماتریس تعهدات متقابل و اثبات تقصیر/قصور کارفرما در انجام تعهدات قراردادی.
۴. تدوین پیش‌نویس کامل لایحه دفاعیه و درخواست رسمی تمدید مدت پیمان خطاب به کارفرما/دستگاه نظارت با لحن اداری، قاطع، حقوقی و مستند به شماره مواد و تبصره‌های پیمان.
خروجی لایحه را بدون تعارف و در قالب یک سند اداری رسمی جهت قرارگیری در آرتیفکت تنظیم کن.`,
      promptEn: `You are a Senior Contract & Claims Specialist well-versed in FIDIC conditions and General Conditions of Contract.

Context & Case Data:
- Claim Subject: [e.g., 2-month delay in site handover, underground municipal utilities clashes, delayed IFC drawings]
- Project Evidence: [Site handover dates, contractor notice letters, daily logs, site minutes]

Analytical Tasks:
1. Legal & contractual mapping to Clause 30 (or FIDIC Sub-Clause 8.4): Classify excusable vs. non-excusable delays.
2. Critical Path Impact Analysis: Estimate the net project completion variance.
3. Extract reciprocal obligations matrix establishing owner default/delay.
4. Draft a formal, hard-hitting Extension of Time (EoT) claim submission letter referencing specific contract clauses.
Format the output as a formal executive brief suitable for a dedicated Artifact document.`,
      targetTools: ['Claude', 'Gemini', 'ChatGPT']
    },
    {
      id: 'industrial_qa_qc',
      titleFa: 'چک‌لیست عدم‌انطباق فنی و بازرسی استاندارد (مترو / پتروشیمی)',
      titleEn: 'Engineering QA/QC & Non-Conformance Matrix (ASME / API / Metro)',
      categoryFa: 'فنی و مهندسی پروژه',
      categoryEn: 'Engineering QA/QC',
      descriptionFa: 'تطبیق لاگ‌های کارگاهی با کدهای استاندارد (ASME, API, مشخصات تونل‌سازی) و تولید ماتریس رفع عدم انطباق (NCR).',
      descriptionEn: 'Cross-reference field reports against engineering codes to produce Inspection and Non-Conformance (NCR) matrices.',
      promptFa: `تو مدیر ارشد کنترل کیفیت (QA/QC Manager) و بازرس فنی ارشد در پروژه‌های بزرگ زیرساختی و صنعتی هستی.

اطلاعات گزارش کارگاهی و متریال:
- حوزه پروژه: [مثلاً اجرای لاینینگ سگمنتی تونل مترو با TBM / یا تست پایپینگ و مخازن تحت فشار پتروشیمی]
- مستندات و لاگ‌های تست: [شرح عدم انطباق مثلاً افت فشار در تست هیدروستاتیک یا ترک‌های سطحی در سگمنت بتنی شماره ۴۲]
- استانداردهای مرجع: [مثلاً ASME Sec VIII, API 1104, IPS یا مشخصات فنی نشریه مترو]

وظایف تحلیلی:
۱. تحلیل علت ریشه‌ای نقص فنی (Root Cause Analysis - RCA).
۲. تطبیق دقیق با تلرانس‌ها و بندهای مجاز در استاندارد مرجع.
۳. تدوین ماتریس گزارش عدم انطباق (NCR) شامل ستون‌های: [کد نقص | شرح عدم انطباق | شدت ریسک | اقدام اصلاحی الزامی (CAPA) | روش بازرسی مجدد | تاییدکننده نهایی].
۴. پیش‌نویس چک‌لیست بازرسی نهایی و صدور گواهی تحویل موقت در یک جدول منسجم.`,
      promptEn: `You are a Senior QA/QC and Technical Inspection Lead on major industrial/infrastructure projects.

Field Inspection Data:
- Domain: [e.g., Segmental Lining of Metro TBM Tunnel / Petrochemical Piping & Pressure Vessel Hydrotest]
- Test Findings: [Observed non-conformance, e.g., pressure drop during hydrotest or structural spalling on precast segment]
- Governing Codes: [e.g., ASME Sec VIII, API 1104, IPS, or Metro Technical Specs]

Tasks:
1. Root Cause Analysis (RCA) of the observed deficiency.
2. Compliance cross-check against code tolerances.
3. Generate a structured Non-Conformance Report (NCR) matrix: [NCR ID | Description | Severity | Corrective Action (CAPA) | Re-inspection Protocol | Approver].
4. Draft a definitive field inspection checklist for mechanical completion / temporary handover.`,
      targetTools: ['Claude', 'ChatGPT', 'Gemini']
    },
    // LIFESTYLE & EVERYDAY PROMPT SUITE
    {
      id: 'kitchen_fridge_chef',
      titleFa: 'سرآشپز نجات یخچال: دستور پخت خوشمزه با باقیمانده مواد غذایی',
      titleEn: 'Zero-Waste Fridge Chef: Creative Meals from Leftovers',
      categoryFa: 'آشپزی و سبک زندگی',
      categoryEn: 'Home & Lifestyle',
      descriptionFa: 'اقلام پراکنده باقیمانده در یخچال را بدهید تا ۳ غذای سریع، اقتصادی و لذیذ بدون نیاز به خرید اضافی پیشنهاد دهد.',
      descriptionEn: 'Feed your scattered fridge ingredients to generate 3 quick, delicious, zero-waste family meals.',
      promptFa: `تو یک سرآشپز خلاق، صرفه‌جو و کارشناس تغذیه خانواده هستی که شعارت «صفر دورریز مواد غذایی» است.
من در حال حاضر اقلام غذایی زیر را در یخچال و کابینت دارم که ممکن است به زودی فاسد یا کهنه شوند:
[لیست اقلام موجود، مثلاً: نصف سینه مرغ پخته، دو عدد کدو، مقداری ماست چکیده، کمی پنیر پیتزا، پیاز و ادویه‌جات]

شرایط:
- تعداد نفرات: [مثلاً ۳ نفر]
- حداکثر زمان آماده‌سازی: [مثلاً ۲۵ دقیقه]
- وسایل پخت موجود: [مثلاً گاز و تابه، بدون فر]

وظیفه تو:
۱. سه گزینه غذای لذیذ، ابتکاری و متناسب با ذائقه ایرانی پیشنهاد کن (یکی بسیار سریع، یکی خوراک گرم، یکی غذای سبک).
2. برای هر گزینه: مواد لازم دقیق از بین اقلام من، طرز تهیه گام‌به‌گام در ۵ مرحله کوتاه، و ترفند خوشمزه‌تر شدن را ذکر کن.
۳. در یک خط بگو با این کار جلوی دورریز چه اقلامی گرفته شد و چقدر در خرید دوباره صرفه‌جویی شد.`,
      promptEn: `You are an inventive, zero-waste family chef and home nutrition expert.
Here are the miscellaneous leftover ingredients currently in my fridge that need using up:
[List ingredients, e.g., half roasted chicken breast, 2 zucchinis, plain yogurt, shredded cheese, onion, basic spices]

Constraints:
- Serving: [e.g., 3 people]
- Max prep & cooking time: [e.g., 25 minutes]
- Equipment: [Stovetop and skillet, no oven]

Tasks:
1. Propose 3 delicious, creative meal concepts from these exact items (Quick Stir-fry, Warm Comfort Dish, Light Dinner).
2. For each: Step-by-step 5-minute recipe, seasoning hacks, and exact portions.
3. Calculate estimated grocery waste avoided.`,
      targetTools: ['ChatGPT-4o', 'Claude 3.5 / 3.7', 'Gemini Flash']
    },
    {
      id: 'parenting_homework',
      titleFa: 'مربی همراه والدین: آموزش درس‌های سخت به زبان قصه و بازی',
      titleEn: 'Smart Parenting Coach: Explaining Homework through Fun Stories',
      categoryFa: 'والدین و آموزش کودک',
      categoryEn: 'Parenting & EdTech',
      descriptionFa: 'آموزش مفاهیم دشوار ریاضی، علوم و تاریخ با انیمیشن‌های مورد علاقه کودک بدون اشک و لجبازی.',
      descriptionEn: 'Teach challenging STEM or history concepts using a child favorite characters and game mechanics.',
      promptFa: `تو یک مربی مهربان، متخصص روانشناسی یادگیری کودک و قصه‌گوی خلاق هستی.
کودک من [سن مثلاً: ۸ ساله، کلاس دوم یا سوم] در یادگیری مبحث [موضوع درسی مثلاً: جمع و تفریق کسرها یا چرخه‌های آب و باران در علوم] احساس خستگی و مقاومت می‌کند.
علاقه‌مندی‌های اصلی او: [مثلاً کارتون کارخانه‌هیولاها، بازی‌های لگو و شخصیت‌های فضایی].

وظیفه تو:
۱. این مفهوم درسی را در قالب یک داستان کوتاه هیجان‌انگیز ۳ دقیقه‌ای با کاراکترهای مورد علاقه او توضیح بده طوری که مفهوم در ذهن او تصویرسازی شود.
۲. یک بازی خانگی ۵ دقیقه‌ای ۲ نفره (بین والد و کودک) بدون نیاز به وسایل خاص طراحی کن که کودک با بازی، درستی فرمول را خودش کشف کند.
۳. دو سوال معماگونه با جایزه فرضی برای تثبیت درس بنویس.
لحن پاسخ صمیمی، پرانرژی و سرشار از شوخ‌طبعی کودکانه باشد.`,
      promptEn: `You are an empathetic child educational psychologist and master storyteller.
My child [Age: e.g., 8 years old, 3rd grade] is struggling and frustrated with [Topic: e.g., Fractions or Water Cycle].
Their passions: [e.g., Minecraft building, Space exploration, Lego].

Tasks:
1. Explain this exact academic concept through an engaging 3-minute adventure story starring their favorite theme.
2. Design a simple 5-minute hands-on game using household items where the child naturally discovers the solution.
3. Craft 2 riddle-style reward questions reinforcing the takeaway.
Tone must be warm, enthusiastic, and playful.`,
      targetTools: ['ChatGPT-4o', 'Claude 3.7', 'Gemini Pro']
    },
    {
      id: 'polite_negotiation',
      titleFa: 'مذاکره روزمره، اجاره‌بها و پس‌گرفتن مؤدبانه طلب بدون دلخوری',
      titleEn: 'Polite Negotiation: Rent Discount & Tactful Loan Recovery',
      categoryFa: 'آداب معاشرت و ارتباطات',
      categoryEn: 'Social & Negotiation',
      descriptionFa: 'نگارش پیام‌های محکم، دیپلماتیک و بسیار محترمانه برای پس‌گرفتن قرض یا گرفتن تخفیف کرایه خانه.',
      descriptionEn: 'Draft warm, assertive, non-confrontational texts to recover loans or negotiate favorable rent terms.',
      promptFa: `تو متخصص برجسته ارتباطات بین‌فردی، اصول مذاکره هاروارد و روانشناسی زبان (NVC) هستی.
موقعیت حساس من:
[شرح موقعیت مثلاً: می‌خواهم از صاحب‌خانه‌ام درخواست کنم اجاره امسال را کمتر از نرخ تورم افزایش دهد چون مستاجر بسیار خوش‌حساب و مراقب ملک بوده‌ام / یا: می‌خواهم مبلغی را که ۶ ماه پیش به دوستم قرض داده‌ام بدون ایجاد ناراحتی و با حفظ رفاقت پس بگیرم].

ملاحظات:
- رابطه ما: [صمیمی / نیمه‌رسمی / کاری]
- هدف مشخص: [مثلاً تعیین تاریخ دقیق واریز یا توافق روی مبلغ مشخص]

وظیفه تو:
۱. سه متن پیام کوتاه آماده ارسال بنویس:
   - گزینه ۱: لحن بسیار گرم و دوستانه با حفظ حرمت‌ها
   - گزینه ۲: لحن قاطع، محترمانه و شفاف بر مبنای منطق و حقایق
   - گزینه ۳: پیشنهاد بازپرداخت قسطی یا مصالحه برد-برد
۲. دو خطای بزرگ کلامی که نباید در این گفتگو مرتکب شوم را به من هشدار بده.`,
      promptEn: `You are an elite interpersonal communication and negotiation expert specializing in principled negotiation and boundary-setting.
My delicate interpersonal scenario:
[Describe scenario, e.g., Tactfully asking landlord for a rent freeze based on 3-year spotless tenancy, OR gently recovering an overdue personal loan from a close friend without destroying the relationship].

Tasks:
1. Draft 3 tailored, ready-to-send messages:
   - Option A: Warm, friendly, and relationship-centric.
   - Option B: Firm, polite, and fact-based.
   - Option C: Pragmatic win-win compromise proposal.
2. Warn me against 2 conversational landmines to strictly avoid.`,
      targetTools: ['Claude 3.5 / 3.7', 'ChatGPT-4o']
    },
    {
      id: 'viral_reels_script',
      titleFa: 'سناریونویسی وایرال اینستاگرام و ریلز با قلاب‌های ۳ ثانیه‌ای',
      titleEn: 'Viral Social Media Script: 3-Second Hooks & Retention',
      categoryFa: 'ترندها و تولید محتوا',
      categoryEn: 'Viral Content',
      descriptionFa: 'ایده و سناریوی آماده ویدیو با قلاب‌های روانشناختی، کات‌های جذاب و کپشن پرکامنت.',
      descriptionEn: 'High-retention video scripts with psychological hooks, visual pacing, and comment-generating CTAs.',
      promptFa: `تو یک استراتژیست ارشد تولید محتوای وایرال در اینستاگرام و تیک‌تاک با شناخت عمیق از الگوریتم ریلز و روانشناسی ۳ ثانیه اول هستی.
موضوع ویدیوی من: [موضوع، مثلاً: ۳ اشتباه بزرگ در خرید لباس / یا: ترفند پس‌انداز ماهیانه ۱۰ میلیون تومان / یا: طرز تهیه یک دسر ۳ سوته].
مخاطب هدف: [مثلاً جوانان، مادران، کارمندان].

وظیفه تو تدوین یک سناریوی کامل ۶۰ ثانیه‌ای است:
۱. قلاب طلایی (Hook): ۳ گزینه جمله افتتاحیه کنجکاوی‌برانگیز و شوکه‌کننده برای ۳ ثانیه اول.
۲. بدنه سناریو (Story & Value): متن گفتار کلمه‌به‌کلمه همراه با مشخص کردن زاویه دوربین و کات‌های تصویر (B-Roll).
۳. کال تو اکشن (CTA): یک دعوت به اقدام هوشمندانه که مخاطب را ترغیب به کامنت‌گذاشتن یا اشتراک‌گذاری در استوری کند.
۴. متن کپشن با ۵ هشتگ پربازدید هدفمند و خط اول جذاب.`,
      promptEn: `You are a viral social media strategist specializing in Instagram Reels/TikTok algorithmic retention and psychological hooks.
Video Topic: [e.g., 3 stealth money leaks keeping you broke, OR 15-minute healthy lunchbox prep].
Target Audience: [e.g., Working parents, young professionals].

Deliverables for a 45-60 second high-retention reel:
1. 3 explosive 3-second auditory/visual hooks that stop the thumb scroll.
2. Word-for-word spoken script with camera angles and B-roll visual cues.
3. High-converting CTA engineered to trigger comments and story shares.
4. Companion caption with engaging first-line preview and 5 targeted hashtags.`,
      targetTools: ['ChatGPT-4o', 'Claude', 'Gemini']
    },
    {
      id: 'smart_travel_planner',
      titleFa: 'برنامه‌ریزی سفر اقتصادی خانوادگی و شکار بلیت ارزان',
      titleEn: 'Family Vacation Architect: Budget Itineraries & Flight Deals',
      categoryFa: 'سفر و اوقات فراغت',
      categoryEn: 'Travel & Vacations',
      descriptionFa: 'طراحی برنامه روزبه‌روز سفر متناسب با انرژی کودک و سالمندان، به همراه چک‌لیست چمدان و ترفندهای کاهش هزینه.',
      descriptionEn: 'Balanced multi-day travel itineraries accommodating kids and seniors, with zero-forgotten packing matrices.',
      promptFa: `تو یک راهنمای حرفه‌ای سفر، مشاور بودجه‌بندی گردشگری و طراح برنامه‌های خانوادگی هستی.
اطلاعات سفر ما:
- مقصد: [مثلاً جزیره کیش / شهر استانبول / شمال ایران]
- مدت سفر: [مثلاً ۴ روز و ۳ شب]
- همسفران: [مثلاً ۲ بزرگسال و یک کودک ۶ ساله]
- سقف بودجه کل: [مثلاً ۲۵ میلیون تومان بدون احتساب پرواز]
- سبک ترجیحی: [آرامش‌بخش، تجربیات محلی و شکم‌گردی، بدون دویدن مدام]

وظیفه تو:
۱. جدول زمان‌بندی روزانه منعطف (صبح، بعدازظهر، شب) با فواصل استراحت کافی برای کودک.
۲. معرفی غذاهای محلی اصیل و رستوران‌های باکیفیت و قیمت‌مناسب دور از تله‌های توریستی.
۳. ترفندهای طلایی برای خرید بلیت و رزرو اقامتگاه با تخفیف حداکثری.
۴. چک‌لیست کامل بستن چمدان شامل داروهای ضروری و مدارک به صورت تفکیک‌شده.`,
      promptEn: `You are an elite family travel concierge and budget travel optimizer.
Trip Profile:
- Destination: [e.g., Istanbul, Turkey / Kish Island / Northern Coast]
- Duration: [e.g., 4 Days, 3 Nights]
- Party: [e.g., 2 adults, 1 child aged 6]
- Total Budget Cap: [e.g., $1,000 excluding airfare]
- Preferred Travel Vibe: [Relaxed, foodie, cultural, low-stress]

Tasks:
1. Flexible hour-by-hour itinerary balancing sights with child nap/downtime windows.
2. Authentic local cuisine gems off the commercial tourist traps.
3. Proven fare-saving hacks for local transit and accommodation.
4. Comprehensive multi-compartment luggage & first-aid pack list.`,
      targetTools: ['Claude 3.7', 'Gemini Pro', 'ChatGPT-4o']
    }
  ];


  const isSplitCockpit = activeTab !== 'all';

  const currentModuleDurationMatch = currentModuleMeta
    ? (lang === 'fa' ? currentModuleMeta.subFa : currentModuleMeta.subEn).match(
        /\(([^)]*(?:دقیقه|ساعت|min|hr)[^)]*)\)/
      )
    : null;
  const currentModuleDurationLabel = currentModuleDurationMatch?.[1] || activeSessionObj.hoursFa;

  const renderPromptSandbox = (_docked: boolean) => (
    <div
      id="prompt-sandbox"
      data-testid={_docked ? 'prompt-sandbox-drawer' : 'prompt-sandbox-inline'}
      className="sticky bottom-0 z-30 shrink-0 rounded-t-[12px] border border-b-0 border-[var(--cpai-border)] bg-[var(--cpai-surface)] shadow-[0_-4px_18px_rgba(31,35,40,0.08)]"
    >
      <button
        type="button"
        onClick={() => {
          playTactileSound('switch');
          setIsSandboxOpen((prev) => !prev);
        }}
        aria-expanded={isSandboxOpen}
        className="w-full h-[40px] min-h-[40px] px-4 sm:px-5 text-right flex items-center justify-between gap-3 select-none hover:bg-[var(--cpai-surface-subtle)] transition-colors cursor-pointer rounded-t-[12px]"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Terminal className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
          <h2 className="font-semibold text-[13.5px] sm:text-[14px] text-[var(--cpai-text)] leading-snug whitespace-normal">
            {lang === 'fa' ? 'سندباکس شخصی‌سازی و تست پرامپت' : 'Prompt Customization Sandbox'}
          </h2>
          {content.trim().length > 0 && (
            <span className="px-2 py-0.5 rounded-md bg-[var(--cpai-success-bg)] text-[var(--cpai-success-text)] text-[13px] font-semibold shrink-0 tabular-nums">
              {lang === 'fa'
                ? `${content.trim().split(/\s+/).length.toLocaleString('fa-IR')} واژه`
                : `${content.trim().split(/\s+/).length}w`}
            </span>
          )}
        </div>
        <span className="text-[13px] font-semibold text-[var(--cpai-primary)] flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <span>{isSandboxOpen ? (lang === 'fa' ? 'بستن سندباکس' : 'Close') : (lang === 'fa' ? 'باز کردن سندباکس' : 'Open Sandbox')}</span>
          <ChevronUp className={`w-4 h-4 transition-transform ${isSandboxOpen ? 'rotate-180' : ''}`} />
        </span>
      </button>

      {isSandboxOpen && (
        <div
          className="border-t border-[var(--cpai-border)] px-4 sm:px-5 py-3.5 bg-[var(--cpai-surface)] space-y-3.5 max-h-[46vh] overflow-y-auto"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-[14px] font-semibold text-[var(--cpai-text)]">
              {lang === 'fa' ? 'پیش‌نویس پرامپت اختصاصی شما:' : 'Your Custom Prompt Draft:'}
            </span>

            <div className="flex items-center gap-2.5 text-[13px] flex-wrap">
              <button
                type="button"
                onClick={() =>
                  onChangeContent(
                    lang === 'fa'
                      ? disciplinePromptPair.engineeredPromptFa
                      : disciplinePromptPair.engineeredPromptEn
                  )
                }
                className="px-3 py-1.5 rounded-[10px] text-[13px] font-semibold bg-[var(--cpai-primary-soft)] hover:bg-[var(--cpai-primary)]/15 text-[var(--cpai-primary-strong)] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {lang === 'fa'
                    ? `بارگذاری الگوی دیسیپلین ${discMeta.shortTitleFa}`
                    : `Load ${discMeta.shortTitleEn} Template`}
                </span>
              </button>
              <span className="text-[13px] text-[var(--cpai-muted)] tabular-nums">
                {lang === 'fa'
                  ? `${content.trim().length ? content.trim().split(/\s+/).length : 0} واژه · ${content.length} کاراکتر`
                  : `${content.trim().length ? content.trim().split(/\s+/).length : 0} words · ${content.length} chars`}
              </span>
              {content && (
                <button
                  type="button"
                  onClick={() => onChangeContent('')}
                  className="flex items-center gap-1 text-[13px] text-[var(--cpai-error)] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{lang === 'fa' ? 'پاک کردن' : 'Clear'}</span>
                </button>
              )}
            </div>
          </div>

          <textarea
            rows={_docked ? 3 : 5}
            value={content}
            onChange={(e) => onChangeContent(e.target.value)}
            placeholder={
              lang === 'fa'
                ? 'پرامپت خود را اینجا بنویسید، یا از بخش کتابخانه پرامپت‌های بالا یکی را انتخاب کنید تا اینجا بارگذاری شود...\nفرمول RCTO را فراموش نکنید:\n[Role] تو مشاور ارشد...\n[Context] شرکت ما...\n[Task] این ۵ کار را انجام بده...\n[Output] در قالب جدول...'
                : 'Type your prompt here, or pick one from the library above...\nRemember the RCTO formula:\n[Role] You are a lead...\n[Context] Our organization...\n[Task] Perform these 5 steps...\n[Output] In a structured table...'
            }
            className="w-full p-4 rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[14px] font-mono text-[var(--cpai-text)] focus:outline-hidden focus:ring-2 focus:ring-[var(--cpai-primary)] transition-all resize-y"
          />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-0.5">
            <button
              type="button"
              onClick={copySandboxToClipboard}
              disabled={!content.trim()}
              className={`flex items-center justify-center gap-2 px-4 py-2 rounded-[10px] text-[13.5px] font-semibold transition-colors cursor-pointer ${
                sandboxCopied
                  ? 'bg-[var(--cpai-success-text)] text-white'
                  : content.trim()
                  ? 'bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white'
                  : 'bg-[var(--cpai-surface-subtle)] text-[var(--cpai-muted)] cursor-not-allowed'
              }`}
            >
              {sandboxCopied ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>{lang === 'fa' ? 'پرامپت با موفقیت کپی شد!' : 'Copied to Clipboard!'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{lang === 'fa' ? 'کپی پرامپت آماده' : 'Copy Prompt'}</span>
                </>
              )}
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] text-[var(--cpai-muted)] font-medium hidden md:inline">
                {lang === 'fa' ? 'تست فوری در:' : 'Test in:'}
              </span>

              <button
                type="button"
                onClick={() => openCompanionWindow('https://chatgpt.com', 'chatgpt_companion')}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-[#10a37f]/10 hover:bg-[#10a37f]/20 text-[#10a37f] border border-[#10a37f]/30 text-[13px] font-semibold transition-colors cursor-pointer"
                title={lang === 'fa' ? 'تست در پنجره کناری پلتفرم' : 'Test in side window'}
              >
                <span>ChatGPT</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => openCompanionWindow('https://claude.ai', 'claude_companion')}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-[#d97706]/10 hover:bg-[#d97706]/20 text-[#d97706] border border-[#d97706]/30 text-[13px] font-semibold transition-colors cursor-pointer"
                title={lang === 'fa' ? 'تست در پنجره کناری پلتفرم' : 'Test in side window'}
              >
                <span>Claude</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => openCompanionWindow('https://gemini.google.com', 'gemini_companion')}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-[#1a73e8]/10 hover:bg-[#1a73e8]/20 text-[#1a73e8] border border-[#1a73e8]/30 text-[13px] font-semibold transition-colors cursor-pointer"
                title={lang === 'fa' ? 'تست در پنجره کناری پلتفرم' : 'Test in side window'}
              >
                <span>Gemini</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderCurriculumNav = () => {
    const focusedModId =
      activeTab && activeTab !== 'all' ? activeTab : activeSessionObj.modules[0]?.id;
    const focusedModExDone = focusedModId
      ? getCompletedExercisesCountForModule(focusedModId, moduleExDoneMap)
      : 0;
    const focusedModExTotal = focusedModId
      ? getTotalModuleExercisesCount(focusedModId)
      : 0;

    return (
      <div className={isSplitCockpit ? 'space-y-2' : 'space-y-3'}>
        {/* Level 2: Active Session Modules + Small "تمرین ماژول" Tab Always Visible Right Above/Beside Orbit */}
        <div ref={chapterStartRef} className="scroll-mt-4 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-300">
              {lang === 'fa'
                ? `ماژول‌های ${activeSessionObj.numFa} (${activeSessionObj.modules.length.toLocaleString('fa-IR')} ماژول)`
                : `Modules (${activeSessionObj.modules.length})`}
            </span>
            <div
              role="tablist"
              aria-label={lang === 'fa' ? 'حالت نمایش ماژول' : 'Module view tab'}
              className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isSplitCockpit && paneViewMode === 'lesson'}
                data-testid="orbit-side-lesson-tab"
                onClick={() => {
                  playTactileSound('switch');
                  if (activeTab === 'all' || !activeTab) {
                    setActiveTab(activeSessionObj.modules[0].id);
                  }
                  setPaneViewMode('lesson');
                }}
                className={`px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                  isSplitCockpit && paneViewMode === 'lesson'
                    ? 'bg-white dark:bg-[#131c24] text-[#1f5163] dark:text-[#6fb3c6] shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-3 h-3 shrink-0" />
                <span>{lang === 'fa' ? 'درس ماژول' : 'Lesson'}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isSplitCockpit && paneViewMode === 'exercise'}
                data-testid="orbit-side-exercise-tab"
                onClick={() => openModuleExercise(focusedModId)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold flex items-center gap-1 transition-colors cursor-pointer ${
                  isSplitCockpit && paneViewMode === 'exercise'
                    ? 'bg-[#1f5163] text-white shadow-2xs'
                    : 'text-[#1f5163] dark:text-[#6fb3c6] hover:bg-white/70 dark:hover:bg-[#131c24]/70'
                }`}
              >
                <ClipboardCheck className="w-3 h-3 shrink-0" />
                <span>{lang === 'fa' ? 'تمرین ماژول' : 'Module Exercises'}</span>
                {focusedModExTotal > 0 && (
                  <span
                    dir="ltr"
                    className={`text-[10px] font-mono px-1 rounded tabular-nums ${
                      isSplitCockpit && paneViewMode === 'exercise'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#1f5163]/10 dark:bg-[#6fb3c6]/15 text-[#1f5163] dark:text-[#6fb3c6]'
                    }`}
                  >
                    {focusedModExDone}/{focusedModExTotal}
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className={`grid gap-1.5 text-xs ${
            activeTab === 'all'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2'
              : activeSessionObj.modules.length === 4 || activeSessionObj.modules.length === 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
          }`}>
            {activeSessionObj.modules.map((item) => {
              const isSelected = activeTab === item.id;
              const isDone = isModuleCompleted(item.id, activeSessionObj.id);
              const modExTotal = getTotalModuleExercisesCount(item.id);
              const modExDone = getCompletedExercisesCountForModule(item.id, moduleExDoneMap);
              const modAllExDone = modExTotal > 0 && modExDone === modExTotal;

              return (
                <div key={item.id} className="flex items-stretch gap-1 min-w-0">
                  <button
                    type="button"
                    onClick={(e) => handleTabClick(item.id, e, false)}
                    data-active={isSelected && paneViewMode === 'lesson'}
                    title={lang === 'fa' ? `${item.titleFa} — ${item.subFa}` : `${item.titleEn} — ${item.subEn}`}
                    className={`flex-1 min-w-0 group relative rounded-xl text-right transition-all duration-150 cursor-pointer flex items-center gap-1.5 select-none border ${
                      isSplitCockpit ? 'px-2 py-1.5' : 'px-3 py-2 gap-2.5'
                    } ${
                      isSelected && paneViewMode === 'lesson'
                        ? 'bg-[#1f5163] text-white border-[#1f5163] shadow-sm font-semibold'
                        : isSelected
                        ? 'bg-[#1f5163]/10 dark:bg-[#6fb3c6]/15 border-[#1f5163]/50 text-[#1f5163] dark:text-[#6fb3c6] font-semibold'
                        : isDone
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/20 hover:bg-emerald-50 dark:hover:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70 text-slate-800 dark:text-slate-100'
                        : 'bg-white dark:bg-[#131c24] hover:bg-slate-50 dark:hover:bg-[#18232e] border-slate-200 dark:border-slate-800 hover:border-[#1f5163]/50 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <span
                      dir="ltr"
                      className={`px-2 py-0.5 rounded-md font-mono text-[13px] font-bold tabular-nums shrink-0 transition-colors ${
                        isSelected && paneViewMode === 'lesson'
                          ? 'bg-white/20 text-white'
                          : isDone
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-[#1f5163] dark:text-[#6fb3c6] group-hover:bg-[#1f5163]/10'
                      }`}
                    >
                      {item.num}
                    </span>

                    <div className="min-w-0 flex-1 text-right">
                      <span className="font-bold text-[13.5px] leading-snug block whitespace-normal break-words">
                        {lang === 'fa' ? item.titleFa : item.titleEn}
                      </span>
                      {!isSplitCockpit && (
                        <span
                          className={`text-[13px] leading-snug block mt-0.5 whitespace-normal break-words ${
                            isSelected && paneViewMode === 'lesson'
                              ? 'text-white/80'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {lang === 'fa' ? item.subFa : item.subEn}
                        </span>
                      )}
                    </div>

                    {isDone && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected && paneViewMode === 'lesson'
                            ? 'text-emerald-300'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => openModuleExercise(item.id)}
                    data-testid={`mod-ex-btn-${item.id}`}
                    data-active={isSelected && paneViewMode === 'exercise'}
                    title={
                      lang === 'fa'
                        ? `تمرین عملی ماژول ${item.num}: ${item.titleFa}`
                        : `Exercises for ${item.titleEn}`
                    }
                    className={`px-2 py-1 rounded-xl border text-[10.5px] font-extrabold flex items-center gap-1 shrink-0 cursor-pointer transition-colors whitespace-nowrap ${
                      isSelected && paneViewMode === 'exercise'
                        ? 'bg-[#1f5163] text-white border-[#1f5163] shadow-sm'
                        : modAllExDone
                        ? 'bg-emerald-50 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100'
                        : 'bg-slate-50 dark:bg-[#131c24] border-slate-200 dark:border-slate-800 text-[#1f5163] dark:text-[#6fb3c6] hover:border-[#1f5163]/50 hover:bg-[#1f5163]/5'
                    }`}
                  >
                    <span>{lang === 'fa' ? 'تمرین' : 'Lab'}</span>
                    {modAllExDone && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Circular Orbit Hub / Transitional Tree View */}
        <OrbitRoadmapHub
          lang={lang}
          sessions={FIVE_SESSIONS}
          activeSessionId={activeSessionId}
          activeModuleId={activeTab}
          paneViewMode={paneViewMode}
          completedSessions={completedSessions}
          progressPct={page0ProgressPct}
          compactSplit={isSplitCockpit}
          isAdmin={!!isAdmin}
          viewMode={orbitViewMode}
          onToggleViewMode={toggleOrbitViewMode}
          onSelectSession={(id) => handleOpenSession(id, false)}
          onOpenSession={(id) => handleOpenSession(id, true)}
          onToggleComplete={toggleSessionCompletion}
          isModuleDone={(modId, sessId) => isModuleCompleted(modId, sessId)}
          activeModuleSteps={activeStepsBridge}
          widgetHidden={isOrbitWidgetHidden}
          onRestoreWidget={() => setIsOrbitWidgetHidden(false)}
          cohortHighlights={orbitCohortHighlights}
          onOpenModule={(moduleId) => handleTabClick(moduleId as typeof activeTab, undefined, true)}
          onOpenModuleExercise={(moduleId) => openModuleExercise(moduleId as typeof activeTab)}
          isReorderMode={!!isAdmin && isOrbitReorderMode}
          onToggleReorderMode={() => setIsOrbitReorderMode((prev) => !prev)}
          reorderSaveStatus={orbitReorderSaveStatus}
          onMoveSessionOrder={handleMoveSessionOrder}
          onStepSessionOrder={handleStepSessionOrder}
          onResetSessionOrder={handleResetSessionOrder}
        />

        {/* Track-Adaptive Metaphor Strip for Active Session */}
        <div
          className={`rounded-xl bg-slate-50 dark:bg-[#18232e] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 ${
            isSplitCockpit ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2.5 text-xs'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            <span className="font-extrabold text-[#1f5163] dark:text-[#6fb3c6] shrink-0">
              {lang === 'fa' ? `مسیر ${activeTrackMetaphor.trackLabelFa}:` : `${activeTrackMetaphor.trackLabelFa}:`}
            </span>
            <span className="font-medium text-slate-700 dark:text-slate-200 leading-relaxed whitespace-normal break-words">
              {activeSessionObj.metaphorFa}
            </span>
          </div>
          {!isSplitCockpit && (
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0" dir="ltr">
              Workspace → GitHub DCC → LLMs → Skills &amp; MCP → Database → Vibe Coding
            </span>
          )}
        </div>
      </div>
    );
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-page0-split', isSplitCockpit ? 'true' : 'false');
    document.documentElement.setAttribute(
      'data-page0-fullwidth',
      !isSplitCockpit || isOrbitPaneCollapsed || isOrbitHubView ? 'true' : 'false'
    );
    return () => {
      document.documentElement.removeAttribute('data-page0-split');
      document.documentElement.removeAttribute('data-page0-fullwidth');
    };
  }, [isSplitCockpit, isOrbitPaneCollapsed, isOrbitHubView]);

  const currentSessionModuleIdx = activeSessionObj.modules.findIndex((m) => m.id === activeTab);
  const currentModuleDone = currentModuleMeta
    ? isModuleCompleted(currentModuleMeta.id, currentModuleMeta.sessionId)
    : false;

  return (
    <div
      className={
        isPage0FrameLocked
          ? isPresentationMode
            ? 'flex-1 min-h-0 h-full flex flex-col overflow-hidden animate-fadeIn text-[#1c2830] dark:text-[#e8ebe9]'
            : 'md:flex-1 md:min-h-0 md:h-full md:flex md:flex-col md:overflow-hidden space-y-3 md:space-y-0 animate-fadeIn text-[#1c2830] dark:text-[#e8ebe9]'
          : 'space-y-4 animate-fadeIn text-[#1c2830] dark:text-[#e8ebe9] pb-6'
      }
      onClickCapture={(e) => {
        const target = e.target as HTMLElement | null;
        const btn = target?.closest('button');
        if (btn && !btn.hasAttribute('data-keycap')) {
          playTactileSound('switch');
        }
      }}
    >
      {/* Unified Compact Studio Entry Header (Hidden inside Orbit Entry Desktop, Single-Module Locked View & Presentation Stage) */}
      {!isPresentationMode && !isSingleModuleScrollLocked && !isOrbitEntryVisible && (
        <header
          data-testid="page0-entry-header"
          className={`rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] ${
            isOrbitPaneCollapsed ? 'px-5 py-3' : 'px-5 py-4 sm:px-6'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="space-y-1 max-w-4xl min-w-0">
              {!isOrbitPaneCollapsed && (
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-[var(--cpai-muted)]">
                  <a
                    href="https://owjbc.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[var(--cpai-surface)] p-0.5 rounded-lg border border-[var(--cpai-border)] hover:opacity-90 transition-opacity shrink-0"
                    title="OWJ Business Council"
                  >
                    <img
                      src={OWJ_LOGO}
                      alt="OWJ Business Council"
                      className="h-4 w-auto object-contain"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = OWJ_LOGO_FALLBACK;
                      }}
                    />
                  </a>
                  <span className="font-semibold text-[var(--cpai-primary)]">
                    {lang === 'fa' ? 'ماژول پیش‌نیاز · کارگاه مهندسی AI' : 'Prerequisite Studio · Applied AI Engineering'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'fa' ? '۲۵ ساعت (۸ بخش در مدار)' : '25 Hours (8 Orbit Sections)'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'fa' ? `مسیر فعال: ${activeTrackMetaphor.trackLabelFa}` : activeTrackMetaphor.trackLabelFa}</span>
                </div>
              )}

              <h1 className="text-[20px] sm:text-[24px] font-bold tracking-tight text-[var(--cpai-text)] leading-snug whitespace-normal break-words">
                {lang === 'fa'
                  ? 'پرامپت‌نویسی، کالبدشکافی LLMها، Skills، MCP و Vibe Coding'
                  : 'Applied AI Engineering: Prompting, LLMs, Skills, MCP & Vibe Coding'}
              </h1>
              {!isSplitCockpit && (
                <p className="text-[14px] text-[var(--cpai-muted)] leading-[1.9]">
                  {lang === 'fa'
                    ? 'از ترکیب هوشمند آفیس مایکروسافت (اکسل EVM، ماکرو VBA و جاوااسکریپت)، گوگل ورک‌اسپیس و گیت‌هاب (DCC) تا پرامپت‌نویسی RCTO، NotebookLM، استاندارد SKILL.md و اتصال زنده با MCP پیش از ورود به کتاب‌کار CPMAI.'
                    : 'From Microsoft Office (Excel EVM, VBA & JS), Google Workspace & Apps Script, Markdown & GitHub DCC to RCTO prompting, NotebookLM, SKILL.md, MCP pipelines, and CPMAI.'}
                </p>
              )}
            </div>

            {/* Streamlined Page-0 Actions */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => handleTabClick('s1_ws_intro', undefined, true)}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-[12px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white font-semibold text-[13.5px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-white shrink-0" />
                <span>{lang === 'fa' ? 'شروع از جلسه ۱' : 'Start Session 1'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenQuiz}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[var(--cpai-text)] text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <Target className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
                <span>{lang === 'fa' ? 'آزمون سطح‌سنجی' : 'Quiz'}</span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* 100%-ZOOM FULL-CANVAS ORBIT HUB */}
      {isSplitCockpit && isOrbitHubView ? (
        <section
          ref={navPillsRef}
          data-testid="page0-orbit-entry-hub"
          className="lg:flex-1 lg:min-h-0 flex flex-col rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] p-5 sm:p-6 gap-5 animate-fadeIn lg:overflow-hidden"
        >
          {/* Orbit Hub Top Control Strip */}
          <div dir="rtl" className="shrink-0 flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--cpai-border)]">
            <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
              {orbitViewMode === 'tree' ? (
                <FolderTree className="w-5 h-5 text-[var(--cpai-primary)] shrink-0" />
              ) : (
                <Compass className="w-5 h-5 text-[var(--cpai-primary)] shrink-0" />
              )}
              <h2 className="text-[18px] font-bold text-[var(--cpai-text)] leading-snug whitespace-normal break-words">
                {orbitViewMode === 'tree'
                  ? lang === 'fa'
                    ? 'ساختار درختی و لیستی دوره، کارگاه NotebookLM و پایگاه داده'
                    : 'Minimal Tree Roadmap, NotebookLM & Database Hub'
                  : lang === 'fa'
                    ? 'نقشه راه دایره‌ای دوره، کارگاه NotebookLM و پایگاه داده'
                    : 'Circular Course Roadmap, NotebookLM & Database Hub'}
              </h2>
              <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-md bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] text-[13px] font-medium text-[var(--cpai-muted)] whitespace-nowrap">
                {lang === 'fa' ? `۲۵ ساعت · ${activeTrackMetaphor.trackLabelFa}` : activeTrackMetaphor.trackLabelFa}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap shrink-0">
              {hasLaunchedLesson && currentModuleMeta && (
                <button
                  type="button"
                  data-testid="return-to-active-lesson-btn"
                  onClick={() => {
                    playTactileSound('switch');
                    setIsOrbitHubView(false);
                    setIsOrbitPaneCollapsed(true);
                  }}
                  className="px-3.5 py-1.5 rounded-[12px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'fa'
                      ? `بازگشت به درس (${currentModuleMeta.num})`
                      : `Resume ${currentModuleMeta.num}`}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => handleTabClick('s1_ws_intro', undefined, true)}
                className="px-3.5 py-1.5 rounded-[12px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white font-semibold text-[13px] flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-white shrink-0" />
                <span>{lang === 'fa' ? 'شروع از جلسه ۱' : 'Start Session 1'}</span>
              </button>

              {onOpenQuiz && (
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="px-3.5 py-1.5 rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[var(--cpai-text)] text-[13px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Target className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
                  <span>{lang === 'fa' ? 'آزمون سطح‌سنجی' : 'Quiz'}</span>
                </button>
              )}

              {onOpenDashboard && (
                <button
                  type="button"
                  data-testid="orbit-open-dashboard-btn"
                  onClick={onOpenDashboard}
                  className="px-3.5 py-1.5 rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[var(--cpai-text)] text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LayoutDashboard className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
                  <span>{lang === 'fa' ? 'داشبورد من' : 'My Dashboard'}</span>
                </button>
              )}

              {isAdmin && (
                <button
                  type="button"
                  data-testid="orbit-reorder-toggle-btn"
                  onClick={() => {
                    playTactileSound('switch');
                    setIsOrbitReorderMode((prev) => !prev);
                  }}
                  className={`px-3 py-1.5 rounded-[12px] border text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    isOrbitReorderMode
                      ? 'bg-amber-600 border-amber-600 text-white'
                      : 'border-[var(--cpai-border)] bg-[var(--cpai-warning-bg)] text-[var(--cpai-warning-text)] hover:border-amber-500'
                  }`}
                >
                  <ArrowUpDown className="w-4 h-4 shrink-0" />
                  <span>
                    {isOrbitReorderMode
                      ? lang === 'fa'
                        ? 'پایان چیدمان'
                        : 'Done Reordering'
                      : lang === 'fa'
                      ? 'تغییر ترتیب بخش‌ها'
                      : 'Reorder Sections'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={(e) => handleTabClick('all', e, false)}
                className="px-3 py-1.5 rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[13px] font-medium text-[var(--cpai-text)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'fa' ? 'نمایش یکجا' : 'Show All'}
              </button>
            </div>
          </div>

          {/* Balanced 2-Column Entry Stage */}
          <div
            data-testid="page0-orbit-entry-grid"
            data-orbit-view-mode={orbitViewMode}
            className={`lg:flex-1 lg:min-h-0 grid grid-cols-1 gap-6 items-stretch lg:overflow-hidden transition-all duration-300 ${
              orbitViewMode === 'tree'
                ? 'lg:grid-cols-[minmax(300px,360px)_1fr]'
                : 'lg:grid-cols-12'
            }`}
          >
            {/* Full-Scale Circular Orbit OR Compact Tree List */}
            <div
              data-testid="page0-orbit-stage-col"
              className={`lg:min-h-0 flex flex-col overflow-hidden transition-all duration-300 ${
                orbitViewMode === 'tree'
                  ? 'justify-start h-full'
                  : 'lg:col-span-7 justify-center'
              }`}
            >
              <OrbitRoadmapHub
                lang={lang}
                sessions={FIVE_SESSIONS}
                activeSessionId={activeSessionId}
                completedSessions={completedSessions}
                progressPct={page0ProgressPct}
                compactSplit={false}
                isAdmin={!!isAdmin}
                viewMode={orbitViewMode}
                onToggleViewMode={toggleOrbitViewMode}
                onSelectSession={(id) => handleOpenSession(id, false)}
                onOpenSession={(id) => handleOpenSession(id, false)}
                onToggleComplete={toggleSessionCompletion}
                widgetHidden={false}
                cohortHighlights={orbitCohortHighlights}
                onOpenModule={(moduleId) => handleTabClick(moduleId as typeof activeTab, undefined, true)}
                isReorderMode={!!isAdmin && isOrbitReorderMode}
                onToggleReorderMode={() => setIsOrbitReorderMode((prev) => !prev)}
                reorderSaveStatus={orbitReorderSaveStatus}
                onMoveSessionOrder={handleMoveSessionOrder}
                onStepSessionOrder={handleStepSessionOrder}
                onResetSessionOrder={handleResetSessionOrder}
              />
            </div>

            {/* Active Session Modules Selector */}
            <div
              data-testid="page0-orbit-detail-col"
              className={`lg:min-h-0 flex flex-col h-full overflow-hidden transition-all duration-300 ${
                orbitViewMode === 'tree' ? '' : 'lg:col-span-5'
              }`}
            >
              <div className="flex-1 min-h-0 flex flex-col justify-between gap-4 rounded-[12px] bg-[var(--cpai-bg)] border border-[var(--cpai-border)] p-5 overflow-hidden">
                <div className="shrink-0 space-y-1.5 pb-3 border-b border-[var(--cpai-border)]">
                  <div className="flex items-center justify-between gap-2 text-[13px]">
                    <span className="font-bold text-[var(--cpai-primary)]">
                      {lang === 'fa' ? `${activeSessionObj.numFa} · ${activeSessionObj.hoursFa}` : activeSessionObj.numFa}
                    </span>
                    <span className="font-medium text-[var(--cpai-muted)] tabular-nums whitespace-nowrap shrink-0">
                      {lang === 'fa'
                        ? `${activeSessionObj.modules.length.toLocaleString('fa-IR')} ماژول آموزشی`
                        : `${activeSessionObj.modules.length} Modules`}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-bold text-[var(--cpai-text)] leading-snug">
                    {lang === 'fa' ? activeSessionObj.titleFa : activeSessionObj.titleEn}
                  </h3>
                  <p className="text-[14px] text-[var(--cpai-muted)] leading-relaxed">
                    {activeSessionObj.metaphorFa}
                  </p>
                </div>

                {/* Clickable Full-Detail Module Cards */}
                <div className="lg:flex-1 lg:min-h-0 lg:overflow-y-auto space-y-2 pe-1">
                    {activeSessionObj.modules.map((item) => {
                      const isSelected = hasLaunchedLesson && activeTab === item.id;
                      const isDone = isModuleCompleted(item.id, activeSessionObj.id);
                      const isCohortReviewed = !!selectedOrgCohort?.reviewedModules?.includes(item.id);
                      const isCohortNext = !!selectedOrgCohort?.nextModules?.includes(item.id);
                      const modExTotal = getTotalModuleExercisesCount(item.id);
                      const modExDone = getCompletedExercisesCountForModule(item.id, moduleExDoneMap);
                      const modAllExDone = modExTotal > 0 && modExDone === modExTotal;

                      return (
                        <div key={item.id} className="flex items-stretch gap-2 min-w-0">
                          <button
                            type="button"
                            data-testid={`orbit-entry-module-${item.id}`}
                            onClick={(e) => handleTabClick(item.id, e, true)}
                            className={`flex-1 min-w-0 group rounded-[12px] px-3.5 py-2.5 text-right border transition-colors cursor-pointer flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cpai-focus)] ${
                              isSelected
                                ? 'bg-[var(--cpai-primary)] text-white border-[var(--cpai-primary)]'
                                : isCohortNext
                                  ? 'bg-[var(--cpai-warning-bg)] border-[var(--cpai-warning-border)] text-[var(--cpai-text)]'
                                  : isDone || isCohortReviewed
                                    ? 'bg-[var(--cpai-success-bg)] border-[var(--cpai-success-border)] text-[var(--cpai-text)]'
                                    : 'bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] border-[var(--cpai-border)] text-[var(--cpai-text)]'
                            }`}
                          >
                            <span
                              dir="ltr"
                              className={`px-2 py-0.5 rounded-md font-mono text-[13px] font-bold tabular-nums shrink-0 whitespace-nowrap ${
                                isSelected
                                  ? 'bg-white/20 text-white'
                                  : isCohortNext
                                    ? 'bg-amber-500/20 text-[var(--cpai-warning-text)]'
                                    : isDone || isCohortReviewed
                                      ? 'bg-emerald-500/15 text-[var(--cpai-success-text)]'
                                      : 'bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary)] group-hover:bg-[var(--cpai-primary)] group-hover:text-white transition-colors'
                              }`}
                            >
                              {item.num}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 min-w-0">
                                <span className="text-[14px] font-bold leading-snug whitespace-normal break-words">
                                  {lang === 'fa' ? item.titleFa : item.titleEn}
                                </span>
                                {isCohortNext && !isSelected && (
                                  <span
                                    data-testid="module-cohort-today-badge"
                                    className="px-2 py-0.5 rounded-md bg-[var(--cpai-warning-bg)] border border-[var(--cpai-warning-border)] text-[var(--cpai-warning-text)] text-[13px] font-semibold shrink-0 whitespace-nowrap"
                                  >
                                    {orbitCohortHighlights?.isClassDayToday ? 'امروز' : 'هفته جاری'}
                                  </span>
                                )}
                                {!isCohortNext && isCohortReviewed && !isSelected && (
                                  <span
                                    data-testid="module-cohort-reviewed-badge"
                                    data-locked-reviewed={!isAdmin ? 'true' : 'false'}
                                    className="px-2 py-0.5 rounded-md bg-[var(--cpai-success-bg)] border border-[var(--cpai-success-border)] text-[var(--cpai-success-text)] text-[13px] font-semibold shrink-0 whitespace-nowrap inline-flex items-center gap-1"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>{lang === 'fa' ? 'مرور' : 'Done'}</span>
                                  </span>
                                )}
                              </div>
                              <div
                                className={`text-[13px] leading-snug whitespace-normal break-words mt-0.5 ${
                                  isSelected ? 'text-white/85' : 'text-[var(--cpai-muted)]'
                                }`}
                              >
                                {lang === 'fa' ? item.subFa : item.subEn}
                              </div>
                            </div>
                          {isDone ? (
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                isSelected ? 'text-white' : 'text-[var(--cpai-success-text)]'
                              }`}
                            />
                          ) : (
                            <ArrowLeft
                              className={`w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5 ${
                                isSelected ? 'text-white' : 'text-[var(--cpai-muted)] group-hover:text-[var(--cpai-primary)]'
                              }`}
                            />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => openModuleExercise(item.id)}
                          data-testid={`mod-ex-btn-${item.id}`}
                          className={`px-3 rounded-[12px] border text-[13px] font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors whitespace-nowrap ${
                            modAllExDone
                              ? 'bg-[var(--cpai-success-bg)] border-[var(--cpai-success-border)] text-[var(--cpai-success-text)]'
                              : 'bg-[var(--cpai-surface)] border-[var(--cpai-border)] text-[var(--cpai-primary)] hover:border-[var(--cpai-primary)]'
                          }`}
                          title={lang === 'fa' ? `تمرین عملی ماژول ${item.num}` : `Lab for ${item.num}`}
                        >
                          <FlaskConical className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{lang === 'fa' ? 'تمرین' : 'Lab'}</span>
                          {modAllExDone && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  data-testid="orbit-entry-start-session-btn"
                  onClick={(e) => handleTabClick(activeSessionObj.modules[0].id, e, true)}
                  className="shrink-0 w-full py-2.5 px-4 rounded-[12px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white text-[14px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white shrink-0" />
                  <span>
                    {lang === 'fa'
                      ? `شروع آموزش ${activeSessionObj.numFa} با نمای ۱۰۰٪`
                      : `Start ${activeSessionObj.numFa} at 100% View`}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
      <div
        data-testid="page0-split-cockpit"
        className={
          isSplitCockpit
            ? isOrbitPaneCollapsed
              ? 'flex-1 min-h-0 h-full grid grid-cols-1 gap-6 items-stretch overflow-hidden'
              : `flex-1 min-h-0 h-full grid grid-cols-1 gap-6 items-stretch overflow-hidden transition-all duration-300 ${
                  orbitViewMode === 'tree'
                    ? 'lg:grid-cols-[minmax(300px,350px)_1fr]'
                    : 'xl:grid-cols-[minmax(580px,45%)_1fr]'
                }`
            : 'space-y-6'
        }
      >
        {/* PANE 1 (Start / Right in RTL): Single-Card Persistent Tree Sidebar or Orbit/List Nav */}
        {(!isSplitCockpit || !isOrbitPaneCollapsed) && (
        <div
          ref={navPillsRef}
          data-testid="page0-orbit-pane"
          className={
            isSplitCockpit && orbitViewMode === 'tree'
              ? 'hidden lg:flex lg:flex-col p-5 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] lg:h-full min-h-0 overflow-hidden'
              : `p-5 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] space-y-3 ${
                  isSplitCockpit ? 'h-full min-h-0 overflow-y-auto flex flex-col' : ''
                }`
          }
        >
          {isSplitCockpit && orbitViewMode === 'tree' ? (
            <OrbitRoadmapHub
              lang={lang}
              sessions={FIVE_SESSIONS}
              activeSessionId={activeSessionId}
              activeModuleId={activeTab}
              paneViewMode={paneViewMode}
              completedSessions={completedSessions}
              progressPct={page0ProgressPct}
              compactSplit={isSplitCockpit}
              isAdmin={!!isAdmin}
              viewMode={orbitViewMode}
              onToggleViewMode={toggleOrbitViewMode}
              onSelectSession={(id) => handleOpenSession(id, false)}
              onOpenSession={(id) => handleOpenSession(id, true)}
              onToggleComplete={toggleSessionCompletion}
              isModuleDone={(modId, sessId) => isModuleCompleted(modId, sessId)}
              activeModuleSteps={activeStepsBridge}
              onCollapseSidebar={() => {
                playTactileSound('switch');
                setIsOrbitPaneCollapsed(true);
              }}
              widgetHidden={isOrbitWidgetHidden}
              onRestoreWidget={() => setIsOrbitWidgetHidden(false)}
              cohortHighlights={orbitCohortHighlights}
              onOpenModule={(moduleId) => handleTabClick(moduleId as typeof activeTab, undefined, true)}
              onOpenModuleExercise={(moduleId) => openModuleExercise(moduleId as typeof activeTab)}
              isReorderMode={!!isAdmin && isOrbitReorderMode}
              onToggleReorderMode={() => setIsOrbitReorderMode((prev) => !prev)}
              reorderSaveStatus={orbitReorderSaveStatus}
              onMoveSessionOrder={handleMoveSessionOrder}
              onStepSessionOrder={handleStepSessionOrder}
              onResetSessionOrder={handleResetSessionOrder}
            />
          ) : (
            <>
              {/* Top Control Bar (Map Controls Only) */}
              <div dir="rtl" className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--cpai-border)]">
                <h2 className="text-[16px] font-bold text-[var(--cpai-text)]">
                  {lang === 'fa'
                    ? 'نقشه راه دوره و کارگاه NotebookLM'
                    : 'Course Roadmap & NotebookLM'}
                </h2>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={(e) => handleTabClick('s1_ws_intro', e, false)}
                    className={`px-3 py-1.5 rounded-[10px] border text-[13px] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                      activeTab === 's1_ws_intro'
                        ? 'bg-[var(--cpai-primary-soft)] border-[var(--cpai-primary)] text-[var(--cpai-primary-strong)]'
                        : 'bg-[var(--cpai-surface)] border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)]'
                    }`}
                  >
                    <span>{lang === 'fa' ? 'دموی ۱۵ دقیقه‌ای' : '15m Demo'}</span>
                  </button>

                  {!isSplitCockpit && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsSandboxOpen(true);
                        setTimeout(() => {
                          document.getElementById('prompt-sandbox')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }, 60);
                      }}
                      className="px-3 py-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[13px] text-[var(--cpai-text)] font-medium flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                    >
                      <Terminal className="w-4 h-4 text-[var(--cpai-primary)]" />
                      <span>{lang === 'fa' ? 'سندباکس پرامپت' : 'Sandbox'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      if (activeTab === 'all') {
                        setActiveTab('s1_ws_intro');
                        setIsOrbitHubView(true);
                        setIsOrbitPaneCollapsed(true);
                      } else {
                        handleTabClick('all', e, false);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-[10px] border text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'all'
                        ? 'bg-[var(--cpai-primary)] text-white border-[var(--cpai-primary)]'
                        : 'bg-[var(--cpai-surface)] border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)]'
                    }`}
                  >
                    {activeTab === 'all'
                      ? lang === 'fa' ? '✓ بازگشت به مدار ۱۰۰٪' : '✓ Back to Orbit Hub'
                      : lang === 'fa' ? 'نمایش یکجای تمام جلسه‌ها' : 'Show All Sessions'}
                  </button>

                  {isSplitCockpit && (
                    <button
                      type="button"
                      onClick={() => {
                        playTactileSound('switch');
                        setIsOrbitPaneCollapsed(true);
                      }}
                      data-testid="collapse-orbit-pane-btn"
                      title={lang === 'fa' ? 'مخفی کردن مدار دایره‌ای و تمام‌عرض کردن بخش تدریس' : 'Collapse circular map for full-width teaching'}
                      className="px-3 py-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[13px] font-semibold text-[var(--cpai-primary)] flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                    >
                      <PanelRightClose className="w-4 h-4 shrink-0" />
                      <span>{lang === 'fa' ? 'تمام‌عرض کردن درس' : 'Full Width'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 5-Session Circular Orbit + Clean Module Stepper */}
              {renderCurriculumNav()}
            </>
          )}
        </div>
        )}

        {/* PANE 2 (End / Left in RTL): Transparent Stage Container (Removes Nested Frame) */}
        <FocusedStepDisplayModeProvider
          mode={isSplitCockpit && orbitViewMode === 'tree' ? 'topbar' : 'sidebar'}
          hideModuleHeader={isSplitCockpit}
          readingMode={readingMode}
          onChangeReadingMode={setReadingMode}
          onSyncActiveModule={setActiveStepsBridge}
        >
        <div
          data-testid="page0-content-pane"
          className={
            isSplitCockpit
              ? 'h-full min-h-0 flex flex-col gap-4 overflow-hidden'
              : 'space-y-6'
          }
        >
          {/* Single Clean Lesson Bar: Breadcrumb Path + Single Title + Step Dots + Header Controls */}
          {isSplitCockpit && currentModuleMeta && (
            <div
              data-testid="page0-pane-header"
              data-spotlight-ignore="true"
              className="relative shrink-0 z-30 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] px-4 sm:px-5 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
            >
              <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                {/* Mobile / Collapsed Drawer Trigger ("فهرست") or Orbit Toggle */}
                {orbitViewMode === 'tree' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        playTactileSound('switch');
                        setIsSpotlightPickMode(false);
                        setIsTreeDrawerOpen(true);
                      }}
                      data-testid="mobile-tree-drawer-open-btn"
                      className="lg:hidden px-3.5 py-1.5 rounded-[10px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      title={lang === 'fa' ? 'باز کردن فهرست سه‌سطحی دوره و گام‌ها' : 'Open course & steps tree'}
                    >
                      <ListTree className="w-4 h-4 shrink-0" />
                      <span>{lang === 'fa' ? 'فهرست' : 'Index'}</span>
                    </button>
                    {isOrbitPaneCollapsed && (
                      <button
                        type="button"
                        onClick={() => {
                          playTactileSound('switch');
                          setIsSpotlightPickMode(false);
                          setIsOrbitPaneCollapsed(false);
                        }}
                        data-testid="restore-orbit-pane-btn"
                        className="hidden lg:inline-flex px-3.5 py-1.5 rounded-[10px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white text-[13px] font-semibold items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        title={lang === 'fa' ? 'نمایش سایدبار درختی جلسات و گام‌ها' : 'Show course tree sidebar'}
                      >
                        <ListTree className="w-4 h-4 shrink-0" />
                        <span>{lang === 'fa' ? 'فهرست' : 'Index'}</span>
                      </button>
                    )}
                  </>
                ) : (
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        playTactileSound('switch');
                        dismissOrbitNavHint();
                        setIsSpotlightPickMode(false);
                        setIsOrbitHubView(true);
                      }}
                      data-testid="restore-orbit-pane-btn"
                      className="group px-3.5 py-1.5 rounded-[10px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                      title={
                        lang === 'fa'
                          ? 'باز کردن مدار دایره‌ای برای رفتن به جلسات و ماژول‌های بعدی'
                          : 'Open circular orbit roadmap to switch sessions & modules'
                      }
                    >
                      <Compass className="w-4 h-4 shrink-0" />
                      <span>{lang === 'fa' ? 'مدار' : 'Orbit'}</span>
                      <span
                        aria-hidden="true"
                        className="hidden sm:inline w-px h-3.5 bg-white/25"
                      />
                      <span className="hidden sm:inline text-[13px] font-medium text-white/90 group-hover:text-white">
                        {lang === 'fa' ? 'تغییر ماژول' : 'Modules'}
                      </span>
                    </button>

                    {/* Smart First-Entry Callout Hint Pointing to the Orbit Button */}
                    {showOrbitNavHint && !isPresentationMode && (
                      <div
                        data-testid="orbit-nav-hint"
                        dir={lang === 'fa' ? 'rtl' : 'ltr'}
                        className="absolute top-full start-0 mt-2.5 z-40 w-80 rounded-[12px] bg-[var(--cpai-surface)] text-[var(--cpai-text)] border border-[var(--cpai-primary)] shadow-lg p-4 space-y-2.5 animate-fadeIn"
                      >
                        <div className="space-y-1 text-right">
                          <div className="text-[14px] font-bold text-[var(--cpai-primary)]">
                            {lang === 'fa' ? 'راهنمای رفتن به ماژول‌های بعدی' : 'Switch Modules Anytime'}
                          </div>
                          <p className="text-[13.5px] text-[var(--cpai-muted)] leading-relaxed">
                            {lang === 'fa'
                              ? 'برای انتخاب جلسه یا ماژول بعدی، هر زمان خواستید روی دکمه «مدار» در همین گوشه کلیک کنید.'
                              : 'Click the Orbit button in this corner anytime to jump to other sessions and modules.'}
                          </p>
                        </div>
                        <div className="flex items-center justify-end pt-1">
                          <button
                            type="button"
                            data-testid="dismiss-orbit-hint-btn"
                            onClick={dismissOrbitNavHint}
                            className="px-3 py-1.5 rounded-[10px] bg-[var(--cpai-primary)] text-white text-[13px] font-semibold transition-colors cursor-pointer"
                          >
                            {lang === 'fa' ? 'متوجه شدم' : 'Got it'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[13px] text-[var(--cpai-muted)] leading-snug">
                    <span className="font-semibold text-[var(--cpai-primary)]">
                      {lang === 'fa' ? 'ماژول' : 'Module'}{' '}
                      <bdi dir="ltr" className="font-mono">
                        {currentModuleMeta.num}
                      </bdi>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lang === 'fa'
                        ? `${activeSessionObj.numFa}: ${activeSessionObj.titleFa}`
                        : `${activeSessionObj.numFa}: ${activeSessionObj.titleEn}`}
                    </span>
                    {currentModuleDurationLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{currentModuleDurationLabel}</span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    {!isPresentationMode && (
                      <h1 className="text-[20px] sm:text-[22px] font-bold text-[var(--cpai-text)] leading-snug whitespace-normal break-words">
                        {lang === 'fa' ? currentModuleMeta.titleFa : currentModuleMeta.titleEn}
                      </h1>
                    )}

                    {/* Step Progress Dots beside Lesson Title (Tooltip on Hover/Focus) */}
                    {activeStepsBridge &&
                      activeStepsBridge.isStepListVisible !== false &&
                      activeStepsBridge.steps.length > 1 && (
                        <nav
                          aria-label={lang === 'fa' ? 'پیشرفت گام‌های درس' : 'Step progress'}
                          data-testid="header-step-dots"
                          className="inline-flex items-center gap-1 shrink-0"
                        >
                          {activeStepsBridge.steps.map((step, sIdx) => {
                            const isStepActive = sIdx === activeStepsBridge.activeStepIndex;
                            const isStepVisited = activeStepsBridge.visitedStepIndices.has(sIdx);
                            return (
                              <button
                                key={step.id}
                                type="button"
                                onClick={() => activeStepsBridge.onSelectStep(sIdx)}
                                title={step.title}
                                aria-label={`${formatStepNumber(sIdx + 1, lang)}. ${step.title}`}
                                aria-current={isStepActive ? 'step' : undefined}
                                data-testid={`header-step-dot-${sIdx + 1}`}
                                className="group relative p-1 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cpai-focus)]"
                              >
                                <span
                                  className={`block rounded-full transition-all duration-200 ${
                                    isStepActive
                                      ? 'w-5 h-2.5 bg-[var(--cpai-primary)]'
                                      : isStepVisited
                                      ? 'w-2.5 h-2.5 bg-[var(--cpai-primary)]/50 group-hover:bg-[var(--cpai-primary)]'
                                      : 'w-2.5 h-2.5 bg-[var(--cpai-border)] group-hover:bg-[var(--cpai-muted)]'
                                  }`}
                                />
                                <span
                                  role="tooltip"
                                  className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute top-full mt-1.5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-50 px-2.5 py-1 rounded-lg bg-[var(--cpai-text)] text-[var(--cpai-bg)] text-[13px] font-medium whitespace-nowrap shadow-md"
                                >
                                  {step.title}
                                </span>
                              </button>
                            );
                          })}
                        </nav>
                      )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                {activeTab && (
                  <div
                    role="tablist"
                    aria-label={lang === 'fa' ? 'درس یا تمرین ماژول' : 'Lesson or Exercise'}
                    className="inline-flex items-center p-1 rounded-[10px] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={paneViewMode === 'lesson'}
                      data-testid="pane2-lesson-tab"
                      onClick={() => {
                        playTactileSound('switch');
                        setPaneViewMode('lesson');
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                        paneViewMode === 'lesson'
                          ? 'bg-[var(--cpai-surface)] text-[var(--cpai-primary)] shadow-2xs'
                          : 'text-[var(--cpai-muted)] hover:text-[var(--cpai-text)]'
                      }`}
                    >
                      <BookOpen className="w-4 h-4 shrink-0" />
                      <span>{lang === 'fa' ? 'درس' : 'Lesson'}</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={paneViewMode === 'exercise'}
                      data-testid="pane2-exercise-tab"
                      onClick={() => openModuleExercise(currentModuleMeta.id)}
                      className={`px-2.5 py-1 rounded-lg text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                        paneViewMode === 'exercise'
                          ? 'bg-[var(--cpai-primary)] text-white'
                          : 'text-[var(--cpai-primary)] hover:bg-[var(--cpai-surface)]/70'
                      }`}
                    >
                      <ClipboardCheck className="w-4 h-4 shrink-0" />
                      <span>{lang === 'fa' ? 'تمرین' : 'Lab'}</span>
                      <span
                        dir="ltr"
                        className={`text-[13px] font-mono px-1.5 rounded tabular-nums ${
                          paneViewMode === 'exercise'
                            ? 'bg-white/20 text-white'
                            : 'bg-[var(--cpai-primary-soft)] text-[var(--cpai-primary-strong)]'
                        }`}
                      >
                        {getCompletedExercisesCountForModule(currentModuleMeta.id, moduleExDoneMap)}/
                        {getTotalModuleExercisesCount(currentModuleMeta.id)}
                      </span>
                    </button>
                  </div>
                )}

                {!isPresentationMode && (() => {
                  const lockedByCohort = isModuleLockedByCohort(currentModuleMeta.id);
                  return (
                    <button
                      type="button"
                      disabled={lockedByCohort}
                      onClick={() => toggleModuleCompletion(currentModuleMeta.id, currentModuleMeta.sessionId)}
                      data-testid="toggle-module-complete-btn"
                      data-locked-by-cohort={lockedByCohort ? 'true' : 'false'}
                      className={`px-3 py-1.5 rounded-[10px] border text-[13px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                        lockedByCohort
                          ? 'bg-[var(--cpai-success-bg)] border-[var(--cpai-success-border)] text-[var(--cpai-success-text)] cursor-not-allowed'
                          : currentModuleDone
                            ? 'bg-[var(--cpai-primary)] border-[var(--cpai-primary)] text-white cursor-pointer'
                            : 'bg-[var(--cpai-surface)] border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)] cursor-pointer'
                      }`}
                      title={
                        lockedByCohort
                          ? lang === 'fa'
                            ? 'این ماژول توسط مدرس به عنوان طی‌شده ثبت شده و تیک آن قابل برداشتن نیست؛ هر زمان می‌توانید محتوای آن را مرور کنید.'
                            : 'Marked completed by instructor (locked). You can review this module anytime.'
                          : lang === 'fa'
                            ? 'ثبت پیشرفت این ماژول'
                            : 'Mark module complete'
                      }
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      {lockedByCohort && <Lock className="w-3.5 h-3.5 shrink-0 opacity-90" />}
                      <span>
                        {lockedByCohort
                          ? lang === 'fa'
                            ? 'طی شده'
                            : 'Done (Verified)'
                          : currentModuleDone
                            ? lang === 'fa'
                              ? 'تکمیل شد'
                              : 'Done'
                            : lang === 'fa'
                              ? 'ثبت تکمیل'
                              : 'Done'}
                      </span>
                    </button>
                  );
                })()}

                {/* Single Header Trigger for Radial AI Tools Menu */}
                {currentModuleTools.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      playTactileSound('switch');
                      setIsAiToolsModalOpen(true);
                    }}
                    data-testid="ai-tools-radial-trigger"
                    className="px-3 py-1.5 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)] text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    title={lang === 'fa' ? 'منوی ابزارهای هوش مصنوعی این ماژول' : 'Open module AI tools menu'}
                  >
                    <Sparkles className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
                    <span>{lang === 'fa' ? 'ابزارهای هوش مصنوعی' : 'AI Tools'}</span>
                  </button>
                )}

                {/* Reading Mode Switcher (کل ماژول / تک‌گام) Next to Spotlight Focus */}
                {activeStepsBridge &&
                  activeStepsBridge.supportsReadingMode &&
                  activeStepsBridge.steps.length > 1 && (
                    <div
                      role="group"
                      aria-label={lang === 'fa' ? 'نحوه نمایش گام‌ها' : 'Step reading mode'}
                      className="inline-flex items-center p-1 rounded-[10px] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => setReadingMode('continuous')}
                        data-testid="module-mode-continuous"
                        title={lang === 'fa' ? 'مرور پیوسته تمام گام‌های ماژول با اسکرول' : 'Continuous scroll across all steps'}
                        className={`px-2.5 py-1 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          readingMode === 'continuous'
                            ? 'bg-[var(--cpai-surface)] text-[var(--cpai-primary)] shadow-2xs border border-[var(--cpai-border)]'
                            : 'text-[var(--cpai-muted)] hover:text-[var(--cpai-text)]'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5 shrink-0" />
                        <span>{lang === 'fa' ? 'کل ماژول' : 'All Steps'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setReadingMode('single')}
                        data-testid="module-mode-single"
                        title={lang === 'fa' ? 'تمرکز تک‌گام' : 'Single step focus'}
                        className={`px-2.5 py-1 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          readingMode === 'single'
                            ? 'bg-[var(--cpai-surface)] text-[var(--cpai-primary)] shadow-2xs border border-[var(--cpai-border)]'
                            : 'text-[var(--cpai-muted)] hover:text-[var(--cpai-text)]'
                        }`}
                      >
                        <Columns2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{lang === 'fa' ? 'تک‌گام' : 'Step Focus'}</span>
                      </button>
                    </div>
                  )}

                <button
                  type="button"
                  onClick={() => {
                    playTactileSound('switch');
                    setIsSpotlightPickMode((prev) => !prev);
                  }}
                  data-testid="spotlight-zoom-toggle"
                  className={`px-3 py-1.5 rounded-[10px] border text-[13px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    isSpotlightPickMode
                      ? 'bg-[var(--cpai-primary)] border-[var(--cpai-primary)] text-white'
                      : 'bg-[var(--cpai-surface)] border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)]'
                  }`}
                  title={
                    lang === 'fa'
                      ? 'بزرگ‌نمایی و مجزاسازی هر بخش از صفحه با مات‌کردن بقیه بخش‌ها (یا Alt + کلیک روی هر کارت)'
                      : 'Spotlight & zoom any section while blurring the rest (or Alt + Click any block)'
                  }
                >
                  <ScanSearch className="w-4 h-4 shrink-0" />
                  <span>
                    {isSpotlightPickMode
                      ? lang === 'fa'
                        ? 'انتخاب بخش...'
                        : 'Picking...'
                      : lang === 'fa'
                        ? 'فوکوس'
                        : 'Spotlight'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Independently Scrollable Module Reading Body */}
          <div
            ref={contentPaneRef}
            data-testid="page0-content-scroll"
            className={
              isSplitCockpit
                ? `flex-1 min-h-0 overflow-y-auto scroll-smooth space-y-6 ${
                    activeTab !== null ? 'cpai-split-stage' : ''
                  }`
                : 'space-y-6'
            }
          >

          {/* Empty State / Prompt to Pick a Module */}
          {activeTab === null && (
        <div className="p-8 sm:p-10 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131c24] text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#1f5163]/10 text-[#1f5163] dark:text-[#6fb3c6] flex items-center justify-center mx-auto">
            <Layers className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 max-w-lg mx-auto">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {lang === 'fa' ? activeSessionObj.titleFa : activeSessionObj.titleEn}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {lang === 'fa'
                ? 'یکی از ماژول‌های این جلسه را از فهرست بالا انتخاب کنید تا محتوای متمرکز آن باز شود.'
                : 'Select one of the modules above to open its focused content.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={(e) => handleTabClick(activeSessionObj.modules[0].id, e, true)}
              className="px-4 py-2 rounded-xl bg-[#1f5163] hover:bg-[#163c4a] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
            >
              {lang === 'fa'
                ? `شروع (${activeSessionObj.modules[0].titleFa})`
                : `Start ${activeSessionObj.modules[0].titleEn}`}
            </button>
            <button
              type="button"
              onClick={(e) => handleTabClick('all', e, true)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
            >
              {lang === 'fa' ? 'نمایش یکجای تمام جلسه‌ها' : 'Show All Sessions'}
            </button>
          </div>
        </div>
      )}

      {/* MODULE PRACTICAL EXERCISES TAB VIEW OR MODULE LESSON CONTENT */}
      {isSplitCockpit && paneViewMode === 'exercise' && currentModuleMeta && (() => {
        const activeExerciseDeck = getModuleExerciseDeck(currentModuleMeta.id, {
          trackId: industryTrack,
          disciplineId: effectiveDiscipline,
          roleId
        });
        if (!activeExerciseDeck) return null;
        const activeRoleMeta = getRoleDisplayMeta(roleId, industryTrack);
        return (
          <ModuleExercisesView
            lang={lang}
            deck={activeExerciseDeck}
            completedMap={moduleExDoneMap}
            checksMap={moduleExChecksMap}
            notesMap={moduleExNotesMap}
            onToggleComplete={toggleModuleExDone}
            onToggleCheck={toggleModuleExCheck}
            onChangeNote={updateModuleExNote}
            onLoadToSandbox={(promptText) => loadPromptToSandbox(promptText)}
            copyToClipboard={copyToClipboard}
            copiedId={copiedId}
            onSwitchToLesson={() => setPaneViewMode('lesson')}
            activeDisciplineLabel={discMeta.shortTitleFa}
            activeRoleLabel={activeRoleMeta.shortFa}
            onNextModuleExercises={
              currentModuleIdx >= 0 && currentModuleIdx < MODULE_NAV_ITEMS.length - 1
                ? () => openModuleExercise(MODULE_NAV_ITEMS[currentModuleIdx + 1].id)
                : undefined
            }
            nextModuleLabelFa={
              currentModuleIdx >= 0 && currentModuleIdx < MODULE_NAV_ITEMS.length - 1
                ? `${MODULE_NAV_ITEMS[currentModuleIdx + 1].num} · ${MODULE_NAV_ITEMS[currentModuleIdx + 1].titleFa}`
                : undefined
            }
          />
        );
      })() || (
        <>
          {FIVE_SESSIONS.map((sess) => (
            <React.Fragment key={sess.id}>
              {sess.id === 's1' && (
                <>
                  {(activeTab === 'all' || activeTab === 's1_ws_intro') && (
                    <Session1WsIntroModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      activeTrackMetaphor={activeTrackMetaphor}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 's1_office_evm') && (
                    <Session1MicrosoftOfficeModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 's1_drive_archive') && (
                    <Session1DriveArchiveModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      activeTrackMetaphor={activeTrackMetaphor}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 's1_sheets_forms') && (
                    <Session1SheetsFormsModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      cleanCsvContent={workspaceAdaptation.cleanCsvContent}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 's1_calendar_docs') && (
                    <Session1CalendarDocsModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 's1_apps_script') && (
                    <Session1AppsScriptModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 's1_colab_ml') && (
                    <Session1ColabRegressionModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                </>
              )}

              {sess.id === 's_dcc' && (
                <>
                  {(activeTab === 'all' || activeTab === 's2_markdown_mermaid') && (
                    <Session2MarkdownMermaidModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      readmeMd={workspaceAdaptation.readmeMd}
                      downloadTextFile={downloadTextFile}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 's2_git_dcc') && (
                    <Session2GitDccModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      activeTrackMetaphor={activeTrackMetaphor}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 's2_static_deploy') && (
                    <Session2StaticDeployModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 's2_github_ops') && (
                    <Session2GithubOpsModule
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      onLoadToSandbox={loadPromptToSandbox}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                </>
              )}

              {sess.id === 's2' && (
                <>
                  {(activeTab === 'all' || activeTab === 'prompt_definition') && (
                    <Session2PromptDefinitionModule
                      lang={lang}
                      loadPromptToSandbox={loadPromptToSandbox}
                      onGoToRcto={() => handleTabClick('prompting', undefined, true)}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 'prompting') && (
                    <Session2RctoPromptingModule
                      lang={lang}
                      activeRctoPillars={activeRctoPillars}
                      discMeta={discMeta}
                      disciplinePromptPair={disciplinePromptPair}
                      copiedId={copiedId}
                      copyToClipboard={copyToClipboard}
                      loadPromptToSandbox={loadPromptToSandbox}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 'tools') && (
                    <Session2AiToolsModule
                      lang={lang}
                      otherPlatforms={OTHER_LLM_PLATFORMS}
                      renderOtherLogo={renderOtherLlmLogo}
                      openCompanionWindow={openCompanionWindow}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 'prompts_library') && (
                    <Session2PromptLibraryModule
                      lang={lang}
                      promptLibrary={PROMPT_LIBRARY}
                      copiedId={copiedId}
                      copyToClipboard={copyToClipboard}
                      loadPromptToSandbox={loadPromptToSandbox}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 'advanced_features') && (
                    <Session2AdvancedFeaturesModule lang={lang} />
                  )}
                  {(activeTab === 'all' || activeTab === 'engineering_dashboards') && (
                    <Session2EngineeringDashboardsModule
                      lang={lang}
                      industryTrack={industryTrack}
                      trackDatasets={trackDatasets}
                      selectedDatasetId={selectedDatasetId}
                      onSelectDatasetId={setSelectedDatasetId}
                      downloadTextFile={downloadTextFile}
                      copyToClipboard={copyToClipboard}
                      loadPromptToSandbox={loadPromptToSandbox}
                      openCompanionWindow={openCompanionWindow}
                    />
                  )}
                </>
              )}

              {sess.id === 's_nlm' && (
                <>
                  {(activeTab === 'all' || activeTab === 'notebooklm') && (
                    <NotebookLmWorkshop
                      lang={lang}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      onLoadToSandbox={loadPromptToSandbox}
                      copyToClipboard={copyToClipboard}
                      copiedId={copiedId}
                      onOpenHrToolsWorkshop={() => handleTabClick('hr_interactive_tools', undefined, true)}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                      openCompanionWindow={openCompanionWindow}
                      isPresentationMode={isPresentationMode}
                      isSplitCockpit={isSplitCockpit}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 'hr_interactive_tools') && (
                    <HrArtifactsCanvasWorkshop
                      lang={lang}
                      onLoadToSandbox={loadPromptToSandbox}
                      copyToClipboard={copyToClipboard}
                      copiedId={copiedId}
                    />
                  )}
                </>
              )}

              {sess.id === 's3' && (
                <>
                  {(activeTab === 'all' || activeTab === 'contracts_and_gems') && (
                    <ContractsAndGemsModule
                      lang={lang}
                      industryTrack={industryTrack}
                      trackContracts={trackContracts}
                      selectedContractId={selectedContractId}
                      onSelectContractId={setSelectedContractId}
                      downloadTextFile={downloadTextFile}
                      copyToClipboard={copyToClipboard}
                      copiedId={copiedId}
                      loadPromptToSandbox={loadPromptToSandbox}
                      openCompanionWindow={openCompanionWindow}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 'skills_lab') && (
                    <ObsidianBrainSkillsWorkshop
                      lang={lang}
                      copyToClipboard={copyToClipboard}
                      copiedId={copiedId}
                      onLoadToSandbox={loadPromptToSandbox}
                      mode="agent_skills"
                    />
                  )}
                </>
              )}

              {sess.id === 's4' && (
                <>
                  {(activeTab === 'all' || activeTab === 'mcp_lab') && (
                    <div className="space-y-4">
                      <div className="shrink-0 mx-3 mt-3 lg:mx-0 lg:mt-0 p-3.5 sm:p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                        <div className="space-y-1">
                          <b className="text-cyan-800 dark:text-cyan-300 block">
                            ☁️ آمادگی جلسه ۵ (اتصال مستقیم ابری — بدون نصب و بدون کامند پرومپت):
                          </b>
                          <p className="text-[#261a1d] dark:text-[#faedf3]">
                            ۱) داشتن حساب فعال در <code>claude.ai</code> (رایگان یا Pro) · ۲) آشنایی با مسیر <code>Settings → Connectors → Add custom connector</code> · ۳) کپی لینک سرور از «جعبه ابزار سرورهای ابری» و تست فوری با DeepWiki یا Canva.
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-cyan-600 text-white font-black text-[10px] shrink-0 self-start sm:self-center">
                          Remote Cloud MCP
                        </span>
                      </div>
                      <ObsidianBrainSkillsWorkshop
                        lang={lang}
                        copyToClipboard={copyToClipboard}
                        copiedId={copiedId}
                        onLoadToSandbox={loadPromptToSandbox}
                        mode="mcp_protocol"
                      />
                    </div>
                  )}
                  {(activeTab === 'all' || activeTab === 'connectors') && (
                    <ClaudeEnterpriseConnectors
                      lang={lang}
                      copyToClipboard={copyToClipboard}
                      copiedId={copiedId}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 'safety') && (
                    <SecurityGuardrailsModule lang={lang} />
                  )}
                  {(activeTab === 'all' || activeTab === 'obsidian_brain') && (
                    <ObsidianBrainSkillsWorkshop
                      lang={lang}
                      copyToClipboard={copyToClipboard}
                      copiedId={copiedId}
                      onLoadToSandbox={loadPromptToSandbox}
                      mode="obsidian_vault"
                    />
                  )}
                </>
              )}

              {sess.id === 's_db' && (activeTab === 'all' || activeTab === 's5_database_crud') && (
                <DatabaseCrudWorkshop
                  industryTrack={industryTrack}
                  onLoadToSandbox={loadPromptToSandbox}
                  copyToClipboard={copyToClipboard}
                  copiedId={copiedId}
                />
              )}

              {sess.id === 's5' && (
                <>
                  {(activeTab === 'all' || activeTab === 's5_orchestration') && (
                    <Session5OrchestrationModule
                      lang={lang}
                      trackLabelFa={activeTrackMetaphor.trackLabelFa}
                      orchestrationPrompt={workspaceAdaptation.masterOrchestrationPrompt}
                      copyToClipboard={copyToClipboard}
                      copiedId={copiedId}
                      onLoadToSandbox={loadPromptToSandbox}
                      industryTrack={industryTrack}
                      disciplineId={effectiveDiscipline}
                      roleId={roleId}
                      onOpenDisciplineModal={onOpenDisciplineModal}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 'masterclass') && (
                    <Page0EngineeringMasterclass
                      lang={lang}
                      onLoadToSandbox={loadPromptToSandbox}
                      copyToClipboard={copyToClipboard}
                      copiedId={copiedId}
                    />
                  )}
                  {(activeTab === 'all' || activeTab === 's5_vibecoding') && (
                    <Session5VibeCodingModule lang={lang} />
                  )}
                </>
              )}
            </React.Fragment>
          ))}
        </>
      )}

      {/* Prominent Footer Call to Action: Proceed to Page 1 (Hidden when CPMAI Methodology is hidden) */}
      {!hideMethodologyCta && (!isSplitCockpit || activeSessionId === 's5') && (
        <div
          data-cpai-stage-footer="true"
          className={
            isSplitCockpit
              ? 'shrink-0 px-5 py-3.5 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[var(--cpai-shadow)]'
              : 'p-5 sm:p-6 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[var(--cpai-shadow)]'
          }
        >
          <div className="space-y-1 text-center sm:text-right min-w-0">
            <span className="text-[13px] font-semibold text-[var(--cpai-primary)] block">
              {lang === 'fa' ? 'پایان پیش‌نیاز · ورود به متدولوژی استاندارد پروژه' : 'Prerequisite Complete · Enter Official CPMAI Standard'}
            </span>
            <h4 className="text-[15px] sm:text-[16px] font-bold text-[var(--cpai-text)] leading-snug whitespace-normal break-words">
              {lang === 'fa'
                ? 'ورود به فاز اول CPMAI: درک کسب‌وکار (صفحه ۱ از ۲۱)'
                : 'Proceed to CPMAI Phase I: Business Understanding (Page 1)'}
            </h4>
            {!isSplitCockpit && (
              <p className="text-[14px] text-[var(--cpai-muted)] leading-relaxed">
                {lang === 'fa'
                  ? 'اکنون که جعبه‌ابزار LLM را در اختیار دارید، تعریف نیازمندی‌ها، اهداف و داستان کاربر پروژه هوش مصنوعی را آغاز کنید.'
                  : 'Armed with the LLM toolkit, define business goals, constraints, and sprint user stories.'}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onGoToPage1}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-semibold rounded-[10px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white transition-colors shrink-0 cursor-pointer"
          >
            <span>{lang === 'fa' ? 'شروع فاز اول CPMAI (صفحه ۱)' : 'Start CPMAI Phase I (Page 1)'}</span>
            {lang === 'fa' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      )}
          </div>
        </div>
        </FocusedStepDisplayModeProvider>
      </div>
      )}

      {/* 40px Sticky Bottom Prompt Sandbox Bar (Click anywhere on bar to open drawer) */}
      {!isOrbitHubView && (!isPresentationMode || isSandboxOpen) && renderPromptSandbox(isSplitCockpit)}

      {/* Slide-Over 3-Level Tree Drawer (Mobile / Small Screens When Click "فهرست") */}
      {isSplitCockpit && isTreeDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'fa' ? 'فهرست جلسات، درس‌ها و گام‌ها' : 'Course index'}
          data-testid="mobile-tree-drawer"
          className="fixed inset-0 z-50 lg:hidden flex"
        >
          <div
            aria-hidden="true"
            onClick={() => setIsTreeDrawerOpen(false)}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
          />
          <div className="relative z-10 ms-0 me-auto w-[min(90vw,360px)] max-w-full h-full bg-[var(--cpai-surface)] border-e border-[var(--cpai-border)] p-4 flex flex-col shadow-xl overflow-hidden">
            <OrbitRoadmapHub
              lang={lang}
              sessions={FIVE_SESSIONS}
              activeSessionId={activeSessionId}
              activeModuleId={activeTab}
              paneViewMode={paneViewMode}
              completedSessions={completedSessions}
              progressPct={page0ProgressPct}
              compactSplit
              isAdmin={!!isAdmin}
              viewMode="tree"
              onToggleViewMode={() => {
                setIsTreeDrawerOpen(false);
                toggleOrbitViewMode();
              }}
              onSelectSession={(id) => handleOpenSession(id, false)}
              onOpenSession={(id) => handleOpenSession(id, true)}
              onToggleComplete={toggleSessionCompletion}
              isModuleDone={(modId, sessId) => isModuleCompleted(modId, sessId)}
              activeModuleSteps={activeStepsBridge}
              onSelectStep={(sIdx) => {
                activeStepsBridge?.onSelectStep(sIdx);
                setIsTreeDrawerOpen(false);
              }}
              onCollapseSidebar={() => setIsTreeDrawerOpen(false)}
              cohortHighlights={orbitCohortHighlights}
              onOpenModule={(moduleId) => {
                handleTabClick(moduleId as typeof activeTab, undefined, true);
                setIsTreeDrawerOpen(false);
              }}
              onOpenModuleExercise={(moduleId) => {
                openModuleExercise(moduleId as typeof activeTab);
                setIsTreeDrawerOpen(false);
              }}
              isReorderMode={!!isAdmin && isOrbitReorderMode}
              onToggleReorderMode={() => setIsOrbitReorderMode((prev) => !prev)}
              reorderSaveStatus={orbitReorderSaveStatus}
              onMoveSessionOrder={handleMoveSessionOrder}
              onStepSessionOrder={handleStepSessionOrder}
              onResetSessionOrder={handleResetSessionOrder}
            />
          </div>
        </div>
      )}

      {/* Frameless Hollow Floating Orbital Dial (All Major AI Tools & Google Workspace Apps) */}
      <AiToolsRadialModal
        isOpen={isAiToolsModalOpen}
        onClose={() => setIsAiToolsModalOpen(false)}
        lang={lang}
        tools={currentModuleTools}
        moduleKey={currentModuleMeta?.num}
        moduleTitle={currentModuleMeta ? (lang === 'fa' ? currentModuleMeta.titleFa : currentModuleMeta.titleEn) : undefined}
      />

      {/* Interactive In-Place Section Spotlight Zoom (Isolate & Magnify Any Block While Blurring the Rest) */}
      <SectionSpotlightZoom
        containerRef={contentPaneRef}
        isPickMode={isSpotlightPickMode}
        onPickModeChange={setIsSpotlightPickMode}
        lang={lang}
      />

      {!isPresentationMode && !isOrbitHubView && !isOrbitWidgetHidden && (!isSplitCockpit || isOrbitPaneCollapsed) && (
        <FloatingOrbitWidget
          lang={lang}
          sessions={FIVE_SESSIONS}
          activeSessionId={activeSessionId}
          activeTab={activeTab}
          completedSessions={completedSessions}
          showModules={isWidgetModulesOpen}
          onToggleShowModules={setIsWidgetModulesOpen}
          isBigOrbitCollapsed={isOrbitPaneCollapsed}
          onRestoreBigOrbit={() => {
            playTactileSound('thock');
            if (orbitViewMode === 'tree') {
              setIsOrbitHubView(false);
              setIsOrbitPaneCollapsed(false);
            } else {
              setIsOrbitHubView(true);
              setIsOrbitPaneCollapsed(true);
            }
          }}
          onOpenSession={(id) => handleOpenSession(id, true)}
          onOpenModule={(modId) => {
            setPaneViewMode('lesson');
            handleTabClick(modId as typeof activeTab, undefined, true);
          }}
          onOpenModuleExercise={(modId) => openModuleExercise(modId as typeof activeTab)}
          activePaneMode={paneViewMode}
          onBackToMap={() => {
            playTactileSound('thock');
            if (orbitViewMode === 'tree') {
              setIsOrbitHubView(false);
              setIsOrbitPaneCollapsed(false);
            } else {
              setIsOrbitHubView(true);
              setIsOrbitPaneCollapsed(true);
            }
          }}
          onClose={() => setIsOrbitWidgetHidden(true)}
        />
      )}
    </div>
  );
};
