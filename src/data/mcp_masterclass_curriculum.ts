export interface McpLessonStep {
  stepNumber: string;
  keyHint: string;
  badgeFa: string;
  titleFa: string;
  titleEn: string;
  deepDiveFa: string[];
  proTipFa: string;
  codeOrConfigSnippet?: {
    titleFa: string;
    code: string;
    language: 'python' | 'bash' | 'json' | 'text' | 'url';
  };
}

export interface McpTroubleshootingItem {
  errorTitle: string;
  causeFa: string;
  solutionFa: string;
}

export type RemoteMcpCategory = 'instant' | 'design' | 'dev' | 'ops';

export interface RemoteMcpUrlEntry {
  label: string;
  url: string;
}

export interface RemoteMcpPromptVariant {
  id: string;
  tabLabelFa: string;
  promptFa: string;
}

export interface RemoteMcpServerCard {
  id: string;
  icon: string;
  name: string;
  titleFa: string;
  subtitleFa: string;
  categories: RemoteMcpCategory[];
  authType: 'free_no_login' | 'oauth' | 'test_mode';
  authBadgeFa: string;
  whyFa: string;
  urls: RemoteMcpUrlEntry[];
  prompts: RemoteMcpPromptVariant[];
  featured?: boolean;
}

export const REMOTE_MCP_SERVERS: RemoteMcpServerCard[] = [
  {
    id: 'deepwiki',
    icon: '🧠',
    name: 'DeepWiki',
    titleFa: 'DeepWiki',
    subtitleFa: 'تحلیل زنده معماری هر ریپازیتوری گیت‌هاب',
    categories: ['instant', 'dev'],
    authType: 'free_no_login',
    authBadgeFa: 'رایگان • بدون لاگین',
    whyFa:
      'بدون نیاز به ساخت اکانت، کلود ساختار کامل پروژه‌های متن‌باز گیت‌هاب را مستقیم می‌خواند و معماری، پوشه‌بندی و نمودار جریان داده آن‌ها را استخراج می‌کند.',
    urls: [{ label: 'Remote URL', url: 'https://mcp.deepwiki.com/mcp' }],
    prompts: [
      {
        id: 'deepwiki-1',
        tabLabelFa: 'پرامپت تمرینی',
        promptFa: `با استفاده از ابزار DeepWiki، ریپازیتوری رسمی پروژه n8n (یا Three.js) را در گیت‌هاب بررسی کن.
معماری کلی پروژه، مهم‌ترین پوشه‌ها و نحوه جریان داده در آن را به زبان ساده توضیح بده و در نهایت یک نمودار Mermaid از ساختار اصلی آن رسم کن.`
      }
    ]
  },
  {
    id: 'context7',
    icon: '📚',
    name: 'Context7',
    titleFa: 'Context7',
    subtitleFa: 'دسترسی به مستندات زنده و به‌روز برنامه‌نویسی',
    categories: ['instant', 'dev'],
    authType: 'free_no_login',
    authBadgeFa: 'رایگان • بدون لاگین',
    whyFa:
      'مشکل قدیمی بودن دانش مدل‌های هوش مصنوعی را حل می‌کند؛ آخرین نسخه مستندات رسمی هر کتابخانه و فریم‌ورک را در لحظه در اختیار کلود قرار می‌دهد.',
    urls: [{ label: 'Remote URL', url: 'https://mcp.context7.com/mcp' }],
    prompts: [
      {
        id: 'context7-1',
        tabLabelFa: 'پرامپت تمرینی',
        promptFa: `با استفاده از Context7، آخرین مستندات رسمی کتابخانه Next.js (یا Three.js) را بخوان و بر اساس جدیدترین API آن، یک کامپوننت ساده و بدون خطا بنویس و توضیح بده چه تغییری نسبت به نسخه‌های قدیمی‌تر کرده است.`
      }
    ]
  },
  {
    id: 'canva',
    icon: '🎨',
    name: 'Canva',
    titleFa: 'Canva — طراحی گرافیکی و اسلایدسازی زنده',
    subtitleFa: 'تولید مستقیم اسلاید، پوستر، پیچ‌دک و پکیج کامل گرافیکی در اکانت شما',
    categories: ['design'],
    authType: 'oauth',
    authBadgeFa: 'OAuth (اکانت Canva)',
    whyFa:
      'با یک دستور متنی، کلود همزمان چند خروجی گرافیکی هماهنگ (اسلاید، پوستر، بنر) داخل اکانت Canva می‌سازد و لینک مستقیم ویرایش آن‌ها را در اختیارتان می‌گذارد.',
    featured: true,
    urls: [{ label: 'Remote URL', url: 'https://mcp.canva.com/mcp' }],
    prompts: [
      {
        id: 'canva-0',
        tabLabelFa: '۱. پکیج کامل رویداد (۳ خروجی)',
        promptFa: `با استفاده از ابزار Canva، یک ستاپ بصری کامل و هماهنگ برای یک رویداد تخصصی با عنوان «آینده مهندسی و مدیریت پروژه با ایجنت‌های هوش مصنوعی» طراحی کن.
تم رنگی: سرمه‌ای تیره، فیروزه‌ای نئونی (Cyan) و نارنجی ملایم، با سبک مینیمال و مدرن (Tech & Futuristic).
این ۳ خروجی را برایم بساز و لینک مستقیم ویرایش هرکدام در Canva را بده:
۱. اسلاید کاور ارائه (Presentation 16:9): شامل عنوان اصلی، زیرعنوان «از چت‌بات تا سیستم‌های خودکار» و جایگاه نام مدرس.
۲. پوستر معرفی برای لینکدین (Square Post): با ۳ بولت‌پوینت کلیدی (اتوماسیون، اتصال MCP، داشبوردهای هوشمند) و دکمه Call to Action.
۳. بنر افقی (Banner): مناسب برای هدر کانال تلگرام یا صفحه ثبت‌نام رویداد.`
      },
      {
        id: 'canva-1',
        tabLabelFa: '۲. پیچ‌دک استارتاپ ۵ اسلایدی',
        promptFa: `می‌خواهیم همین الان یک استارتاپ خیالی به اسم NexaBuild (دستیار هوشمند مدیریت پروژه‌های عمرانی و صنعتی) راه‌اندازی کنیم.
مستقیم به Canva وصل شو و یک ارائه (Presentation) ۵ اسلایدی حرفه‌ای با طراحی تمیز، مدرن و داده‌محور بساز:
- اسلاید ۱: کاور با شعار «ساخت‌وساز هوشمند، تصمیم‌گیری در لحظه»
- اسلاید ۲: صورت مسئله (چالش‌های تاخیر و هزینه‌های پنهان در پروژه‌ها)
- اسلاید ۳: راه‌حل ما (داشبورد زنده + ایجنت تحلیلگر)
- اسلاید ۴: مدل درآمدی (اشتراک ماهانه B2B)
- اسلاید ۵: دعوت به سرمایه‌گذاری و اطلاعات تماس.
در پایان لینک مستقیم طرح ساخته‌شده در Canva را نمایش بده.`
      },
      {
        id: 'canva-2',
        tabLabelFa: '۳. ویرایش و تغییر فرمت (A4 روشن)',
        promptFa: `عالی شد! حالا همین طرحی که در Canva ساختی را به یک نسخه چاپی (پوستر A4) با تم روشن (Light Mode) تبدیل کن و عنوانش را به «ورکشاپ عملی MCP» تغییر بده و لینک مستقیم ویرایش آن را بده.`
      }
    ]
  },
  {
    id: 'supabase_neon',
    icon: '🗄️',
    name: 'Supabase و Neon',
    titleFa: 'Supabase و Neon',
    subtitleFa: 'ساخت و مدیریت دیتابیس PostgreSQL با زبان طبیعی',
    categories: ['dev'],
    authType: 'oauth',
    authBadgeFa: 'OAuth',
    whyFa:
      'بدون نیاز به نوشتن دستی SQL یا اجرای ابزار محلی، کلود مستقیم به دیتابیس ابری PostgreSQL شما وصل می‌شود، جدول می‌سازد، عملیات CRUD انجام می‌دهد و گزارش می‌گیرد.',
    urls: [
      { label: 'Supabase URL', url: 'https://mcp.supabase.com/mcp' },
      { label: 'Neon URL (جایگزین)', url: 'https://mcp.neon.tech/mcp' }
    ],
    prompts: [
      {
        id: 'supabase-1',
        tabLabelFa: 'پرامپت تمرینی',
        promptFa: `به Supabase (یا Neon) وصل شو و در پروژه من یک جدول جدید به اسم projects_tasks با ستون‌های عنوان، مسئول، درصد پیشرفت و وضعیت بساز.
بعد ۵ ردیف داده تستی واقعی داخلش درج کن و در نهایت با یک کوئری گزارش بده چند درصد تسک‌ها تکمیل شده‌اند.`
      }
    ]
  },
  {
    id: 'huggingface',
    icon: '🤗',
    name: 'Hugging Face',
    titleFa: 'Hugging Face',
    subtitleFa: 'دسترسی زنده به مدل‌های متن‌باز، دیتاست‌ها و Spaces',
    categories: ['dev'],
    authType: 'oauth',
    authBadgeFa: 'OAuth (اکانت رایگان)',
    whyFa:
      'کلود مستقیم به بزرگ‌ترین مخزن مدل‌های هوش مصنوعی متن‌باز وصل می‌شود، مدل‌ها و دیتاست‌های جدید را جستجو و مقایسه می‌کند و حتی اپلیکیشن‌های Spaces را بررسی می‌کند.',
    urls: [{ label: 'Remote URL', url: 'https://huggingface.co/mcp' }],
    prompts: [
      {
        id: 'hf-1',
        tabLabelFa: 'پرامپت تمرینی',
        promptFa: `از طریق ابزار Hugging Face، سه تا از ترندترین مدل‌های متن‌باز (Open Source) این هفته برای کدنویسی یا کار با زبان فارسی را پیدا کن.
تعداد دانلود، حجم پارامتر و لایسنس‌شان را در یک جدول مقایسه کن و بگو کدام‌یک برای اجرا روی لپ‌تاپ شخصی سبک‌تر است.`
      }
    ]
  },
  {
    id: 'notion',
    icon: '📝',
    name: 'Notion',
    titleFa: 'Notion',
    subtitleFa: 'تبدیل متن‌های پراکنده به مستندات و دیتابیس ساختاریافته',
    categories: ['ops'],
    authType: 'oauth',
    authBadgeFa: 'OAuth',
    whyFa:
      'یادداشت‌ها، صورت‌جلسه‌ها و ایده‌های خام را مستقیماً به صفحات مرتب، چک‌لیست‌ها و رکوردهای دیتابیس داخل ورک‌اسپیس Notion شما تبدیل می‌کند.',
    urls: [{ label: 'Remote URL', url: 'https://mcp.notion.com/mcp' }],
    prompts: [
      {
        id: 'notion-1',
        tabLabelFa: 'پرامپت تمرینی',
        promptFa: `با استفاده از ابزار Notion، یک صفحه جدید به نام «برنامه اجرایی پروژه هوش مصنوعی» بساز.
داخلش یک چک‌لیست ۵ مرحله‌ای برای راه‌اندازی یک پروژه (از تعریف مسئله تا استقرار) با اولویت‌بندی و ددلاین پیشنهادی ایجاد کن و لینک صفحه را بده.`
      }
    ]
  },
  {
    id: 'apify',
    icon: '🕷️',
    name: 'Apify',
    titleFa: 'Apify',
    subtitleFa: 'وب‌اسکرپینگ و استخراج دیتای زنده از اینترنت',
    categories: ['ops'],
    authType: 'oauth',
    authBadgeFa: 'OAuth / API Key',
    whyFa:
      'امکان جمع‌آوری خودکار اطلاعات زنده از وب‌سایت‌ها، قیمت محصولات و داده‌های عمومی اینترنت را برای تحقیق بازار و تحلیل داده فراهم می‌کند.',
    urls: [{ label: 'Remote URL', url: 'https://mcp.apify.com' }],
    prompts: [
      {
        id: 'apify-1',
        tabLabelFa: 'پرامپت تمرینی',
        promptFa: `با استفاده از ابزار Apify، اطلاعات ۵ ابزار برتر هوش مصنوعی در حوزه مدیریت پروژه را از وب استخراج کن و خروجی را در یک جدول مقایسه‌ای شامل قیمت، قابلیت کلیدی و لینک وب‌سایت مرتب کن.`
      }
    ]
  },
  {
    id: 'figma',
    icon: '📐',
    name: 'Figma',
    titleFa: 'Figma',
    subtitleFa: 'تبدیل مستقیم لایه‌های طراحی UI به کد دقیق',
    categories: ['design', 'dev'],
    authType: 'oauth',
    authBadgeFa: 'OAuth',
    whyFa:
      'به‌جای استفاده از اسکرین‌شات، کلود مستقیم کد رنگ‌ها، تایپوگرافی، لایه‌ها و فاصله‌های دقیق فایل فیگما را می‌خواند و کد رابط کاربری تمیز تولید می‌کند.',
    urls: [{ label: 'Remote URL', url: 'https://mcp.figma.com/mcp' }],
    prompts: [
      {
        id: 'figma-1',
        tabLabelFa: 'پرامپت تمرینی',
        promptFa: `از طریق ابزار Figma این لینک فریم را بخوان: [لینک یک فریم فیگما را اینجا بگذارید].
تمام رنگ‌ها، فونت‌ها و چیدمانش را استخراج کن و دقیقاً همین صفحه را با HTML و Tailwind CSS در یک فایل آماده اجرا بازسازی کن.`
      }
    ]
  },
  {
    id: 'github',
    icon: '🐙',
    name: 'GitHub (رسمی)',
    titleFa: 'GitHub (رسمی)',
    subtitleFa: 'مدیریت Issueها، ریویو کد و کنترل ریپازیتوری',
    categories: ['dev'],
    authType: 'oauth',
    authBadgeFa: 'OAuth',
    whyFa:
      'اتصال مستقیم ابری به ریپازیتوری‌های گیت‌هاب برای بررسی باگ‌ها، مدیریت Issueها، ریویو کردن Pull Requestها و تحلیل تاریخچه تغییرات کد بدون تنظیم توکن دستی.',
    urls: [{ label: 'Remote URL', url: 'https://api.githubcopilot.com/mcp/' }],
    prompts: [
      {
        id: 'github-1',
        tabLabelFa: 'پرامپت تمرینی',
        promptFa: `به GitHub من وصل شو، لیست آخرین ریپازیتوری‌ها و Issueهای باز را بررسی کن و برای مهم‌ترین باگ یا تسک باز، یک برنامه حل مسئله گام‌به‌گام پیشنهاد بده.`
      }
    ]
  },
  {
    id: 'pm_tools',
    icon: '📋',
    name: 'Linear / Asana / Atlassian',
    titleFa: 'Linear / Asana / Atlassian',
    subtitleFa: 'مدیریت اسپرینت، ساخت تیکت و گزارش پیشرفت تیم',
    categories: ['ops'],
    authType: 'oauth',
    authBadgeFa: 'OAuth',
    whyFa:
      'ساخت تیکت، اولویت‌بندی کارها، تخصیص تسک به اعضای تیم و گرفتن گزارش وضعیت اسپرینت از ابزارهای مدیریت پروژه تنها با دستور متنی.',
    urls: [
      { label: 'Linear', url: 'https://mcp.linear.app/mcp' },
      { label: 'Asana', url: 'https://mcp.asana.com/sse' },
      { label: 'Atlassian (Jira & Confluence)', url: 'https://mcp.atlassian.com/v1/sse' }
    ],
    prompts: [
      {
        id: 'pm-1',
        tabLabelFa: 'پرامپت تمرینی',
        promptFa: `با استفاده از ابزار مدیریت پروژه (Linear / Asana / Jira)، ۳ تسک جدید برای «راه‌اندازی داشبورد گزارش‌دهی پروژه» با اولویت بالا، متوسط و پایین بساز و خلاصه وضعیت کل تسک‌های باز تیم را گزارش بده.`
      }
    ]
  },
  {
    id: 'stripe',
    icon: '💳',
    name: 'Stripe',
    titleFa: 'Stripe',
    subtitleFa: 'تعریف محصول، صدور فاکتور و ساخت لینک پرداخت',
    categories: ['ops'],
    authType: 'test_mode',
    authBadgeFa: 'حالت تست (رایگان)',
    whyFa:
      'خودکارسازی فرآیندهای فروش و مالی؛ تعریف محصول، صدور فاکتور و ساخت لینک پرداخت در محیط امن Test Mode بدون نیاز به تراکنش واقعی.',
    urls: [{ label: 'Remote URL', url: 'https://mcp.stripe.com' }],
    prompts: [
      {
        id: 'stripe-1',
        tabLabelFa: 'پرامپت تمرینی',
        promptFa: `با استفاده از ابزار Stripe (در حالت Test Mode)، یک محصول جدید به نام «ورکشاپ عملی هوش مصنوعی» با قیمت ۴۹ دلار تعریف کن و یک لینک پرداخت (Payment Link) واقعی برایم بساز تا همین الان تستش کنم.`
      }
    ]
  }
];

export const MCP_MASTERCLASS_STEPS: McpLessonStep[] = [
  {
    stepNumber: 'فصل ۰۱',
    keyHint: 'M1',
    badgeFa: 'مفهوم پایه (USB-C ابری)',
    titleFa: 'Remote MCP دقیقاً چیست؟ (اتصال ابری بدون نصب و بدون کامند پرومپت)',
    titleEn: 'What Is Remote MCP? Cloud USB-C Connections With Zero Setup',
    deepDiveFa: [
      'کلمه MCP مخفف Model Context Protocol (پروتکل زمینه مدل) است؛ یک استاندارد متن‌باز و جهانی که توسط Anthropic معرفی شد و اکنون در Claude، Cursor، ChatGPT و ابزارهای مدرن پشتیبانی می‌شود.',
      'تا همین چند ماه پیش، وصل کردن ابزارها نیازمند باز کردن ترمینال، نصب Python یا Node.js و ویرایش فایل‌های کانفیگ روی سیستم شخصی بود. اما با **Remote MCP Serverهای ابری**، کل ماجرا مثل وارد کردن یک آدرس اینترنتی ساده شده است!',
      'کافی است یک لینک HTTPS استاندارد (مثل `https://mcp.canva.com/mcp` یا `https://mcp.deepwiki.com/mcp`) را در تنظیمات **Connectors** کلود بگذارید تا هوش مصنوعی از حالت چت‌بات ساده به یک **ایجنت اجرایی واقعی** تبدیل شود.'
    ],
    proTipFa:
      'در این روش هیچ نیازی به کامند پرومپت، کدنویسی یا نصب برنامه روی ویندوز و مک ندارید؛ تمام ارتباط از داخل مرورگر یا برنامه Claude انجام می‌شود.'
  },
  {
    stepNumber: 'فصل ۰۲',
    keyHint: 'M2',
    badgeFa: 'مسئله و ضرورت',
    titleFa: 'تفاوت چت‌بات معمولی، Skill و Remote MCP Serverهای ابری',
    titleEn: 'Chatbot vs. SKILL.md vs. Cloud Remote MCP Connectors',
    deepDiveFa: [
      'مدل‌های هوش مصنوعی بدون ابزار، مثل یک متخصص داخل اتاق دربسته هستند: خیلی خوب تحلیل می‌کنند و متن می‌نویسند، اما دست و پا ندارند و نمی‌توانند اسلاید بسازند، جدول دیتابیس ایجاد کنند یا صفحه Notion ثبت کنند.',
      '• **Skill (`SKILL.md`)** به هوش مصنوعی یاد می‌دهد «با چه روش و استانداردی فکر کند و بنویسد» (مغز رویه و آیین‌نامه کار).',
      '• **Remote MCP Server** به هوش مصنوعی «دست و پای ابری» می‌دهد تا مستقیم وارد Canva، Supabase، Notion، GitHub یا Jira شود و کار را به‌صورت واقعی انجام دهد!'
    ],
    proTipFa:
      'فرمول طلایی اوج کارایی: Skill (چگونه انجام دهد؟) + Remote MCP ابری (روی کدام نرم‌افزار واقعی انجام دهد؟) بدون درگیری با نصب محلی.'
  },
  {
    stepNumber: 'فصل ۰۳',
    keyHint: 'M3',
    badgeFa: 'معماری ۳ جزئی ابری',
    titleFa: 'معماری Remote MCP (Host · Client داخلی · سرور ابری) و ۲ نوع احراز هویت',
    titleEn: 'Cloud MCP Architecture: Host, Client & Remote HTTPS/SSE Servers',
    deepDiveFa: [
      'در معماری Remote MCP سه بخش با هم صحبت می‌کنند، اما شما فقط با بخش اول کار دارید:',
      'Host (میزبان): همان محیط Claude (تحت وب `claude.ai` یا اپلیکیشن دسکتاپ) که پیام خود را آنجا می‌نویسید.',
      'Client (واسطه داخلی کلاد): لایه نامرئی داخل کلاد که درخواست شما را ترجمه کرده و از طریق پروتکل امن اینترنتی (`Streamable HTTP` یا `SSE`) به سرور مقصد می‌فرستد.',
      'Remote Server (سرور ابری آماده): سرویسی که توسط خودِ شرکت‌هایی مثل Canva، Notion، Supabase یا DeepWiki میزبانی می‌شود و ۲ مدل احراز هویت دارد: **بدون لاگین و فوری** (مثل DeepWiki و Context7) یا **ورود امن OAuth** (که با یک دکمه `Allow` یا `Authorize` مجوز دسترسی می‌دهید).'
    ],
    proTipFa:
      'برای تست سریع و بدون ساخت هیچ حساب اضافه‌ای، سرورهای رایگان بدون لاگین (Instant) بهترین نقطه شروع هستند.'
  },
  {
    stepNumber: 'فصل ۰۴',
    keyHint: 'M4',
    badgeFa: 'گام عملی اتصال',
    titleFa: 'مسیر دقیق اتصال هر سرور ابری در Claude (فقط در ۳۰ ثانیه و بدون کامند پرومپت)',
    titleEn: 'Connecting Any Cloud MCP Server via Claude Connectors UI',
    deepDiveFa: [
      'برای متصل کردن هر کدام از ۱۱ سرور ابری این ماژول در وب یا دسکتاپ کلود، فقط این ۴ کلیک را انجام دهید:',
      'مسیر `Settings > Connectors`: وارد تنظیمات حساب کاربری در کلود شوید و بخش Connectors را باز کنید.',
      'افزودن کانکتور جدید: روی دکمه `Add custom connector` کلیک کنید.',
      'ثبت نام و لینک سرور: یک نام دلخواه بنویسید (مثلاً `Canva` یا `DeepWiki`) و آدرس **Remote URL** سرور را دقیقاً در کادر URL جای‌گذاری کرده و ذخیره کنید.',
      'تایید ورود OAuth یا اجرای فوری: اگر سرور نیاز به لاگین OAuth داشته باشد، یک صفحه تایید باز می‌شود که با اکانت خودتان (مثل Canva یا Notion) اجازه دسترسی می‌دهید؛ اگر رایگان و بدون لاگین باشد همان لحظه آماده اجراست!',
      'نکته اکانت رایگان Claude: در پلن رایگان می‌توانید ۱ کانکتور فعال هم‌زمان داشته باشید (اما هر زمان خواستید به‌راحتی آن را قطع و سرور بعدی را تست کنید). در پلن Pro محدودیتی در تعداد کانکتورهای هم‌زمان ندارید.'
    ],
    proTipFa:
      'قانون طلایی نوشتن پرامپت: همیشه در ابتدای پیام خود نام ابزار را صریح بنویسید (مثلاً «با استفاده از ابزار Canva...» یا «با کمک DeepWiki...») تا کلود دقیقاً سرور MCP را صدا بزند و با دانش حدسی جواب ندهد!',
    codeOrConfigSnippet: {
      titleFa: 'خلاصه مسیر اتصال بدون کامند پرومپت در Claude.ai / Desktop:',
      language: 'text',
      code: `Settings  ->  Connectors  ->  Add custom connector
1. Name: نام ابزار (مثلاً DeepWiki یا Canva)
2. Remote MCP server URL: آدرس HTTPS سرور را کپی و جای‌گذاری کنید
3. Add / Connect را بزنید و در صورت نیاز OAuth را تایید کنید`
    }
  },
  {
    stepNumber: 'فصل ۰۵',
    keyHint: 'M5',
    badgeFa: 'بدون لاگین • رایگان',
    titleFa: 'DeepWiki: تحلیل زنده معماری هر ریپازیتوری گیت‌هاب (فوری و بدون نیاز به اکانت)',
    titleEn: 'DeepWiki MCP: Live GitHub Architecture & Mermaid Analysis (No Login)',
    deepDiveFa: [
      'اولین و راحت‌ترین سرور ابری برای تجربه قدرت MCP بدون حتی یک کلیک ثبت‌نام، **DeepWiki** است.',
      'به محض اضافه کردن لینک زیر در بخش Connectors، کلود می‌تواند ساختار کامل پروژه‌های بزرگ گیت‌هاب (مثل `n8n`، `Three.js` یا فریم‌ورک‌های مدرن) را بخواند، پوشه‌بندی و جریان داده آن‌ها را به فارسی ساده توضیح دهد و نمودار Mermaid بسازد.',
      'این ابزار برای مدیران فنی، مهندسان و محصول‌سازانی که می‌خواهند در چند دقیقه معماری یک سیستم متن‌باز را بفهمند فوق‌العاده است.'
    ],
    proTipFa:
      'آدرس `https://mcp.deepwiki.com/mcp` را اضافه کنید و بلافاصله پرامپت نمونه را داخل چت جدید کلود بفرستید.',
    codeOrConfigSnippet: {
      titleFa: 'آدرس اتصال DeepWiki + پرامپت تمرینی آماده اجرا:',
      language: 'url',
      code: `Remote URL:
https://mcp.deepwiki.com/mcp

پرامپت تمرینی:
با استفاده از ابزار DeepWiki، ریپازیتوری رسمی پروژه n8n (یا Three.js) را در گیت‌هاب بررسی کن.
معماری کلی پروژه، مهم‌ترین پوشه‌ها و نحوه جریان داده در آن را به زبان ساده توضیح بده و در نهایت یک نمودار Mermaid از ساختار اصلی آن رسم کن.`
    }
  },
  {
    stepNumber: 'فصل ۰۶',
    keyHint: 'M6',
    badgeFa: 'بدون لاگین • مستندات زنده',
    titleFa: 'Context7: پایان کدنویسی با دانش منسوخ! (دسترسی لحظه‌ای به مستندات رسمی)',
    titleEn: 'Context7 MCP: Up-to-Date Official Documentation in Real Time',
    deepDiveFa: [
      'یکی از بزرگ‌ترین ضعف‌های مدل‌های هوش مصنوعی در کدنویسی و تنظیم ابزارها، «قدیمی شدن دانش مدل» است؛ مدل ممکن است دستورهایی را بنویسد که در نسخه جدید تغییر کرده‌اند.',
      'سرور رایگان و بدون لاگین **Context7** مشکل را حل می‌کند: قبل از اینکه کلود پاسخی بنویسد، مستقیماً آخرین مستندات رسمی کتابخانه مورد نظر شما (مثلاً `Next.js`، `React` یا `Three.js`) را می‌خواند و بر اساس API جدید پاسخ می‌دهد.'
    ],
    proTipFa:
      'برای تست، لینک Context7 را در Connectors وارد کنید و از کلود بخواهید تغییرات نسخه جدید یک کتابخانه محبوب را همراه با یک نمونه عملی توضیح دهد.',
    codeOrConfigSnippet: {
      titleFa: 'آدرس اتصال Context7 + پرامپت تمرینی آماده اجرا:',
      language: 'url',
      code: `Remote URL:
https://mcp.context7.com/mcp

پرامپت تمرینی:
با استفاده از Context7، آخرین مستندات رسمی کتابخانه Next.js (یا Three.js) را بخوان و بر اساس جدیدترین API آن، یک کامپوننت ساده و بدون خطا بنویس و توضیح بده چه تغییری نسبت به نسخه‌های قدیمی‌تر کرده است.`
    }
  },
  {
    stepNumber: 'فصل ۰۷',
    keyHint: 'M7',
    badgeFa: 'طراحی و اسلایدسازی زنده',
    titleFa: 'Canva MCP: تولید مستقیم پکیج گرافیکی، پیچ‌دک و پوستر چاپی در اکانت شما',
    titleEn: 'Canva Remote MCP: Live Slides, Event Packages & Print Formats',
    deepDiveFa: [
      'سرور رسمی **Canva** یکی از جذاب‌ترین تجربه‌های کار با Remote MCP است! کافی است آدرس آن را اضافه کرده و یک بار اکانت Canva خودتان را از طریق OAuth متصل کنید.',
      'با یک دستور متنی، کلود همزمان اسلاید ارائه (16:9)، پوستر شبکه‌های اجتماعی، بنر و حتی پیچ‌دک چنداسلایدی را مستقیم داخل اکانت Canva شما می‌سازد و لینک ویرایش مستقیم هر فایل را برمی‌گرداند.',
      'حتی در ادامه چت می‌توانید از آن بخواهید خروجی ساخته‌شده را به تم روشن (Light Mode) یا فرمت چاپی A4 تبدیل کند! هر ۳ پرامپت کامل Canva را در «جعبه ابزار سرورهای ابری» هم با یک کلیک می‌توانید کپی کنید.'
    ],
    proTipFa:
      'حتماً در پرامپت‌های Canva سبک طراحی، رنگ‌بندی و نوع خروجی‌ها (مثل Presentation 16:9 یا Square Post) را شفاف مشخص کنید.',
    codeOrConfigSnippet: {
      titleFa: 'آدرس اتصال Canva + نمونه پرامپت ساخت پیچ‌دک ۵ اسلایدی:',
      language: 'url',
      code: `Remote URL:
https://mcp.canva.com/mcp

پرامپت نمونه (پیچ‌دک استارتاپ NexaBuild):
می‌خواهیم همین الان یک استارتاپ خیالی به اسم NexaBuild (دستیار هوشمند مدیریت پروژه‌های عمرانی و صنعتی) راه‌اندازی کنیم.
مستقیم به Canva وصل شو و یک ارائه (Presentation) ۵ اسلایدی حرفه‌ای با طراحی تمیز، مدرن و داده‌محور بساز:
- اسلاید ۱: کاور با شعار «ساخت‌وساز هوشمند، تصمیم‌گیری در لحظه»
- اسلاید ۲: صورت مسئله (چالش‌های تاخیر و هزینه‌های پنهان در پروژه‌ها)
- اسلاید ۳: راه‌حل ما (داشبورد زنده + ایجنت تحلیلگر)
- اسلاید ۴: مدل درآمدی (اشتراک ماهانه B2B)
- اسلاید ۵: دعوت به سرمایه‌گذاری و اطلاعات تماس.
در پایان لینک مستقیم طرح ساخته‌شده در Canva را نمایش بده.`
    }
  },
  {
    stepNumber: 'فصل ۰۸',
    keyHint: 'M8',
    badgeFa: 'دیتابیس ابری بدون کد',
    titleFa: 'Supabase و Neon: ساخت جدول، درج داده و گزارش‌گیری از دیتابیس با زبان فارسی',
    titleEn: 'Supabase & Neon MCP: Natural-Language PostgreSQL Management',
    deepDiveFa: [
      'بدون اینکه حتی یک خط کد SQL بنویسید یا وارد ترمینال شوید، با اتصال سرور ابری **Supabase** یا **Neon** کلود مستقیماً به پایگاه داده PostgreSQL پروژه شما متصل می‌شود.',
      'می‌توانید از کلود بخواهید جدول جدید بسازد، رکوردهای تستی وارد کند، درصد پیشرفت تسک‌ها را گزارش بگیرد یا ساختار جداول موجود را به زبان ساده توضیح دهد.'
    ],
    proTipFa:
      'همیشه هنگام ساخت یا ویرایش جدول روی دیتابیس واقعی، پنجره تایید کلود (Allow Tool) را با دقت بخوانید و قبل از حذف یا تغییر روی دیتای حساس احتیاط کنید.',
    codeOrConfigSnippet: {
      titleFa: 'آدرس اتصال Supabase و Neon + پرامپت تمرینی:',
      language: 'url',
      code: `Supabase URL: https://mcp.supabase.com/mcp
Neon URL (جایگزین): https://mcp.neon.tech/mcp

پرامپت تمرینی:
به Supabase (یا Neon) وصل شو و در پروژه من یک جدول جدید به اسم projects_tasks با ستون‌های عنوان، مسئول، درصد پیشرفت و وضعیت بساز.
بعد ۵ ردیف داده تستی واقعی داخلش درج کن و در نهایت با یک کوئری گزارش بده چند درصد تسک‌ها تکمیل شده‌اند.`
    }
  },
  {
    stepNumber: 'فصل ۰۹',
    keyHint: 'M9',
    badgeFa: 'مدل‌های باز و مستندات',
    titleFa: 'Hugging Face و Notion: کشف مدل‌های متن‌باز و سازماندهی خودکار برنامه پروژه',
    titleEn: 'Hugging Face & Notion MCP: Open AI Models & Structured Workspaces',
    deepDiveFa: [
      'Hugging Face (`https://huggingface.co/mcp`): با یک اکانت رایگان، کلود به بزرگ‌ترین مخزن مدل‌ها و دیتاست‌های متن‌باز دنیا وصل می‌شود و ترندترین مدل‌های کدنویسی یا فارسی را بر اساس دانلود، حجم و لایسنس مقایسه می‌کند.',
      'Notion (`https://mcp.notion.com/mcp`): تمام صورت‌جلسه‌ها و ایده‌های خام شما را مستقیم به صفحات منظم، چک‌لیست‌ها و تسک‌های اولویت‌بندی‌شده داخل ورک‌اسپیس Notion تبدیل می‌کند.'
    ],
    proTipFa:
      'می‌توانید ابتدا تحقیق بازار را انجام دهید و سپس در همان مسیر یادگیری با Notion از کلود بخواهید چک‌لیست اجرای آن را داخل ورک‌اسپیس شما بسازد.',
    codeOrConfigSnippet: {
      titleFa: 'آدرس‌های Hugging Face و Notion + پرامپت Notion:',
      language: 'url',
      code: `Hugging Face URL: https://huggingface.co/mcp
Notion URL:       https://mcp.notion.com/mcp

پرامپت تمرینی Notion:
با استفاده از ابزار Notion، یک صفحه جدید به نام «برنامه اجرایی پروژه هوش مصنوعی» بساز.
داخلش یک چک‌لیست ۵ مرحله‌ای برای راه‌اندازی یک پروژه (از تعریف مسئله تا استقرار) با اولویت‌بندی و ددلاین پیشنهادی ایجاد کن و لینک صفحه را بده.`
    }
  },
  {
    stepNumber: 'فصل ۱۰',
    keyHint: 'M10',
    badgeFa: 'وب‌اسکرپینگ و طراحی UI',
    titleFa: 'Apify و Figma: جمع‌آوری دیتای زنده وب و تبدیل مستقیم طراحی فریم به کد',
    titleEn: 'Apify & Figma MCP: Live Web Scraping & Design-to-Code',
    deepDiveFa: [
      'Apify (`https://mcp.apify.com`): برای تحقیق بازار، رصد رقبا، استخراج قیمت یا گردآوری داده‌های زنده وب بدون نیاز به نوشتن اسکریپت اسکرپر محلی.',
      'Figma (`https://mcp.figma.com/mcp`): به‌جای فرستادن اسکرین‌شات به چت، لینک فریم Figma را به کلود می‌دهید تا رنگ‌ها، فونت‌ها، لایه‌ها و فاصله‌های دقیق را مستقیماً بخواند و خروجی `HTML / Tailwind` تمیز بسازد.'
    ],
    proTipFa:
      'در کار با Figma، دسترسی فریم را طوری تنظیم کنید که اکانت متصل‌شده به کلود اجازه مشاهده آن فایل را داشته باشد.',
    codeOrConfigSnippet: {
      titleFa: 'آدرس‌های Apify و Figma + پرامپت‌های تمرینی:',
      language: 'url',
      code: `Apify URL: https://mcp.apify.com
Figma URL: https://mcp.figma.com/mcp

پرامپت Apify:
با استفاده از ابزار Apify، اطلاعات ۵ ابزار برتر هوش مصنوعی در حوزه مدیریت پروژه را از وب استخراج کن و خروجی را در یک جدول مقایسه‌ای شامل قیمت، قابلیت کلیدی و لینک وب‌سایت مرتب کن.`
    }
  },
  {
    stepNumber: 'فصل ۱۱',
    keyHint: 'M11',
    badgeFa: 'کد، پروژه و پرداخت',
    titleFa: 'GitHub، ابزارهای مدیریت پروژه (Linear / Asana / Jira) و Stripe در حالت تست',
    titleEn: 'GitHub Copilot MCP, Linear/Asana/Atlassian & Stripe Test Mode',
    deepDiveFa: [
      'GitHub رسمی (`https://api.githubcopilot.com/mcp/`): بررسی مخازن، Issueهای باز و Pull Requestها بدون ساختن سرور لوکال.',
      'مدیریت پروژه (`Linear`، `Asana` و `Atlassian Jira/Confluence`): ساخت تیکت، اولویت‌بندی کارها و گزارش وضعیت اسپرینت با دستور متنی فارسی.',
      'Stripe (`https://mcp.stripe.com`): تعریف محصول و ساخت لینک پرداخت واقعی در محیط رایگان و امن `Test Mode` برای تست فرآیندهای مالی.'
    ],
    proTipFa:
      'هنگام تست Stripe حتماً تاکید کنید «در حالت `Test Mode`» تا هیچ تراکنش واقعی انجام نشود و فقط محیط آزمایشی تست شود.',
    codeOrConfigSnippet: {
      titleFa: 'آدرس‌های GitHub، ابزارهای مدیریت پروژه و Stripe:',
      language: 'url',
      code: `GitHub (رسمی):   https://api.githubcopilot.com/mcp/
Linear:          https://mcp.linear.app/mcp
Asana:           https://mcp.asana.com/sse
Atlassian Jira:  https://mcp.atlassian.com/v1/sse
Stripe (Test):   https://mcp.stripe.com`
    }
  },
  {
    stepNumber: 'فصل ۱۲',
    keyHint: 'M12',
    badgeFa: 'امنیت و جمع‌بندی عملی',
    titleFa: '۷ نکته کلیدی استفاده ایمن و حرفه‌ای از Remote MCP بدون کامند پرومپت',
    titleEn: 'Security Best Practices & Troubleshooting for Cloud Remote MCPs',
    deepDiveFa: [
      'ذکر صریح نام ابزار در پرامپت: همیشه در جمله اول بنویسید «با استفاده از ابزار Canva...» یا «با کمک ابزار Notion...» تا کلود مستقیم کانکتور را صدا بزند.',
      'نظارت انسانی (`Allow` / `Deny`): هنگام ایجاد صفحه، درج داده یا ساخت تسک، پیام مجوز کلود را بخوانید و از `Allow` برای تایید گام‌به‌گام استفاده کنید.',
      'کنترل دسترسی OAuth: هر زمان نخواستید کلود به حساب Canva، Notion یا GitHub دسترسی داشته باشد، از بخش `Connectors` همان کانکتور را `Disconnect` کنید.',
      'مدیریت محدودیت پلن رایگان: اگر در پلن رایگان کلود هستید، همیشه یک سرور را تست کنید (مثلاً اول DeepWiki، سپس جایگزینی با Context7 یا Canva) تا بدون محدودیت همه موارد را تجربه نمایید.',
      'ترکیب جادویی `Skill + Remote MCP`: اسکیل آیین‌نامه نگارش و استاندارد کار سازمان شماست و Remote MCP دست اجرای ابری شما روی ابزارهایی مثل Canva، Notion و Supabase.'
    ],
    proTipFa:
      'اکنون از تب «جعبه ابزار سرورهای ابری» در همین بخش می‌توانید لینک هر یک از ۱۱ سرور و پرامپت آماده آن‌ها را با یک کلیک کپی و فوراً اجرا کنید.'
  }
];

export const MCP_TROUBLESHOOTING_TABLE: McpTroubleshootingItem[] = [
  {
    errorTitle: '۱. پیام محدودیت تعداد کانکتور در پلن رایگان Claude',
    causeFa: 'در حساب رایگان Claude هم‌زمان فقط ۱ Custom Connector فعال می‌توانید داشته باشید.',
    solutionFa: 'در Settings -> Connectors کانکتور قبلی را موقتاً Disconnect یا حذف کنید و کانکتور جدید را با Remote URL بعدی اضافه نمایید.'
  },
  {
    errorTitle: '۲. کلود به جای صدا زدن ابزار MCP با حدس خودش جواب می‌دهد',
    causeFa: 'در پرامپت به ابزار اشاره نکرده‌اید یا کانکتور در منوی ابزارهای چت فعال (Toggle On) نشده است.',
    solutionFa: 'ابتدای پیام صریح بنویسید «با استفاده از ابزار [نام سرور]...» و مطمئن شوید تیک کانکتور در نوار پایین کادر چت روشن است.'
  },
  {
    errorTitle: '۳. خطای اتصال یا پیدا نشدن آدرس سرور (Connection Error)',
    causeFa: 'لینک Remote URL به‌صورت ناقص کپی شده، فاصله اضافی در ابتدا/انتها دارد یا https ندارد.',
    solutionFa: 'از دکمه «کپی لینک» داخل جعبه ابزار استفاده کنید تا URL استاندارد دقیقاً و بدون فاصله کپی شود.'
  },
  {
    errorTitle: '۴. باز نشدن یا نیمه‌کاره ماندن پنجره ورود OAuth (مثل Canva یا Notion)',
    causeFa: 'مسدودکننده Pop-up مرورگر پنجره مجوز را بسته یا نشست قبلی مرورگر منقضی شده است.',
    solutionFa: 'اجازه باز شدن Pop-up را در مرورگر برای claude.ai بدهید و مطمئن شوید قبلش وارد اکانت Canva / Notion / GitHub خود شده‌اید.'
  },
  {
    errorTitle: '۵. خطای دسترسی یا نداشتن اجازه ساخت فایل/جدول (Permission Denied)',
    causeFa: 'ورک‌اسپیس یا فایل هدف (مثل فریم Figma یا پروژه Supabase) با اکانت دیگری ساخته شده یا فقط Read-Only است.',
    solutionFa: 'با همان ایمیل/اکانتی که مالک پروژه Notion، Figma یا Supabase است مجوز OAuth بدهید.'
  },
  {
    errorTitle: '۶. فراموش شدن تایید دسترسی هنگام اجرا در چت',
    causeFa: 'کلود برای امنیت شما منتظر کلیک روی دکمه Allow / Allow for this chat مانده است.',
    solutionFa: 'کادر تایید ظاهرشده زیر پیام کلود را بررسی کرده و روی Allow کلیک کنید تا ابزار ابری اجرا شود.'
  },
  {
    errorTitle: '۷. نیاز به تست سریع در محیط کلاس بدون ساخت اکانت جانبی',
    causeFa: 'بعضی سرورها مثل Stripe، Figma یا Supabase نیاز به اکانت ابزار مقصد دارند.',
    solutionFa: 'ابتدا از فیلتر «بدون لاگین (فوری)» سرورهای رایگان DeepWiki و Context7 را امتحان کنید تا در ۳۰ ثانیه بدون هیچ لاگینی نتیجه را ببینید.'
  }
];
