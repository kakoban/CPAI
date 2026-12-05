import React from 'react';
import { ArrowRight, ExternalLink, Wrench } from 'lucide-react';
import { Language } from '../../types/cpmai';
import { MCP_TROUBLESHOOTING_TABLE } from '../../data/mcp_masterclass_curriculum';
import { CopyableCodeChip, RichInlineText } from '../learning/RichTextAndCode';
import { openAiCompanionWindow } from '../../utils/companionWindow';

interface McpReferencePanelProps {
  lang: Language;
  onBackToLesson: () => void;
}

/**
 * Calm reference view for Cloud Remote MCP Protocol:
 * 1) 3 core architectural pillars (USB-C, Host/Client/Remote Server, Zero-CLI Connectors)
 * 2) Comparison table across No-Login Instant vs OAuth vs Test-Mode Remote MCPs
 * 3) Trusted Official Directories
 */
export const McpArchitectureComparisonPanel: React.FC<McpReferencePanelProps> = ({
  lang,
  onBackToLesson
}) => {
  const isFa = lang === 'fa';

  const directories = [
    { label: 'github.com/modelcontextprotocol/servers', href: 'https://github.com/modelcontextprotocol/servers' },
    { label: 'smithery.ai', href: 'https://smithery.ai' },
    { label: 'glama.ai/mcp/servers', href: 'https://glama.ai/mcp/servers' },
    { label: 'mcp.so', href: 'https://mcp.so' }
  ];

  return (
    <article className="space-y-8" data-testid="mcp-comparison-view">
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[var(--cpai-border)]">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-[var(--cpai-muted)]">
            {isFa
              ? 'مرجع معماری ابری و منابع · Cloud Remote MCP'
              : 'Cloud Architecture & Sources · Remote MCP'}
          </div>
          <h3 className="cpai-lesson-title">
            {isFa
              ? 'معماری Remote MCP ابری، مدل‌های اتصال و دایرکتوری‌های رسمی'
              : 'Remote Cloud MCP Architecture, Auth Modes & Official Directories'}
          </h3>
          <p className="cpai-lesson-lead">
            {isFa
              ? 'نمای کلی استاندارد اتصال مستقیم کلود به سرویس‌های ابری از طریق لینک HTTPS و بخش Connectors بدون نیاز به کامند پرومپت یا نصب نرم‌افزار محلی.'
              : 'High-level overview of connecting Claude directly to remote cloud MCP servers via URL and Connectors UI.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToLesson}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[var(--cpai-radius)] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-sm font-medium text-[var(--cpai-text)] transition-colors shrink-0 self-start cursor-pointer"
        >
          <ArrowRight aria-hidden="true" className="w-4 h-4" />
          <span>{isFa ? 'بازگشت به درس' : 'Back to lesson'}</span>
        </button>
      </header>

      {/* 3 Calm Architectural Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <section className="p-5 rounded-xl bg-[var(--cpai-bg)] border border-[var(--cpai-border)] space-y-2.5">
          <div className="text-xs font-medium text-[var(--cpai-muted)]">۰۱ · استاندارد اتصال</div>
          <h4 className="text-base font-semibold text-[var(--cpai-text)]">
            پورت USB-C ابری هوش مصنوعی
          </h4>
          <p className="text-sm leading-[1.85] text-[var(--cpai-text)]">
            پروتکل متن‌باز معرفی‌شده توسط Anthropic که کلود را از «اتاق دربسته» خارج می‌کند تا مستقیماً به Canva، Notion، دیتابیس، GitHub و سایر سرویس‌های ابری با یک استاندارد واحد وصل شود.
          </p>
        </section>

        <section className="p-5 rounded-xl bg-[var(--cpai-primary-soft)] border border-[var(--cpai-primary)] space-y-2.5">
          <div className="text-xs font-semibold text-[var(--cpai-primary-strong)]">۰۲ · معماری ابری بدون نصب</div>
          <h4 className="text-base font-semibold text-[var(--cpai-text)]">
            Host، Client داخلی و Remote Server
          </h4>
          <p className="text-sm leading-[1.85] text-[var(--cpai-text)]">
            محیط <strong className="font-semibold">Claude (وب یا دسکتاپ)</strong> نقش Host را دارد،{' '}
            <strong className="font-semibold">Client</strong> به‌صورت داخلی پیام شما را ترجمه می‌کند و{' '}
            <strong className="font-semibold">Remote MCP Server</strong> روی سرور شرکت میزبان با لینک HTTPS عملیات واقعی را انجام می‌دهد.
          </p>
        </section>

        <section className="p-5 rounded-xl bg-[var(--cpai-bg)] border border-[var(--cpai-border)] space-y-2.5">
          <div className="text-xs font-medium text-[var(--cpai-muted)]">۰۳ · اتصال ۳۰ ثانیه‌ای</div>
          <h4 className="text-base font-semibold text-[var(--cpai-text)]">
            فقط از طریق Settings → Connectors
          </h4>
          <p className="text-sm leading-[1.85] text-[var(--cpai-text)]">
            کافی است آدرس سرور را در بخش{' '}
            <CopyableCodeChip value="Add custom connector" />{' '}
            ثبت کنید و در چت نام ابزار را صریح بنویسید؛ بدون ترمینال و بدون درگیری با نصب کد!
          </p>
        </section>
      </div>

      {/* Semantic 3-Row Remote Auth Modes Table */}
      <section className="space-y-3">
        <h4 className="text-base font-semibold text-[var(--cpai-text)]">
          مقایسه ۳ مدل دسترسی در سرورهای Remote MCP ابری
        </h4>
        <div className="overflow-x-auto rounded-xl border border-[var(--cpai-border)]">
          <table className="w-full text-right text-sm border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-[var(--cpai-surface-subtle)] border-b border-[var(--cpai-border)] text-[var(--cpai-text)]">
                <th scope="col" className="p-3.5 font-semibold">مدل دسترسی سرور</th>
                <th scope="col" className="p-3.5 font-semibold">پیش‌نیاز اتصال</th>
                <th scope="col" className="p-3.5 font-semibold">مثال‌های کلیدی در این کارگاه</th>
                <th scope="col" className="p-3.5 font-semibold">توصیه برای شروع کلاس</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--cpai-border)] text-[var(--cpai-text)] bg-[var(--cpai-surface)]">
              <tr>
                <th scope="row" className="p-3.5 font-semibold text-emerald-700 dark:text-emerald-300">
                  ۱. رایگان و بدون لاگین (Instant)
                </th>
                <td className="p-3.5">فقط جای‌گذاری Remote URL در Connectors</td>
                <td className="p-3.5 font-medium">DeepWiki · Context7</td>
                <td className="p-3.5 text-[var(--cpai-muted)]">سریع‌ترین گزینه برای اولین تست عملی در کمتر از ۳۰ ثانیه</td>
              </tr>
              <tr>
                <th scope="row" className="p-3.5 font-semibold text-[var(--cpai-primary-strong)]">
                  ۲. ورود امن OAuth با اکانت شخصی
                </th>
                <td className="p-3.5">تایید یک‌پارچگی با اکانت ابزار مقصد</td>
                <td className="p-3.5 font-medium">Canva · Notion · Supabase · Neon · Hugging Face · Figma · GitHub · Linear</td>
                <td className="p-3.5 text-[var(--cpai-muted)]">مناسب طراحی اسلاید، دیتابیس و مدیریت واقعی پروژه</td>
              </tr>
              <tr>
                <th scope="row" className="p-3.5 font-semibold text-amber-700 dark:text-amber-300">
                  ۳. حالت آزمایشی امن (Test Mode)
                </th>
                <td className="p-3.5">اکانت تست / بدون تراکنش مالی واقعی</td>
                <td className="p-3.5 font-medium">Stripe (Test Mode)</td>
                <td className="p-3.5 text-[var(--cpai-muted)]">آزمایش خودکارسازی فاکتور و لینک پرداخت بدون ریسک مالی</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4 Official MCP Directories */}
      <section className="p-5 rounded-xl bg-[var(--cpai-bg)] border border-[var(--cpai-border)] space-y-4">
        <div className="space-y-1">
          <h4 className="text-base font-semibold text-[var(--cpai-text)]">
            ۴ دایرکتوری رسمی برای کشف سرورهای MCP جدیدتر
          </h4>
          <p className="text-sm text-[var(--cpai-muted)] leading-relaxed">
            علاوه بر ۱۱ سرور آماده داخل «جعبه ابزار سرورهای ابری»، می‌توانید در این مراجع رسمی هم سرورهای ابری جدید ابزارهای سازمانی را پیدا کنید:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" dir="ltr">
          {directories.map((dir) => (
            <button
              key={dir.href}
              type="button"
              onClick={() => openAiCompanionWindow(dir.href, 'mcp_dir')}
              className="min-h-[44px] px-3.5 py-2.5 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] hover:border-[var(--cpai-primary)] text-[var(--cpai-primary-strong)] font-mono text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span className="break-all">{dir.label}</span>
              <ExternalLink aria-hidden="true" className="w-4 h-4 shrink-0" />
            </button>
          ))}
        </div>

        <div className="p-3.5 rounded-[var(--cpai-radius)] bg-[var(--cpai-success-bg)] border border-[var(--cpai-success-border)] text-sm text-[var(--cpai-text)] leading-relaxed">
          <strong className="font-semibold text-[var(--cpai-success-text)]">یادآوری کلیدی: </strong>
          هنگام استفاده از Remote MCPهای ابری هیچ نیازی به ویرایش دستی فایل JSON یا باز کردن کامند پرومپت ندارید؛ همه تنظیمات از بخش گرافیکی <strong>Connectors</strong> انجام می‌شود.
        </div>
      </section>
    </article>
  );
};

/**
 * Calm 7-row Remote MCP Troubleshooting Reference Table.
 */
export const McpTroubleshootingPanel: React.FC<McpReferencePanelProps> = ({
  lang,
  onBackToLesson
}) => {
  const isFa = lang === 'fa';

  return (
    <article className="space-y-6" data-testid="mcp-troubleshooting-view">
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[var(--cpai-border)]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--cpai-muted)]">
            <Wrench aria-hidden="true" className="w-3.5 h-3.5 text-[var(--cpai-primary)]" />
            <span>Remote MCP Troubleshooting</span>
          </div>
          <h3 className="cpai-lesson-title">
            {isFa
              ? 'جدول مرجع عیب‌یابی: ۷ مشکل پرتکرار در اتصال Remote MCPهای ابری'
              : 'Troubleshooting Reference: 7 Common Remote Connector Issues'}
          </h3>
          <p className="cpai-lesson-lead">
            {isFa
              ? 'اگر هنگام اتصال یک سرور ابری در بخش Connectors یا اجرای پرامپت به خطا برخوردید، علت و راه‌حل قطعی را اینجا بررسی کنید.'
              : 'Quick diagnostics and verified fixes for Remote MCP connector and OAuth issues in Claude.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToLesson}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[var(--cpai-radius)] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-sm font-medium text-[var(--cpai-text)] transition-colors shrink-0 self-start cursor-pointer"
        >
          <ArrowRight aria-hidden="true" className="w-4 h-4" />
          <span>{isFa ? 'بازگشت به درس' : 'Back to lesson'}</span>
        </button>
      </header>

      <div className="overflow-x-auto rounded-xl border border-[var(--cpai-border)]">
        <table className="w-full text-right text-sm border-collapse min-w-[640px]">
          <thead>
            <tr className="bg-[var(--cpai-surface-subtle)] border-b border-[var(--cpai-border)] text-[var(--cpai-text)]">
              <th scope="col" className="p-3.5 font-semibold w-[28%]">خطا / مشکل مشاهده‌شده</th>
              <th scope="col" className="p-3.5 font-semibold w-[32%]">علت اصلی</th>
              <th scope="col" className="p-3.5 font-semibold w-[40%]">راه‌حل سریع و قطعی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--cpai-border)] bg-[var(--cpai-surface)]">
            {MCP_TROUBLESHOOTING_TABLE.map((row, rIdx) => (
              <tr key={rIdx} className="align-top">
                <th scope="row" className="p-3.5 font-semibold text-[var(--cpai-error)]">
                  <RichInlineText text={row.errorTitle} />
                </th>
                <td className="p-3.5 text-[var(--cpai-muted)] leading-relaxed">
                  <RichInlineText text={row.causeFa} />
                </td>
                <td className="p-3.5 text-[var(--cpai-text)] leading-relaxed">
                  <RichInlineText text={row.solutionFa} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
};
