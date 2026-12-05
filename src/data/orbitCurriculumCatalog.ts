export type OrbitSessionId = 's1' | 's_dcc' | 's2' | 's_nlm' | 's3' | 's4' | 's_db' | 's5';

export interface OrbitModuleCatalogItem {
  id: string;
  sessionId: OrbitSessionId;
  sessionNumFa: string;
  sessionTitleFa: string;
  num: string;
  titleFa: string;
  titleEn: string;
  subFa: string;
  deliverableFa: string;
  expectedOutcomesFa: string[];
}

export interface OrbitSessionCatalogGroup {
  id: OrbitSessionId;
  numFa: string;
  titleFa: string;
  modules: OrbitModuleCatalogItem[];
}

export const ORBIT_MODULES_CATALOG: OrbitModuleCatalogItem[] = [
  // Session 1: Microsoft Office + Google Workspace & Apps Script Automation
  {
    id: 's1_ws_intro',
    sessionId: 's1',
    sessionNumFa: 'جلسه ۱',
    sessionTitleFa: 'ترکیب هوشمند مایکروسافت و گوگل؛ از اکسل و VBA تا ورک‌اسپیس',
    num: '۱-۱',
    titleFa: 'دموی ۱۵ دقیقه‌ای خروجی نهایی و معماری ترکیبی آفیس و گوگل',
    titleEn: '15-Min Final Demo & Office + Workspace Architecture',
    subFa: 'چشم‌انداز خط تولید اتوماتیک از اکسل دسکتاپ تا ورک‌اسپیس ابری + پرامپت AI (۳۰ دقیقه)',
    deliverableFa: 'ترسیم نقشه جریان داده میان Excel/VBA و Drive، Sheets، Forms، Gmail و Calendar',
    expectedOutcomesFa: [
      'شناخت نقش هر ابزار در ترکیب مایکروسافت و گوگل: Excel/VBA برای فایل دسکتاپ، Drive/Sheets/Forms/Apps Script برای تیم آنلاین',
      'مشاهده عینی خروجی نهایی دوره و نحوه تبدیل کارهای تکراری ۱۵ و ۳۰ دقیقه‌ای به اتوماسیون با AI'
    ]
  },
  {
    id: 's1_office_evm',
    sessionId: 's1',
    sessionNumFa: 'جلسه ۱',
    sessionTitleFa: 'ترکیب هوشمند مایکروسافت و گوگل؛ از اکسل و VBA تا ورک‌اسپیس',
    num: '۱-۲',
    titleFa: 'خودکارسازی اکسل و آفیس (EVM، ماکرو VBA و جاوااسکریپت + AI)',
    titleEn: 'Excel & Office EVM Automation (VBA, JS + AI)',
    subFa: 'مرجع ۵ بسته EVM، یونیکد فارسی VBA با ChrW، HTML آفلاین، Office Scripts و ۱۱ تمرین (۶۰ دقیقه)',
    deliverableFa: 'تحلیل ۵ بسته EVM، اجرای ماکرو VBA با متن فارسی سالم یا داشبورد آفلاین HTML+JS با پرامپت‌های AI',
    expectedOutcomesFa: [
      'تسلط بر فرمول‌های PV، EV، CPI، SPI، EAC و تله TCPI هنگام AC > BAC روی داده‌های کسب‌وکار/دیسیپلین خودتان',
      'انتخاب درست و اجرای ماکرو VBA دسکتاپ (با تابع یونیکد U/Q)، HTML+JS آفلاین و Office Scripts به‌کمک پرامپت‌نویسی به AI'
    ]
  },
  {
    id: 's1_drive_archive',
    sessionId: 's1',
    sessionNumFa: 'جلسه ۱',
    sessionTitleFa: 'ترکیب هوشمند مایکروسافت و گوگل؛ از اکسل و VBA تا ورک‌اسپیس',
    num: '۱-۳',
    titleFa: 'گوگل درایو؛ معماری آرشیو و همگام‌سازی',
    titleEn: 'Google Drive: Archive Architecture & Desktop Sync',
    subFa: 'ساختار پوشه مشترک، سطوح دسترسی، نسخه‌بندی و سینک دسکتاپ + پرامپت ممیزی AI (۵۰ دقیقه)',
    deliverableFa: 'ساخت درختواره استاندارد پوشه با سطوح دسترسی، بازیابی نسخه و دستور ممیزی درایو با جمینای',
    expectedOutcomesFa: [
      'تشخیص تفاوت My Drive و Shared Drives و پیاده‌سازی استاندارد نام‌گذاری ماشین‌خوان متناسب با دیسیپلین انتخابی',
      'مدیریت دقیق دسترسی Viewer/Commenter/Editor، بازیابی نسخه بدون تغییر لینک و همگام‌سازی فایل‌های آفیس با Drive for Desktop'
    ]
  },
  {
    id: 's1_sheets_forms',
    sessionId: 's1',
    sessionNumFa: 'جلسه ۱',
    sessionTitleFa: 'ترکیب هوشمند مایکروسافت و گوگل؛ از اکسل و VBA تا ورک‌اسپیس',
    num: '۱-۴',
    titleFa: 'گوگل شیت و فرمز؛ از اکسل جزیره‌ای تا دیتابیس ماشین‌خوان',
    titleEn: 'Google Sheets & Forms: Machine-Readable Data Pipeline',
    subFa: 'حذف سلول‌های Merge، تجمیع خودکار با IMPORTRANGE + QUERY و تولید فرمول با AI (۶۰ دقیقه)',
    deliverableFa: 'تمیزسازی جدول خام، طراحی Google Form ضد خطا و تجمیع چند منبع با IMPORTRANGE و QUERY همراه با پرامپت AI',
    expectedOutcomesFa: [
      'تبدیل جداول دارای Merge به Flat Table همراه با Data Validation و اتصال مستقیم Google Forms به شیت',
      'نگارش فرمول تجمیعی {IMPORTRANGE; IMPORTRANGE} + QUERY فیلترشده و حل خطاهایی مثل #REF! و #VALUE! به کمک مدل زبانی'
    ]
  },
  {
    id: 's1_calendar_docs',
    sessionId: 's1',
    sessionNumFa: 'جلسه ۱',
    sessionTitleFa: 'ترکیب هوشمند مایکروسافت و گوگل؛ از اکسل و VBA تا ورک‌اسپیس',
    num: '۱-۵',
    titleFa: 'کلندر، جیمیل، داکس و اسلایدز؛ دفتر کار یکپارچه',
    titleEn: 'Calendar, Gmail, Docs & Slides: Connected Office',
    subFa: 'اتصال مصوبات و نمودارهای زنده به گزارش‌ها + تولید متن مدیریتی با AI (۴۵ دقیقه)',
    deliverableFa: 'لینک زنده دو نمودار Sheets داخل Google Slides، استفاده از Smart Chips (@) در Docs و ساخت فیلتر Gmail و رویداد Calendar با AI',
    expectedOutcomesFa: [
      'به‌روزرسانی تک‌کلیک اسلایدهای مدیریتی از طریق نمودارهای لینک‌شده Sheets و نگارش کپشن/خلاصه کنار نمودار با پرامپت AI',
      'ساخت تقویم مشترک مایلستون‌ها، قالب صورت‌جلسه @ در Docs و فیلتر خودکار نامه‌ها در Gmail'
    ]
  },
  {
    id: 's1_apps_script',
    sessionId: 's1',
    sessionNumFa: 'جلسه ۱',
    sessionTitleFa: 'ترکیب هوشمند مایکروسافت و گوگل؛ از اکسل و VBA تا ورک‌اسپیس',
    num: '۱-۶',
    titleFa: 'گوگل اپس‌اسکریپت (Apps Script)؛ اتوماسیون با AI',
    titleEn: 'Google Apps Script: No-Code Automation with AI',
    subFa: 'ساخت دکمه‌ها، پوشه‌سازی و ایمیل‌های هشدار خودکار بدون کدنویسی دستی (۵۵ دقیقه)',
    deliverableFa: 'اجرای واقعی اسکریپت پوشه‌ساز Drive از منوی شیت و اسکریپت هشدار ایمیل/تقویم تولیدشده با پرامپت AI',
    expectedOutcomesFa: [
      'آشنایی با محیط Apps Script داخل Sheets/Drive و استفاده از پرامپت استاندارد برای ساخت و دیباگ اسکریپت‌های ایمن',
      'ایجاد منوی اختصاصی داخل شیت و تعریف Trigger زمان‌بندی‌شده یا هنگام ثبت فرم بدون نیاز به دانش برنامه‌نویسی'
    ]
  },
  {
    id: 's1_colab_ml',
    sessionId: 's1',
    sessionNumFa: 'جلسه ۱',
    sessionTitleFa: 'ترکیب هوشمند مایکروسافت و گوگل؛ از اکسل و VBA تا ورک‌اسپیس',
    num: '۱-۷',
    titleFa: 'گوگل کولب (Colab)؛ پیش‌بینی مصرف انرژی با رگرسیون خطی (فصل ۷)',
    titleEn: 'Google Colab: Load Forecasting with Scikit-Learn',
    subFa: 'آموزش مدل LinearRegression روی دمای هوای دماوند، بویلر/چیلر و رسم نمودار پیش‌بینی (۵۰ دقیقه)',
    deliverableFa: 'اجرای نوت‌بوک Google Colab برای پیش‌بینی مصرف گاز بویلر (Boiler_Room_Main) و برق چیلر (Chiller_Plant_01) و بررسی حد اشباع',
    expectedOutcomesFa: [
      'ساخت مدل رگرسیون خطی ساده با Scikit-Learn روی Google Colab بدون نیاز به نصب و محاسبه R² Score و شیب مصرف',
      'تخمین مصرف گاز و برق سناریوهای سرد آینده دماوند، رسم نمودار Matplotlib و شناخت محدودیت ظرفیت نامی (حد اشباع)'
    ]
  },

  // Session 2: Machine-Readable Docs, GitHub (DCC) & Static Deploy
  {
    id: 's2_markdown_mermaid',
    sessionId: 's_dcc',
    sessionNumFa: 'جلسه ۲',
    sessionTitleFa: 'مستندسازی ماشین‌خوان، گیت‌هاب (DCC) و دیپلوی استاتیک',
    num: '۲-۱',
    titleFa: 'زبان Markdown؛ زبان مشترک مهندس، AI و وب',
    titleEn: 'Markdown (.md) & Mermaid Diagrams',
    subFa: 'چرا فایل Word پر از نویز است؟ مستندسازی ساختاری و نمودارسازی (۴۵ دقیقه)',
    deliverableFa: 'تبدیل صورتجلسه یا چک‌لیست Word به فایل README.md استاندارد شامل جدول شاخص‌ها، چک‌لیست و نمودار Mermaid',
    expectedOutcomesFa: [
      'تسلط بر ساختار سبک فایل .md (تیتر، جدول، چک‌لیست و نقل‌قول) و برتری آن بر .docx برای هوش مصنوعی',
      'رسم خودکار فلوچارت و چارت سازمانی داخل متن با Mermaid و شناخت نقش README.md به عنوان شناسنامه پروژه'
    ]
  },
  {
    id: 's2_git_dcc',
    sessionId: 's_dcc',
    sessionNumFa: 'جلسه ۲',
    sessionTitleFa: 'مستندسازی ماشین‌خوان، گیت‌هاب (DCC) و دیپلوی استاتیک',
    num: '۲-۲',
    titleFa: 'گیت و گیت‌هاب به زبان دفتر فنی و DCC',
    titleEn: 'Git & GitHub as Engineering DCC',
    subFa: 'Repo (بایگانی) · Commit (ثبت Rev) · Branch & PR (ممیزی تغییر) (۶۵ دقیقه)',
    deliverableFa: 'ساخت مخزن پروژه، ثبت Rev.00، اصلاح روی شاخه audit-fixes برای ممیزی EPC+F/BOT، بررسی Diff و Merge با PR',
    expectedOutcomesFa: [
      'درک دقیق مفاهیم Repo، Commit، Branch، Diff و Pull Request در محیط وب گیت‌هاب و GitHub Desktop بدون درگیری با CLI',
      'اجرای جریان کنترل تغییر و تأیید نسخه (Review & Merge) و پیشگیری از تداخل نسخه‌ها در تیم دفتر فنی'
    ]
  },
  {
    id: 's2_static_deploy',
    sessionId: 's_dcc',
    sessionNumFa: 'جلسه ۲',
    sessionTitleFa: 'مستندسازی ماشین‌خوان، گیت‌هاب (DCC) و دیپلوی استاتیک',
    num: '۲-۳',
    titleFa: 'دیپلوی پروژه‌های استاتیک (انتشار آنلاین بدون سرور)',
    titleEn: 'Static Deployment: GitHub Pages, Vercel & Netlify',
    subFa: 'تبدیل خروجی‌های HTML/داشبورد AI به لینک زنده روی وب (۶۵ دقیقه)',
    deliverableFa: 'انتشار آنلاین داشبورد index.html روی GitHub Pages و مشاهده به‌روزرسانی خودکار لینک با ثبت Commit جدید',
    expectedOutcomesFa: [
      'شناخت معماری پروژه‌های استاتیک (HTML/CSS/JS و پورتال‌های گزارش AI) بدون نیاز به خرید سرور',
      'راه‌اندازی رایگان لینک زنده با GitHub Pages و آشنایی با جریان Auto-Deploy در Vercel و Netlify'
    ]
  },
  {
    id: 's2_github_ops',
    sessionId: 's_dcc',
    sessionNumFa: 'جلسه ۲',
    sessionTitleFa: 'مستندسازی ماشین‌خوان، گیت‌هاب (DCC) و دیپلوی استاتیک',
    num: '۲-۴',
    titleFa: 'سایر کاربردهای گیت‌هاب در سطح پروژه‌های استاتیک',
    titleEn: 'GitHub Issues, Projects, Releases, Templates & Security',
    subFa: 'پانچ‌لیست (Issues)، فریز نسخه (Releases)، الگوها و امنیت (۶۵ دقیقه)',
    deliverableFa: 'ثبت ۳ پانچ‌لیست با برچسب اولویت در Kanban Projects، بستن مورد با Commit و انتشار Release رسمی v1.0 - Rev.01',
    expectedOutcomesFa: [
      'مدیریت عدم‌انطباق‌ها با Issues & Projects (Kanban)، فریز کردن نسخه‌های رسمی (Releases & Tags با ZIP) و ساخت Template و Wiki',
      'رعایت اصول تفکیک مخازن Public و Private و تنظیم .gitignore برای جلوگیری از افشای داده‌های حساس پروژه'
    ]
  },

  // Session 3 (formerly s2)
  {
    id: 'prompt_definition',
    sessionId: 's2',
    sessionNumFa: 'جلسه ۳',
    sessionTitleFa: 'کالبدشکافی LLMها، پرامپت‌نویسی و میز کار',
    num: '۳-۱',
    titleFa: 'پرامپت چیست؟ (تعریف و آناتومی)',
    titleEn: 'What is a Prompt? (Anatomy)',
    subFa: 'ورودی دقیق ← خروجی دقیق · Zero-Shot تا مهندسی پرامپت',
    deliverableFa: 'تبدیل یک درخواست مبهم روزمره به پرامپت دقیق با دستور، زمینه و قیود مشخص',
    expectedOutcomesFa: [
      'شناخت اجزای اصلی پرامپت شامل دستورالعمل، زمینه (Context) و محدودیت‌ها',
      'تشخیص تفاوت Zero-Shot و Few-Shot و زمان استفاده از هر کدام'
    ]
  },
  {
    id: 'prompting',
    sessionId: 's2',
    sessionNumFa: 'جلسه ۳',
    sessionTitleFa: 'کالبدشکافی LLMها، پرامپت‌نویسی و میز کار',
    num: '۳-۲',
    titleFa: 'فرمول طلایی مهندسی پرامپت (RCTO)',
    titleEn: 'RCTO Prompt Framework',
    subFa: 'چارچوب ۴ مرحله‌ای Role, Context, Task, Output',
    deliverableFa: 'نگارش حداقل یک پرامپت کامل ۴بخشی RCTO برای وظیفه شغلی خود',
    expectedOutcomesFa: [
      'طراحی پرامپت‌های تکرارپذیر و دقیق با ساختار Role، Context، Task و Output',
      'کنترل قالب خروجی مدل (جدول، نامه رسمی، JSON یا چک‌لیست اجرایی)'
    ]
  },
  {
    id: 'tools',
    sessionId: 's2',
    sessionNumFa: 'جلسه ۳',
    sessionTitleFa: 'کالبدشکافی LLMها، پرامپت‌نویسی و میز کار',
    num: '۳-۳',
    titleFa: 'غول‌های هوش مصنوعی و LLMهای مطرح',
    titleEn: 'AI Giants & Leading LLMs',
    subFa: 'ChatGPT · Claude · Gemini · DeepSeek · Qwen و ...',
    deliverableFa: 'انتخاب مدل مناسب برای سه سناریوی کاری (تحلیل سند، کدنویسی و پژوهش)',
    expectedOutcomesFa: [
      'شناخت نقاط قوت و محدودیت‌های مدل‌های اصلی (ChatGPT، Claude، Gemini و مدل‌های باز)',
      'انتخاب هوشمندانه‌ی ابزار متناسب با پنجره متن (Context Window)، زبان فارسی و استدلال'
    ]
  },
  {
    id: 'prompts_library',
    sessionId: 's2',
    sessionNumFa: 'جلسه ۳',
    sessionTitleFa: 'کالبدشکافی LLMها، پرامپت‌نویسی و میز کار',
    num: '۳-۴',
    titleFa: 'کتابخانه پرامپت‌های آماده دیسیپلین‌ها',
    titleEn: 'Ready Prompt Library',
    subFa: 'پرامپت‌های تخصصی و روزمره قابل کپی',
    deliverableFa: 'بومی‌سازی ۲ پرامپت آماده متناسب با واحد سازمانی یا پروژه شخصی',
    expectedOutcomesFa: [
      'استفاده و سفارشی‌سازی الگوهای آماده پرامپت بدون شروع از صفر',
      'تطبیق واژگان و استانداردهای تخصصی واحد کاری با ساختار پرامپت'
    ]
  },
  {
    id: 'advanced_features',
    sessionId: 's2',
    sessionNumFa: 'جلسه ۳',
    sessionTitleFa: 'کالبدشکافی LLMها، پرامپت‌نویسی و میز کار',
    num: '۳-۵',
    titleFa: 'میز کار هوشمند: Gems و Projects',
    titleEn: 'Gems & Claude Projects',
    subFa: 'ساخت مشاور مقیم با دانش پایه اختصاصی',
    deliverableFa: 'راه‌اندازی یک Gem در Gemini یا Project در Claude با دستورالعمل ثابت و فایل مرجع',
    expectedOutcomesFa: [
      'تبدیل پرامپت‌های تکراری به مشاور مقیم (Custom Gem / Claude Project)',
      'بارگذاری اسناد مرجع سازمانی به عنوان دانش پایه اختصاصی برای پاسخ‌های منسجم'
    ]
  },
  {
    id: 'engineering_dashboards',
    sessionId: 's2',
    sessionNumFa: 'جلسه ۳',
    sessionTitleFa: 'کالبدشکافی LLMها، پرامپت‌نویسی و میز کار',
    num: '۳-۶',
    titleFa: 'ساخت داشبورد و ابزار در Artifacts و Canvas',
    titleEn: 'Artifacts & Canvas Lab',
    subFa: 'تولید نرم‌افزار و نمودار بدون کدنویسی',
    deliverableFa: 'ساخت یک داشبورد یا ماشین‌حساب تعاملی مهندسی در Claude Artifacts یا Gemini Canvas',
    expectedOutcomesFa: [
      'تبدیل داده‌های جدولی به داشبورد تعاملی و نمودار مدیریتی بدون دانش برنامه‌نویسی',
      'اصلاح مرحله‌ای ظاهر و منطق ابزار تولیدشده از طریق گفت‌وگوی دقیق با مدل'
    ]
  },

  // Dedicated NotebookLM Workshop
  {
    id: 'notebooklm',
    sessionId: 's_nlm',
    sessionNumFa: 'بخش NotebookLM',
    sessionTitleFa: 'کارگاه تخصصی و مجزای Google NotebookLM',
    num: 'NLM',
    titleFa: 'کارگاه جامع Google NotebookLM',
    titleEn: 'Google NotebookLM Complete Lab',
    subFa: 'قابلیت‌های Studio، ماتریس ۷ دپارتمان، پادکست و تمرینات عملی',
    deliverableFa: 'ساخت یک نوت‌بوک مستندمحور با ارجاع دقیق، خلاصه اجرایی و خروجی صوتی/تصویری',
    expectedOutcomesFa: [
      'تحلیل هم‌زمان ده‌ها سند پروژه با صفر توهم (Source-Grounded) و ارجاع شماره‌دار',
      'تولید پادکست آموزشی، نقشه ذهنی و گزارش‌های دپارتمانی در بخش Studio'
    ]
  },
  {
    id: 'hr_interactive_tools',
    sessionId: 's_nlm',
    sessionNumFa: 'بخش NotebookLM',
    sessionTitleFa: 'کارگاه تخصصی و مجزای Google NotebookLM',
    num: 'HR',
    titleFa: 'ابزار تعاملی منابع انسانی و اداری (NotebookLM + Gemini + Claude)',
    titleEn: 'Interactive HR & Admin Tools',
    subFa: 'ورک‌فلو ۳ مرحله‌ای از تحلیل مستندات تا ساخت ۵ اپلیکیشن تعاملی HR',
    deliverableFa: 'اجرای زنجیره سه‌ابزاری استخراج قوانین از NotebookLM تا ساخت مینی‌اپ اداری/HR',
    expectedOutcomesFa: [
      'استخراج دقیق ضوابط قراردادی و آیین‌نامه‌های اداری/رفاهی بدون خطای خوانش',
      'اتصال خروجی مستند NotebookLM به Canvas و Artifacts برای تولید اپلیکیشن کاربردی'
    ]
  },

  // Session 4 (formerly s3)
  {
    id: 'contracts_and_gems',
    sessionId: 's3',
    sessionNumFa: 'جلسه ۴',
    sessionTitleFa: 'ممیزی قراردادها و معماری مهارت‌ها (AI Skills)',
    num: '۴-۱',
    titleFa: 'کارگاه ممیزی قراردادها و ادعاها',
    titleEn: 'Contracts & Claims Lab',
    subFa: 'نشریه ۴۳۱۱، فیدیک و سیستم‌های خبره',
    deliverableFa: 'تهیه ماتریس ریسک و چک‌لیست ممیزی یک بند قراردادی یا ادعای پیمانکاری',
    expectedOutcomesFa: [
      'استخراج تعهدات، ریسک‌ها و تعارض‌های متنی در اسناد قراردادی (نشریه ۴۳۱۱ و FIDIC)',
      'ساخت دستیار خبره ممیزی اسناد با قواعد شفاف و قابل راستی‌آزمایی'
    ]
  },
  {
    id: 'skills_lab',
    sessionId: 's3',
    sessionNumFa: 'جلسه ۴',
    sessionTitleFa: 'ممیزی قراردادها و معماری مهارت‌ها (AI Skills)',
    num: '۴-۲',
    titleFa: 'معماری AI Skills (استاندارد SKILL.md)',
    titleEn: 'AI Skills (SKILL.md) Lab',
    subFa: 'ساخت مهارت دائمی در Claude و اتصال در Gemini',
    deliverableFa: 'تدوین یک فایل SKILL.md استاندارد شامل رویه کاری (SOP) و آزمون تله (Trap Test)',
    expectedOutcomesFa: [
      'طراحی مهارت استاندارد و قابل حمل در قالب SKILL.md با قوانین، مراحل و موارد منع',
      'آزمون مقاومت مهارت با سناریوهای تله و جلوگیری از خطاهای رایج مدل'
    ]
  },

  // Session 5 (formerly s4)
  {
    id: 'mcp_lab',
    sessionId: 's4',
    sessionNumFa: 'جلسه ۵',
    sessionTitleFa: 'انقلاب MCP، امنیت و مغز دوم Obsidian',
    num: '۵-۱',
    titleFa: 'پروتکل MCP و سرورهای ابری آماده (Remote MCP)',
    titleEn: 'Cloud Remote MCP Servers',
    subFa: 'اتصال با لینک · بدون کامند پرومپت · ۱۱ سرور ابری کلود',
    deliverableFa: 'اتصال مستقیم کلود به سرویس‌های ابری (DeepWiki، Canva، Notion و دیتابیس) از طریق Remote URL',
    expectedOutcomesFa: [
      'درک معماری Remote MCP و اتصال به ابزارهای ابری تنها از طریق لینک در بخش Connectors کلود (بدون ترمینال)',
      'تسلط بر استفاده عملی از ۱۱ سرور ابری باز مانند DeepWiki، Context7، Canva، Supabase و Notion'
    ]
  },
  {
    id: 'connectors',
    sessionId: 's4',
    sessionNumFa: 'جلسه ۵',
    sessionTitleFa: 'انقلاب MCP، امنیت و مغز دوم Obsidian',
    num: '۵-۲',
    titleFa: 'کانکتورهای گوگل، Slack و Workspace',
    titleEn: 'Workspace & Tool Connectors',
    subFa: 'اتصال زنده به ایمیل، درایو و تقویم',
    deliverableFa: 'طراحی سناریوی جستجو و خلاصه‌سازی خودکار ایمیل‌ها، تقویم و اسناد Drive',
    expectedOutcomesFa: [
      'اتصال ایمن مدل به ابزارهای روزمره سازمانی (Gmail، Drive، Calendar و Slack)',
      'تشخیص مرز دسترسی خواندنی در برابر دسترسی تغییردهنده در کانکتورها'
    ]
  },
  {
    id: 'safety',
    sessionId: 's4',
    sessionNumFa: 'جلسه ۵',
    sessionTitleFa: 'انقلاب MCP، امنیت و مغز دوم Obsidian',
    num: '۵-۳',
    titleFa: 'خطوط قرمز امنیتی، حفاظت از توکن و توهم',
    titleEn: 'Security & Token Guardrails',
    subFa: 'امنیت PAT گیت‌هاب، دسترسی پوشه و Human-in-the-Loop',
    deliverableFa: 'ممیزی امنیتی یک پرامپت و پاک‌سازی اطلاعات حساس (توکن، رمز و داده شخصی)',
    expectedOutcomesFa: [
      'رعایت اصل کمترین دسترسی (Least Privilege) و حفاظت مطلق از توکن‌ها و کلیدهای API',
      'اعمال کنترل انسانی در حلقه (Human-in-the-Loop) پیش از هر عملیات حساس یا انتشار'
    ]
  },
  {
    id: 'obsidian_brain',
    sessionId: 's4',
    sessionNumFa: 'جلسه ۵',
    sessionTitleFa: 'انقلاب MCP، امنیت و مغز دوم Obsidian',
    num: '۵-۴',
    titleFa: 'مغز دوم Obsidian + اتصال Claude و Hermes',
    titleEn: 'Obsidian Second Brain',
    subFa: 'حافظه دائمی رایگان روی هارد شخصی',
    deliverableFa: 'ساخت یک Vault ساختاریافته در Obsidian با یادداشت‌های لینک‌شده و قابل جستجو توسط AI',
    expectedOutcomesFa: [
      'ایجاد پایگاه دانش شخصی دائمی و آفلاین بر پایه فایل‌های Markdown در Obsidian',
      'اتصال حافظه بلندمدت Vault به دستیار هوش مصنوعی برای پاسخ‌گویی متنی دقیق'
    ]
  },

  // Dedicated Database & CRUD Workshop (Standalone Orbit Branch before Orchestration)
  {
    id: 's5_database_crud',
    sessionId: 's_db',
    sessionNumFa: 'بخش دیتابیس',
    sessionTitleFa: 'کارگاه تخصصی پایگاه داده، ساختارسازی CPMAI و عملیات CRUD',
    num: 'DB',
    titleFa: 'ساختارسازی داده، انتخاب پایگاه داده و عملیات دائمی (CRUD)',
    titleEn: 'Data Structuring, Database Selection & Persistent CRUD',
    subFa: '۸ خانواده دیتابیس، قوانین CPMAI، حذف نرم و مینی‌اپ زنده CRUD',
    deliverableFa: 'تولید سند گزینش داده CPMAI و اسکیمای جدول استاندارد (SQLite/PostgreSQL) با حذف نرم',
    expectedOutcomesFa: [
      'شناخت ۸ خانواده پایگاه داده و انتخاب درست SQLite یا PostgreSQL برای شروع پروژه',
      'اجرای قوانین فاز ۳ استاندارد CPMAI (حذف PII، تفکیک داده مفید و مزاحم، حذف نرم)',
      'ساخت و آزمون سیستم ثبت دائمی CRUD و درک ارتباط فرم کاربری با جدول دیتابیس'
    ]
  },

  // Session 6 (formerly s5)
  {
    id: 's5_orchestration',
    sessionId: 's5',
    sessionNumFa: 'جلسه ۶',
    sessionTitleFa: 'ارکستراسیون کامل و پل ورود به Vibe Coding',
    num: '۶-۱',
    titleFa: 'پروژه جامع End-to-End (ترکیب تمام ابزارها)',
    titleEn: 'End-to-End Capstone Project',
    subFa: 'Drive + MCP + Skill + Artifact + GitHub Pages',
    deliverableFa: 'طراحی و اجرای یک چرخه کامل از خوانش داده خام تا انتشار داشبورد روی GitHub',
    expectedOutcomesFa: [
      'ترکیب یکپارچه پنج گام ارکستراسیون (ورودی خام، اتصال، مغز پردازش، مصورسازی و انتشار)',
      'عیب‌یابی گلوگاه‌های انتقال داده میان ابزارهای مختلف در یک پروژه واقعی'
    ]
  },
  {
    id: 'masterclass',
    sessionId: 's5',
    sessionNumFa: 'جلسه ۶',
    sessionTitleFa: 'ارکستراسیون کامل و پل ورود به Vibe Coding',
    num: '۶-۲',
    titleFa: 'مسترکلاس مهندسی پیشرفته با LLM',
    titleEn: 'Advanced Engineering Masterclass',
    subFa: 'تکنیک‌های پیشرفته استدلال و تحلیل فنی',
    deliverableFa: 'حل یک مسئله چندمرحله‌ای مهندسی با استدلال زنجیره‌ای و بازبینی نقادانه',
    expectedOutcomesFa: [
      'به‌کارگیری تکنیک‌های پیشرفته استدلال، تجزیه مسئله و نقد خروجی مدل',
      'کاهش خطاهای محاسباتی و منطقی در تحلیل گزارش‌های فنی پیچیده'
    ]
  },
  {
    id: 's5_vibecoding',
    sessionId: 's5',
    sessionNumFa: 'جلسه ۶',
    sessionTitleFa: 'ارکستراسیون کامل و پل ورود به Vibe Coding',
    num: '۶-۳',
    titleFa: 'پل ورود به Vibe Coding؛ فردا چه می‌کنیم؟',
    titleEn: 'Bridge to Vibe Coding',
    subFa: 'انتقال مغز AI، اسکیل‌ها و MCP به محیط IDE حرفه‌ای',
    deliverableFa: 'آماده‌سازی بسته انتقال پروژه (اسکیما، SKILL.md و نقشه راه) برای ساخت نرم‌افزار کامل در IDE',
    expectedOutcomesFa: [
      'درک تفاوت ساخت نمونه اولیه در چت با توسعه محصول پایدار در محیط Vibe Coding',
      'آمادگی برای هدایت هوش مصنوعی در نقش طراح و معمار سیستم بدون نیاز به حفظ سینتکس'
    ]
  }
];

export const ORBIT_MODULE_BY_ID: Record<string, OrbitModuleCatalogItem> = Object.fromEntries(
  ORBIT_MODULES_CATALOG.map((item) => [item.id, item])
);

export const VALID_ORBIT_MODULE_IDS = new Set<string>(
  ORBIT_MODULES_CATALOG.map((item) => item.id)
);

export const ORBIT_SESSIONS_CATALOG: OrbitSessionCatalogGroup[] = (
  ['s1', 's_dcc', 's2', 's_nlm', 's3', 's4', 's_db', 's5'] as OrbitSessionId[]
).map((sessionId) => {
  const modules = ORBIT_MODULES_CATALOG.filter((m) => m.sessionId === sessionId);
  return {
    id: sessionId,
    numFa: modules[0]?.sessionNumFa || sessionId,
    titleFa: modules[0]?.sessionTitleFa || sessionId,
    modules
  };
});
