import React from 'react';
import {
  Archive,
  BookOpen,
  Download,
  ExternalLink,
  FileCode2,
  GitBranch,
  Globe,
  Kanban,
  Lock,
  Rocket,
  Tag
} from 'lucide-react';
import { Language } from '../../types/cpmai';
import {
  DisciplineId,
  EngineeringRoleId,
  IndustryTrackId
} from '../../types/industryTrack';
import { FocusedModuleDeck, FocusedModuleDeckStep } from '../learning/FocusedModuleDeck';
import { CopyableCodeBox, CopyableCodeChip } from '../learning/RichTextAndCode';
import { ActiveContextBanner, AiPromptActionCard } from '../session1/ActiveContextBanner';
import { ModuleToolLogosStrip } from '../tools/ModuleToolLogosStrip';
import { openAiCompanionWindow } from '../../utils/companionWindow';
import { getWorkspaceAdaptation } from '../../utils/workspaceContextAdaptation';
import {
  DiagramWrapper,
  GitHubAnnotatedUiMockup,
  GitHubDccWorkflowDiagram
} from '../visuals/EngineeringVisualDiagrams';

interface TrackMetaphorSummary {
  trackLabelFa: string;
  driveFa: string;
  githubFa: string;
}

interface Session2ContextProps {
  lang: Language;
  industryTrack?: IndustryTrackId;
  disciplineId?: DisciplineId;
  roleId?: EngineeringRoleId;
  onLoadToSandbox?: (prompt: string) => void;
  onOpenDisciplineModal?: () => void;
}

interface Session2MarkdownMermaidModuleProps extends Session2ContextProps {
  readmeMd?: string;
  downloadTextFile: (filename: string, content: string, mime?: string) => void;
}

export const Session2MarkdownMermaidModule: React.FC<Session2MarkdownMermaidModuleProps> = ({
  lang,
  readmeMd,
  downloadTextFile,
  industryTrack = 'CIVIL_INFRA',
  disciplineId,
  roleId = 'technical_engineer',
  onLoadToSandbox,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  const ctx = getWorkspaceAdaptation(industryTrack, disciplineId, roleId);
  const effectiveReadmeMd = ctx.readmeMd || readmeMd || '';
  const handleSandbox = onLoadToSandbox ?? (() => {});

  const steps: FocusedModuleDeckStep[] = [
    {
      id: 's2-1-why-markdown',
      title: isFa ? 'چرا فایل Word پر از نویز است؟ (مقایسه .md و .docx)' : 'Why Word (.docx) Has Noise vs Markdown (.md)',
      category: isFa ? 'زبان ماشین‌خوان' : 'Machine-Readable Format',
      subtitle: isFa
        ? `۴۵ دقیقه · الگوی Markdown و جدول برای ${ctx.disciplineShortFa} (${ctx.roleShortFa})`
        : '45 min · Headlines, tables, checklists & blockquotes',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <p>
            یک فایل <CopyableCodeChip value=".docx" /> پر از کدهای پنهان فونت، حاشیه، فوتر و رنگ جدول است که هوش مصنوعی را
            مجبور به مصرف بیهوده توکن می‌کند. در مقابل، <CopyableCodeChip value=".md" /> (Markdown) متن خالص و ساختاری است که هم
            انسان راحت می‌خواند، هم AI گزارش‌های «<strong className="font-semibold">{ctx.profile.orgUnitFa}</strong>» را بدون توهم
            تحلیل می‌کند و هم GitHub تغییر خط‌به‌خط آن را نشان می‌دهد.
          </p>

          <CopyableCodeBox
            code={ctx.markdownCheatsheet}
            title={`الگوی Markdown برای ${ctx.disciplineShortFa} (سطح ${ctx.roleShortFa})`}
            badge="Markdown Syntax"
            dir="rtl"
            lang={lang}
            copyLabel="کپی الگو"
          />

          <div className="p-3.5 rounded-xl bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] text-xs sm:text-sm text-[var(--cpai-muted)]">
            ترفند تبدیل سریع آرشیو قدیمی {ctx.disciplineShortFa}: فایل Word خود را در Google Docs باز کنید و از منوی{' '}
            <CopyableCodeChip value="File → Download → Markdown (.md)" /> خروجی تمیز بگیرید تا تمام تیترها و جدول‌ها به زبان AI
            ترجمه شوند.
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`تبدیل گزارش Word ${ctx.disciplineShortFa} به Markdown + Mermaid با AI`}
            description={`متن خام گزارش یا صورت‌جلسه «${ctx.profile.orgUnitFa}» را به مدل بدهید تا بدون حذف حتی یک عدد از «${ctx.primaryKpiFa}»، سند تمیز Markdown و نمودار Mermaid تحویل دهد.`}
            prompt={ctx.aiPrompts.s2_1_md_mermaid}
            badge="Markdown + AI"
            onLoadToSandbox={handleSandbox}
          />
        </div>
      ),
      takeaway: `فایل Markdown (.md) برای «${ctx.disciplineShortFa}» هم حجم ناچیز دارد، هم برای مدل‌های زبانی بدون نویز است و هم خروجی استاندارد گزارش‌ها در گیت‌هاب محسوب می‌شود.`
    },
    {
      id: 's2-1-mermaid-diagrams',
      title: isFa ? 'رسم فلوچارت و چارت سازمانی داخل متن با Mermaid' : 'Flowcharts & Org Charts with Mermaid',
      category: isFa ? 'نمودارسازی با متن' : 'Diagrams as Text',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <p>
            با <CopyableCodeChip value="Mermaid" /> دیگر برای کشیدن فلوچارت گردش کار «
            <strong className="font-semibold">{ctx.profile.sourceANameFa}</strong>» یا فرآیند تایید «{ctx.roleShortFa}» نیازی به
            Visio نیست؛ چند خط متن ساده می‌نویسید و GitHub آن را به نمودار برداری تمیز تبدیل می‌کند:
          </p>

          <CopyableCodeBox
            code={ctx.mermaidWorkflowSnippet}
            title={`نمودار فلوچارت ${ctx.disciplineShortFa} (آماده درج داخل README.md)`}
            badge="Mermaid"
            dir="ltr"
            lang={lang}
            copyLabel="کپی کد Mermaid"
          />

          <AiPromptActionCard
            lang={lang}
            title="تولید فلوچارت Mermaid از روی روش اجرایی (SOP) با کمک AI"
            description="کافی است متن قوانین تایید یا مراحل کار خودتان را بدهید تا AI نمودار آماده درج در README.md بسازد."
            prompt={`متن فرآیند یا دستورالعمل «${ctx.profile.orgUnitFa}» را به یک نمودار \`\`\`mermaid flowchart LR\`\`\` استاندارد تبدیل کن که نقش «${ctx.roleTitleFa}»، تصمیم‌ها ({...}) و خروجی «${ctx.roleDeliverableFa}» را دقیق نشان دهد.`}
            badge="Mermaid Prompt"
            onLoadToSandbox={handleSandbox}
          />
        </div>
      ),
      takeaway: `در Mermaid می‌توانید از هوش مصنوعی بخواهید با خواندن یک SOP مربوط به «${ctx.disciplineShortFa}»، کد نمودار گردش کار آن را تولید کند تا مستقیم داخل README.md گیت‌هاب نمایش داده شود.`
    },
    {
      id: 's2-1-readme-identity',
      title: isFa ? 'نقش فایل README.md به عنوان شناسنامه مخزن پروژه' : 'README.md as Project Identity',
      category: isFa ? 'الگوی آماده پروژه' : 'Project Template',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <p>
            هر مخزن گیت‌هاب که باز می‌کنید، اولین فایلی که زیر لیست فایل‌ها نمایش داده می‌شود <CopyableCodeChip value="README.md" />{' '}
            است. این فایل برای واحد «<strong className="font-semibold">{ctx.profile.orgUnitFa}</strong>» نقش شناسنامه و راهنمای AI را
            دارد و باید قوانین جلوگیری از توهم (Zero-Hallucination)، استاندارد <CopyableCodeChip value={ctx.primaryStandardFa} /> و
            نقشه پوشه‌ها را یکجا نشان دهد:
          </p>

          <CopyableCodeBox
            code={effectiveReadmeMd}
            title={`README.md (${ctx.profile.repoSlug})`}
            badge="Project Profile"
            dir="rtl"
            lang={lang}
            copyLabel="کپی README.md"
            extraActions={
              <button
                type="button"
                onClick={() => downloadTextFile('README.md', effectiveReadmeMd, 'text/markdown;charset=utf-8')}
                className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-lg border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-xs font-medium text-[var(--cpai-primary-strong)] hover:border-[var(--cpai-primary)] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>دانلود فایل</span>
              </button>
            }
          />
        </div>
      ),
      takeaway: `سند خوب در عصر AI با یک README.md اختصاصی برای «${ctx.disciplineShortFa}» تعریف می‌شود تا هم «${ctx.roleShortFa}» و هم دستیار AI بلافاصله وضعیت مخزن و قواعد آن را درک کنند.`
    }
  ];

  return (
    <FocusedModuleDeck
      lang={lang}
      testId="session2-markdown-mermaid-module"
      moduleCode={isFa ? 'ماژول ۲-۱' : 'Module 2-1'}
      moduleTitle={isFa ? 'زبان Markdown؛ زبان مشترک مهندس، AI و وب' : 'Markdown (.md) & Mermaid Diagrams'}
      moduleSubtitle={
        isFa
          ? `۴۵ دقیقه · مستندسازی ساختاری و Mermaid برای ${ctx.disciplineShortFa} (${ctx.roleShortFa})`
          : '45 min · Clean documentation, Mermaid workflows & README.md identity'
      }
      steps={steps}
    />
  );
};

interface Session2GitDccModuleProps extends Session2ContextProps {
  activeTrackMetaphor: TrackMetaphorSummary;
}

export const Session2GitDccModule: React.FC<Session2GitDccModuleProps> = ({
  lang,
  activeTrackMetaphor,
  industryTrack = 'CIVIL_INFRA',
  disciplineId,
  roleId = 'technical_engineer',
  onLoadToSandbox,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  const ctx = getWorkspaceAdaptation(industryTrack, disciplineId, roleId);
  const handleSandbox = onLoadToSandbox ?? (() => {});

  const termLabel = ctx.isEveryday
    ? 'کنترل نسخه هوشمند فایل‌ها'
    : 'کنترل مدارک مهندسی و سازمانی (DCC)';

  const steps: FocusedModuleDeckStep[] = [
    {
      id: 's2-2-dcc-translation',
      title: isFa ? `ترجمه مفاهیم گیت و گیت‌هاب به زبان ${ctx.disciplineShortFa}` : 'Git & GitHub in DCC Terminology',
      category: termLabel,
      subtitle: isFa
        ? `۶۵ دقیقه · ${activeTrackMetaphor.githubFa} (${ctx.roleShortFa})`
        : '65 min · Repo, Commit (Rev), Branch, Diff & PR',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <div className="flex items-center justify-between flex-wrap gap-2">
            <p>
              گیت‌هاب مخصوص برنامه‌نویسان نیست؛ دقیق‌ترین <strong className="font-semibold">{termLabel}</strong> دنیاست که در
              فایل‌های «<strong className="font-semibold">{ctx.profile.orgUnitFa}</strong>» مشخص می‌کند{' '}
              <strong className="font-semibold">چه کسی، چه خطی، در چه ساعتی و به چه دلیلی</strong> سند یا شیت را اصلاح کرده است.
            </p>
            <button
              type="button"
              onClick={() => openAiCompanionWindow('https://github.com', 'github_dcc')}
              title="github.com"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--cpai-primary-strong)] hover:opacity-80 cursor-pointer"
            >
              <ModuleToolLogosStrip lang={lang} moduleKey="github" compact />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
            {[
              {
                term: 'Repository (Repo)',
                dcc: `معادل در ${ctx.disciplineShortFa}: پوشه مادر ${ctx.profile.repoSlug}`,
                desc: `بایگانی مرکزی برای نگهداری README، پرامپت‌ها، فایل‌های ${ctx.cleanCsvFileName} و تاریخچه کامل ریویژن‌های ${ctx.roleShortFa}.`
              },
              {
                term: 'Commit (ثبت Rev)',
                dcc: 'معادل: صدور ریویژن رسمی (Rev.00 → Rev.01)',
                desc: `ثبت نسخه جدید از گزارش ${ctx.profile.sourceANameFa} با پیام شفاف؛ به جای ساخت فایل‌های تکراری مثل _Final2، تمام تاریخچه روی یک فایل می‌ماند.`
              },
              {
                term: 'Diff (مقایسه خطوط)',
                dcc: 'معادل: خط‌کشی قرمز/سبز ممیزی (Redline)',
                desc: `نمایش دقیق خط‌به‌خط تفاوت دو نسخه در جدول ${ctx.primaryKpiFa}؛ موارد حذف‌شده قرمز و موارد جدید سبز نشان داده می‌شوند.`
              },
              {
                term: 'Branch (شاخه اصلاحی)',
                dcc: 'معادل: نسخه پیش‌نویس آزمایشی (Draft)',
                desc: `باز کردن یک کپی موازی مثل review-fixes برای اصلاح آمار ${ctx.profile.sourceANameFa} بدون دستکاری نسخه مصوب اصلی (main).`
              },
              {
                term: 'Pull Request (PR)',
                dcc: `معادل: درخواست بررسی و تایید برای ${ctx.roleShortFa}`,
                desc: 'درخواست ادغام شاخه اصلاحی به شاخه مصوب main پس از بررسی Diff و تایید مسئول یا سرپرست.'
              },
              {
                term: 'Merge Conflict',
                dcc: 'معادل: تداخل ویرایش هم‌زمان دو نفر',
                desc: 'وقتی دو همکار یک خط مشترک را هم‌زمان تغییر دهند، گیت‌هاب مانع بازنویسی کورکورانه می‌شود و انتخاب نسخه صحیح را نشان می‌دهد.'
              }
            ].map((item) => (
              <div
                key={item.term}
                className="p-5 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] space-y-2"
              >
                <div className="font-mono font-bold text-[15px] text-[var(--cpai-primary)]" dir="ltr">
                  {item.term}
                </div>
                <div className="text-[13px] font-semibold text-[var(--ok-ink)]">{item.dcc}</div>
                <p className="text-[15px] text-[var(--cpai-muted)] leading-[1.85]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ),
      takeaway: `در گیت‌هاب برای «${ctx.profile.orgUnitFa}» دیگر عبارت «فایل نهایی_واقعاً_نهایی» وجود ندارد؛ یک فایل واحد روی شاخه main دارید که با هر Commit و PR، ریویژن مستند می‌گیرد.`
    },
    {
      id: 's2-2-dcc-workflow-visual',
      title: isFa ? 'شبیه‌سازی جریان تغییر: از شاخه review-fixes تا Pull Request و Merge' : 'DCC Flow: Branch, Diff & PR',
      category: isFa ? 'نمای بصری و محیط وب' : 'Web UI & GitHub Desktop',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <p>
            برای کار روزمره «<strong className="font-semibold">{ctx.roleShortFa}</strong>» نیازی به حفظ دستورات خط فرمان (CLI) نیست!
            هم از محیط وب <CopyableCodeChip value="github.com" /> (دکمه ویرایش قلم، باز کردن شاخه و ثبت{' '}
            <CopyableCodeChip value="Commit changes" />) و هم از نرم‌افزار رایگان <CopyableCodeChip value="GitHub Desktop" /> با
            دکمه‌های گرافیکی می‌توانید تمام مراحل را اجرا کنید:
          </p>

          <DiagramWrapper
            titleFa="اینفوگرافیک فرآیند DCC: از Branch اصلاحی و بررسی Diff تا Merge نهایی روی main"
            titleEn="Engineering DCC Flow: Branch -> Commit -> PR -> Diff -> Merge"
            badgeFa="چرخه تایید"
            lang={lang}
          >
            <GitHubDccWorkflowDiagram lang={lang} />
          </DiagramWrapper>

          <DiagramWrapper
            titleFa="راهنمای تصویری دکمه‌های محیط وب گیت‌هاب هنگام ثبت Pull Request"
            titleEn="GitHub Web UI Guide for Pull Request & Diff Review"
            badgeFa="محیط گرافیکی"
            lang={lang}
          >
            <GitHubAnnotatedUiMockup lang={lang} />
          </DiagramWrapper>

          <CopyableCodeBox
            code={ctx.commitMessageSamples}
            title={`استاندارد پیام‌های ثبت ریویژن (Commit Messages) در ${ctx.disciplineShortFa}`}
            badge="Rev History"
            dir="rtl"
            lang={lang}
            copyLabel="کپی نمونه‌ها"
          />

          <AiPromptActionCard
            lang={lang}
            title={`نگارش پیام Commit و توضیح Pull Request برای ${ctx.disciplineShortFa} با AI`}
            description={`متن تغییر یا خروجی Diff فایل‌های «${ctx.profile.orgUnitFa}» را به مدل بدهید تا پیام Commit استاندارد و چک‌لیست PR برای ${ctx.roleShortFa} آماده کند.`}
            prompt={ctx.aiPrompts.s2_2_git_commit_pr}
            badge="Commit + PR Prompt"
            onLoadToSandbox={handleSandbox}
          />
        </div>
      ),
      takeaway: `تغییرات حساس ${ctx.primaryKpiFa} را ابتدا روی شاخه اصلاحی (review-fixes) ثبت کنید، تفاوت‌ها را در Diff چک کنید و با Pull Request به شاخه مصوب main منتقل نمایید.`
    }
  ];

  return (
    <FocusedModuleDeck
      lang={lang}
      testId="session2-git-dcc-module"
      moduleCode={isFa ? 'ماژول ۲-۲' : 'Module 2-2'}
      moduleTitle={isFa ? 'گیت و گیت‌هاب به زبان کنترل مدارک (DCC)' : 'Git & GitHub as Engineering DCC'}
      moduleSubtitle={
        isFa
          ? `۶۵ دقیقه · کنترل ریویژن ${ctx.disciplineShortFa} برای ${ctx.roleShortFa} بدون پیچیدگی CLI`
          : '65 min · Repo, Commit, Diff, Branch/PR & GitHub Desktop without CLI complexity'
      }
      steps={steps}
    />
  );
};

export const Session2StaticDeployModule: React.FC<Session2ContextProps> = ({
  lang,
  industryTrack = 'CIVIL_INFRA',
  disciplineId,
  roleId = 'technical_engineer',
  onLoadToSandbox,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  const ctx = getWorkspaceAdaptation(industryTrack, disciplineId, roleId);
  const handleSandbox = onLoadToSandbox ?? (() => {});

  const steps: FocusedModuleDeckStep[] = [
    {
      id: 's2-3-what-is-static',
      title: isFa ? 'پروژه استاتیک چیست و چرا بدون سرور منتشر می‌شود؟' : 'What is a Static Site? (Zero-Server Web)',
      category: isFa ? 'دیپلوی بدون سرور' : 'Serverless Hosting',
      subtitle: isFa
        ? `۶۵ دقیقه · تبدیل داشبورد ${ctx.disciplineShortFa} به لینک زنده روی وب`
        : '65 min · HTML/CSS/JS portals, GitHub Pages, Vercel & Netlify',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <p>
            وقتی Claude Artifacts یا Gemini Canvas برای «<strong className="font-semibold">{ctx.profile.orgUnitFa}</strong>» یک گزارش
            تعاملی یا داشبورد پایش <CopyableCodeChip value={ctx.primaryKpiFa} /> با فرمت <CopyableCodeChip value="HTML / CSS / JS" />{' '}
            می‌سازد، به آن یک <strong className="font-semibold">پروژه استاتیک (Static Project)</strong> می‌گویند؛ یعنی همه نمودارها و
            محاسبات داخل مرورگر «{ctx.roleTone.roleSlideAudienceFa}» اجرا می‌شود و اصلاً نیازی به خرید هاست یا سرور ندارید!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-[#1f5163] dark:text-[#6fb3c6]">
                <Globe className="w-4 h-4 shrink-0" />
                <span>۱. GitHub Pages (رایگان و فوری)</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                مستقیم از داخل تنظیمات مخزن <CopyableCodeChip value={ctx.profile.repoSlug} /> با ۲ کلیک فعال می‌شود و لینک همیشگی{' '}
                <CopyableCodeChip value="username.github.io/repo" /> به شما می‌دهد.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400">
                <Rocket className="w-4 h-4 shrink-0" />
                <span>۲. Vercel و Netlify</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                سکوهای حرفه‌ای انتشار سریع؛ حتی روی مخازن <CopyableCodeChip value="Private" /> هم لینک اختصاصی سریع و گواهی امنیتی
                HTTPS خودکار برای {ctx.roleShortFa} می‌سازند.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-purple-700 dark:text-purple-400">
                <GitBranch className="w-4 h-4 shrink-0" />
                <span>۳. معجزه Auto-Deploy</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                لینک ثابت می‌ماند! شما فقط عدد <CopyableCodeChip value={ctx.primaryKpiFa} /> را در{' '}
                <CopyableCodeChip value="index.html" /> تغییر می‌دهید و Commit می‌زنید؛ سایت در کمتر از ۶۰ ثانیه خودکار آپدیت می‌شود.
              </p>
            </div>
          </div>
        </div>
      ),
      takeaway: `ارسال فایل HTML در پیام‌رسان قدیمی شده است؛ با قرار دادن index.html روی GitHub Pages یا Vercel، یک لینک همیشه به‌روز به «${ctx.roleTone.roleSlideAudienceFa}» بدهید.`
    },
    {
      id: 's2-3-pages-deploy-steps',
      title: isFa ? 'فایل آماده index.html و فعال‌سازی GitHub Pages در ۳ گام' : 'Live Deploy with index.html & GitHub Pages',
      category: isFa ? 'تمرین دیپلوی زنده' : 'Live Hands-On Deploy',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <div className="p-4 rounded-[var(--cpai-radius)] bg-emerald-500/10 border border-emerald-500/30 space-y-2 text-xs sm:text-sm">
            <div className="font-bold text-emerald-800 dark:text-emerald-300">گام‌های انتشار زنده در GitHub Pages:</div>
            <ol className="list-decimal list-inside space-y-1 text-[var(--cpai-text)] leading-relaxed">
              <li>
                کد زیر را با نام دقیق <CopyableCodeChip value="index.html" /> داخل ریشه مخزن گیت‌هاب ایجاد و Commit کنید.
              </li>
              <li>
                در مخزن وارد تب <CopyableCodeChip value="Settings → Pages" /> شوید.
              </li>
              <li>
                زیر بخش Build and deployment گزینه <CopyableCodeChip value="Deploy from a branch" /> را انتخاب کرده، شاخه را{' '}
                <CopyableCodeChip value="main" /> و پوشه را <CopyableCodeChip value="/ (root)" /> بگذارید و Save بزنید.
              </li>
              <li>
                پس از حدود ۳۰ ثانیه، لینک زنده بالای همان صفحه ظاهر می‌شود؛ حالا وضعیت{' '}
                <CopyableCodeChip value={ctx.profile.sourceANameFa} /> را تغییر دهید و Commit بزنید تا Auto-Deploy را ببینید!
              </li>
            </ol>
          </div>

          <CopyableCodeBox
            code={ctx.staticDashboardHtml}
            title={`index.html — پورتال زنده ${ctx.disciplineShortFa} (${ctx.roleShortFa})`}
            badge="Static HTML"
            dir="ltr"
            lang={lang}
            maxHeightClass="max-h-72"
            copyLabel="کپی index.html"
          />

          <AiPromptActionCard
            lang={lang}
            title={`تولید کد کامل داشبورد index.html برای ${ctx.disciplineShortFa} با AI`}
            description={`از مدل زبانی بخواهید فایل تک‌صفحه‌ای راست‌به‌چپ برای «${ctx.profile.orgUnitFa}» با کارت‌های ${ctx.primaryKpiFa} و جدول وضعیت بسازد تا مستقیم روی GitHub Pages منتشر کنید.`}
            prompt={ctx.aiPrompts.s2_3_static_html}
            badge="Static Site Prompt"
            onLoadToSandbox={handleSandbox}
          />
        </div>
      ),
      takeaway:
        'نام فایل صفحه اصلی پورتال حتماً باید index.html با حروف کوچک باشد تا GitHub Pages، Vercel و Netlify آن را به عنوان صفحه پیش‌فرض آدرس اصلی بشناسند.'
    }
  ];

  return (
    <FocusedModuleDeck
      lang={lang}
      testId="session2-static-deploy-module"
      moduleCode={isFa ? 'ماژول ۲-۳' : 'Module 2-3'}
      moduleTitle={
        isFa ? 'دیپلوی پروژه‌های استاتیک (انتشار آنلاین بدون سرور)' : 'Static Project Deployment (Pages, Vercel & Netlify)'
      }
      moduleSubtitle={
        isFa
          ? `۶۵ دقیقه · انتشار زنده پورتال ${ctx.disciplineShortFa} برای ${ctx.roleShortFa}`
          : '65 min · Publishing interactive HTML dashboards live with Auto-Deploy'
      }
      steps={steps}
    />
  );
};

export const Session2GithubOpsModule: React.FC<Session2ContextProps> = ({
  lang,
  industryTrack = 'CIVIL_INFRA',
  disciplineId,
  roleId = 'technical_engineer',
  onLoadToSandbox,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  const ctx = getWorkspaceAdaptation(industryTrack, disciplineId, roleId);
  const handleSandbox = onLoadToSandbox ?? (() => {});

  const gitignoreTemplate = `# فایل‌های موقت سیستم‌عامل
.DS_Store
Thumbs.db

# فایل‌های رمز، کلید API و تنظیمات محرمانه (هرگز نباید Commit شوند!)
.env
.env.local
*.key
*.pem
secrets.json

# خروجی‌های موقت آفیس و پشتیبان‌ها در ${ctx.profile.repoSlug}
~$*.xlsx
~$*.docx
*.tmp`;

  const steps: FocusedModuleDeckStep[] = [
    {
      id: 's2-4-issues-kanban',
      title: isFa ? 'پانچ‌لیست (Issues) و برد کانبان (GitHub Projects)' : 'Issues Punch List & Kanban Projects',
      category: isFa ? 'مدیریت عدم‌انطباق و اقدام' : 'Audit Tracking',
      subtitle: isFa
        ? `۶۵ دقیقه · ردیابی موارد ${ctx.disciplineShortFa}، فریز نسخه و امنیت مخزن`
        : '65 min · Issues, Kanban, Releases, Templates, Wiki & .gitignore',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#1f5163] dark:text-[#6fb3c6]">
                <Kanban className="w-4 h-4 shrink-0" />
                <span>GitHub Issues &amp; Projects (پانچ‌لیست و کانبان)</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                به جای نوشتن اشکالات یا کارهای عقب‌مانده «{ctx.profile.orgUnitFa}» داخل اکسل یا پیام‌رسان، برای هر تذکر یک{' '}
                <CopyableCodeChip value="Issue" /> با برچسب‌های <CopyableCodeChip value="High" />،{' '}
                <CopyableCodeChip value={ctx.isEveryday ? 'Family' : 'Contractual'} /> و <CopyableCodeChip value="Review" /> ثبت
                کنید و روی برد کانبان (<CopyableCodeChip value="To Do" /> / <CopyableCodeChip value="In Progress" /> /{' '}
                <CopyableCodeChip value="Done" />) بچینید.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
              <div className="flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400">
                <Tag className="w-4 h-4 shrink-0" />
                <span>بستن خودکار پانچ‌لیست با پیام Commit</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                اگر در پیام کامیت اصلاحی عبارت <CopyableCodeChip value="Closes #1" /> یا{' '}
                <CopyableCodeChip value="Fixes #1" /> را بنویسید، به محض ثبت و Merge کامیت، آن مورد مربوط به{' '}
                <strong className="font-semibold">{ctx.profile.sourceANameFa}</strong> خودکار بسته و به ریویژن پیوند داده می‌شود!
              </p>
            </div>
          </div>

          <CopyableCodeBox
            code={ctx.punchCommitExample}
            title={`نمونه پیام Commit برای بستن خودکار Issue در ${ctx.disciplineShortFa}`}
            badge="Auto-Close Issue"
            dir="rtl"
            lang={lang}
            copyLabel="کپی پیام"
          />
        </div>
      ),
      takeaway: `پیوند بین Issue (#شماره) و Commit باعث می‌شود هر مورد اصلاحی ${ctx.disciplineShortFa} دقیقاً با مدرک و تاریخ ثبت برای ${ctx.roleShortFa} بسته شود و قابل ردیابی بماند.`
    },
    {
      id: 's2-4-releases-templates-wiki',
      title: isFa ? 'فریز نسخه رسمی (Releases)، Template Repositories و Wiki' : 'Releases (ZIP), Templates & Wiki',
      category: isFa ? 'آرشیو نسخه‌های رسمی' : 'Releases & Knowledge',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-purple-700 dark:text-purple-400">
                <Archive className="w-4 h-4 shrink-0" />
                <span>Releases &amp; Tags</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                هرگاه گزارش یک دوره در «{ctx.profile.orgUnitFa}» تایید قطعی شد، با ساخت Tag و Release مثل{' '}
                <CopyableCodeChip value="v1.0 - Rev.01" /> از تمام فایل‌ها یک <CopyableCodeChip value="ZIP" /> فریز‌شده با یادداشت
                رسمی می‌سازید.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-[#1f5163] dark:text-[#6fb3c6]">
                <FileCode2 className="w-4 h-4 shrink-0" />
                <span>Template Repositories</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                تیک <CopyableCodeChip value="Template repository" /> را بزنید تا برای پروژه‌ها یا ماه‌های بعدی{' '}
                {ctx.profile.unitPluralFa}، کل ساختار README، پوشه‌ها و قالب index.html با یک کلیک تکثیر شود.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>GitHub Wiki</span>
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                پایگاه دانش چندصفحه‌ای شامل استانداردهای <CopyableCodeChip value={ctx.primaryStandardFa} /> و فرمول‌های{' '}
                {ctx.primaryKpiFa} به زبان Markdown بدون شلوغ کردن پوشه فایل‌های اصلی.
              </p>
            </div>
          </div>

          <CopyableCodeBox
            code={ctx.releaseNotesSample}
            title={`الگوی یادداشت انتشار رسمی (Release Notes) برای ${ctx.disciplineShortFa}`}
            badge="Release Notes"
            dir="rtl"
            lang={lang}
            copyLabel="کپی Release Notes"
          />

          <AiPromptActionCard
            lang={lang}
            title={`ساخت Issues، Release Notes و .gitignore برای ${ctx.disciplineShortFa} با AI`}
            description={`لیست تذکرات یا کارهای نیمه‌تمام «${ctx.profile.orgUnitFa}» را بدهید تا AI کارت‌های Issue، یادداشت Release و فایل امنیتی .gitignore بسازد.`}
            prompt={ctx.aiPrompts.s2_4_issues_release}
            badge="Issues & Release AI"
            onLoadToSandbox={handleSandbox}
          />
        </div>
      ),
      takeaway: `Commit تاریخچه روزانه کار است، اما Release یعنی «مُهر رسمی اتمام نسخه Rev.01 برای ${ctx.roleShortFa}» همراه با خروجی ZIP یکپارچه.`
    },
    {
      id: 's2-4-visibility-gitignore',
      title: isFa ? 'تفکیک Public و Private و اصول امنیت داده با .gitignore' : 'Public vs Private & .gitignore Hygiene',
      category: isFa ? 'امنیت مخزن' : 'Repository Security',
      content: (
        <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-[var(--cpai-text)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-amber-500/10 border border-amber-500/30 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300">
                <Lock className="w-4 h-4 shrink-0" />
                <span>چه زمانی Public و چه زمانی Private؟</span>
              </div>
              <p className="text-[var(--cpai-text)] leading-relaxed">
                برای انتشار پورتال رایگان یا تمرین‌های آموزشی می‌توان از <CopyableCodeChip value="Public" /> استفاده کرد؛ اما تمام
                مخازن حاوی ارقام واقعی «{ctx.profile.orgUnitFa}»، کلیدهای دسترسی یا اطلاعات مالی و فردی حتماً باید{' '}
                <CopyableCodeChip value="Private" /> باشند.
              </p>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-rose-500/10 border border-rose-500/30 space-y-1.5">
              <div className="font-bold text-rose-800 dark:text-rose-300">
                قانون طلایی: هرگز رمز، PAT و <CopyableCodeChip value=".env" /> را آپلود نکنید!
              </div>
              <p className="text-[var(--cpai-text)] leading-relaxed">
                اگر یک فایل کلید API یا <CopyableCodeChip value=".env" /> روی مخزن Public برود، ربات‌ها در چند ثانیه آن را شکار
                می‌کنند. فایل <CopyableCodeChip value=".gitignore" /> مثل نگهبان دم در مخزن اجازه نمی‌دهد فایل‌های حساس وارد Commit
                شوند.
              </p>
            </div>
          </div>

          <CopyableCodeBox
            code={gitignoreTemplate}
            title=".gitignore — فایل استاندارد جلوگیری از آپلود کلیدهای محرمانه و فایل‌های موقت"
            badge=".gitignore"
            dir="ltr"
            lang={lang}
            copyLabel="کپی .gitignore"
          />
        </div>
      ),
      takeaway: `اسناد حساس «${ctx.profile.orgUnitFa}» همیشه در مخزن Private قرار می‌گیرند و وجود .gitignore از ثبت تصادفی کلیدهای محرمانه و فایل‌های موقت آفیس جلوگیری می‌کند.`
    }
  ];

  return (
    <FocusedModuleDeck
      lang={lang}
      testId="session2-github-ops-module"
      moduleCode={isFa ? 'ماژول ۲-۴' : 'Module 2-4'}
      moduleTitle={
        isFa ? 'سایر کاربردهای گیت‌هاب در سطح پروژه‌های استاتیک' : 'GitHub Issues, Releases, Templates & Security'
      }
      moduleSubtitle={
        isFa
          ? `۶۵ دقیقه · پانچ‌لیست Issues، فریز نسخه و امنیت برای ${ctx.disciplineShortFa}`
          : '65 min · Kanban Issues, ZIP Releases, Template Repos, Wiki & .gitignore'
      }
      steps={steps}
    />
  );
};
