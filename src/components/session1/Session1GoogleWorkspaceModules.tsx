import React from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  FolderTree,
  Mail,
  Play,
  Presentation,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { Language } from '../../types/cpmai';
import { DisciplineId, EngineeringRoleId, IndustryTrackId } from '../../types/industryTrack';
import { FocusedModuleDeck, FocusedModuleDeckStep } from '../learning/FocusedModuleDeck';
import { CopyableCodeBox, CopyableCodeChip } from '../learning/RichTextAndCode';
import {
  DiagramWrapper,
  PipelineArchitectureDiagram,
  VisualTableComparisonDiagram
} from '../visuals/EngineeringVisualDiagrams';
import { getWorkspaceAdaptation } from '../../utils/workspaceContextAdaptation';
import { ActiveContextBanner, AiPromptActionCard } from './ActiveContextBanner';

interface TrackMetaphorSummary {
  trackLabelFa: string;
  driveFa: string;
  githubFa: string;
}

interface AdaptedSession1BaseProps {
  lang: Language;
  industryTrack?: IndustryTrackId;
  disciplineId?: DisciplineId;
  roleId?: EngineeringRoleId;
  onLoadToSandbox: (prompt: string) => void;
  onOpenDisciplineModal?: () => void;
}

interface Session1WsIntroModuleProps extends AdaptedSession1BaseProps {
  activeTrackMetaphor: TrackMetaphorSummary;
}

export const Session1WsIntroModule: React.FC<Session1WsIntroModuleProps> = ({
  lang,
  industryTrack = 'CIVIL_INFRA',
  disciplineId,
  roleId = 'technical_engineer',
  activeTrackMetaphor,
  onLoadToSandbox,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  const ctx = getWorkspaceAdaptation(industryTrack, disciplineId, roleId);

  const steps: FocusedModuleDeckStep[] = [
    {
      id: 's1-1-workspace-map',
      title: isFa
        ? 'نقشه ترکیب مایکروسافت آفیس و گوگل ورک‌اسپیس در جریان کار'
        : 'Microsoft Office + Google Workspace Tool Map',
      category: isFa ? 'دمو و معماری دوگانه' : 'Dual Architecture Overview',
      subtitle: isFa
        ? `${ctx.trackShortFa} · ${ctx.disciplineShortFa} · سطح ${ctx.roleShortFa} · ۳۰ دقیقه`
        : `${activeTrackMetaphor.trackLabelFa} · 30 min`,
      content: (
        <div className="space-y-5 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <p>
            در <strong className="font-semibold">{ctx.profile.orgUnitFa}</strong>، اکثر تیم‌ها بین فایل‌های دسکتاپ اکسل/Word و
            ابزارهای ابری پراکنده سرگردان‌اند. در فصل اول یاد می‌گیریم چگونه{' '}
            <strong className="font-semibold">قدرت دسکتاپ مایکروسافت (اکسل، VBA و اسکریپت پایتون)</strong> را با{' '}
            <strong className="font-semibold">زیست‌بوم یکپارچه گوگل ورک‌اسپیس</strong> ترکیب کنیم تا هم همکاران غیربرنامه‌نویس
            گزارش زنده بگیرند و هم هوش مصنوعی در جلسات بعدی داده تمیز تحویل بگیرد.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-sky-500/[0.06] border border-sky-500/30 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-sky-800 dark:text-sky-300">
                <FileSpreadsheet className="w-4 h-4 shrink-0" />
                <span>Excel + VBA + Python = اتوماسیون آفلاین</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                محاسبه شاخص‌ها (مثل <CopyableCodeChip value="EVM / CPI / SPI" /> برای {ctx.disciplineShortFa})، ساخت گزارش خودکار با
                ماکرو VBA در اکسل دسکتاپ و خروجی Word/PowerPoint با Python بدون نیاز به اینترنت.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-[#1f5163] dark:text-[#6fb3c6]">
                <FolderTree className="w-4 h-4 shrink-0" />
                <span>Drive = بایگانی ساختاریافته</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                آرشیو مشترک {ctx.profile.unitPluralFa} با تفکیک دسترسی{' '}
                <CopyableCodeChip value={ctx.isEveryday ? 'Shared Folder' : 'Shared Drives'} /> و بازیابی تاریخچه نسخه‌ها بدون فایل‌های{' '}
                <CopyableCodeChip value="Final_2.xlsx" />.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400">
                <Database className="w-4 h-4 shrink-0" />
                <span>Sheets + Forms = دیتابیس و درگاه ورودی</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                جمع‌آوری ورودی استاندارد از {ctx.profile.sourceANameFa} و {ctx.profile.sourceBNameFa} با{' '}
                <CopyableCodeChip value="Google Forms" /> و تجمیع زنده با <CopyableCodeChip value="IMPORTRANGE" /> و{' '}
                <CopyableCodeChip value="QUERY" />.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-purple-700 dark:text-purple-400">
                <Calendar className="w-4 h-4 shrink-0" />
                <span>Calendar / Gmail / Slides / Apps Script = محرک و پیگیری</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                لینک زنده نمودار به Slides برای «{ctx.roleTone.roleSlideAudienceFa}»، تقویم مشترک و اجرای خودکار{' '}
                <CopyableCodeChip value="Apps Script" /> برای {ctx.roleTone.roleScriptActionFa}.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-amber-500/10 border border-amber-500/30 space-y-1.5">
              <div className="font-bold text-amber-800 dark:text-amber-300">
                ممیزی زمان واقعی (قانون ۵ ساعت در هفته + بلوک‌های ۳۰ دقیقه‌ای)
              </div>
              <p className="text-[var(--cpai-text)] leading-relaxed">
                اگر روزانه چند بار زمان خود را صرف کپی‌پیست جدول‌های {ctx.profile.sourceANameFa} یا ارسال دستی صورت‌جلسه‌ها کنید، هفته‌ای
                بیش از <strong className="font-semibold">۵ ساعت</strong> تلف می‌شود. در این فصل کارهای تکراری را به ترکیب مایکروسافت/گوگل + AI می‌سپاریم.
              </p>
            </div>
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`طراحی نقشه ترکیب مایکروسافت و گوگل با AI برای ${ctx.disciplineShortFa}`}
            description={`از مدل زبانی بخواهید دقیقاً متناسب با مسئولیت «${ctx.roleShortFa}» در «${ctx.profile.orgUnitFa}» مشخص کند چه کارهایی با VBA/Python و چه کارهایی با Google Workspace انجام شود.`}
            prompt={ctx.aiPrompts.s1_1_map}
            badge="AI Architect"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway: `در «${ctx.disciplineShortFa}»، مایکروسافت آفیس (اکسل/VBA/پایتون) موتور قدرتمند دسکتاپ است و گوگل ورک‌اسپیس (Drive/Forms/Sheets/Apps Script) ستون فقرات همکاری زنده و خوراک‌رسانی به AI است.`
    },
    {
      id: 's1-1-end-to-end-demo',
      title: isFa ? 'چشم‌انداز خط تولید اتوماتیک کل دوره (جلسه ۱ تا ۶)' : 'End-to-End Course Pipeline Vision',
      category: isFa ? 'دموی ۱۵ دقیقه‌ای' : '15-Min Live Vision',
      subtitle: isFa
        ? `پروژه پیوسته جلسه ۱ (${ctx.roleShortFa}): ${ctx.profile.hubTitleFa}`
        : 'Continuous Session 1 Project Pipeline',
      content: (
        <div className="space-y-5 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <p>
            در این دوره، هیچ تمرین پراکنده‌ای نداریم. در پایان جلسه ۶ شما خط تولیدی برای «{ctx.profile.orgUnitFa}» خواهید داشت که داده خام
            را از <strong className="font-semibold">{ctx.profile.sourceANameFa}</strong> می‌گیرد، با{' '}
            <strong className="font-semibold">AI Skills و MCP</strong> ممیزی می‌کند و روی داشبورد{' '}
            <strong className="font-semibold">GitHub</strong> در قالب «{ctx.roleDeliverableFa}» منتشر می‌سازد.
          </p>

          <DiagramWrapper
            titleFa="اینفوگرافیک تصویری: زنجیره خط تولید خودکار از ورودی خام تا داشبورد و انتشار"
            titleEn="Visual Infographic: End-to-End Automated AI Workflow"
            badgeFa="نقشه جامع"
            lang={lang}
          >
            <PipelineArchitectureDiagram lang={lang} />
          </DiagramWrapper>

          <div className="p-4 rounded-[var(--cpai-radius)] bg-emerald-500/10 border border-emerald-500/30 space-y-2 text-xs sm:text-sm">
            <div className="font-bold text-emerald-800 dark:text-emerald-300">
              پروژه پیوسته شما در جلسه ۱: {ctx.profile.hubTitleFa}
            </div>
            <p className="text-[var(--cpai-text)] leading-relaxed">
              تمام تمرین‌های ماژول‌های ۱-۲ تا ۱-۶ روی دغدغه «{ctx.roleCoreConcernFa}» سوار می‌شوند: از خودکارسازی اکسل و گزارش Word/PowerPoint
              در مایکروسافت آفیس (۱-۲) تا بایگانی Drive (۱-۳)، جدول تمیز و QUERY در Sheets (۱-۴)، اسلاید و تقویم زنده (۱-۵) و Apps Script (۱-۶).
            </p>
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`ممیزی زمان و اولویت‌بندی اتوماسیون برای رده ${ctx.roleShortFa}`}
            description="با این پرامپت، وقت هدررفته هفتگی در کارهای تکراری واحد خودتان را حساب کنید و بفهمید کدام گام را اول خودکار کنید."
            prompt={ctx.aiPrompts.s1_1_audit}
            badge="Time Audit AI"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway:
        'خط تولید خوب از نظم داده شروع می‌شود: جلسه ۱ موتور محاسبه و ورود داده را در آفیس و گوگل می‌سازد و جلسه ۲ کنترل نسخه و انتشار آنلاین (GitHub DCC) را به آن اضافه می‌کند.'
    }
  ];

  return (
    <FocusedModuleDeck
      lang={lang}
      testId="session1-ws-intro-module"
      moduleCode={isFa ? 'ماژول ۱-۱' : 'Module 1-1'}
      moduleTitle={
        isFa ? 'دموی ۱۵ دقیقه‌ای خروجی نهایی و نقشه مایکروسافت + گوگل' : '15-Min Final Demo & Dual Architecture'
      }
      moduleSubtitle={
        isFa
          ? `۳۰ دقیقه · چشم‌انداز خط تولید و ترکیب ابزارهای آفیس و گوگل برای ${ctx.disciplineShortFa}`
          : '30 min · End-to-end vision and Microsoft + Google tool mapping'
      }
      steps={steps}
    />
  );
};

export const Session1DriveArchiveModule: React.FC<Session1WsIntroModuleProps> = ({
  lang,
  industryTrack = 'CIVIL_INFRA',
  disciplineId,
  roleId = 'technical_engineer',
  onLoadToSandbox,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  const ctx = getWorkspaceAdaptation(industryTrack, disciplineId, roleId);

  const steps: FocusedModuleDeckStep[] = [
    {
      id: 's1-3-my-vs-shared',
      title: isFa
        ? ctx.isEveryday
          ? 'تفاوت فضای شخصی (My Drive) و پوشه مشترک خانواده/تیم'
          : `تفاوت حیاتی My Drive و Shared Drives در ${ctx.trackShortFa}`
        : 'My Drive vs. Shared Drives Governance',
      category: isFa ? 'معماری آرشیو' : 'Drive Governance',
      subtitle: isFa
        ? `۴۵ دقیقه · ${ctx.disciplineShortFa} · سطح ${ctx.roleShortFa}`
        : '45 min · Ownership, permissions & folder trees',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <p>
            در مدیریت اسناد «<strong className="font-semibold">{ctx.profile.orgUnitFa}</strong>»، بزرگ‌ترین خطا ساختن پوشه‌های اصلی در{' '}
            <CopyableCodeChip value="My Drive" /> شخصی یک فرد است؛ چون مالک فایل فقط آن شخص است و با جابه‌جایی او، دسترسی به فایل‌های{' '}
            <strong className="font-semibold">{ctx.profile.sourceANameFa}</strong> و لینک شیت‌های تجمیعی قطع می‌شود.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-rose-500/10 border border-rose-500/30 space-y-2">
              <div className="font-bold text-rose-700 dark:text-rose-300">My Drive (درایو شخصی — فقط برای پیش‌نویس)</div>
              <ul className="space-y-1 text-[var(--cpai-text)] leading-relaxed">
                <li>• مالک فایل یک فرد است، نه تیم یا خانواده/واحد «{ctx.disciplineShortFa}».</li>
                <li>• با حذف یا ترک سازمان توسط فرد، لینک‌های <CopyableCodeChip value="IMPORTRANGE" /> می‌شکنند.</li>
                <li>• مناسب فقط برای یادداشت‌های موقت قبل از انتقال به آرشیو رسمی.</li>
              </ul>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-emerald-500/10 border border-emerald-500/30 space-y-2">
              <div className="font-bold text-emerald-700 dark:text-emerald-300">
                {ctx.isEveryday ? 'Shared Folder (پوشه مشترک — استاندارد خانواده/تیم)' : 'Shared Drives (درایو مشترک — استاندارد سازمانی)'}
              </div>
              <ul className="space-y-1 text-[var(--cpai-text)] leading-relaxed">
                <li>• مالکیت متعلق به کل واحد «{ctx.disciplineShortFa}» است و فایل‌ها ماندگار می‌مانند.</li>
                <li>• مدیریت نقش‌ها (<CopyableCodeChip value="Manager" /> / <CopyableCodeChip value="Content manager" />) متمرکز برای {ctx.roleShortFa}.</li>
                <li>• اتصال پایدار به دستیار AI (<CopyableCodeChip value="@Google Drive" /> و MCP) بدون قطعی دسترسی.</li>
              </ul>
            </div>
          </div>
        </div>
      ),
      takeaway: `اسناد مرجع ${ctx.profile.sourceANameFa} و ${ctx.profile.sourceBNameFa} باید در فضای مشترک قرار گیرند تا با تغییر افراد، لینک شیت‌ها و اتصال AI نشکند.`
    },
    {
      id: 's1-3-folder-tree',
      title: isFa
        ? `درختواره استاندارد پوشه‌ها و نام‌گذاری ماشین‌خوان (${ctx.disciplineShortFa})`
        : 'Standard Folder Tree & Machine-Readable Naming',
      category: isFa ? 'درختواره استاندارد' : 'Folder Architecture',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <p>
            به جای نام‌گذاری سلیقه‌ای مثل «گزارش نهایی مهر»، ساختار عددی دو رقمی به کار ببرید تا ترتیب پوشه‌های{' '}
            <strong className="font-semibold">{ctx.profile.orgUnitFa}</strong> در دسکتاپ، گوگل درایو و فیلترهای Apps Script همیشه یکسان بماند:
          </p>

          <CopyableCodeBox
            code={ctx.folderTreeBlueprint}
            title={`استاندارد درختواره و نام‌گذاری پوشه‌های ${ctx.disciplineShortFa}`}
            badge="Folder Spec"
            dir="ltr"
            lang={lang}
            copyLabel="کپی ساختار پوشه"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            {ctx.subFolders.map((sub) => (
              <div key={sub.code} className="p-3 rounded-xl bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)]">
                <div className="font-bold text-[var(--cpai-text)] mb-1">
                  <CopyableCodeChip value={sub.code} />
                </div>
                <div className="text-[var(--cpai-muted)]">{sub.descFa}</div>
              </div>
            ))}
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`تولید ساختار پوشه، آیین‌نامه نام‌گذاری و ماتریس دسترسی با AI`}
            description={`این پرامپت ساختار دقیق پوشه‌ها، سطوح دسترسی ۴ نقش و قوانین نام‌گذاری فایل‌های «${ctx.disciplineShortFa}» را به صورت آماده خروجی می‌دهد.`}
            prompt={ctx.aiPrompts.s1_3_drive_tree}
            badge="Drive Architect AI"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway: `پیشوندهای عددی (${ctx.subFolders.map((s) => s.code).join('، ')}) و الگوی YYYY-MM پایه نظم آرشیو و اتوماسیون بعدی در Apps Script و MCP هستند.`
    },
    {
      id: 's1-3-permissions-versions-sync',
      title: isFa
        ? 'مدیریت دسترسی، تاریخچه نسخه‌ها، سینک دسکتاپ و جستجو با AI'
        : 'Permissions, Version History, Desktop Sync & Gemini @Drive',
      category: isFa ? 'امنیت، همگام‌سازی و AI' : 'Permissions, Sync & AI',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
            <div className="p-3.5 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#1f5163] dark:text-[#6fb3c6]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span><CopyableCodeChip value="Viewer" /></span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                فقط مشاهده (با قابلیت قفل دانلود/کپی برای اسناد حساس «{ctx.primaryStandardFa}» و گزارش‌های «{ctx.roleTone.roleSlideAudienceFa}»).
              </p>
            </div>
            <div className="p-3.5 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1">
              <div className="font-bold text-amber-700 dark:text-amber-400">
                <CopyableCodeChip value="Commenter" />
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                مناسب بازرس یا ناظر ({ctx.subFolders[2].code}): نظر می‌گذارد اما عدد اصلی «{ctx.primaryKpiFa}» را تغییر نمی‌دهد.
              </p>
            </div>
            <div className="p-3.5 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1">
              <div className="font-bold text-emerald-700 dark:text-emerald-400">
                <CopyableCodeChip value="Editor" />
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                فقط برای متولیان ثبت داده {ctx.profile.sourceANameFa}؛ هرگز به لینک عمومی «Anyone with the link» سطح Editor ندهید.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] space-y-1.5">
              <div className="font-bold text-[var(--cpai-text)]">تاریخچه نسخه‌ها (Version History / Manage Versions)</div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                در Docs و Sheets از <CopyableCodeChip value="File → Version history" /> به نسخه قبلی برگردید. برای اکسل و PDF آپلودی مثل{' '}
                <CopyableCodeChip value={ctx.sampleFileName} />، کلیک راست ← <CopyableCodeChip value="Manage versions" /> نسخه جدید را روی همان لینک قبلی می‌نشاند.
              </p>
            </div>
            <div className="p-4 rounded-[var(--cpai-radius)] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] space-y-1.5">
              <div className="font-bold text-[var(--cpai-text)]">همگام‌سازی لوکال با Google Drive for Desktop</div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                با نصب <CopyableCodeChip value="Google Drive for Desktop" /> یک درایو مجازی روی ویندوز باز می‌شود؛ حالت{' '}
                <CopyableCodeChip value="Stream files" /> اجازه می‌دهد فایل‌های اکسل ماژول ۱-۲ را مستقیم از هارد باز کنید و خودکار روی ابر ذخیره شوند.
              </p>
            </div>
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`ممیزی و جستجوی هوشمند فایل‌های درایو با @Google Drive در Gemini`}
            description="پس از مرتب‌سازی پوشه‌ها، در Gemini از @Google Drive بخواهید فایل‌های فاقد استاندارد نام‌گذاری یا نیازمند بررسی در رده شما را پیدا کند."
            prompt={ctx.aiPrompts.s1_3_drive_audit}
            badge="@Google Drive AI"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway:
        'با Manage Versions روی همان فایل آپلود کنید تا لینک نشکند، با Stream files بین اکسل دسکتاپ و ابر پل بزنید و در Gemini با @Google Drive فایل‌ها را ممیزی کنید.'
    }
  ];

  return (
    <FocusedModuleDeck
      lang={lang}
      testId="session1-drive-archive-module"
      moduleCode={isFa ? 'ماژول ۱-۳' : 'Module 1-3'}
      moduleTitle={isFa ? 'گوگل درایو؛ معماری آرشیو و همگام‌سازی' : 'Google Drive: Archive & Sync Architecture'}
      moduleSubtitle={
        isFa
          ? `۴۵ دقیقه · ساختار پوشه، دسترسی‌ها و سینک دسکتاپ برای ${ctx.disciplineShortFa}`
          : '45 min · Shared Drives, ACLs & Drive for Desktop'
      }
      steps={steps}
    />
  );
};

interface Session1SheetsFormsModuleProps extends AdaptedSession1BaseProps {
  cleanCsvContent?: string;
}

export const Session1SheetsFormsModule: React.FC<Session1SheetsFormsModuleProps> = ({
  lang,
  industryTrack = 'CIVIL_INFRA',
  disciplineId,
  roleId = 'technical_engineer',
  onLoadToSandbox,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  const ctx = getWorkspaceAdaptation(industryTrack, disciplineId, roleId);

  const steps: FocusedModuleDeckStep[] = [
    {
      id: 's1-4-flat-table',
      title: isFa ? 'از اکسل جزیره‌ای تا جدول تخت ماشین‌خوان (Flat Table)' : 'Flat Tables & Removing Merge Cells',
      category: isFa ? 'استانداردسازی داده' : 'Data Normalization',
      subtitle: isFa
        ? `۶۰ دقیقه · ${ctx.disciplineShortFa} (${ctx.roleShortFa}) · حذف Merge و آماده‌سازی برای AI`
        : '60 min · No merged cells, pure columns',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <DiagramWrapper
            titleFa={`مقایسه ساختار شیت در ${ctx.disciplineShortFa}: جدول Merge شده در برابر جدول تخت`}
            titleEn="Legacy Merged Excel vs. Machine-Readable Flat Sheet"
            badgeFa={ctx.disciplineShortFa}
            lang={lang}
          >
            <VisualTableComparisonDiagram
              lang={lang}
              industryTrack={industryTrack}
              disciplineId={ctx.disciplineId}
              roleId={roleId}
            />
          </DiagramWrapper>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-error-bg)] border border-[var(--cpai-error-border)] space-y-2">
              <div className="font-bold text-[var(--cpai-error)]">خطاهای رایج که جدول «{ctx.disciplineShortFa}» را خراب می‌کنند</div>
              <ul className="space-y-1.5 text-[var(--cpai-text)] leading-relaxed">
                <li>• ۳ ردیف عنوان ادغام‌شده در بالای برگه و ردیف‌های جمع میانی (Subtotal) وسط جدول.</li>
                <li>• Merge کردن نام «{ctx.profile.badSectionLabelFa}» برای چند ردیف زیر هم (ردیف‌های پایینی برای فرمول و AI خالی می‌شوند).</li>
                <li>• نوشتن متن و عدد کنار هم در یک سلول (مثلاً «{ctx.profile.csvRows[0]?.[5]}٪ تخمینی»).</li>
              </ul>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-success-bg)] border border-[var(--cpai-success-border)] space-y-2.5">
              <div className="font-bold text-[var(--cpai-success-text)]">نمونه جدول تخت آماده ({ctx.disciplineShortFa})</div>
              <CopyableCodeBox
                code={ctx.cleanCsvContent}
                title={ctx.cleanCsvFileName}
                badge="Flat CSV"
                dir="ltr"
                lang={lang}
                copyLabel="کپی CSV"
              />
            </div>
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`تمیزسازی اکسل Merge شده به Flat Table با AI (${ctx.disciplineShortFa})`}
            description="جدول به هم ریخته اکسل خودتان را کپی کنید و همراه با این پرامپت به مدل زبانی بدهید تا بدون حذف عدد یا تاریخ، CSV تمیز و آماده QUERY برگرداند."
            prompt={ctx.aiPrompts.s1_4_clean_csv}
            badge="Clean CSV Prompt"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway:
        'قانون طلایی جدول تخت: ردیف اول فقط هدر تک‌سطری باشد، هر سلول فقط یک جنس داده داشته باشد و هیچ سلولی Merge نشود.'
    },
    {
      id: 's1-4-validation-forms',
      title: isFa ? 'منوی کشویی (Data Validation) و درگاه ورودی Google Forms' : 'Data Validation & Google Forms Intake',
      category: isFa ? 'درگاه ورودی بدون خطا' : 'Clean Data Intake',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
              <div className="font-bold text-[var(--cpai-primary-strong)]">
                ۱. جلوگیری از خطای تایپی با <CopyableCodeChip value="Data Validation" />
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                اگر یک بار نام «<strong className="text-[var(--cpai-text)]">{ctx.profile.sourceANameFa}</strong>» با فاصله اضافه تایپ شود،{' '}
                <CopyableCodeChip value="QUERY" /> آن را دو ردیف جدا می‌بیند! با{' '}
                <CopyableCodeChip value="Data → Data validation" /> لیست منبع‌ها و وضعیت‌ها (
                <CopyableCodeChip value={ctx.statusOptionsFa.join(' / ')} />) را به منوی کشویی محدود کنید.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
              <div className="font-bold text-emerald-700 dark:text-emerald-400">
                ۲. اتصال <CopyableCodeChip value="Google Forms" /> به شیت تجمیعی
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                به جای فرستادن فایل خام بین همکاران، فرم «<strong className="text-[var(--cpai-text)]">{ctx.profile.formTitleFa}</strong>» را
                با فیلدهای <CopyableCodeChip value={ctx.profile.formFieldsFa.join(' | ')} /> بسازید و از{' '}
                <CopyableCodeChip value="Responses → Link to Sheets" /> مستقیم به شیت متصل کنید تا با{' '}
                <CopyableCodeChip value="Timestamp" /> دقیق ثبت شوند.
              </p>
            </div>
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`طراحی سوالات Google Form و قوانین Data Validation با AI برای ${ctx.disciplineShortFa}`}
            description={`با این پرامپت، مدل زبانی کل سوالات اجباری فرم «${ctx.profile.formTitleFa}»، منوهای کشویی ضد خطا و فرمول ARRAYFORMULA اتصال پاسخ‌ها را تولید می‌کند.`}
            prompt={ctx.aiPrompts.s1_4_forms_validation}
            badge="Forms + Validation AI"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway:
        'Google Forms تمیزترین درگاه ورود داده است؛ هم نام‌ها را از لیست کشویی اجباری می‌گیرد و هم ساعت دقیق ثبت (Timestamp) را ذخیره می‌کند.'
    },
    {
      id: 's1-4-importrange-query',
      title: isFa
        ? `تجمیع خودکار شیت‌های ${ctx.disciplineShortFa} با IMPORTRANGE و QUERY`
        : 'Automated Sheet Rollup with IMPORTRANGE & QUERY',
      category: isFa ? 'اتصال زنده شیت‌ها + AI' : 'Cross-Sheet Formulas + AI',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <p>
            به جای دانلود و کپی-پیست دستی گزارش‌های <strong className="font-semibold">{ctx.profile.sourceANameFa}</strong> و{' '}
            <strong className="font-semibold">{ctx.profile.sourceBNameFa}</strong>، با ترکیب{' '}
            <CopyableCodeChip value="IMPORTRANGE" /> (کشیدن زنده جدول از شیت دیگر) و <CopyableCodeChip value="QUERY" /> (فیلتر و
            مرتب‌سازی شبه SQL برای نیاز <strong className="font-semibold">{ctx.roleShortFa}</strong>)، یک داشبورد تجمیعی زنده بسازید:
          </p>

          <CopyableCodeBox
            code={ctx.importRangeFormula}
            title={`گام ۱: دریافت زنده ردیف‌های گزارش از ${ctx.profile.sourceANameFa}`}
            badge="IMPORTRANGE"
            dir="ltr"
            lang={lang}
            copyLabel="کپی فرمول"
          />

          <CopyableCodeBox
            code={ctx.consolidatedQueryFormula}
            title={`گام ۲: تجمیع چند منبع (${ctx.profile.sourceASlug} + ${ctx.profile.sourceBSlug}) و فیلتر موارد دارای انحراف با QUERY`}
            badge="QUERY Rollup"
            dir="ltr"
            lang={lang}
            copyLabel="کپی فرمول تجمیعی"
          />

          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-[var(--cpai-text)]">
            نکته کلیدی: اولین باری که هر <CopyableCodeChip value="IMPORTRANGE" /> را تکی می‌نویسید، خطای{' '}
            <CopyableCodeChip value="#REF!" /> ظاهر می‌شود؛ روی سلول بایستید و دکمه <CopyableCodeChip value="Allow access" /> را
            بزنید تا اتصال برای همیشه برقرار بماند.
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`نوشتن و خطایابی فرمول‌های IMPORTRANGE و QUERY با کمک مدل زبانی`}
            description={`نیاز نیست سینتکس SQL داخل QUERY را حفظ کنید؛ ساختار ستون‌ها و نام شیت‌های «${ctx.disciplineShortFa}» را در این پرامپت به AI بدهید تا فرمول دقیق و راهنمای رفع خطای آن را بسازد.`}
            prompt={ctx.aiPrompts.s1_4_query_importrange}
            badge="AI QUERY Builder"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway: `جدا کردن شیت هر بخش + تجمیع خودکار با آرایه {IMPORTRANGE; IMPORTRANGE} در QUERY باعث می‌شود داشبورد سطح «${ctx.roleShortFa}» همیشه زنده بماند — و هر وقت شرط تازه‌ای خواستید، با AI فرمول را در چند ثانیه تغییر می‌دهید.`
    }
  ];

  return (
    <FocusedModuleDeck
      lang={lang}
      testId="session1-sheets-forms-module"
      moduleCode={isFa ? 'ماژول ۱-۴' : 'Module 1-4'}
      moduleTitle={
        isFa ? 'گوگل شیت و فرمز؛ از اکسل جزیره‌ای تا دیتابیس ماشین‌خوان' : 'Google Sheets & Forms: Machine-Readable DB'
      }
      moduleSubtitle={
        isFa
          ? `۶۰ دقیقه · جدول تخت، فرم ورودی و QUERY/IMPORTRANGE برای ${ctx.disciplineShortFa} (${ctx.roleShortFa})`
          : '60 min · Flat tables, Data Validation, IMPORTRANGE, QUERY & Forms'
      }
      steps={steps}
    />
  );
};

export const Session1CalendarDocsModule: React.FC<AdaptedSession1BaseProps> = ({
  lang,
  industryTrack = 'CIVIL_INFRA',
  disciplineId,
  roleId = 'technical_engineer',
  onLoadToSandbox,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  const ctx = getWorkspaceAdaptation(industryTrack, disciplineId, roleId);

  const steps: FocusedModuleDeckStep[] = [
    {
      id: 's1-5-slides-live-charts',
      title: isFa
        ? `لینک زنده نمودارهای Sheets داخل Google Slides برای ${ctx.roleTone.roleSlideAudienceFa}`
        : 'Live Linked Sheets Charts in Google Slides',
      category: isFa ? 'گزارش زنده' : 'Live Reporting',
      subtitle: isFa
        ? `۴۵ دقیقه · ${ctx.disciplineShortFa} · پایان اسکرین‌شات‌گرفتن تکراری از اکسل`
        : '45 min · One-click slide refresh',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <p>
            دیگر نیازی نیست پیش از جلسه «<strong className="font-semibold">{ctx.roleTone.roleSlideAudienceFa}</strong>»، نمودار شاخص «
            <strong className="font-semibold">{ctx.primaryKpiFa}</strong>» را از اکسل Screenshot بگیرید و داخل پاورپوینت بچسبانید. در{' '}
            <CopyableCodeChip value="Google Slides" /> نمودار را به شیت مرجع پیوند (Link) دهید:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-[#1f5163] dark:text-[#6fb3c6]">
                <Presentation className="w-4 h-4 shrink-0" />
                <span>۱. کپی و پیوند زنده</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                در Slides روی <CopyableCodeChip value="Insert → Chart → From Sheets" /> کلیک کنید و تیک{' '}
                <CopyableCodeChip value="Link to spreadsheet" /> را برای نمودار {ctx.profile.sourceANameFa} بزنید.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>۲. آپدیت تک‌کلیک</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                با هر تغییر در «{ctx.primaryKpiFa}»، دکمه <CopyableCodeChip value="UPDATE" /> گوشه نمودار ظاهر می‌شود یا از{' '}
                <CopyableCodeChip value="Tools → Linked objects" /> همه اسلایدها یکجا به‌روز می‌شوند.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-purple-700 dark:text-purple-400">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>۳. قالب ثابت برای {ctx.roleShortFa}</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                چیدمان اسلاید یک‌بار طراحی می‌شود و در دوره‌های بعدی فقط داده‌های تازه برای «{ctx.roleDeliverableFa}» کشیده می‌شوند.
              </p>
            </div>
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`تولید تحلیل متنی کنار نمودار اسلایدها با AI (${ctx.roleShortFa})`}
            description="بعد از لینک نمودارها به اسلاید، اعداد جدول را به مدل زبانی بدهید تا باکس تحلیل مدیریتی و توصیه اقدام دقیقاً در لحن رده شما بنویسد."
            prompt={ctx.aiPrompts.s1_5_slides_commentary}
            badge="Slides Copy AI"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway: `فایل Google Slides متصل به Sheets باعث می‌شود گزارش «${ctx.roleTone.roleSlideAudienceFa}» همیشه دقیقاً بازتاب آخرین اعداد شیت تجمیعی باشد.`
    },
    {
      id: 's1-5-docs-calendar-gmail',
      title: isFa
        ? `Smart Chips در Docs، تقویم مایلستون‌ها و فیلتر Gmail (${ctx.disciplineShortFa})`
        : 'Docs Smart Chips (@), Shared Calendar & Gmail Filters',
      category: isFa ? 'دفتر کار یکپارچه + AI' : 'Connected Office + AI',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
              <div className="font-bold text-[#1f5163] dark:text-[#6fb3c6]">
                استفاده از <CopyableCodeChip value="@" /> (Smart Chips) در Google Docs
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                در صورتجلسه Docs فقط تایپ کنید <CopyableCodeChip value="@" /> تا همکار مسئول (<CopyableCodeChip value={ctx.contactMentionFa} />)،
                تاریخ سررسید (<CopyableCodeChip value="@date" />) یا جدول اقدام پیگیری (Action Items) تعاملی درج شود و با قالب{' '}
                <CopyableCodeChip value="Meeting notes" /> به Calendar وصل گردد.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
              <div className="font-bold text-amber-700 dark:text-amber-400">تقویم مشترک مایلستون‌ها در Calendar</div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                به جای یادآور شخصی، یک تقویم مشترک برای «{ctx.profile.hubTitleFa}» از مسیر{' '}
                <CopyableCodeChip value="Other calendars → Create new calendar" /> بسازید و ددلاین‌های {ctx.profile.sourceANameFa} و{' '}
                {ctx.profile.sourceBNameFa} را با تیم به اشتراک بگذارید.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-[var(--cpai-radius)] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] space-y-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-bold text-[var(--cpai-text)]">
              <Mail className="w-4 h-4 text-[#1f5163] dark:text-[#6fb3c6] shrink-0" />
              <span>برچسب‌گذاری و فیلتر خودکار ایمیل‌ها در Gmail</span>
            </div>
            <p className="text-[var(--cpai-muted)] leading-relaxed">
              عبارت زیر را در جستجوی بالای Gmail وارد کنید و <CopyableCodeChip value="Create filter → Apply the label" /> را بزنید تا
              پیام‌های «{ctx.disciplineShortFa}» خودکار برچسب رنگی بگیرند:
            </p>
            <CopyableCodeBox
              code={ctx.gmailFilterQuery}
              title={`عبارت آماده فیلتر خودکار Gmail برای ${ctx.disciplineShortFa}`}
              badge="Gmail Filter"
              dir="ltr"
              lang={lang}
              copyLabel="کپی فیلتر"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs sm:text-sm text-[var(--cpai-text)] leading-relaxed">
            <strong className="font-semibold text-emerald-800 dark:text-emerald-300">ترفند ثبت مصوبات با AI: </strong>
            حین جلسه به جای عبارات مبهم، مسئول و سررسید را صریح بگویید (مثلاً «{ctx.contactMentionFa}، لطفاً تا پنجشنبه گزارش {ctx.profile.sourceANameFa} را به‌روز کنید») تا Gemini یا Claude جدول اقدامات را دقیق استخراج کند.
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`تولید فیلتر Gmail، صورت‌جلسه Docs و برنامه تقویم با AI`}
            description="با این پرامپت، الگوی آماده صورت‌جلسه Smart Chips، کوئری دقیق فیلتر Gmail و رویدادهای تکرارشونده تقویم دیسیپلین خودتان را بسازید."
            prompt={ctx.aiPrompts.s1_5_gmail_calendar_docs}
            badge="Docs & Gmail AI"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway:
        'ترکیب Smart Chips در Docs، تقویم مشترک و فیلترهای خودکار Gmail همراه با استخراج مصوبات توسط AI باعث می‌شود هیچ پیگیری و ددلاینی گم نشود.'
    }
  ];

  return (
    <FocusedModuleDeck
      lang={lang}
      testId="session1-calendar-docs-module"
      moduleCode={isFa ? 'ماژول ۱-۵' : 'Module 1-5'}
      moduleTitle={isFa ? 'کلندر، جیمیل، داکس و اسلایدز؛ دفتر کار یکپارچه' : 'Calendar, Gmail, Docs & Slides Connected Office'}
      moduleSubtitle={
        isFa
          ? `۴۵ دقیقه · اتصال مصوبات جلسات به تقویم و نمودارهای زنده برای ${ctx.disciplineShortFa}`
          : '45 min · Linked Slides charts, Docs Smart Chips, Calendar & Gmail filters'
      }
      steps={steps}
    />
  );
};

export const Session1AppsScriptModule: React.FC<AdaptedSession1BaseProps> = ({
  lang,
  industryTrack = 'CIVIL_INFRA',
  disciplineId,
  roleId = 'technical_engineer',
  onLoadToSandbox,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  const ctx = getWorkspaceAdaptation(industryTrack, disciplineId, roleId);

  const steps: FocusedModuleDeckStep[] = [
    {
      id: 's1-6-environment-prompt',
      title: isFa
        ? `محیط Apps Script و پرامپت تولید کد تمیز به AI (${ctx.disciplineShortFa})`
        : 'Apps Script IDE & AI Prompting',
      category: isFa ? 'اتوماسیون ابری با AI' : 'Cloud Automation with AI',
      subtitle: isFa
        ? `۵۵ دقیقه · ارتقای تجربه ماکرو VBA (۱-۲) به اتوماسیون ابری گوگل شیت در ${ctx.roleShortFa}`
        : '55 min · Build menus, folders & triggers with AI',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <p>
            همان کاری که در ماژول ۱-۲ با ماکرو VBA در اکسل دسکتاپ انجام دادیم، در گوگل شیت بدون هیچ نصبی با{' '}
            <CopyableCodeChip value="Extensions → Apps Script" /> روی ابر اجرا می‌شود. کل راز کار این است که نام شیت (
            <CopyableCodeChip value={ctx.profile.sheetDocName} /> / برگه <CopyableCodeChip value={ctx.profile.tabName} />) و حروف دقیق
            ستون‌ها را در پرامپت به مدل زبانی بدهید:
          </p>

          <CopyableCodeBox
            code={ctx.aiPrompts.s1_6_apps_script}
            title={`پرامپت مهندسی تولید کد Apps Script برای ${ctx.disciplineShortFa} (${ctx.roleShortFa})`}
            badge="AI Prompt"
            variant="prompt"
            dir="rtl"
            lang={lang}
            copyLabel="کپی پرامپت"
            extraActions={
              <button
                type="button"
                onClick={() => onLoadToSandbox(ctx.aiPrompts.s1_6_apps_script)}
                className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-lg border border-indigo-500/40 bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>تست در سندباکس</span>
              </button>
            }
          />
        </div>
      ),
      takeaway: `هر چه نام شیت (${ctx.profile.tabName}) و حروف ستون‌ها را دقیق‌تر در پرامپت بنویسید، AI کد Apps Script را در همان بار اول آماده اجرا تحویل می‌دهد.`
    },
    {
      id: 's1-6-folder-builder-script',
      title: isFa
        ? `اسکریپت ۱: منوی «${ctx.profile.menuNameFa}» و پوشه‌ساز خودکار Drive`
        : 'Script 1: Custom Menu & Drive Folder Builder',
      category: isFa ? 'پروژه طلایی ۱' : 'Drive Script',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <p>
            نام چند مورد جدید از «{ctx.profile.unitPluralFa}» را در ستون <CopyableCodeChip value="A" /> برگه{' '}
            <CopyableCodeChip value={ctx.profile.tabName} /> بنویسید، کد زیر را در Apps Script ذخیره و صفحه را رفرش کنید. منوی اختصاصی{' '}
            <CopyableCodeChip value={ctx.profile.menuNameFa} /> بالای شیت ظاهر می‌شود و با یک کلیک پوشه‌ها و زیرپوشه‌های{' '}
            <CopyableCodeChip value={ctx.subFolders.map((s) => s.code).join(' / ')} /> را در Drive می‌سازد و لینکشان را در ستون{' '}
            <CopyableCodeChip value="B" /> ثبت می‌کند:
          </p>

          <CopyableCodeBox
            code={ctx.driveFolderGeneratorScript}
            title={`Code.gs — پوشه‌ساز خودکار Drive برای ${ctx.disciplineShortFa}`}
            badge="Apps Script"
            dir="ltr"
            lang={lang}
            maxHeightClass="max-h-80"
            copyLabel="کپی کد پوشه‌ساز"
          />

          <AiPromptActionCard
            lang={lang}
            title="توسعه اسکریپت با AI (افزودن کپی فایل الگو و لاگ خطا)"
            description="بعد از تست اسکریپت پایه، با این پرامپت از AI بخواهید داخل هر پوشه ساخته‌شده یک فایل الگوی آماده نیز کپی کند."
            prompt={ctx.aiPrompts.s1_6_apps_script_extend}
            badge="Extend Script AI"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway: `تابع onOpen() منوی «${ctx.profile.menuNameFa}» را به Google Sheets اضافه می‌کند و تنها با یک کلیک کار ده‌ها دقیقه پوشه‌سازی دستی را انجام می‌دهد.`
    },
    {
      id: 's1-6-alert-trigger-script',
      title: isFa
        ? 'اسکریپت ۲: هشدار خودکار ایمیل، ثبت Calendar و تنظیم Trigger'
        : 'Script 2: Critical Gmail + Calendar Alerts & Triggers',
      category: isFa ? 'پروژه طلایی ۲' : 'Trigger Automation',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <p>
            اتوماسیون واقعی یعنی سیستم حتی وقتی پشت میز نیستید کار کند! کد زیر هنگام ثبت وضعیت{' '}
            <CopyableCodeChip value={ctx.statusOptionsFa[2]} /> یا انحراف بیش از ۱۰٪، ایمیل هشدار می‌فرستد و فردا ساعت ۱۰ یک رویداد در
            Calendar ثبت می‌کند (<CopyableCodeChip value="Triggers → Add Trigger → On form submit / Time-driven" />):
          </p>

          <CopyableCodeBox
            code={ctx.alertEmailCalendarScript}
            title={`AlertTrigger.gs — ارسال هشدار و ثبت Calendar (${ctx.roleShortFa})`}
            badge="Triggers"
            dir="ltr"
            lang={lang}
            maxHeightClass="max-h-80"
            copyLabel="کپی اسکریپت هشدار"
          />

          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs sm:text-sm text-[var(--cpai-text)]">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              در اولین اجرا، گوگل پنجره <CopyableCodeChip value="Authorization Required" /> نشان می‌دهد؛ روی{' '}
              <CopyableCodeChip value="Review permissions → Advanced → Go to project (unsafe) → Allow" /> کلیک کنید چون خودتان
              مالک این اسکریپت هستید.
            </div>
          </div>
        </div>
      ),
      takeaway:
        'استفاده از ستون کمکی SENT جلوی ارسال ایمیل تکراری در اجراهای بعدی Trigger را می‌گیرد — یک الگوی مهندسی مهم در هر اتوماسیون واقعی.'
    }
  ];

  return (
    <FocusedModuleDeck
      lang={lang}
      testId="session1-apps-script-module"
      moduleCode={isFa ? 'ماژول ۱-۶' : 'Module 1-6'}
      moduleTitle={isFa ? 'گوگل اپس‌اسکریپت (Apps Script)؛ اتوماسیون ابری با AI' : 'Google Apps Script Automation with AI'}
      moduleSubtitle={
        isFa
          ? `۵۵ دقیقه · منوی اختصاصی، پوشه‌ساز و هشدار خودکار برای ${ctx.disciplineShortFa} (${ctx.roleShortFa})`
          : '55 min · Custom sheet menus, Drive automation, Gmail/Calendar & Triggers'
      }
      steps={steps}
    />
  );
};
