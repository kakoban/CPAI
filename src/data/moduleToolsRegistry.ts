export type ModuleToolId =
  | 'excel'
  | 'word'
  | 'powerpoint'
  | 'python'
  | 'colab'
  | 'vscode'
  | 'drive'
  | 'sheets'
  | 'forms'
  | 'gmail'
  | 'calendar'
  | 'docs'
  | 'slides'
  | 'apps_script'
  | 'markdown_studio'
  | 'mermaid'
  | 'github'
  | 'vercel'
  | 'netlify'
  | 'chatgpt'
  | 'claude'
  | 'gemini'
  | 'deepseek'
  | 'perplexity'
  | 'qwen'
  | 'grok'
  | 'mistral'
  | 'notebooklm'
  | 'obsidian'
  | 'mcp'
  | 'diagrams'
  | 'prompt_sandbox';

export interface ModuleToolQuickLink {
  labelFa: string;
  labelEn: string;
  url: string;
}

export interface ModuleToolItem {
  id: ModuleToolId;
  nameFa: string;
  nameEn: string;
  url: string;
  embeddable?: boolean;
  embedUrl?: string;
  builtInAction?: 'markdown_studio' | 'prompt_sandbox';
  accentHex: string;
  domainLabel: string;
  descFa: string;
  descEn: string;
  quickLinks?: ModuleToolQuickLink[];
}

export const MODULE_TOOLS_MAP: Record<ModuleToolId, ModuleToolItem> = {
  excel: {
    id: 'excel',
    nameFa: 'مایکروسافت اکسل',
    nameEn: 'Microsoft Excel',
    url: 'https://excel.cloud.microsoft',
    accentHex: '#107C41',
    domainLabel: 'excel.cloud.microsoft',
    descFa: 'اکسل ابری و دسکتاپ برای مدل‌های EVM، ماکرو VBA و جداول کنترلی',
    descEn: 'Microsoft Excel web & desktop for EVM tracking and VBA macros',
    quickLinks: [
      { labelFa: 'باز کردن Excel Web', labelEn: 'Open Excel Web', url: 'https://excel.cloud.microsoft' },
      { labelFa: 'شیت مشابه فوری (sheets.new)', labelEn: 'Quick Sheet (sheets.new)', url: 'https://sheets.new' }
    ]
  },
  word: {
    id: 'word',
    nameFa: 'مایکروسافت ورد',
    nameEn: 'Microsoft Word',
    url: 'https://word.cloud.microsoft',
    accentHex: '#185ABD',
    domainLabel: 'word.cloud.microsoft',
    descFa: 'گزارش‌های رسمی راست‌به‌چپ تولیدشده با python-docx',
    descEn: 'Microsoft Word reports generated via python-docx',
    quickLinks: [
      { labelFa: 'باز کردن Word Web', labelEn: 'Open Word Web', url: 'https://word.cloud.microsoft' }
    ]
  },
  powerpoint: {
    id: 'powerpoint',
    nameFa: 'پاورپوینت',
    nameEn: 'Microsoft PowerPoint',
    url: 'https://powerpoint.cloud.microsoft',
    accentHex: '#D24726',
    domainLabel: 'powerpoint.cloud.microsoft',
    descFa: 'اسلایدهای مدیریتی تولیدشده با python-pptx',
    descEn: 'Executive decks built via python-pptx'
  },
  python: {
    id: 'python',
    nameFa: 'پایتون / Google Colab',
    nameEn: 'Python / Colab',
    url: 'https://colab.research.google.com',
    accentHex: '#3776AB',
    domainLabel: 'colab.research.google.com',
    descFa: 'اجرای فوری اسکریپت‌های openpyxl، python-docx و python-pptx در مرورگر بدون نصب محلی',
    descEn: 'Run openpyxl, python-docx & python-pptx in browser without local install',
    quickLinks: [
      { labelFa: 'دفترچه جدید Colab', labelEn: 'New Colab Notebook', url: 'https://colab.research.google.com/#create=true' },
      { labelFa: 'مستندات پایتون', labelEn: 'Python Docs', url: 'https://docs.python.org/3/' }
    ]
  },
  colab: {
    id: 'colab',
    nameFa: 'Google Colab',
    nameEn: 'Google Colab',
    url: 'https://colab.research.google.com/#create=true',
    accentHex: '#F9AB00',
    domainLabel: 'colab.research.google.com',
    descFa: 'دفترچه ابری پایتون متصل به Google Drive با Scikit-Learn و Pandas از پیش نصب‌شده',
    descEn: 'Cloud Jupyter notebooks in Google Drive with Scikit-Learn & Pandas pre-installed'
  },
  vscode: {
    id: 'vscode',
    nameFa: 'VS Code Web',
    nameEn: 'VS Code Web',
    url: 'https://vscode.dev',
    embeddable: true,
    embedUrl: 'https://vscode.dev',
    accentHex: '#007ACC',
    domainLabel: 'vscode.dev',
    descFa: 'ویرایشگر کد آنلاین و پیش‌نمایش فایل‌های HTML، پایتون و Markdown',
    descEn: 'Web IDE for HTML, Python, SKILL.md, and Markdown files'
  },
  drive: {
    id: 'drive',
    nameFa: 'گوگل درایو',
    nameEn: 'Google Drive',
    url: 'https://drive.google.com',
    accentHex: '#0F9D58',
    domainLabel: 'drive.google.com',
    descFa: 'آرشیو مشترک و ساختار پوشه‌بندی استاندارد پروژه‌ها',
    descEn: 'Shared Drives, permissions matrix, and version history',
    quickLinks: [
      { labelFa: 'My Drive', labelEn: 'My Drive', url: 'https://drive.google.com/drive/my-drive' },
      { labelFa: 'Shared Drives', labelEn: 'Shared Drives', url: 'https://drive.google.com/drive/shared-drives' }
    ]
  },
  sheets: {
    id: 'sheets',
    nameFa: 'گوگل شیتس',
    nameEn: 'Google Sheets',
    url: 'https://docs.google.com/spreadsheets',
    accentHex: '#0F9D58',
    domainLabel: 'docs.google.com/spreadsheets',
    descFa: 'دیتابیس تخت ماشین‌خوان، IMPORTRANGE، QUERY و اجراکننده Apps Script',
    descEn: 'Machine-readable Flat Tables, IMPORTRANGE, QUERY & Apps Script host',
    quickLinks: [
      { labelFa: 'ساخت شیت جدید (sheets.new)', labelEn: 'New Sheet (sheets.new)', url: 'https://sheets.new' }
    ]
  },
  forms: {
    id: 'forms',
    nameFa: 'گوگل فرمز',
    nameEn: 'Google Forms',
    url: 'https://docs.google.com/forms',
    accentHex: '#7248B9',
    domainLabel: 'docs.google.com/forms',
    descFa: 'درگاه ورودی بدون خطا متصل به شیت گزارش‌ها',
    descEn: 'Validation-safe data intake forms connected to Sheets',
    quickLinks: [
      { labelFa: 'ساخت فرم جدید (forms.new)', labelEn: 'New Form (forms.new)', url: 'https://forms.new' }
    ]
  },
  gmail: {
    id: 'gmail',
    nameFa: 'جیمیل',
    nameEn: 'Gmail',
    url: 'https://mail.google.com',
    accentHex: '#EA4335',
    domainLabel: 'mail.google.com',
    descFa: 'برچسب‌گذاری خودکار، فیلتر نامه‌ها و ارسال هشدار Apps Script',
    descEn: 'Auto-filters, labels & automated alert triggers'
  },
  calendar: {
    id: 'calendar',
    nameFa: 'تقویم گوگل',
    nameEn: 'Google Calendar',
    url: 'https://calendar.google.com',
    accentHex: '#4285F4',
    domainLabel: 'calendar.google.com',
    descFa: 'تقویم مشترک مایلستون‌ها و ثبت خودکار رویدادهای بحرانی',
    descEn: 'Shared milestone calendars and automated event triggers'
  },
  docs: {
    id: 'docs',
    nameFa: 'گوگل داکس',
    nameEn: 'Google Docs',
    url: 'https://docs.google.com/document',
    accentHex: '#4285F4',
    domainLabel: 'docs.google.com/document',
    descFa: 'صورت‌جلسه هوشمند با Smart Chips (@) و خروجی Markdown',
    descEn: 'Smart Chips (@) meeting minutes & clean Markdown export',
    quickLinks: [
      { labelFa: 'ساخت سند جدید (docs.new)', labelEn: 'New Doc (docs.new)', url: 'https://docs.new' }
    ]
  },
  slides: {
    id: 'slides',
    nameFa: 'گوگل اسلایدز',
    nameEn: 'Google Slides',
    url: 'https://docs.google.com/presentation',
    accentHex: '#F4B400',
    domainLabel: 'docs.google.com/presentation',
    descFa: 'لینک زنده نمودارهای Sheets داخل ارائه هیئت‌مدیره',
    descEn: 'Live linked Sheets charts in executive presentations',
    quickLinks: [
      { labelFa: 'ساخت ارائه جدید (slides.new)', labelEn: 'New Deck (slides.new)', url: 'https://slides.new' }
    ]
  },
  apps_script: {
    id: 'apps_script',
    nameFa: 'Google Apps Script',
    nameEn: 'Google Apps Script',
    url: 'https://script.google.com',
    accentHex: '#1A73E8',
    domainLabel: 'script.google.com',
    descFa: 'موتور اتوماسیون بدون کدنویسی روی Drive، Sheets، Gmail و Calendar',
    descEn: 'No-code cloud automation for Drive, Sheets, Gmail & Calendar',
    quickLinks: [
      { labelFa: 'ساخت پروژه اسکریپت جدید (script.new)', labelEn: 'New Script (script.new)', url: 'https://script.new' }
    ]
  },
  markdown_studio: {
    id: 'markdown_studio',
    nameFa: 'استودیو Markdown اوج',
    nameEn: 'OWJ Markdown Studio',
    url: '#markdown-studio',
    builtInAction: 'markdown_studio',
    embeddable: true,
    accentHex: '#1F5163',
    domainLabel: 'داخلی پلتفرم',
    descFa: 'ویرایشگر و مبدل داخلی Markdown، Mermaid و پیش‌نمایش فارسی بدون نیاز به خروج',
    descEn: 'Built-in Persian Markdown & Mermaid studio right inside the platform'
  },
  mermaid: {
    id: 'mermaid',
    nameFa: 'Mermaid Live Editor',
    nameEn: 'Mermaid Live Editor',
    url: 'https://mermaid.live',
    embeddable: true,
    embedUrl: 'https://mermaid.live',
    accentHex: '#FF3670',
    domainLabel: 'mermaid.live',
    descFa: 'ترسیم و پیش‌نمایش زنده فلوچارت‌ها و نمودارهای Mermaid',
    descEn: 'Live flowchart and workflow diagram editor'
  },
  diagrams: {
    id: 'diagrams',
    nameFa: 'Draw.io / Diagrams.net',
    nameEn: 'Diagrams.net',
    url: 'https://embed.diagrams.net/?embed=1&ui=atlas&spin=1',
    embeddable: true,
    embedUrl: 'https://embed.diagrams.net/?embed=1&ui=atlas&spin=1',
    accentHex: '#F08705',
    domainLabel: 'diagrams.net',
    descFa: 'بوم زنده طراحی معماری و جریان داده مهندسی درون پلتفرم',
    descEn: 'Embedded architecture & workflow canvas'
  },
  github: {
    id: 'github',
    nameFa: 'گیت‌هاب (GitHub DCC)',
    nameEn: 'GitHub',
    url: 'https://github.com',
    accentHex: '#24292F',
    domainLabel: 'github.com',
    descFa: 'مخزن کنترل نسخه، Branch، Pull Request، Issues، Releases و Pages',
    descEn: 'Version control repositories, PR reviews, Issues & Releases',
    quickLinks: [
      { labelFa: 'ساخت مخزن جدید (repo.new)', labelEn: 'New Repository (repo.new)', url: 'https://repo.new' },
      { labelFa: 'پانل مخازن من', labelEn: 'My Repositories', url: 'https://github.com?tab=repositories' }
    ]
  },
  vercel: {
    id: 'vercel',
    nameFa: 'ورسل (Vercel)',
    nameEn: 'Vercel',
    url: 'https://vercel.com/new',
    accentHex: '#0F172A',
    domainLabel: 'vercel.com',
    descFa: 'دیپلوی خودکار داشبوردها و اپلیکیشن‌های استاتیک و فول‌استک',
    descEn: 'Zero-config static & full-stack auto deployment from GitHub'
  },
  netlify: {
    id: 'netlify',
    nameFa: 'نتلیفای (Netlify)',
    nameEn: 'Netlify',
    url: 'https://app.netlify.com/start',
    accentHex: '#00C7B7',
    domainLabel: 'app.netlify.com',
    descFa: 'انتشار فوری فایل‌های استاتیک و HTML تک‌صفحه‌ای با Drag & Drop یا Git',
    descEn: 'Instant static HTML & dashboard hosting'
  },
  chatgpt: {
    id: 'chatgpt',
    nameFa: 'ChatGPT (OpenAI)',
    nameEn: 'ChatGPT',
    url: 'https://chatgpt.com',
    accentHex: '#10A37F',
    domainLabel: 'chatgpt.com',
    descFa: 'دستیار عمومی، تحلیل فایل اکسل/PDF، Canvas و ساخت GPT اختصاصی',
    descEn: 'General AI assistant, Data Analysis Canvas & Custom GPTs'
  },
  claude: {
    id: 'claude',
    nameFa: 'Claude (Anthropic)',
    nameEn: 'Claude',
    url: 'https://claude.ai',
    accentHex: '#D97757',
    domainLabel: 'claude.ai',
    descFa: 'مدل برتر کدنویسی، Artifacts تعاملی HTML/React، مهارت‌ها (Skills) و اتصالات MCP',
    descEn: 'Artifacts interactive dashboards, SKILL.md & MCP Connectors',
    quickLinks: [
      { labelFa: 'تنظیمات Connectors در Claude', labelEn: 'Claude Connectors', url: 'https://claude.ai/customize/connectors' },
      { labelFa: 'دایرکتوری اتصالات Claude', labelEn: 'Claude Directory', url: 'https://claude.ai/directory' }
    ]
  },
  gemini: {
    id: 'gemini',
    nameFa: 'Gemini (Google AI)',
    nameEn: 'Gemini',
    url: 'https://gemini.google.com',
    accentHex: '#4285F4',
    domainLabel: 'gemini.google.com',
    descFa: 'هوش مصنوعی بومی متصل به Google Workspace (@Drive/@Gmail) و Canvas',
    descEn: 'Native Workspace AI (@Google Drive / Sheets) & Gems',
    quickLinks: [
      { labelFa: 'استودیو ساخت AI (aistudio)', labelEn: 'Google AI Studio', url: 'https://aistudio.google.com' }
    ]
  },
  deepseek: {
    id: 'deepseek',
    nameFa: 'DeepSeek AI',
    nameEn: 'DeepSeek',
    url: 'https://chat.deepseek.com',
    accentHex: '#4D6BFE',
    domainLabel: 'chat.deepseek.com',
    descFa: 'استدلال منطقی عمیق (R1)، محاسبات مهندسی و کدنویسی رایگان',
    descEn: 'DeepSeek-R1 reasoning & engineering math assistant'
  },
  perplexity: {
    id: 'perplexity',
    nameFa: 'Perplexity AI',
    nameEn: 'Perplexity',
    url: 'https://www.perplexity.ai',
    accentHex: '#20808D',
    domainLabel: 'perplexity.ai',
    descFa: 'جستجوی تخصصی زنده در وب و استانداردها همراه با لینک منبع دقیق',
    descEn: 'Cited live web & standards research engine'
  },
  qwen: {
    id: 'qwen',
    nameFa: 'Qwen (کوئن)',
    nameEn: 'Qwen',
    url: 'https://chat.qwen.ai',
    accentHex: '#615CED',
    domainLabel: 'chat.qwen.ai',
    descFa: 'مدل قدرتمند چندزبانه با پشتیبانی عالی فارسی، Artifacts و کدنویسی',
    descEn: 'Multilingual LLM with Persian fluency & coding artifacts'
  },
  grok: {
    id: 'grok',
    nameFa: 'Grok (xAI)',
    nameEn: 'Grok',
    url: 'https://grok.com',
    accentHex: '#475569',
    domainLabel: 'grok.com',
    descFa: 'رصد زنده اخبار و DeepSearch سریع چندمنبعی',
    descEn: 'Real-time news & multi-source DeepSearch'
  },
  mistral: {
    id: 'mistral',
    nameFa: 'Le Chat (Mistral)',
    nameEn: 'Mistral Le Chat',
    url: 'https://chat.mistral.ai',
    accentHex: '#FA520F',
    domainLabel: 'chat.mistral.ai',
    descFa: 'پاسخ‌گویی سریع، OCR و استانداردهای حریم خصوصی اروپا',
    descEn: 'High-speed European AI assistant'
  },
  notebooklm: {
    id: 'notebooklm',
    nameFa: 'Google NotebookLM',
    nameEn: 'NotebookLM',
    url: 'https://notebooklm.google.com',
    accentHex: '#1A73E8',
    domainLabel: 'notebooklm.google.com',
    descFa: 'پژوهش مستند بدون توهم روی PDFها، صوت جلسات و تولید پادکست/خلاصه با رفرنس دقیق',
    descEn: 'Source-grounded research, exact citations & Audio Overview'
  },
  obsidian: {
    id: 'obsidian',
    nameFa: 'Obsidian (مغز دوم)',
    nameEn: 'Obsidian',
    url: 'https://obsidian.md',
    accentHex: '#7C3AED',
    domainLabel: 'obsidian.md',
    descFa: 'مدیریت دانش شخصی و سازمانی با فایل‌های Markdown و لینک‌های دوطرفه',
    descEn: 'Local-first Markdown Knowledge Graph (Second Brain)'
  },
  mcp: {
    id: 'mcp',
    nameFa: 'پروتکل و کاتالوگ MCP',
    nameEn: 'Model Context Protocol',
    url: 'https://mcp.so',
    accentHex: '#0891B2',
    domainLabel: 'mcp.so',
    descFa: 'کاتالوگ سرورهای ابری و محلی MCP برای اتصال AI به ابزارهای واقعی',
    descEn: 'MCP Server Directory & Remote Connectors',
    quickLinks: [
      { labelFa: 'Smithery.ai', labelEn: 'Smithery.ai', url: 'https://smithery.ai' },
      { labelFa: 'مخزن رسمی MCP GitHub', labelEn: 'Official MCP Servers', url: 'https://github.com/modelcontextprotocol/servers' },
      { labelFa: 'Glama MCP Directory', labelEn: 'Glama MCP', url: 'https://glama.ai/mcp/servers' }
    ]
  },
  prompt_sandbox: {
    id: 'prompt_sandbox',
    nameFa: 'سندباکس و پیش‌نمایش زنده',
    nameEn: 'Prompt & HTML Sandbox',
    url: '#prompt-sandbox',
    builtInAction: 'prompt_sandbox',
    embeddable: true,
    accentHex: '#1F5163',
    domainLabel: 'داخلی پلتفرم',
    descFa: 'تست و شخصی‌سازی پرامپت‌ها یا اجرای زنده کد HTML/JS درست روی پلتفرم',
    descEn: 'Built-in prompt scratchpad and live HTML/JS preview'
  }
};

function normalizeModuleLookupKey(rawKey?: string): string {
  if (!rawKey) return '';
  return rawKey
    .replace(/\u200F|\u200C/g, '')
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .toLowerCase()
    .trim();
}

const MODULE_TOOL_IDS_BY_KEY: Record<string, ModuleToolId[]> = {
  s1_ws_intro: ['drive', 'sheets', 'forms', 'gmail', 'calendar', 'gemini'],
  '1-1': ['drive', 'sheets', 'forms', 'gmail', 'calendar', 'gemini'],
  s1_office_evm: ['excel', 'claude', 'chatgpt', 'gemini', 'prompt_sandbox'],
  '1-2': ['excel', 'claude', 'chatgpt', 'gemini', 'prompt_sandbox'],
  s1_drive_archive: ['drive', 'gemini', 'claude', 'chatgpt'],
  '1-3': ['drive', 'gemini', 'claude', 'chatgpt'],
  s1_sheets_forms: ['sheets', 'forms', 'gemini', 'chatgpt', 'claude'],
  '1-4': ['sheets', 'forms', 'gemini', 'chatgpt', 'claude'],
  s1_calendar_docs: ['calendar', 'gmail', 'docs', 'slides', 'gemini'],
  '1-5': ['calendar', 'gmail', 'docs', 'slides', 'gemini'],
  s1_apps_script: ['apps_script', 'sheets', 'drive', 'claude', 'gemini'],
  '1-6': ['apps_script', 'sheets', 'drive', 'claude', 'gemini'],
  s1_colab_ml: ['colab', 'python', 'sheets', 'drive', 'gemini', 'chatgpt'],
  '1-7': ['colab', 'python', 'sheets', 'drive', 'gemini', 'chatgpt'],

  s2_markdown_mermaid: ['markdown_studio', 'mermaid', 'github', 'claude'],
  '2-1': ['markdown_studio', 'mermaid', 'github', 'claude'],
  s2_git_dcc: ['github', 'vscode', 'claude', 'chatgpt'],
  '2-2': ['github', 'vscode', 'claude', 'chatgpt'],
  s2_static_deploy: ['github', 'vercel', 'netlify', 'claude'],
  '2-3': ['github', 'vercel', 'netlify', 'claude'],
  s2_github_ops: ['github', 'markdown_studio', 'claude'],
  '2-4': ['github', 'markdown_studio', 'claude'],

  prompt_definition: ['chatgpt', 'claude', 'gemini', 'prompt_sandbox'],
  '3-1': ['chatgpt', 'claude', 'gemini', 'prompt_sandbox'],
  prompting: ['chatgpt', 'claude', 'gemini', 'prompt_sandbox'],
  '3-2': ['chatgpt', 'claude', 'gemini', 'prompt_sandbox'],
  tools: ['chatgpt', 'claude', 'gemini', 'deepseek', 'perplexity', 'qwen', 'grok', 'mistral'],
  '3-3': ['chatgpt', 'claude', 'gemini', 'deepseek', 'perplexity', 'qwen', 'grok', 'mistral'],
  prompts_library: ['chatgpt', 'claude', 'gemini', 'prompt_sandbox'],
  '3-4': ['chatgpt', 'claude', 'gemini', 'prompt_sandbox'],
  advanced_features: ['chatgpt', 'claude', 'gemini', 'perplexity'],
  '3-5': ['chatgpt', 'claude', 'gemini', 'perplexity'],
  engineering_dashboards: ['claude', 'gemini', 'excel', 'prompt_sandbox'],
  '3-6': ['claude', 'gemini', 'excel', 'prompt_sandbox'],

  notebooklm: ['notebooklm', 'drive', 'docs', 'gemini'],
  hr_interactive_tools: ['claude', 'gemini', 'chatgpt', 'notebooklm'],
  contracts_and_gems: ['gemini', 'claude', 'chatgpt', 'docs'],
  '4-1': ['gemini', 'claude', 'chatgpt', 'docs'],
  skills_lab: ['claude', 'markdown_studio', 'github', 'vscode'],
  '4-2': ['claude', 'markdown_studio', 'github', 'vscode'],

  mcp_lab: ['claude', 'mcp', 'github', 'diagrams'],
  '5-1': ['claude', 'mcp', 'github', 'diagrams'],
  connectors: ['claude', 'gmail', 'drive', 'calendar', 'mcp'],
  '5-2': ['claude', 'gmail', 'drive', 'calendar', 'mcp'],
  safety: ['claude', 'chatgpt', 'gemini', 'github'],
  '5-3': ['claude', 'chatgpt', 'gemini', 'github'],
  obsidian_brain: ['obsidian', 'markdown_studio', 'github', 'claude'],
  '5-4': ['obsidian', 'markdown_studio', 'github', 'claude'],

  s5_database_crud: ['sheets', 'python', 'github', 'claude'],
  s5_orchestration: ['claude', 'gemini', 'drive', 'github', 'mcp'],
  '6-1': ['claude', 'gemini', 'drive', 'github', 'mcp'],
  masterclass: ['claude', 'gemini', 'chatgpt', 'python', 'markdown_studio'],
  '6-2': ['claude', 'gemini', 'chatgpt', 'python', 'markdown_studio'],
  s5_vibecoding: ['claude', 'vscode', 'github', 'vercel', 'netlify'],
  '6-3': ['claude', 'vscode', 'github', 'vercel', 'netlify'],

  workbook: ['chatgpt', 'claude', 'gemini', 'notebooklm', 'markdown_studio']
};

export function getToolsForModule(moduleKey?: string, titleFallback?: string): ModuleToolItem[] {
  const normKey = normalizeModuleLookupKey(moduleKey);
  const direct = MODULE_TOOL_IDS_BY_KEY[normKey];
  if (direct) {
    return direct.map((id) => MODULE_TOOLS_MAP[id]);
  }

  const codeMatch = normKey.match(/([1-6]-[1-7])/);
  if (codeMatch && MODULE_TOOL_IDS_BY_KEY[codeMatch[1]]) {
    return MODULE_TOOL_IDS_BY_KEY[codeMatch[1]].map((id) => MODULE_TOOLS_MAP[id]);
  }

  const combined = normalizeModuleLookupKey(`${moduleKey || ''} ${titleFallback || ''}`);
  if (combined.includes('notebooklm')) {
    return MODULE_TOOL_IDS_BY_KEY.notebooklm.map((id) => MODULE_TOOLS_MAP[id]);
  }
  if (combined.includes('hr')) {
    return MODULE_TOOL_IDS_BY_KEY.hr_interactive_tools.map((id) => MODULE_TOOLS_MAP[id]);
  }
  if (combined.includes('db') || combined.includes('دیتابیس') || combined.includes('پایگاه')) {
    return MODULE_TOOL_IDS_BY_KEY.s5_database_crud.map((id) => MODULE_TOOLS_MAP[id]);
  }
  if (combined.includes('skill') || combined.includes('مهارت')) {
    return MODULE_TOOL_IDS_BY_KEY.skills_lab.map((id) => MODULE_TOOLS_MAP[id]);
  }
  if (combined.includes('obsidian') || combined.includes('مغز دوم')) {
    return MODULE_TOOL_IDS_BY_KEY.obsidian_brain.map((id) => MODULE_TOOLS_MAP[id]);
  }
  if (combined.includes('mcp') || combined.includes('connector') || combined.includes('اتصال')) {
    return MODULE_TOOL_IDS_BY_KEY.mcp_lab.map((id) => MODULE_TOOLS_MAP[id]);
  }

  return MODULE_TOOL_IDS_BY_KEY.workbook.map((id) => MODULE_TOOLS_MAP[id]);
}

export const MAJOR_AI_TOOL_IDS: ModuleToolId[] = [
  'chatgpt',
  'claude',
  'gemini',
  'notebooklm',
  'deepseek',
  'perplexity',
  'qwen',
  'grok'
];

export const GOOGLE_WORKSPACE_TOOL_IDS: ModuleToolId[] = [
  'drive',
  'sheets',
  'docs',
  'forms',
  'gmail',
  'calendar',
  'slides',
  'apps_script'
];

export const ENGINEERING_TOOL_IDS: ModuleToolId[] = [
  'excel',
  'github',
  'vscode',
  'colab',
  'mistral',
  'obsidian',
  'mcp',
  'markdown_studio'
];

export interface OrbitalToolGroups {
  moduleTools: ModuleToolItem[];
  aiTools: ModuleToolItem[];
  workspaceTools: ModuleToolItem[];
  engineeringTools: ModuleToolItem[];
}

export function getOrbitalToolGroups(
  moduleKey?: string,
  titleFallback?: string
): OrbitalToolGroups {
  const seen = new Set<ModuleToolId>();
  const moduleTools = getToolsForModule(moduleKey, titleFallback)
    .filter((tool) => {
      if (seen.has(tool.id)) return false;
      seen.add(tool.id);
      return true;
    })
    .slice(0, 8);

  return {
    moduleTools,
    aiTools: MAJOR_AI_TOOL_IDS.map((id) => MODULE_TOOLS_MAP[id]),
    workspaceTools: GOOGLE_WORKSPACE_TOOL_IDS.map((id) => MODULE_TOOLS_MAP[id]),
    engineeringTools: ENGINEERING_TOOL_IDS.map((id) => MODULE_TOOLS_MAP[id])
  };
}

export function findToolByUrl(url: string): ModuleToolItem | null {
  const lower = (url || '').toLowerCase();
  const entries = Object.values(MODULE_TOOLS_MAP);
  for (const item of entries) {
    if (!item.url.startsWith('http')) continue;
    const host = item.domainLabel.split('/')[0].toLowerCase();
    if (lower.includes(host)) return item;
    if (item.quickLinks?.some((ql) => lower.includes(ql.url.replace('https://', '').split('/')[0]))) {
      return item;
    }
  }
  return null;
}

export const CPMAI_OPEN_TOOL_EVENT = 'cpmai:open-tool';
export const CPMAI_OPEN_BUILTIN_TOOL_EVENT = 'cpmai:open-built-in-tool';

export function dispatchOpenModuleTool(
  tool: ModuleToolItem,
  preferredMode?: 'side' | 'overlay'
): void {
  if (typeof window === 'undefined') return;
  if (tool.builtInAction) {
    window.dispatchEvent(
      new CustomEvent(CPMAI_OPEN_BUILTIN_TOOL_EVENT, {
        detail: { action: tool.builtInAction, tool }
      })
    );
    return;
  }
  window.dispatchEvent(
    new CustomEvent(CPMAI_OPEN_TOOL_EVENT, {
      detail: { tool, preferredMode }
    })
  );
}
