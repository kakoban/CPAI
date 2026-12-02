import {
  DisciplineId,
  DisciplineMetadata,
  DisciplineExampleContent,
  IndustryTrackId,
  EngineeringRoleId
} from '../types/industryTrack';

export const DISCIPLINE_REGISTRY: Record<DisciplineId, DisciplineMetadata> = {
  // -------------------------------------------------------------
  // CIVIL INFRASTRUCTURE HOLDING DISCIPLINES (8 Disciplines)
  // -------------------------------------------------------------
  civil_tbm_tunnel: {
    id: 'civil_tbm_tunnel',
    trackId: 'CIVIL_INFRA',
    titleFa: 'عملیات حفاری مکانیزه تونل (TBM)',
    titleEn: 'Mechanized TBM Tunneling Operations',
    shortTitleFa: 'حفاری TBM',
    shortTitleEn: 'TBM Tunneling',
    iconName: 'Tunnel',
    governingStandardsFa: ['استاندارد انجمن تونل بریتانیا (BTS)', 'مشخصات فنی راه‌آهن شهری', 'نشریه ۵۵'],
    governingStandardsEn: ['British Tunnelling Society (BTS)', 'Metro Technical Specifications', 'PBO Circular 55'],
    performanceMetricsFa: ['متر طول حفاری در شیفت', 'فشار پیشانی (Bar)', 'گشتاور کاترهد (kNm)', 'حجم ملات تزریق دم‌برس'],
    performanceMetricsEn: ['Advance Meter/Shift', 'Face Pressure (Bar)', 'Cutterhead Torque (kNm)', 'Tail Grout Volume (m3)'],
    descriptionFa: 'هدایت دستگاه حفار مکانیزه، کنترل فشار سینه کار، سگمنت‌گذاری، تزریق دوغاب دم و پیشگیری از فرونشست زمین.',
    descriptionEn: 'Operating mechanized EPB/Slurry TBMs, face pressure balance, ring building, tail grouting, and ground subsidence control.'
  },
  civil_stations_natm: {
    id: 'civil_stations_natm',
    trackId: 'CIVIL_INFRA',
    titleFa: 'ساخت ایستگاه‌های زیرزمینی و گودهای عمیق',
    titleEn: 'Deep Excavation, Shoring & Station Civil Construction',
    shortTitleFa: 'ایستگاه‌ها و گود عمیق',
    shortTitleEn: 'Stations & Shoring',
    iconName: 'Building',
    governingStandardsFa: ['مبحث ۷ مقررات ملی ساختمان (پی و ژئوتکنیک)', 'دستورالعمل سازه نگهبان شهرداری'],
    governingStandardsEn: ['Iran National Building Code Part 7', 'Urban Shoring & Deep Excavation Guidelines'],
    performanceMetricsFa: ['مترمکعب خاکبرداری روزانه', 'تعداد شمع‌های بتنی اجرا شده', 'تناژ استرات‌های نصب‌شده', 'تغییرشکل دیواره گود (mm)'],
    performanceMetricsEn: ['Daily Excavation (m3)', 'Cast-in-situ Piles Count', 'Strut Steelwork Tonnage', 'Wall Deflection (mm)'],
    descriptionFa: 'پایدارسازی ترانشه‌های عمیق با دیوارهای دیافراگمی، استرات‌های فلزی، نیلینگ، سازه بتنی ایستگاه و حفر مغارهای NATM.',
    descriptionEn: 'Deep excavation retaining walls, diaphragm walls, heavy steel strutting, station concrete slabs, and NATM cavern caverns.'
  },
  civil_precast_segment: {
    id: 'civil_precast_segment',
    trackId: 'CIVIL_INFRA',
    titleFa: 'کارخانه سگمنت و صنایع قطعات پیش‌ساخته',
    titleEn: 'Precast Segment & Tunnel Lining Plant',
    shortTitleFa: 'تولید سگمنت بتنی',
    shortTitleEn: 'Precast Segments',
    iconName: 'Boxes',
    governingStandardsFa: ['آیین‌نامه بتن ایران (آبا)', 'استاندارد سگمنت‌های تونلی ACI 544'],
    governingStandardsEn: ['Iran Concrete Code (ABA)', 'ACI 544 Precast Tunnel Lining Standards'],
    performanceMetricsFa: ['تعداد رینگ تولیدی در روز', 'مقاومت فشاری ۲۸ روزه بتن (C50)', 'رواداری ابعادی قالب (±0.5mm)', 'نرخ ترمیم سگمنت'],
    performanceMetricsEn: ['Rings Cast per Day', '28-Day Concrete Strength (C50)', 'Mould Tolerance (±0.5mm)', 'Repair Rate (%)'],
    descriptionFa: 'تولید سگمنت‌های بتنی با خط کاروسل، عمل‌آوری بخار، مونتاژ قفسه آرماتور، نصب گسکت EPDM و استکینگ در دپو.',
    descriptionEn: 'Automated carousel segment production, steam curing, rebar jigs, EPDM gasket sealing, and yard dispatch logistics.'
  },
  civil_track_systems: {
    id: 'civil_track_systems',
    trackId: 'CIVIL_INFRA',
    titleFa: 'روسازی ریلی، ریل سوم و علائم (Trackwork & Signaling)',
    titleEn: 'Railway Trackwork, Traction Power & Signaling',
    shortTitleFa: 'روسازی و سیستم ریلی',
    shortTitleEn: 'Track & Systems',
    iconName: 'Train',
    governingStandardsFa: ['استانداردهای بین‌المللی اتحادیه راه‌آهن‌ها (UIC)', 'مشخصات فنی سیگنالینگ CENELEC'],
    governingStandardsEn: ['International Union of Railways (UIC)', 'CENELEC Rail Automation Standards'],
    performanceMetricsFa: ['متر طول ریل بتنی اجراشده', 'تعداد درزهای جوش فلش‌بات', 'تلرانس خط هادی (±1mm)', 'تعداد تست‌های اینترلاکینگ'],
    performanceMetricsEn: ['Track Meters Cast', 'Flash-Butt Weld Count', 'Track Geometry Deviation (mm)', 'Tested Interlocking Loops'],
    descriptionFa: 'اجرای خط بتنی بدون بالاست (Slab Track)، جوشکاری CWR ریل، برق‌رسانی ترکشن و سیستم‌های اتوماسیون قطار CBTC.',
    descriptionEn: 'Ballastless slab track installation, continuous welded rail (CWR), traction power 750V DC, and CBTC signaling.'
  },
  civil_highways_bridges: {
    id: 'civil_highways_bridges',
    trackId: 'CIVIL_INFRA',
    titleFa: 'آزادراه‌ها، روسازی آسفالتی و پل‌های طره‌ای بزرگ',
    titleEn: 'Highways, Heavy Pavements & Segmental Bridges',
    shortTitleFa: 'آزادراه و پل‌های کلان',
    shortTitleEn: 'Highways & Bridges',
    iconName: 'Milestone',
    governingStandardsFa: ['آیین‌نامه طرح هندسی راه‌های ایران (نشریه ۴۱۱)', 'مشخصات روسازی آسفالتی (نشریه ۲۳۴)'],
    governingStandardsEn: ['Highway Geometric Design Circular 411', 'Asphalt Paving Specifications Circular 234'],
    performanceMetricsFa: ['تن آسفالت پخش‌شده در روز', 'شاخص ناهمواری بین‌المللی (IRI)', 'تناژ عرشه طره متوازن (CFT)', 'تراکم غلتک‌کوبی'],
    performanceMetricsEn: ['Daily Asphalt Placed (Tons)', 'International Roughness Index (IRI)', 'Balanced Cantilever Segments', 'Compaction %'],
    descriptionFa: 'عملیات خاکی مسیر، ساب‌بیس، آسفالت پلیمری با فینیشر مجهز به هدایت سنسوری، پایه‌های بلند و عرشه پس‌تنیده پل‌ها.',
    descriptionEn: 'Highway earthwork, sensor-guided asphalt paving, bridge piers climbing formwork, and post-tensioned segmental spans.'
  },
  civil_technical_claims: {
    id: 'civil_technical_claims',
    trackId: 'CIVIL_INFRA',
    titleFa: 'دفتر فنی، امور پیمان، متره و مدیریت کلیم (Claims)',
    titleEn: 'Technical Office, Contract Claims & Cost Engineering',
    shortTitleFa: 'دفتر فنی و دعاوی پیمان',
    shortTitleEn: 'Technical & Claims',
    iconName: 'FileSpreadsheet',
    governingStandardsFa: ['شرایط عمومی پیمان (نشریه ۴۳۱۱)', 'بخشنامه‌های تعدیل آحاد بها ۱۷۳۰۷۳', 'فهرست‌بهای پایه سازمان برنامه'],
    governingStandardsEn: ['PBO Standard Contract Circular 4311', 'Price Index Escalation Circulars', 'National Unit Rate Catalogs'],
    performanceMetricsFa: ['مبلغ صورت‌وضعیت تاییدشده (میلیارد تومان)', 'روزهای تاخیر مجاز اخذشده (EOT)', 'درصد اختلاف متره برآورد', 'تحقق برنامه زمانی (SPI)'],
    performanceMetricsEn: ['Approved IPC Value ($/Rls)', 'Granted Extension of Time (Days)', 'Quantity Survey Variance %', 'Schedule Performance (SPI)'],
    descriptionFa: 'تهیه و رسیدگی صورت‌وضعیت‌ها، آنالیز تاخیرات ماده ۳۰ نشریه ۴۳۱۱، تطبیق با معارضین ملکی، و تهیه لوایح کلیم مالی.',
    descriptionEn: 'Interim payment certificates, Clause 30 delay claim dossiers, utility clash logs, and contract price escalations.'
  },
  civil_geotech_monitoring: {
    id: 'civil_geotech_monitoring',
    trackId: 'CIVIL_INFRA',
    titleFa: 'ژئودزی، نقشه‌برداری دقیق و مانیتورینگ ابزاردقیق نشست',
    titleEn: 'Geodesy, Underground Gyro Survey & Settlement Telemetry',
    shortTitleFa: 'ژئودزی و مانیتورینگ',
    shortTitleEn: 'Geodesy & Monitoring',
    iconName: 'Compass',
    governingStandardsFa: ['استاندارد نقشه‌برداری سازمان نقشه‌برداری کشور', 'حدود مجاز نشست سازه‌های سطحی (مبحث ۷)'],
    governingStandardsEn: ['National Mapping Organization Specs', 'Allowable Structural Angular Distortions'],
    performanceMetricsFa: ['میلی‌متر خطای انتقال بنچ‌مارک در شفت', 'تعداد پین‌های مانیتورینگ روزانه', 'دقت انحراف‌سنجی TBM (mm)', 'نرخ هشدار فرونشست'],
    performanceMetricsEn: ['Shaft Gyro Transfer Error (mm)', 'Daily Settlement Pins Monitored', 'TBM Laser Alignment (mm)', 'Subsidence Alert Frequency'],
    descriptionFa: 'نقشه‌برداری ژیروسکوپی در عمق شفت، هدایت لیزری دستگاه TBM، قرائت انکلینومترها و مدل‌سازی سه‌بعدی GIS فرونشست خیابان‌ها.',
    descriptionEn: 'Underground gyro plumbing, laser-guided TBM alignment, automated borehole telemetry, and 3D GIS subsidence models.'
  },
  civil_heavy_fleet: {
    id: 'civil_heavy_fleet',
    trackId: 'CIVIL_INFRA',
    titleFa: 'مدیریت ناوگان ماشین‌آلات سنگین، بچینگ و تجهیزات ویژه',
    titleEn: 'Heavy Fleet Logistics, Batching Plants & Plant Maintenance',
    shortTitleFa: 'ماشین‌آلات و لجستیک کارگاه',
    shortTitleEn: 'Heavy Fleet',
    iconName: 'Truck',
    governingStandardsFa: ['استانداردهای نگهداری و تعمیرات پیشگیرانه (PM)', 'دستورالعمل ایمنی ماشین‌آلات کارگاهی'],
    governingStandardsEn: ['Preventive Maintenance (PM) Manuals', 'Heavy Equipment Safety Standards'],
    performanceMetricsFa: ['ساعات آماده‌به‌کاری ناوگان (Availability %)', 'میانگین زمان بین خرابی (MTBF)', 'مصرف گازوئیل بر حسب تن-کیلومتر', 'زمان پاسخ اضطراری (MTTR)'],
    performanceMetricsEn: ['Fleet Availability (%)', 'Mean Time Between Failures (MTBF)', 'Fuel Burn per Ton-km', 'Mean Time to Repair (MTTR)'],
    descriptionFa: 'پایش تلمتری جرثقیل‌های پورتال شفت، لوکوموتیوهای حمل سگمنت، لودرها، تراک‌میکسرها و بچینگ‌پلنت‌های تولید ملات.',
    descriptionEn: 'Telemetry monitoring of shaft gantry cranes, tunnel diesel rolling stock, dump trucks, batching plants, and repair shops.'
  },

  // -------------------------------------------------------------
  // OIL, GAS & PETROCHEMICAL EPCC HOLDING DISCIPLINES (8 Disciplines)
  // -------------------------------------------------------------
  petro_process_safety: {
    id: 'petro_process_safety',
    trackId: 'ENERGY_PETRO',
    titleFa: 'مهندسی فرآیند، شبیه‌سازی، P&ID و ایمنی فرآیند (PSM/HAZOP)',
    titleEn: 'Process Engineering, Simulation, P&ID & Process Safety (PSM)',
    shortTitleFa: 'فرآیند و ایمنی (HAZOP)',
    shortTitleEn: 'Process & Safety',
    iconName: 'Flame',
    governingStandardsFa: ['استانداردهای API 520 / 521 (تخلیه فشار و فلر)', 'دستورالعمل OSHA برای ایمنی فرآیند (PSM)'],
    governingStandardsEn: ['API 520 / 521 Pressure Relief & Flare', 'OSHA 1910.119 Process Safety Management (PSM)'],
    performanceMetricsFa: ['نرخ گاز فلرینگ (Nm3/hr)', 'شاخص ایمنی SIL و تعداد گره‌های HAZOP', 'راندمان حرارتی کوره پالایشگاه', 'خطای موازنه جرم و انرژی'],
    performanceMetricsEn: ['Flaring Emission Rate', 'HAZOP Study Nodes & SIL Level', 'Furnace Thermal Efficiency %', 'Mass-Energy Balance Error %'],
    descriptionFa: 'مدلسازی در Aspen HYSYS، موازنه هیدرولیکی، طراحی P&ID، ارزیابی خطر جلسات HAZOP و مهار آلایندگی مشعل.',
    descriptionEn: 'Aspen HYSYS process modeling, P&ID drafting, safety relief flare design, HAZOP risk reviews, and emissions minimization.'
  },
  petro_piping_layout: {
    id: 'petro_piping_layout',
    trackId: 'ENERGY_PETRO',
    titleFa: 'مهندسی پایپینگ، تحلیل تنش، شاپ اسپول و جوشکاری آلیاژی',
    titleEn: 'Piping Engineering, Stress Analysis, Spool Fabrication & Welding',
    shortTitleFa: 'پایپینگ و جوشکاری',
    shortTitleEn: 'Piping & Stress',
    iconName: 'GitCommit',
    governingStandardsFa: ['استاندارد ASME B31.3 (لوله‌کشی فرآیندی پالایشگاهی)', 'استاندارد بازرسی لوله‌کشی API 570'],
    governingStandardsEn: ['ASME B31.3 Process Piping Code', 'API 570 Piping Inspection Code'],
    performanceMetricsFa: ['اینچ-قطر جوشکاری روزانه (Inch-Dia)', 'درصد معیوبی جوش در رادیوگرافی (Weld Repair %)', 'تعداد پکیج‌های هیدروتست آماده', 'تناژ اسپول شاپ'],
    performanceMetricsEn: ['Daily Welding (Inch-Dia)', 'Weld Repair Rate (<2%)', 'Hydrotest Packs Released', 'Spool Shop Output (Tons)'],
    descriptionFa: 'مدلسازی سه‌بعدی در E3D، تحلیل تنش لوله‌های دما بالا در Caesar II، شاپ برش و فیت‌آپ اسپول‌ها، و جوشکاری تخصصی آرگون و برق.',
    descriptionEn: 'E3D plant modeling, Caesar II thermal stress analysis, spool prefabrication, TIG/SMAW alloy welding, and hydrotest packs.'
  },
  petro_mechanical_heavy: {
    id: 'petro_mechanical_heavy',
    trackId: 'ENERGY_PETRO',
    titleFa: 'تجهیزات مکانیک ثابت، دوار و باربرداری فوق‌سنگین (Heavy Lift)',
    titleEn: 'Static/Rotary Mechanical Equipment & Heavy Rigging Engineering',
    shortTitleFa: 'مکانیک و تجهیزات سنگین',
    shortTitleEn: 'Mechanical & Heavy Lift',
    iconName: 'Cpu',
    governingStandardsFa: ['استاندارد API 650/620 (مخازن ذخیره نفتی)', 'استاندارد پمپ‌های فرآیندی API 610', 'TEMA (مبدل‌ها)'],
    governingStandardsEn: ['API 650/620 Storage Tanks', 'API 610 Refinery Centrifugal Pumps', 'TEMA Exchangers'],
    performanceMetricsFa: ['تناژ نصب تجهیزات با جرثقیل سنگین', 'انحراف هم‌محوری لیزری (Laser Alignment mm)', 'تست کارکرد بدون بار ۷۲ ساعته (Solo Run)', 'ضخامت‌سنجی پوسته‌ها'],
    performanceMetricsEn: ['Heavy Rigging Tonnage', 'Laser Alignment Tolerance (mm)', 'Compressor Solo Run Hours', 'NDT Shell Thickness'],
    descriptionFa: 'نصب برج‌های تقطیر، راکتورها، بویلرها، مخازن کروی و هم‌محوری توربوکمپرسورهای گاز به همراه طراحی ریگینگ پلن فوق‌سنگین.',
    descriptionEn: 'Heavy erection of distillation columns, API reactors, spherical tanks, turbocompressor laser train alignment, and crane studies.'
  },
  petro_electrical_inst: {
    id: 'petro_electrical_inst',
    trackId: 'ENERGY_PETRO',
    titleFa: 'برق صنعتی، ابزاردقیق میدانی، کالیبراسیون و سیستم‌های DCS/ESD',
    titleEn: 'Industrial Power, Field Instrumentation, Calibration & DCS/ESD',
    shortTitleFa: 'برق، ابزاردقیق و اتوماسیون',
    shortTitleEn: 'Electrical & Automation',
    iconName: 'Zap',
    governingStandardsFa: ['استانداردهای ضد انفجار IEC/ATEX', 'استاندارد اتوماسیون صنعتی ISA/IEC 62443'],
    governingStandardsEn: ['IEC / ATEX Hazardous Area Standards', 'ISA / IEC 62443 Industrial Cybersecurity'],
    performanceMetricsFa: ['تعداد لوپ‌های تست‌شده با اتاق کنترل', 'متر طول کابل‌کشی فشار قوی و ضعیف', 'تعداد ترانسمیترهای کالیبره‌شده در کارگاه', 'زمان پاسخ سیستم توقف اضطراری (ESD)'],
    performanceMetricsEn: ['Commissioned Loop Checks', 'Cabling Meters Pulled', 'Bench-Calibrated Transmitters', 'ESD Tripping Time (ms)'],
    descriptionFa: 'پست‌های برق فشار متوسط، سینی‌گذاری و وایرینگ، تیوبینگ استنلس استیل، کالیبراسیون کنترل‌ولوها و برنامه‌ریزی لاجیک سیستم کنترل DCS.',
    descriptionEn: 'Substations, cable pulling, hazardous area hookups, transmitter bench calibration, and DCS/ESD logic configuration.'
  },
  petro_civil_structure: {
    id: 'petro_civil_structure',
    trackId: 'ENERGY_PETRO',
    titleFa: 'سیویل صنعتی، پایپ‌رک‌های سنگین، ضدحریق (PFP) و سازه‌های بتنی',
    titleEn: 'Heavy Industrial Civil, Pipe Racks, Blast Buildings & Passive Fireproofing',
    shortTitleFa: 'سیویل و سازه‌های صنعتی',
    shortTitleEn: 'Industrial Civil',
    iconName: 'ShieldAlert',
    governingStandardsFa: ['استاندارد ASCE 7 (بارهای دینامیکی سازه‌های صنعتی)', 'مقررات سازه‌های ضد انفجار (Blast-Resistant)'],
    governingStandardsEn: ['ASCE Guidelines for Petrochemical Structures', 'API RP 752 / 753 Facility Siting Blast Codes'],
    performanceMetricsFa: ['مترمکعب بتن‌ریزی فونداسیون‌های دینامیکی', 'تناژ اسکلت فلزی پایپ‌رک نصب‌شده', 'مترمربع پوشش ضدحریق اسکلت (Fireproofing)', 'تست تراکم خاک بستر پلنت'],
    performanceMetricsEn: ['Dynamic Foundation Concrete (m3)', 'Pipe Rack Structural Steel (Tons)', 'Passive Fireproofing Area (m2)', 'Soil Compaction QA'],
    descriptionFa: 'فونداسیون‌های ارتعاشی توربین‌ها، نصب سازه‌های فلزی مرتفع پایپ‌رک، ساختمان‌های ضد انفجار اتاق کنترل و اعمال پوشش‌های نسوز و ضدحریق.',
    descriptionEn: 'Vibrating turbine block foundations, structural pipe rack erection, blast-resistant CCR control rooms, and epoxy fireproofing.'
  },
  petro_procurement_expediting: {
    id: 'petro_procurement_expediting',
    trackId: 'ENERGY_PETRO',
    titleFa: 'تدارکات کالا، پیگیری ساخت (Expediting)، اقلام LLI و بازرسی وندور',
    titleEn: 'Project Procurement, Long Lead Items (LLI), Expediting & Logistics',
    shortTitleFa: 'تدارکات، خرید و کالا',
    shortTitleEn: 'Procurement & Logistics',
    iconName: 'Package',
    governingStandardsFa: ['فهرست سازندگان معتبر وزارت نفت (MOP Vendor List)', 'استانداردهای بازرسی کالا بر اساس ITP'],
    governingStandardsEn: ['Ministry of Petroleum Approved Vendor List (AVL)', 'Inspection & Test Plans (ITP) Verification'],
    performanceMetricsFa: ['درصد تحقق تحویل اقلام با زمان ساخت طولانی (LLI)', 'نرخ انطباق گزارش بازرسی کالا (IRC)', 'روزهای معطلی در ترخیص گمرکی', 'مبلغ صرفه‌جویی در ارزیابی مالی مناقصه (CBE)'],
    performanceMetricsEn: ['LLI Delivery Schedule Adherence', 'IRC Release Certificate Turnaround', 'Port Customs Clearance (Days)', 'Purchasing Cost Savings'],
    descriptionFa: 'منبع‌یابی وندورهای معتبر بین‌المللی و داخلی، صدور سفارش خرید (PO)، اعزام بازرس مقیم به کارخانه سازنده کمپرسور و راکتور، و حمل بوژی‌های فوق‌سنگین به سایت.',
    descriptionEn: 'Managing long lead items (LLI), vendor expediting at foreign factories, material receipt OS&D inspections, and heavy SPMT haulage.'
  },
  petro_qaqc_ndt: {
    id: 'petro_qaqc_ndt',
    trackId: 'ENERGY_PETRO',
    titleFa: 'کنترل کیفیت، تست‌های غیرمخرب (NDT)، شناسایی آلیاژ (PMI) و پرونده نهایی',
    titleEn: 'Quality Assurance, NDT Inspection, Positive Material ID (PMI) & MDR',
    shortTitleFa: 'کنترل کیفیت و NDT',
    shortTitleEn: 'QA/QC & NDT',
    iconName: 'CheckCheck',
    governingStandardsFa: ['استاندارد ASNT برای تست‌های غیرمخرب', 'استاندارد جوشکاری ASME Sec IX و Sec V'],
    governingStandardsEn: ['ASNT Nondestructive Testing Standards', 'ASME Section IX Welding & Sec V NDT'],
    performanceMetricsFa: ['تعداد مفسرهایی که فیلم رادیوگرافی (RT) را بازرسی کردند', 'درصد کنترل متریال با دستگاه کوانتومتر XRF (PMI)', 'نرخ تایید بازرسی‌های فنی کارگاهی (RFI %)', 'سرعت تکمیل کتابچه کیفیت (MDR)'],
    performanceMetricsEn: ['RT Film Interpretation Volume', 'Positive Material Identification Coverage', 'RFI First-Time Acceptance %', 'Manufacturer Data Record Dossiers'],
    descriptionFa: 'تست‌های رادیوگرافی صنعتی جوش‌ها، تست التراسونیک، کوانتومتری آلیاژی فلزات، تست چسبندگی رنگ صنعتی، و تجمیع پرونده مدارک کیفیت برای تحویل رسمی پلنت.',
    descriptionEn: 'Field radiography, ultrasonic testing, XRF alloy PMI checks, painting DFT inspections, and compiling final Quality Dossiers (MDR).'
  },
  petro_commissioning_pcc: {
    id: 'petro_commissioning_pcc',
    trackId: 'ENERGY_PETRO',
    titleFa: 'پیش‌راه‌اندازی، تکمیل مکانیکی (MC)، پانچ‌لیست و راه‌اندازی فرآیندی',
    titleEn: 'Pre-Commissioning, Mechanical Completion (MC), Punch-Listing & Start-Up',
    shortTitleFa: 'پیش‌راه‌اندازی و استارت‌آپ',
    shortTitleEn: 'Pre-Comm & Start-Up',
    iconName: 'Power',
    governingStandardsFa: ['دستورالعمل‌های بهره‌برداری صاحب دانش فنی (Licensor SOP)', 'استاندارد بازرسی ایمنی پیش از راه‌اندازی (PSSR)'],
    governingStandardsEn: ['Licensor Standard Operating Procedures (SOP)', 'Pre-Startup Safety Review (PSSR) Protocol'],
    performanceMetricsFa: ['تعداد زیرسیستم‌های دارای گواهی تکمیل مکانیکی (MCC)', 'نرخ بستن پانچ‌های دسته A (بحرانی)', 'ساعت اجرای موفقیت‌آمیز فلاشینگ و بخارشویی', 'ساعات تزریق پیوسته خوراک (Feed-in)'],
    performanceMetricsEn: ['Signed Mechanical Completion Certs (MCC)', 'Category-A Critical Punch Clearance', 'Steam/Air Blowing Milestones', 'Stable Feed-in Operating Hours'],
    descriptionFa: 'تفکیک پلنت به ساب‌سیستم‌ها، گشت پانچ‌گیری با کارفرما، شستشوی شیمیایی بویلرها، گازپرانی با نیتروژن، بارگذاری کاتالیست و تزریق خوراک تا تولید پایدار.',
    descriptionEn: 'Plant subsystems turnover, joint walk-down punchlisting, N2 purging, chemical cleaning, catalyst loading, and live feed-in.'
  },
  // GENERAL & EVERYDAY LIFESTYLE DISCIPLINES (8)
  general_family_parenting: {
    id: 'general_family_parenting',
    trackId: 'GENERAL_EVERYDAY',
    titleFa: 'والدین هوشمند، آموزش کودک و تعامل با فرزندان',
    titleEn: 'Smart Parenting, Kids Education & Child Engagement',
    shortTitleFa: 'والدین و آموزش کودک',
    shortTitleEn: 'Parenting & Kids',
    iconName: 'Smile',
    governingStandardsFa: ['اصول تربیت مثبت و یادگیری بازی‌محور', 'رهنمودهای ایمنی و سلامت دیجیتال کودک (AAP)'],
    governingStandardsEn: ['Positive Discipline & Gamified Education', 'American Academy of Pediatrics (AAP) Digital Guidelines'],
    performanceMetricsFa: ['ساعات مطالعه و آموزش مشتاقانه کودک', 'کاهش تنش‌های تکالیف مدرسه و اسکرین‌تایم', 'نرخ خلاقیت و حل مسئله مشارکتی در خانه'],
    performanceMetricsEn: ['Voluntary Learning Hours', 'Screen-Time Tantrum Reduction %', 'Parent-Child Collaborative Play Frequency'],
    descriptionFa: 'آموزش مفاهیم دشوار درسی به زبان قصه‌های جذاب، تبدیل تکالیف به چالش‌های سرگرم‌کننده، مدیریت اصولی بازی‌های دیجیتال و تقویت اعتماد به نفس کودکان.',
    descriptionEn: 'Simplifying complex STEM homework into playful bedtime stories, managing healthy screen limits, and nurturing curiosity without friction.'
  },
  general_household_finance: {
    id: 'general_household_finance',
    trackId: 'GENERAL_EVERYDAY',
    titleFa: 'مدیریت خرید، سبد مصرف و اقتصاد خانوار',
    titleEn: 'Smart Household Budgeting & Grocery Economy',
    shortTitleFa: 'مدیریت خرید و اقتصاد خانوار',
    shortTitleEn: 'Household Budget',
    iconName: 'ShoppingBag',
    governingStandardsFa: ['قاعده ۵۰/۳۰/۲۰ بودجه‌بندی مالی خانوار', 'اصول صفر دورریز مواد غذایی (Zero Food Waste)'],
    governingStandardsEn: ['50/30/20 Family Budgeting Standard', 'EPA Zero Food Waste Household Guidelines'],
    performanceMetricsFa: ['درصد کاهش اقلام دورریز غذایی در هفته', 'میزان پس‌انداز ماهانه واریز شده به صندوق خانواده', 'دقت پیش‌بینی مایحتاج قبل از اتمام موجودی'],
    performanceMetricsEn: ['Food Waste Reduction %', 'Monthly Micro-Savings Volume', 'Pantry Stockout Prevention Accuracy'],
    descriptionFa: 'پیش‌بینی زمان اتمام خوراکی‌های ضروری، تهیه فهرست خرید هدفمند، جلوگیری از خریدهای وسوسه‌انگیز فروشگاهی و تبدیل دورریز به پس‌انداز واقعی.',
    descriptionEn: 'Predicting pantry depletion, automating smart grocery shopping lists, capping impulse shopping, and redirecting waste to family wealth.'
  },
  general_travel_lifestyle: {
    id: 'general_travel_lifestyle',
    trackId: 'GENERAL_EVERYDAY',
    titleFa: 'برنامه‌ریزی سفر، تعطیلات خانوادگی و ماجراجویی آخر هفته',
    titleEn: 'Family Vacation Planning, Travel Deals & Weekend Getaways',
    shortTitleFa: 'سفر و اوقات فراغت',
    shortTitleEn: 'Travel & Vacations',
    iconName: 'Plane',
    governingStandardsFa: ['استاندارد گردشگری پایدار و اکوتوریسم', 'چک‌لیست ایمنی و سلامت سفر با کودکان'],
    governingStandardsEn: ['Sustainable Tourism & Ecotourism Principles', 'Family Travel Safety & Child Healthcare Protocol'],
    performanceMetricsFa: ['درصد صرفه‌جویی در بلیت و اقامتگاه با خرید به‌موقع', 'شاخص رضایت اعضای خانواده از برنامه سفر', 'پوشش ۱۰۰ درصدی وسایل و الزامات چمدان'],
    performanceMetricsEn: ['Airfare/Lodging Savings %', 'Family Holiday Happiness Score', 'Pack-List Preparedness Zero-Omission'],
    descriptionFa: 'شکار ارزان‌ترین بلیت و هتل، طراحی برنامه‌های روزانه سفر متناسب با حوصله کودکان و بزرگسالان، و کشف جاذبه‌های بکر و دیدنی بدون اتلاف وقت.',
    descriptionEn: 'Scouting optimal flight/hotel booking windows, tailoring balanced multi-generational itineraries, and discovering hidden local gems.'
  },
  general_viral_content: {
    id: 'general_viral_content',
    trackId: 'GENERAL_EVERYDAY',
    titleFa: 'تولید محتوای وایرال، ایده‌های جذاب و ترندهای شبکه‌های اجتماعی',
    titleEn: 'Viral Social Media Ideation, Content Trends & Creative Hooks',
    shortTitleFa: 'ترندهای وایرال و سرگرمی',
    shortTitleEn: 'Viral Content',
    iconName: 'Sparkles',
    governingStandardsFa: ['اصول داستان‌سرایی و روانشناسی تعامل مخاطب', 'استانداردهای کپی‌رایت و هویت بصری مدرن'],
    governingStandardsEn: ['Audience Attention Psychology & Storytelling', 'Social Media Algorithmic Retention Standards'],
    performanceMetricsFa: ['نرخ تعامل (Engagement Rate) ریلز و پست‌ها', 'تعداد ایده‌های تولیدشده در کمتر از ۱۰ دقیقه', 'نرخ حفظ تماشاگر در ۳ ثانیه اول ویدیو'],
    performanceMetricsEn: ['Content Engagement Rate', 'Script Generation Speed in Minutes', 'First-3-Seconds Hook Retention Rate %'],
    descriptionFa: 'نگارش سناریوهای میخکوب‌کننده برای اینستاگرام و یوتیوب، یافتن ترندهای داغ روزمره، کپشن‌نویسی شوخ‌طبعانه و پرطرفدار، و ساخت پرسونای جذاب دیجیتال.',
    descriptionEn: 'Drafting high-retention video scripts, identifying daily viral conversational hooks, writing snappy captions, and sparking authentic community engagement.'
  },
  general_ecommerce_retail: {
    id: 'general_ecommerce_retail',
    trackId: 'GENERAL_EVERYDAY',
    titleFa: 'خرید هوشمند آنلاین، کشف تخفیف‌ها و مقایسه قیمت کالاها',
    titleEn: 'Smart Online Shopping, Discount Hunting & Price Matching',
    shortTitleFa: 'خرید آنلاین و تخفیف‌ها',
    shortTitleEn: 'Smart Shopping',
    iconName: 'Tag',
    governingStandardsFa: ['حقوق مصرف‌کننده در تجارت الکترونیک', 'اصول ارزیابی نقدهای واقعی کاربران در فروشگاه‌ها'],
    governingStandardsEn: ['E-Commerce Consumer Rights & Warranties', 'Review Sentiment Analysis & Authenticity Verification'],
    performanceMetricsFa: ['مجموع مبلغ تخفیف واقعی کسب‌شده', 'جلوگیری از خرید کالاهای فیک یا بی‌کیفیت', 'زمان صرف‌شده برای مقایسه ۵ فروشگاه برتر'],
    performanceMetricsEn: ['Net Cash Saved via Coupon/Deals', 'Counterfeit / Low-Rating Purchase Avoidance', 'Multi-Store Comparison Time (Minutes)'],
    descriptionFa: 'پایش تغییرات قیمت اقلام دیجی‌کالا و وب‌سایت‌های آنلاین، تشخیص نظرات تقلبی خریداران، پیدا کردن کدهای تخفیف معتبر و خرید در کف قیمت.',
    descriptionEn: 'Tracking e-commerce price drops, filtering fake sponsored reviews, discovering active promo codes, and timing purchases at price troughs.'
  },
  general_health_nutrition: {
    id: 'general_health_nutrition',
    trackId: 'GENERAL_EVERYDAY',
    titleFa: 'سلامت فردی، تغذیه سالم، تناسب اندام و برنامه‌ریزی غذایی',
    titleEn: 'Personal Health, Meal Planning, Fitness & Nutrition',
    shortTitleFa: 'سلامت و تغذیه خانوادگی',
    shortTitleEn: 'Health & Nutrition',
    iconName: 'Activity',
    governingStandardsFa: ['هرم راهنمای غذایی سالم سازمان بهداشت جهانی (WHO)', 'دستورالعمل‌های تمرینات بدنی روزمره خانگی'],
    governingStandardsEn: ['WHO Healthy Dietary Guidelines', 'ACSG Everyday Physical Activity Protocol'],
    performanceMetricsFa: ['شاخص مصرف روزانه پروتئین و فیبر خانواده', 'تعداد روزهای پایبندی به رژیم غذایی بدون خستگی', 'کاهش مصرف قند و فست‌فود در طول ماه'],
    performanceMetricsEn: ['Daily Micronutrient & Fiber Adherence', 'Healthy Diet Streak Continuity (Days)', 'Ultra-Processed Food Reduction %'],
    descriptionFa: 'طراحی رژیم‌های غذایی خوشمزه با در نظر گرفتن ذائقه تک‌تک اعضای خانواده، پیشنهادات ورزشی سریع ۱۵ دقیقه‌ای در منزل و کنترل کالری روزانه.',
    descriptionEn: 'Crafting balanced family-friendly meal plans accommodating picky eaters, simple 15-minute home workouts, and sustainable daily vitality.'
  },
  general_personal_productivity: {
    id: 'general_personal_productivity',
    trackId: 'GENERAL_EVERYDAY',
    titleFa: 'بهره‌وری فردی، مدیریت زمان روزمره، تمرکز و غلبه بر تنبلی',
    titleEn: 'Personal Productivity, Daily Time Boxing, Focus & Habit Building',
    shortTitleFa: 'بهره‌وری و مدیریت زمان',
    shortTitleEn: 'Productivity & Habits',
    iconName: 'CheckCircle2',
    governingStandardsFa: ['تکنیک‌های مدیریت زمان پومودورو و Time-Boxing', 'اصول شکل‌گیری عادات پایدار جیمز کلیر'],
    governingStandardsEn: ['Time-Boxing & Deep Work Methodologies', 'Atomic Habits Micro-Routines Framework'],
    performanceMetricsFa: ['تعداد تسک‌های انجام‌شده از فهرست کارها (To-Do)', 'ساعات کار عمیق بدون حواس‌پرتی گوشی', 'کاهش استرس ناشی از فراموشی موعد کارها'],
    performanceMetricsEn: ['Completed High-Priority Daily Tasks', 'Deep Focus Hours without Phone Interruption', 'Missed Deadlines & Procrastination Score'],
    descriptionFa: 'اولویت‌بندی کارهای روزمره، شکستن پروژه‌های بزرگ به گام‌های کوچک، تنظیم روتین صبحگاهی پرانرژی و رهایی از اهمال‌کاری و احساس گناه.',
    descriptionEn: 'Prioritizing daily to-do lists, breaking overwhelming goals into bite-sized steps, structuring energizing morning routines, and overcoming procrastination.'
  },
  general_customer_care: {
    id: 'general_customer_care',
    trackId: 'GENERAL_EVERYDAY',
    titleFa: 'روابط اجتماعی، آداب معاشرت، حل تعارض و نامه‌نگاری روزمره',
    titleEn: 'Social Etiquette, Everyday Negotiation, Conflict Resolution & Polite Messaging',
    shortTitleFa: 'آداب معاشرت و حل تعارض',
    shortTitleEn: 'Etiquette & Negotiation',
    iconName: 'MessageSquare',
    governingStandardsFa: ['اصول ارتباط بدون خشونت (NVC مارشال روزنبرگ)', 'تکنیک‌های مذاکره برد-برد دانشگاه هاروارد'],
    governingStandardsEn: ['Nonviolent Communication (NVC) Framework', 'Harvard Principled Negotiation Model'],
    performanceMetricsFa: ['حل سوءتفاهم‌های دوستانه و کاری بدون دلخوری', 'موفقیت در اخذ تخفیف یا تمدید مهلت قراردادها', 'سرعت تنظیم پیام‌های رسمی، مؤدبانه و کاری'],
    performanceMetricsEn: ['Interpersonal Conflict Resolution Rate', 'Successful Everyday Negotiation Outcomes %', 'Diplomatic Communication Drafting Speed'],
    descriptionFa: 'نگارش پیام‌های دشوار (مانند پس‌گرفتن پول قرض‌داده‌شده یا درخواست افزایش حقوق)، پاسخ محترمانه به انتقادات، و مذاکره هوشمندانه در مسائل زندگی.',
    descriptionEn: 'Formulating delicate messages (recovering loans, asking for pay raises, setting boundaries) with warmth, poise, and diplomatic firmness.'
  },
  // -------------------------------------------------------------
  // PAYA SAMAN PARS HOLDING DISCIPLINES (8 Disciplines / 3 Groups)
  // -------------------------------------------------------------
  paya_portfolio_pmo: {
    id: 'paya_portfolio_pmo',
    trackId: 'PAYA_SAMAN_PARS',
    groupFa: 'گروه الف: ستاد هلدینگ، قراردادها و کنترل پورتفو',
    groupEn: 'Group A: Holding HQ, Contracts & Portfolio PMO',
    titleFa: 'کنترل پورتفوی ۶۳ پروژه، PMO، مناقصات و دفتر فنی هلدینگ',
    titleEn: '63-Project Portfolio Control, Holding PMO, Tendering & Technical Office',
    shortTitleFa: 'پورتفو، PMO و مناقصات',
    shortTitleEn: 'Portfolio PMO & Bids',
    iconName: 'BarChart3',
    governingStandardsFa: [
      'استاندارد مدیریت پورتفوی پروژه (PMI PfMP / OPM) و ارزش کسب‌شده (EVM)',
      'نظام فنی و اجرایی کشور، نشریه ۴۳۱۱ و چارچوب ارزیابی مناقصات هلدینگ'
    ],
    governingStandardsEn: [
      'PMI Portfolio Management (PfMP) & Earned Value (EVM)',
      'Circular 4311 & Holding Multi-Subsidiary Tender Governance'
    ],
    performanceMetricsFa: [
      'شاخص تحقق برنامه پورتفوی ۶۳ پروژه (SPI تلفیقی)',
      'حاشیه سود ناخالص تجمیعی دو بال و نرخ تبدیل مناقصات',
      'درصد پروژه‌های دارای تاخیر بحرانی میان ۱۴ شرکت تابعه',
      'سرعت تجمیع گزارش‌های هیئت‌مدیره هلدینگ (ساعت)'
    ],
    performanceMetricsEn: [
      'Consolidated 63-Project Portfolio SPI',
      'Dual-Wing Gross Margin & Bid Win Rate (%)',
      'Critical-Delay Ratio Across 14 Subsidiaries',
      'Board Consolidation Lead Time (Hours)'
    ],
    descriptionFa: 'تجمیع داده‌های پیشرفت ۶۳ پروژه ثبت‌شده در ۸ حوزه کاری، هماهنگی مناقصات کلان بین شرکت‌های تابعه و ارائه داشبورد یکپارچه دو بال به ستاد هلدینگ پایا سامان پارس.',
    descriptionEn: 'Consolidating progress telemetry across 63 projects in 8 domains, orchestrating cross-subsidiary mega-tenders, and reporting dual-wing KPIs to Holding Executive Board.'
  },
  paya_contracts_epcf_bot: {
    id: 'paya_contracts_epcf_bot',
    trackId: 'PAYA_SAMAN_PARS',
    groupFa: 'گروه الف: ستاد هلدینگ، قراردادها و کنترل پورتفو',
    groupEn: 'Group A: Holding HQ, Contracts & Portfolio PMO',
    titleFa: 'امور قراردادها، کنسرسیوم و مدل‌های مالی (EPC / EPC+F / PC / BOT / BLT)',
    titleEn: 'Contracts Governance, Consortium & EPC+F / BOT / BLT Financial Models',
    shortTitleFa: 'قراردادهای EPC+F / BOT',
    shortTitleEn: 'EPC+F / BOT Contracts',
    iconName: 'Scale',
    governingStandardsFa: [
      'شرایط عمومی پیمان (نشریه ۴۳۱۱) و فیدیک EPC / EPC+F بین‌المللی',
      'ضوابط سرمایه‌گذاری مشارکتی (BOT / BLT) و تشکیل کنسرسیوم‌های اجرایی'
    ],
    governingStandardsEn: [
      'PBO Circular 4311 & FIDIC EPC / EPC+F Turnkey Standards',
      'BOT / BLT Concession Laws & Multi-Party Consortium Governance'
    ],
    performanceMetricsFa: [
      'نسبت تحقق وصول مطالبات و صورت‌وضعیت‌ها در قراردادهای EPC+F',
      'نرخ بازگشت داخلی (IRR) پروژه‌های BOT و BLT',
      'انطباق فرجه اخطارهای قراردادی و لوایح تاخیرات در کنسرسیوم‌ها',
      'پوشش ریسک ارزی و تعدیل پروژه‌های داخلی و امارات'
    ],
    performanceMetricsEn: [
      'EPC+F Invoice & Financing Collection Ratio',
      'BOT / BLT Project IRR (%)',
      'Consortium Delay Notice Compliance (%)',
      'FX & Price Escalation Hedge Coverage'
    ],
    descriptionFa: 'ساختاردهی قراردادهای EPC، EPC+F، PC، BOT، BLT و کنسرسیوم‌های بین‌شرکتی، ممیزی لوایح تاخیرات و پایش تعهدات مالی کارفرمایان داخلی و برون‌مرزی.',
    descriptionEn: 'Structuring EPC, EPC+F, PC, BOT, BLT, and consortium agreements, auditing delay claims, and governing domestic and UAE cross-border financial covenants.'
  },
  paya_hr_fleet_support: {
    id: 'paya_hr_fleet_support',
    trackId: 'PAYA_SAMAN_PARS',
    groupFa: 'گروه الف: ستاد هلدینگ، قراردادها و کنترل پورتفو',
    groupEn: 'Group A: Holding HQ, Contracts & Portfolio PMO',
    titleFa: 'سرمایه انسانی (۵۰۰۰ نیرو)، پشتیبانی بین‌شرکتی و ناوگان ماشین‌آلات سنگین',
    titleEn: '5,000+ Workforce Capital, Cross-Subsidiary Support & Heavy Fleet Logistics',
    shortTitleFa: 'منابع انسانی و ناوگان سنگین',
    shortTitleEn: 'HR & Heavy Fleet',
    iconName: 'Truck',
    governingStandardsFa: [
      'نظام طبقه‌بندی مشاغل، ایمنی کارگاهی HSE و مقررات کار در پروژه‌های پراکنده',
      'دستورالعمل نگهداری پیشگیرانه (PM) و بهره‌برداری ناوگان ماشین‌آلات سنگین هلدینگ'
    ],
    governingStandardsEn: [
      'Distributed Site Workforce Governance & ISO 45001 HSE',
      'Holding Heavy Machinery Preventive Maintenance (PM) & Dispatch Standard'
    ],
    performanceMetricsFa: [
      'شاخص آماده‌به‌کاری ناوگان ماشین‌آلات سنگین بین کارگاه‌ها (%)',
      'توزیع بهینه بیش از ۵۰۰۰ نیروی متخصص در ۱۴ شرکت تابعه',
      'نرخ ماندگاری نیروهای کلیدی و ساعت آموزش هوش مصنوعی',
      'هزینه خواب ناوگان و تاخیر جابه‌جایی تجهیزات بین پروژه‌ها'
    ],
    performanceMetricsEn: [
      'Cross-Site Heavy Fleet Availability (%)',
      'Allocation Efficiency of 5,000+ Staff Across 14 Subsidiaries',
      'Key Talent Retention & AI Readiness Hours',
      'Fleet Idling & Mobilization Delay Cost'
    ],
    descriptionFa: 'مدیریت سرمایه انسانی بیش از ۵۰۰۰ نفر در ۱۴ شرکت تابعه، جابه‌جایی بهینه ناوگان ماشین‌آلات سنگین میان کارگاه‌های کشور و پایش استانداردهای رفاهی و HSE.',
    descriptionEn: 'Orchestrating 5,000+ specialists across 14 subsidiaries, dispatching heavy machinery across national workfronts, and auditing site HSE and welfare compliance.'
  },
  paya_roads_rail_airports: {
    id: 'paya_roads_rail_airports',
    trackId: 'PAYA_SAMAN_PARS',
    groupFa: 'گروه ب: بال پیمانکاری عمرانی و زیربنایی',
    groupEn: 'Group B: Civil & Infrastructure Contracting Wing',
    titleFa: 'راه، پل، تونل، حمل‌ونقل ریلی، مترو و فرودگاه (داخلی و امارات)',
    titleEn: 'Highways, Bridges, Tunnels, Rail, Metro & Airports (Domestic & UAE)',
    shortTitleFa: 'راه، تونل، ریل و فرودگاه',
    shortTitleEn: 'Roads, Rail & Airports',
    iconName: 'Building2',
    governingStandardsFa: [
      'آیین‌نامه طرح هندسی راه (نشریه ۴۱۱)، مشخصات فنی راه و تونل (نشریه ۵۵/۲۳۴)',
      'استانداردهای بین‌المللی ریلی UIC، ایکائو فرودگاهی (ICAO) و ضوابط راهسازی امارات (RTA/Sharjah)'
    ],
    governingStandardsEn: [
      'Highway & Tunnel Specs (Circulars 411/55/234) & UAE Road Codes',
      'UIC Railway & ICAO Airport Pavement/Terminal Standards'
    ],
    performanceMetricsFa: [
      'پیشرفت جبهه‌های آزادراه تهران–شمال، قلاجه، پل‌ها و تقاطع‌های تهران',
      'نرخ پیشروی پروژه‌های امارات (SKF2 شیص–خورفکان، R1000C، وادی‌الحلو، R199)',
      'کیلومتر دوخطه‌سازی ریلی (میانه–اردبیل، کرج–قزوین، شمسی–میبد) و مترو تبریز/تهران',
      'تحقق نقاط عطف ترمینال و باند فرودگاه‌ها (امام/سلام، کیش، آبادان، اردبیل)'
    ],
    performanceMetricsEn: [
      'Tehran-North, Qalajeh & Urban Interchange Progress',
      'UAE Export Corridor Advance (SKF2, R1000C, Wadi Al-Helo, R199)',
      'Rail Double-Tracking (Mianeh-Ardabil) & Metro Station EPC Rate',
      'Airport Terminal & Runway Milestones (IKIA Salam, Kish, Abadan, Ardabil)'
    ],
    descriptionFa: 'اجرای پروژه‌های راه، پل و تونل (۲۸ پروژه)، ریل و مترو (۸ پروژه) و فرودگاه (۵ پروژه) در شرکت‌های رامان، جنرال مکانیک، دی، ملی ساختمان و پایانه سلام.',
    descriptionEn: 'Delivering 28 road/bridge/tunnel projects, 8 rail/metro corridors, and 5 airport terminals/runways through Raman, General Mechanic, Dey, Melli Sakhteman & Salam.'
  },
  paya_dams_marine_industrial: {
    id: 'paya_dams_marine_industrial',
    trackId: 'PAYA_SAMAN_PARS',
    groupFa: 'گروه ب: بال پیمانکاری عمرانی و زیربنایی',
    groupEn: 'Group B: Civil & Infrastructure Contracting Wing',
    titleFa: 'سد، تأسیسات آبی، سازه‌های دریایی و ابنیه صنعتی سنگین (فولاد و سیمان)',
    titleEn: 'Dams, Hydraulic Conveyance, Marine Works & Heavy Industrial Civil',
    shortTitleFa: 'سد، دریایی و ابنیه صنعتی',
    shortTitleEn: 'Dams, Marine & Industrial',
    iconName: 'Layers',
    governingStandardsFa: [
      'دستورالعمل‌های طراحی و پایداری سدهای مخزنی و باطله صنعتی و سازه‌های دریایی (BS/PIANC)',
      'مقررات سیویل و فونداسیون سنگین صنایع فولاد، سیمان، گندله‌سازی و احیای مستقیم'
    ],
    governingStandardsEn: [
      'Embankment/Tailings Dam & Marine Breakwater Engineering Codes (PIANC)',
      'Heavy Industrial Civil Foundations for Steel, Cement & Direct Reduction'
    ],
    performanceMetricsFa: [
      'حجم بتن‌ریزی و خاکریزی سدها (شهری‌کور، مخملکوه، هشتجین، عمارت، سرنی، قصرشیرین، میمه)',
      'پیشرفت خطوط انتقال آب، تصفیه‌خانه (بم–بروات، جیرفت) و اسکله/موج‌شکن (بندرانزلی، نگین بوشهر، کلبا)',
      'تکمیل فونداسیون و سازه صنعتی (فولاد کاوه جنوب کیش، سیمان هگمتان، گندله‌سازی، احیای مستقیم)',
      'نرخ انطباق کنترل کیفیت بتن سنگین و ابزاردقیق سد (Piezometer/Settlement)'
    ],
    performanceMetricsEn: [
      'Dam Concrete/Earthfill Volume (Shahri-Kour, Makhmalkuh, Hashtjin, Emarat)',
      'Water Conveyance & Marine Breakwater Progress (Anzali, Bushehr, Kalba)',
      'Steel & Cement Plant Civil Completion (Kaveh South Kish, Hegmatan)',
      'Heavy Concrete QA/QC & Piezometer Safety Compliance (%)'
    ],
    descriptionFa: 'احداث ۱۴ پروژه سد، انتقال آب، فاضلاب غرب تهران و موج‌شکن به همراه ۴ پروژه ابنیه صنعتی فولاد و سیمان توسط شرکت‌های دی، ملی ساختمان، جنرال مکانیک و بن‌آب.',
    descriptionEn: 'Constructing 14 dam, water transmission, and marine breakwater works plus 4 heavy steel/cement industrial plants via Dey, Melli Sakhteman, General Mechanic & Bonab.'
  },
  paya_mep_tabiran_energy: {
    id: 'paya_mep_tabiran_energy',
    trackId: 'PAYA_SAMAN_PARS',
    groupFa: 'گروه ب: بال پیمانکاری عمرانی و زیربنایی',
    groupEn: 'Group B: Civil & Infrastructure Contracting Wing',
    titleFa: 'تأسیسات MEP، پست برق، نیروگاه خورشیدی و تصفیه پلاسمای سرد (تابیران)',
    titleEn: 'MEP Systems, 63kV Substations, 5MW Solar PV & Cold-Plasma Effluent (Tabiran)',
    shortTitleFa: 'تأسیسات MEP، خورشیدی و پلاسما',
    shortTitleEn: 'MEP, Solar & Cold Plasma',
    iconName: 'Zap',
    governingStandardsFa: [
      'مبحث ۱۳ و ۱۴ مقررات ملی ساختمان، NFPA 130 (تهویه و دفع دود مترو) و استانداردهای IEC پست ۶۳kV',
      'ضوابط اتصال نیروگاه‌های خورشیدی ۵MW و فناوری تصفیه پساب صنعتی با پلاسمای سرد'
    ],
    governingStandardsEn: [
      'NFPA 130 Metro Smoke Control & IEC 63kV Substation Standards',
      '5MW Solar PV Grid Integration & Cold-Plasma Industrial Effluent Standards'
    ],
    performanceMetricsFa: [
      'پیشرفت تست و راه‌اندازی تهویه/دفع دود مترو شیراز و اصفهان و تأسیسات باب‌الجواد مشهد',
      'آماده‌به‌کاری و تلفات پست ۶۳ کیلوولت یزدمهر و شبکه‌های تأمین برق و آب',
      'راندمان تولید برق نیروگاه خورشیدی ۵ مگاواتی کاوه (kWh/روز)',
      'نرخ تصفیه آلاینده‌ها (COD/BOD) در تصفیه‌خانه پلاسمای سرد کاوه (شهریور ۱۴۰۵)'
    ],
    performanceMetricsEn: [
      'Shiraz/Isfahan Metro Smoke Extraction & Bab-al-Javad MEP Commissioning',
      'Yazdmehr 63kV Substation Availability & Power/Water Reliability',
      'Kaveh 5MW Solar Plant Daily Yield (kWh)',
      'Cold-Plasma Effluent COD/BOD Reduction Rate (Shahrivar 1405)'
    ],
    descriptionFa: 'مهندسی و اجرای تأسیسات الکتریکال و مکانیکال مترو، پست برق ۶۳kV، پروژه‌های نیروگاهی/نفتی و طرح‌های نوآورانه خورشیدی ۵MW و پلاسمای سرد با محوریت شرکت تابیران.',
    descriptionEn: 'Specialized electrical and mechanical engineering across metro ventilation, 63kV substations, power facilities, 5MW solar PV, and cold-plasma treatment led by Tabiran.'
  },
  paya_housing_urban: {
    id: 'paya_housing_urban',
    trackId: 'PAYA_SAMAN_PARS',
    groupFa: 'گروه ج: بال سرمایه‌گذاری مسکن و شهرک‌سازی صنعتی',
    groupEn: 'Group C: Housing Investment & Industrial City Wing',
    titleFa: 'انبوه‌سازی، برج‌سازی، شهرک‌سازی مسکونی/توریستی و بازآفرینی بافت فرسوده',
    titleEn: 'Mass Housing, High-Rise Towers, Residential/Tourist Cities & Urban Renewal',
    shortTitleFa: 'انبوه‌سازی، مسکن و شهرک‌سازی',
    shortTitleEn: 'Housing & Urban Renewal',
    iconName: 'Home',
    governingStandardsFa: [
      'مقررات ملی ساختمان (مباحث ۲ تا ۱۹)، مبحث ۲۲ (بهره‌برداری) و اصول طراحی شهرک‌های توریستی و اقماری',
      'مدل‌های مشارکت مدنی، پیش‌فروش، مدیریت دارایی و بازآفرینی بافت فرسوده شهری'
    ],
    governingStandardsEn: [
      'National Building Codes & Satellite Town Masterplanning Standards',
      'Real Estate Development Finance, Pre-Sales & Urban Renewal Governance'
    ],
    performanceMetricsFa: [
      'متراژ و پیشرفت واحدهای در حال ساخت (آتی‌ساز، شرکت خانه، عمران مسکن ایران/شمال/اصفهان، معین کوثر)',
      'زمان تحویل و رضایت بهره‌برداران در شهرک‌های اقماری (دریاکنار ۱۴۳۳+ ویلا، شاهین‌شهر، بهارستان، ملک‌شهر)',
      'نسبت نقدشوندگی، بهای تمام‌شده هر مترمربع و جریان نقدی فروش',
      'تکمیل بانک اطلاعاتی پروژه‌های مسکن و ابنیه روی پورتال هلدینگ'
    ],
    performanceMetricsEn: [
      'Built Area Progress Across Atisaz, Khaneh, Omran Maskan Iran/Shomal/Isfahan & Moein Kowsar',
      'Delivery & Resident Satisfaction (Darya-Kenar 1,433+ Villas, Baharestan, Shahinshahr)',
      'Unit Cost per m2 & Pre-Sale Cashflow Velocity',
      'Holding Urban & Housing Portfolio Catalog Completeness (%)'
    ],
    descriptionFa: 'مدیریت بال سرمایه‌گذاری ساختمانی و مسکن در ۶ شرکت تابعه (آتی‌ساز، خانه، عمران و مسکن ایران/شمال/اصفهان، معین کوثر)؛ از شهرک‌های دریاکنار و اقماری تا برج‌سازی و بازآفرینی شهری.',
    descriptionEn: 'Leading residential, commercial, tourist city, and urban renewal developments across Atisaz, Khaneh, Omran Maskan Iran/Shomal/Isfahan, and Moein Kowsar.'
  },
  paya_kaveh_industrial_city: {
    id: 'paya_kaveh_industrial_city',
    trackId: 'PAYA_SAMAN_PARS',
    groupFa: 'گروه ج: بال سرمایه‌گذاری مسکن و شهرک‌سازی صنعتی',
    groupEn: 'Group C: Housing Investment & Industrial City Wing',
    titleFa: 'مدیریت و بهره‌برداری شهر صنعتی و منطقه ویژه اقتصادی کاوه (۳۰۰۰ هکتار ساوه)',
    titleEn: 'Kaveh Industrial City & Special Economic Zone Management (3,000 Hectares, Saveh)',
    shortTitleFa: 'شهر صنعتی و منطقه ویژه کاوه',
    shortTitleEn: 'Kaveh Industrial City',
    iconName: 'Factory',
    governingStandardsFa: [
      'قوانین مناطق ویژه اقتصادی، ضوابط شرکت شهرک‌های صنعتی و استانداردهای زیست‌محیطی پساب',
      'موازنه انرژی پایدار شهرک صنعتی (نیروگاه خورشیدی ۵ مگاواتی و تصفیه‌خانه پلاسمای سرد)'
    ],
    governingStandardsEn: [
      'Special Economic Zone Customs & Industrial Estate Regulations',
      'Sustainable Industrial Infrastructure (5MW Solar & Cold-Plasma Effluent Reuse)'
    ],
    performanceMetricsFa: [
      'نرخ بهره‌برداری اراضی صنعتی ۳۰۰۰ هکتاری کاوه در ۱۰۰ کیلومتری تهران',
      'پایداری تأمین آب، برق، گاز و بازچرخانی پساب تصفیه‌شده برای واحدهای مستقر',
      'سهم انرژی تجدیدپذیر خورشیدی در تامین بار اوج شهرک',
      'زمان پاسخگویی به درخواست‌های سرمایه‌گذاران و صدور مجوزهای منطقه ویژه'
    ],
    performanceMetricsEn: [
      '3,000-Hectare Land Utilization & Tenant Occupancy (%)',
      'Utility Reliability (Power, Water, Gas) & Treated Effluent Reuse',
      'Solar PV Peak-Shaving Share in Kaveh Grid (%)',
      'Investor Onboarding & Special Zone Permit SLA (Days)'
    ],
    descriptionFa: 'مدیریت بزرگ‌ترین شهر صنعتی کشور (۳۰۰۰ هکتار در ساوه، ۱۰۰ کیلومتری تهران) با تمرکز بر زیرساخت صنعتی، منطقه ویژه اقتصادی، انرژی خورشیدی و تصفیه پلاسمای سرد پساب.',
    descriptionEn: 'Operating Iran’s largest industrial city (3,000 ha in Saveh, 100km from Tehran) spanning industrial utilities, SEZ customs logistics, 5MW solar power, and cold-plasma treatment.'
  }
};

export const DISCIPLINE_EXAMPLES_REGISTRY: Record<DisciplineId, DisciplineExampleContent> = {
  // CIVIL DISCIPLINES CONTENT
  civil_tbm_tunnel: {
    disciplineId: 'civil_tbm_tunnel',
    titleFa: 'عملیات حفاری مکانیزه تونل (TBM)',
    titleEn: 'TBM Tunneling Operations',
    businessProblemFa: 'خطر بالای فرونشست زمین در مجاورت خطوط انتقال گاز و آب شهری به دلیل تغییرات ناشناخته پارامترهای پیشانی دستگاه TBM در بافت‌های آبرفتی، که باعث توقف کارگاه و کلیم‌های ماده ۳۰ نشریه ۴۳۱۱ می‌شود.',
    businessProblemEn: 'Severe surface ground settlement risks above EPB TBMs intersecting pressurized gas and water mains due to dynamic soil behavior, causing site shutdowns and Circular 4311 delay claims.',
    whyAiFa: 'رابطه چندمتغیره پیچیده میان سرعت چرخش کاترهد، فشار محفظه پیشانی، دبی تزریق فوم پلیمری و نشست سطحی در لایه‌های ناهمگن با معادلات تحلیلی صلب خاک قابل پیش‌بینی نیست؛ الگوریتم زمانی پیش‌بینانه ضروری است.',
    whyAiEn: 'Complex non-linear relationships among cutterhead RPM, chamber pressure, polymer foam volume, and settlement cannot be modeled by rigid geotechnical formulas; temporal deep learning is required.',
    successCriteriaFa: [
      'کنترل حداکثر نشست تاج تونل در محدوده زیر ۲ میلی‌متر',
      'پیش‌بینی ۴۸ ساعته فرونشست با خطای کمتر از ۰.۸ میلی‌متر',
      'کاهش ۸۰ درصدی توقف‌های ناشی از تداخلات تاسیساتی'
    ],
    successCriteriaEn: [
      'Maintain maximum ground settlement under 2.0 mm',
      '48-hour settlement forecasting with < 0.8 mm MAE',
      '80% reduction in utility-related excavation stops'
    ],
    costBenefitSummaryFa: 'سرمایه‌گذاری ۱۳۵ هزار دلاری در برابر ۱.۷ میلیون دلار صرفه‌جویی مستقیم در عدم پرداخت خسارت توقف TBM و دعاوی پیمانکار.',
    costBenefitSummaryEn: '$135k iteration investment yielding $1.7M savings in avoided machine idling and contractor delay compensation.',
    roiEstimateFa: 'نرخ بازگشت سرمایه ۱۰۱۴٪ با دوره بازگشت ۱.۱ ماه پس از استقرار در اتاق فرمان TBM.',
    roiEstimateEn: '1,014% Net ROI with an amortization horizon of 1.1 months in the TBM control cabin.'
  },
  civil_stations_natm: {
    disciplineId: 'civil_stations_natm',
    titleFa: 'ساخت ایستگاه و گودهای عمیق',
    titleEn: 'Station Construction & Deep Shoring',
    businessProblemFa: 'تغییرشکل‌های جانبی بیش از حد مجاز دیواره گودهای عمیق شهری (بالای ۳۰ متر) در مجاورت سازه‌های قدیمی و ترک‌خوردگی ساختمان‌های همجوار که منجر به دستور توقف دادستانی و کارفرما می‌شود.',
    businessProblemEn: 'Excessive lateral deflection in 30m+ deep urban excavations neighboring heritage buildings, triggering judicial stop-work orders and emergency shoring interventions.',
    whyAiFa: 'پایش داده‌های صدها انکلینومتر و بارسل استرات‌ها به شکل دستی نیازمند چند روز زمان است و امکان مداخله قبل از وقوع تغییرشکل پلاستیک را نمی‌دهد؛ هوش مصنوعی همبستگی بارسل‌ها با نشست را در ثانیه کشف می‌کند.',
    whyAiEn: 'Manual processing of hundreds of inclinometers and strut load cells takes days; AI models correlated sensor telemetry in seconds, enabling proactive pre-stressing interventions.',
    successCriteriaFa: [
      'نگه‌داشتن جابه‌جایی افقی بالای گود زیر ۱۵ میلی‌متر',
      'هشدار زودهنگام پدیده تسلیم خاک با پیش‌بینی ۷۲ ساعته',
      'صفر خسارت به سازه‌های مسکونی مجاور گود'
    ],
    successCriteriaEn: [
      'Keep top lateral wall deflection strictly below 15 mm',
      '72-hour early warning before soil plastic yield thresholds',
      'Zero structural damage claims from neighboring buildings'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ۱.۱ میلیون دلاری در اجتناب از تزریق‌های اضطراری تحکیم خاک و دعاوی حقوقی مالکان همجوار.',
    costBenefitSummaryEn: '$1.1M direct savings by eliminating emergency jet-grouting and neighboring property litigation costs.',
    roiEstimateFa: 'بازگشت سرمایه ۷۴۰٪ در بازه زمانی ۲.۳ ماه.',
    roiEstimateEn: '740% Net ROI recovering capital within 2.3 months.'
  },
  civil_precast_segment: {
    disciplineId: 'civil_precast_segment',
    titleFa: 'کارخانه تولید سگمنت بتنی',
    titleEn: 'Precast Segment Plant',
    businessProblemFa: 'نوسانات در مقاومت بتن ۲۸ روزه سگمنت‌ها و پیدایش ترک‌های مویی حین دمولدینگ که باعث توقف ارسال رینگ به شفت و کاهش سرعت پیشروی TBM در تونل می‌شود.',
    businessProblemEn: 'Inconsistent 28-day concrete strength and micro-cracking during vacuum demoulding, starving the tunnel shaft of segment rings and throttling TBM advance rates.',
    whyAiFa: 'تاثیر متقابل دمای بخار کیورینگ، رطوبت محفظه، عیار میکروسیلیس و زمان باز کردن قالب‌ها نیازمند بهینه‌سازی چندهدفه پیوسته بر پایه یادگیری ماشین است.',
    whyAiEn: 'Interacting dynamics of steam curing temperature, silica fume hydration, and vacuum lifting timing require ML multi-objective optimization.',
    successCriteriaFa: [
      'کاهش نرخ سگمنت‌های دارای عیب به زیر ۱.۲ درصد',
      'تضمین مقاومت فشاری بالای ۵۰ مگاپاسکال ظرف ۱۸ ساعت کیورینگ',
      'تأمین ۱۰۰٪ نیاز روزانه دو دستگاه TBM بدون وقفه'
    ],
    successCriteriaEn: [
      'Reduce segment defect reject rate to below 1.2%',
      'Achieve >50 MPa compressive strength in 18h curing',
      '100% on-time ring delivery buffer for twin TBMs'
    ],
    costBenefitSummaryFa: 'کاهش ۴۲۰ هزار دلاری در مصرف سیمان و افزودنی‌ها و رفع جریمه‌های توقف خط سگمنت‌گذاری تونل.',
    costBenefitSummaryEn: '$420k raw material savings and elimination of shaft starved-lining liquidated damages.',
    roiEstimateFa: 'بازگشت سرمایه ۴۸۰٪ در مدت ۳.۵ ماه.',
    roiEstimateEn: '480% Net ROI within 3.5 months.'
  },
  civil_track_systems: {
    disciplineId: 'civil_track_systems',
    titleFa: 'روسازی ریلی و سیستم‌های مترو',
    titleEn: 'Trackwork & Signaling Systems',
    businessProblemFa: 'ناهمواری‌های میلی‌متری هندسه خط و عدم تطابق موقعیت ریل با سوزن‌ها که منجر به ارتعاش شدید قطار، سایش زودهنگام چرخ‌ها و عدم اخذ تاییدیه کمیسیون تحویل موقت می‌شود.',
    businessProblemEn: 'Sub-millimeter track geometry deviations causing train vibration, excessive wheel-rail wear, and rejection during pre-commissioning certification tests.',
    whyAiFa: 'پردازش همزمان داده‌های هندسه واگن تستی (Track Recording Car) و بهینه‌سازی محل تنظیم پابندهای ریل نیازمند الگوریتم‌های بهینه‌سازی هوشمند فضایی است.',
    whyAiEn: 'Simultaneous processing of Track Recording Car gyro data and fastener shimming optimization demands spatial cognitive algorithms.',
    successCriteriaFa: [
      'دستیابی به شاخص کیفیت خط (TQI) بالای ۹۲',
      'کاهش ۵۰ درصدی نیاز به سنگ‌زنی مجدد درزهای جوش CWR',
      'تاییدیه قطعی بهره‌برداری آزمایشی در اولین بازرسی'
    ],
    successCriteriaEn: [
      'Achieve Track Quality Index (TQI) > 92',
      '50% reduction in rail weld joint grinding reworks',
      'First-pass passenger trial run sign-off'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ۶۸۰ هزار دلاری در استهلاک خطوط ریلی و تست‌های تکراری سرعت قطار.',
    costBenefitSummaryEn: '$680k saved in rail-wheel wear mitigation and eliminated repeat testing drives.',
    roiEstimateFa: 'نرخ بازگشت سرمایه ۵۶۰٪ در مدت ۴ ماه.',
    roiEstimateEn: '560% Net ROI in 4 months.'
  },
  civil_highways_bridges: {
    disciplineId: 'civil_highways_bridges',
    titleFa: 'آزادراه و پل‌های طره‌ای کلان',
    titleEn: 'Highways & Segmental Bridges',
    businessProblemFa: 'افت شاخص بین‌المللی ناهمواری آسفالت (IRI) و ترک‌های حرارتی در روسازی‌های آزادراهی به همراه خطای کنترل خیز در عرشه‌های طره‌ای متوازن پل‌های بزرگ.',
    businessProblemEn: 'Sub-standard asphalt International Roughness Index (IRI) and deflection deviations in balanced cantilever bridge decks during progressive span execution.',
    whyAiFa: 'پیش‌بینی رفتار خزش و جمع‌شدگی بتن پل در کنار دمای متغیر محیط و فاکتورهای غلتک‌کوبی نیازمند ترکیب شبکه‌های عصبی با روابط مکانیک جامدات است.',
    whyAiEn: 'Predicting concrete creep/shrinkage under ambient temperature variations and asphalt paver dynamics requires hybrid neural solid-mechanics.',
    successCriteriaFa: [
      'شاخص ناهمواری روسازی IRI کمتر از ۱.۲ متر بر کیلومتر',
      'خطای خیز نوک طره پل کمتر از ۳ میلی‌متر در زمان اتصال دهانه',
      'کاهش ۳۰ درصدی مصرف قیر پلیمری با بهینه‌سازی تراکم'
    ],
    successCriteriaEn: [
      'Keep asphalt IRI strictly below 1.2 m/km',
      'Cantilever tip deflection error < 3 mm at span closure',
      '30% reduction in asphalt re-compaction cycles'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ۱.۳ میلیون دلاری در پیشگیری از تراش و روکش مجدد آسفالت و جرایم تاخیر آزادراهی.',
    costBenefitSummaryEn: '$1.3M saved in milling/resurfacing avoidance and highway concession penalties.',
    roiEstimateFa: 'بازگشت سرمایه ۸۹۰٪ در مدت ۱.۸ ماه.',
    roiEstimateEn: '890% Net ROI in 1.8 months.'
  },
  civil_technical_claims: {
    disciplineId: 'civil_technical_claims',
    titleFa: 'دفتر فنی، کلیم و قراردادها',
    titleEn: 'Technical Office & Claims',
    businessProblemFa: 'عدم ثبت به موقع مستندات معارضین ملکی، توقفات کارگاهی و ابلاغ تغییر مقادیر که منجر به رد لوایح تاخیرات مجاز طبق ماده ۳۰ نشریه ۴۳۱۱ و تحمیل خسارت تاخیرات به شرکت می‌شود.',
    businessProblemEn: 'Delayed documentation of utility hindrances and scope variations, resulting in consultant rejection of Clause 30 delay claims and liquidated damage exposure.',
    whyAiFa: 'پردازش متن هزاران صورت‌جلسه کارگاهی، گزارش‌های روزانه پیمانکاران جزء و احکام بخشنامه‌ها با مدل‌های زبانی استنتاجی (LLM Agentic RAG) خطاهای انسانی در کلیم را حذف می‌کند.',
    whyAiEn: 'Processing thousands of daily site logs, weather records, and Circular 4311 directives with specialized LLM Agents eliminates human claim drafting gaps.',
    successCriteriaFa: [
      'استخراج خودکار علل تاخیرات در فرجه ۲۱ روزه با دقت ۱۰۰٪',
      'اثبات تمدید مدت مجاز پیمان (EOT) به ارزش حداقل ۳۰ میلیارد تومان',
      'تسریع ۶۰ درصدی در رسیدگی به صورت‌وضعیت‌های موقت کارگاهی'
    ],
    successCriteriaEn: [
      'Automated 21-day notice claim drafting with 100% compliance',
      'Defensible extension of time (EOT) securing $2M+ in claim recoveries',
      '60% acceleration in interim payment certificate audits'
    ],
    costBenefitSummaryFa: 'سرمایه‌گذاری ۶۵ هزار دلاری در برابر احیای ۱.۸ میلیون دلار مطالبات و تعدیلات مسدودشده کارفرما.',
    costBenefitSummaryEn: '$65k investment recovering $1.8M in blocked delay compensations and price escalations.',
    roiEstimateFa: 'بازگشت سرمایه ۲۲۰۰٪ در کمتر از ۲۵ روز.',
    roiEstimateEn: '2,200% Net ROI inside 25 days.'
  },
  civil_geotech_monitoring: {
    disciplineId: 'civil_geotech_monitoring',
    titleFa: 'ژئودزی و مانیتورینگ ابزاردقیق',
    titleEn: 'Geodesy & Geotech Telemetry',
    businessProblemFa: 'خطای زاویه‌ای در شفت‌های عمیق تونل و تاخیر در قرائت دستی صدها پین نشست ساختمانی که پایش بهنگام پدیده فرونشست خیابان‌های پرتردد را غیرممکن می‌سازد.',
    businessProblemEn: 'Angular plumbing errors in deep shafts and manual survey pin latency preventing real-time alert dispatch during urban street subsidence crises.',
    whyAiFa: 'تلفیق داده‌های ایستگاه توتال استیشن رباتیک، تصاویر ماهواره‌ای InSAR و سنسورهای پیزومتری نیازمند فیلترهای کالمن و شبکه‌های پیش‌بین فضایی-زمانی است.',
    whyAiEn: 'Fusing robotic total station feeds, satellite InSAR, and borehole piezometers requires spatial-temporal Kalman neural filters.',
    successCriteriaFa: [
      'کاهش خطای انحراف محور تونل در اتصال شفت‌ها به کمتر از ۲ میلی‌متر',
      'داشبورد مانیتورینگ بلادرنگ با رفرش هر ۵ دقیقه یکبار',
      'پیش‌بینی حوادث فرونشست معابر با افق ۷۲ ساعته'
    ],
    successCriteriaEn: [
      'Tunnel breakthrough axis alignment error < 2 mm',
      'Live settlement dashboard updating every 5 minutes',
      '72-hour advance notice on urban street sinkholes'
    ],
    costBenefitSummaryFa: 'جلوگیری از حادثه فرونشست شهری با صرفه‌جویی ۹۰۰ هزار دلاری در دیه و خسارات ابنیه مجاور.',
    costBenefitSummaryEn: '$900k liability avoidance from urban sinkhole collapses and structural cracks.',
    roiEstimateFa: 'بازگشت سرمایه ۶۸۰٪ در مدت ۲.۸ ماه.',
    roiEstimateEn: '680% Net ROI in 2.8 months.'
  },
  civil_heavy_fleet: {
    disciplineId: 'civil_heavy_fleet',
    titleFa: 'ماشین‌آلات و لجستیک کارگاه',
    titleEn: 'Heavy Fleet & Batching Logistics',
    businessProblemFa: 'خرابی‌های ناگهانی جرثقیل‌های پورتال شفت، لوکوموتیوهای تونلی و پمپ‌های بتن که جریان کار تمام کارگاه مترو و راه‌سازی را متوقف می‌کند.',
    businessProblemEn: 'Unplanned breakdowns of shaft gantry cranes, tunnel locomotives, and concrete pumps paralyzing active tunnel advance schedules.',
    whyAiFa: 'تحلیل داده‌های ارتعاش‌سنجی، فشار روغن هیدرولیک و آنالیز ذرات فرسایشی روغن با مدل‌های طبقه‌بندی ناهنجاری (Anomaly Detection) زمان دقیق خرابی را پیش‌بینی می‌کند.',
    whyAiEn: 'Vibration telemetry, hydraulic pressure spikes, and oil spectrographic wear data processed by Anomaly Detection models pinpoint failure windows.',
    successCriteriaFa: [
      'افزایش آماده‌به‌کاری ناوگان سنگین به بالای ۹۵ درصد',
      'کاهش ۷۰ درصدی توقف‌های اضطراری جرثقیل اصلی شفت',
      'بهینه‌سازی ۲۰ درصدی مصرف سوخت ناوگان حمل خاک'
    ],
    successCriteriaEn: [
      'Elevate heavy plant availability to > 95%',
      '70% reduction in shaft gantry crane emergency stoppages',
      '20% diesel fuel efficiency optimization across muck haulers'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ۵۵۰ هزار دلاری در هزینه‌های تعمیرات اساسی اضطراری و کرایه جرثقیل‌های جایگزین.',
    costBenefitSummaryEn: '$550k saved in catastrophic machine rebuilds and third-party crane rentals.',
    roiEstimateFa: 'بازگشت سرمایه ۵۲۰٪ در مدت ۳ ماه.',
    roiEstimateEn: '520% Net ROI in 3 months.'
  },

  // PETROCHEMICAL & REFINERY DISCIPLINES CONTENT
  petro_process_safety: {
    disciplineId: 'petro_process_safety',
    titleFa: 'مهندسی فرآیند و ایمنی (HAZOP/PSM)',
    titleEn: 'Process Engineering & HAZOP',
    businessProblemFa: 'شات‌دان ناگهانی واحد تقطیر به دلیل گرفتگی مبدل‌ها، عدم تعادل موازنه جرم و انرژی و تشدید مشعل‌سوزی (Flaring) با زیان سنگین مالی و محیط‌زیستی.',
    businessProblemEn: 'Unscheduled distillation plant trips driven by heat exchanger fouling and mass-energy imbalances, causing heavy flaring emissions and throughput losses.',
    whyAiFa: 'برهم‌کنش غیرخطی ترکیب خوراک نفت خام، دمای لایه‌های مبدل و حدود ایمنی فشار در برج تقطیر با مدل‌های ترکیبی سینتیک-ماشین لرنینگ کنترل‌پذیر است.',
    whyAiEn: 'Non-linear interactions of crude assay variance, exchanger skin temperatures, and column hydraulics require hybrid kinetics-ML supervisory control.',
    successCriteriaFa: [
      'کاهش ۲.۴ میلیون دلاری مشعل‌سوزی و مصرف سوخت سالانه',
      'پیش‌بینی ۴۵ روزه زمان رسیدن افت فشار به حد مجاز شستشو',
      'تایید کامل گیت‌های ایمنی HAZOP و استانداردهای API 521'
    ],
    successCriteriaEn: [
      '$2.4M annualized reduction in flaring and furnace fuel burn',
      '45-day descaling advance warning before differential pressure limits',
      'Full compliance with HAZOP safety matrices and API 521 codes'
    ],
    costBenefitSummaryFa: 'سرمایه‌گذاری ۱۶۰ هزار دلاری در برابر ۳.۶۵ میلیون دلار سود ناشی از صرفه‌جویی انرژی و حفظ تولید پایدار.',
    costBenefitSummaryEn: '$160k investment delivering $3.65M in annual fuel conservation and production preservation.',
    roiEstimateFa: 'نرخ بازگشت سرمایه ۲۱۸۱٪ در مدت کمتر از ۲۰ روز.',
    roiEstimateEn: '2,181% Net ROI with payback within 18 days.'
  },
  petro_piping_layout: {
    disciplineId: 'petro_piping_layout',
    titleFa: 'مهندسی پایپینگ، تحلیل تنش و جوشکاری',
    titleEn: 'Piping, Stress & Welding',
    businessProblemFa: 'تنش‌های شدید حرارتی در اتصالات لوله‌های فشار قوی به نازل‌های پمپ‌ها و برج‌ها، و نرخ بالای تعمیر جوش (Weld Repair Rate) در رادیوگرافی که زمان هیدروتست را ماه‌ها عقب می‌اندازد.',
    businessProblemEn: 'Thermal stress concentrations on pump/vessel nozzles violating ASME B31.3 limits, combined with high radiography weld repair rates delaying hydrotest clearances.',
    whyAiFa: 'پیش‌بینی رفتار خزش و تنش دینامیکی خطوط لوله و شناسایی فاکتورهای خطای جوشکاران آلیاژی با سیستم‌های بینایی ماشین و هوش تجویزی سرعت رفع پانچ‌ها را چند برابر می‌کند.',
    whyAiEn: 'Predicting dynamic stress hotspots and identifying welder error patterns via predictive analytics eliminates fabrication shop bottlenecks.',
    successCriteriaFa: [
      'کاهش نرخ عیب جوش در رادیوگرافی به زیر ۱.۵ درصد',
      'صفر شدن تنش‌های فراتر از حد مجاز روی نازل تجهیزات دوار',
      'تسریع ۴۰ درصدی در صدور تست‌پکیج‌های هیدروتست'
    ],
    successCriteriaEn: [
      'Compress weld radiography defect rate strictly under 1.5%',
      'Zero nozzle thermal over-stress violations on rotating assets',
      '40% faster hydrotest package turnover'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ۸۵۰ هزار دلاری در هزینه‌های برش، رادیوگرافی مجدد و آزمون‌های غیرمخرب جوشکاری.',
    costBenefitSummaryEn: '$850k saved by eliminating weld cut-outs, re-radiography, and hydrotest delays.',
    roiEstimateFa: 'بازگشت سرمایه ۹۲۰٪ در مدت ۱.۶ ماه.',
    roiEstimateEn: '920% Net ROI in 1.6 months.'
  },
  petro_mechanical_heavy: {
    disciplineId: 'petro_mechanical_heavy',
    titleFa: 'مکانیک، تجهیزات سنگین و ریگینگ',
    titleEn: 'Mechanical & Heavy Lift',
    businessProblemFa: 'ریسک‌های جابه‌جایی و نصب برج‌های چندصد تنی با جرثقیل‌های غول‌پیکر در شرایط باد، و خطاهای ناهم‌محوری (Misalignment) در کوپلینگ توربوکمپرسورها که موجب ارتعاش شدید می‌شود.',
    businessProblemEn: 'Catastrophic lift risks during heavy distillation column erections under wind loads, and turbocompressor train shaft misalignment causing severe vibration trips.',
    whyAiFa: 'مدلسازی بلادرنگ متغیرهای باد، شعاع بوم جرثقیل، تنش کابل‌ها و هم‌محوری لیزری شفت‌ها با الگوریتم‌های شناختی ایمنی صد درصدی نصب را تضمین می‌کند.',
    whyAiEn: 'Real-time modeling of wind dynamics, crane boom radius, wire rope tensile stresses, and laser alignment offsets guarantees lift safety.',
    successCriteriaFa: [
      'نصب ۱۰۰٪ ایمن سنگین‌ترین ستون‌های پالایشگاه با صفر حادثه',
      'دستیابی به لرزش یاتاقان کمپرسور زیر ۱.۵ میلی‌متر بر ثانیه در Solo Run',
      'کاهش ۳۵ درصدی زمان استقرار جرثقیل‌های سنگین استیجاری'
    ],
    successCriteriaEn: [
      '100% zero-incident erection of columns weighing up to 800 Tons',
      'Compressor bearing vibration strictly below 1.5 mm/s in 72h solo run',
      '35% reduction in heavy crawler crane rental downtime'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ۱.۴ میلیون دلاری در اجتناب از تکرار باربرداری و تعمیرات اساسی محور کمپرسور.',
    costBenefitSummaryEn: '$1.4M saved in heavy lift demurrage and compressor shaft mechanical damage avoidance.',
    roiEstimateFa: 'بازگشت سرمایه ۱۱۰۰٪ در کمتر از ۱.۵ ماه.',
    roiEstimateEn: '1,100% Net ROI in 1.5 months.'
  },
  petro_electrical_inst: {
    disciplineId: 'petro_electrical_inst',
    titleFa: 'برق، ابزاردقیق و کنترل (DCS/ESD)',
    titleEn: 'Electrical & Instrumentation',
    businessProblemFa: 'قطعی نویز سیگنال در تگ‌های ترانسمیترهای فشار و دما، خطاهای لوپ‌چک در زمان راه‌اندازی و تاخیر در کانفیگ لاجیک‌های اضطراری سیستم ESD اتاق کنترل.',
    businessProblemEn: 'Transmitter signal noise, loop-check wiring bottlenecks, and delayed ESD interlock validation threatening scheduled gas feed-in milestones.',
    whyAiFa: 'تشخیص خودکار ایرادات سیم‌کشی و اعتبارسنجی منطق ماتریس‌های علت و معلول (Cause & Effect) در سیستم‌های کنترل با هوش مصنوعی هزاران ساعت تست را کوتاه می‌کند.',
    whyAiEn: 'Automated signal fault diagnostics and AI verification of Cause & Effect safety interlocks compress commissioning testing loops by weeks.',
    successCriteriaFa: [
      'انجام لوپ‌چک کامل ۱۰,۰۰۰ تگ در نصف زمان پیش‌بینی‌شده',
      'شناسایی و تصحیح ۱۰۰٪ خطاهای سیستم ضدانفجار (Ex) پیش از تزریق گاز',
      'زمان پاسخگویی سیستم توقف اضطراری زیر ۵۰ میلی‌ثانیه'
    ],
    successCriteriaEn: [
      'Complete 10k DCS/ESD loop checks in 50% scheduled time',
      'Zero ATEX/Ex hazardous area non-conformances before Gas-In',
      'Safety Instrumented System (SIS) trip response < 50ms'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ۷۲۰ هزار دلاری در کاهش زمان اقامت کارشناسان وندورهای خارجی سیستم‌های کنترل.',
    costBenefitSummaryEn: '$720k saved in foreign vendor TA service fees and faster substation commissioning.',
    roiEstimateFa: 'بازگشت سرمایه ۷۸۰٪ در بازه ۲.۵ ماه.',
    roiEstimateEn: '780% Net ROI in 2.5 months.'
  },
  petro_civil_structure: {
    disciplineId: 'petro_civil_structure',
    titleFa: 'سیویل و سازه‌های صنعتی',
    titleEn: 'Industrial Civil & Pipe Racks',
    businessProblemFa: 'خستگی و لرزش فونداسیون کمپرسورهای رفت و برگشتی، نشست نامتقارن مخازن ذخیره نفتی و تاخیر در اعمال پوشش‌های ضدحریق (PFP) روی پایپ‌رک‌های اصلی.',
    businessProblemEn: 'Resonant vibration in reciprocating compressor table-tops, uneven settlement in crude tanks, and delayed structural fireproofing (PFP) execution.',
    whyAiFa: 'محاسبات برهم‌کنش خاک و فونداسیون دینامیکی در ترکیب با داده‌های پایش نشست مخازن بزرگ از طریق یادگیری عمیق فیزیک‌محور مهار می‌شود.',
    whyAiEn: 'Physics-informed neural models predict soil-foundation dynamic resonance and API 650 tank edge settlement behavior accurately.',
    successCriteriaFa: [
      'حفظ دامنه نوسان فونداسیون کمپرسور در محدوده مجاز API 686',
      'عدم انحراف نشست فونداسیون مخازن نفت از استاندارد API 653',
      'کاهش ۲۰ درصدی زمان نصب پوشش‌های اپوکسی ضدحریق'
    ],
    successCriteriaEn: [
      'Maintain compressor foundation peak-to-peak vibration within API 686 limits',
      'Strict compliance of tank perimeter settlement with API 653',
      '20% faster application of structural epoxy fireproofing'
    ],
    costBenefitSummaryFa: 'جلوگیری از تخریب یاتاقان‌های کمپرسور با ارزش ۵۸۰ هزار دلار صرفه‌جویی سالانه.',
    costBenefitSummaryEn: '$580k annual savings in rotating machine foundation stability and bearing lifespan.',
    roiEstimateFa: 'بازگشت سرمایه ۶۱۰٪ در مدت ۳ ماه.',
    roiEstimateEn: '610% Net ROI in 3 months.'
  },
  petro_procurement_expediting: {
    disciplineId: 'petro_procurement_expediting',
    titleFa: 'تدارکات، اقلام LLI و زنجیره تأمین',
    titleEn: 'Procurement, LLI & Supply Chain',
    businessProblemFa: 'تاخیر در تحویل اقلام با زمان ساخت طولانی (راکتورها و آلیاژهای خاص)، توقف در ترخیص گمرکی و کشف کسری یا آسیب کالا (OS&D) پس از رسیدن به سایت.',
    businessProblemEn: 'Fabrication delays in Long Lead Items (reactors, heavy forgings), customs logjams, and damaging OS&D discrepancies discovered at site receipt.',
    whyAiFa: 'رصد هوشمند پایپ‌لاین تولید وندورها با تحلیل ریسک چندمعیاره و پردازش اسناد ترخیص و گواهی رهاسازی (IRC) ریسک تاخیرات خرید را حذف می‌کند.',
    whyAiEn: 'Multi-variable vendor tracking models analyzing factory production milestones and customs paperwork mitigate supply chain critical path delays.',
    successCriteriaFa: [
      'پیش‌بینی تاخیرات ساخت کارخانه‌ای با افق ۹۰ روز قبل از سررسید',
      'کاهش زمان ترخیص تجهیزات گمرکی به زیر ۱۰ روز',
      'صفر کسری در بالک متریال پایپینگ حین عملیات نصب'
    ],
    successCriteriaEn: [
      '90-day early alert on foreign vendor shop fabrication delays',
      'Compress customs port clearance lead time to under 10 days',
      'Zero bulk piping fitting shortages during active field erection'
    ],
    costBenefitSummaryFa: 'جلوگیری از توقف ۲ ماهه پیمانکاران نصب به ارزش ۲.۱ میلیون دلار صرفه‌جویی در هزینه‌های ادعا.',
    costBenefitSummaryEn: '$2.1M contractor idle-time claim avoidance through seamless LLI delivery synchronization.',
    roiEstimateFa: 'بازگشت سرمایه ۱۶۵۰٪ در کمتر از ۱ ماه.',
    roiEstimateEn: '1,650% Net ROI in under 1 month.'
  },
  petro_qaqc_ndt: {
    disciplineId: 'petro_qaqc_ndt',
    titleFa: 'کنترل کیفیت، بازرسی جوش و NDT',
    titleEn: 'QA/QC, Welding & NDT Inspection',
    businessProblemFa: 'اشتباه در نصب اتصالات آلیاژی (تداخل استیل و کربن استیل)، تاخیر در تفسیر فیلم‌های رادیوگرافی جوش و عدم تکمیل به موقع کتابچه‌های کیفیت (MDR).',
    businessProblemEn: 'Alloy material cross-contamination, backlog in weld radiographic film interpretation, and late turnover of Manufacturer Data Records (MDR).',
    whyAiFa: 'سیستم‌های بینایی هوشمند برای تفسیر دیجیتال فیلم‌های رادیوگرافی (AI RT Film Interpretation) و ردیابی داده‌های کدهای تست PMI ریسک خطای بازرسان را به صفر می‌رساند.',
    whyAiEn: 'Automated AI radiographic film interpretation and digital PMI alloy tracking eliminate inspector fatigue and human oversight.',
    successCriteriaFa: [
      'دقت بالای ۹۹ درصد در کشف عیوب بحرانی جوش (ترک، عدم نفوذ و حبس سرباره)',
      'تایید ۱۰۰٪ گواهی‌های شناسایی آلیاژ (PMI) در محل نصب',
      'تولید خودکار ۹۰ درصد فصول کتابچه مدارک نهایی کیفیت (MDR)'
    ],
    successCriteriaEn: [
      '99%+ accuracy in detecting critical weld defects (cracks, lack of fusion)',
      '100% positive verification of alloy metallurgy via digital PMI tags',
      'Automated compilation of 90% of plant Quality Dossiers (MDR)'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ۱.۲ میلیون دلاری در اجتناب از حوادث نشتی در هیدروتست و هزینه‌های بازرسی مجدد.',
    costBenefitSummaryEn: '$1.2M saved in hydrotest rupture prevention and streamlined MDR acceptance.',
    roiEstimateFa: 'بازگشت سرمایه ۱۳۵۰٪ در مدت ۱.۲ ماه.',
    roiEstimateEn: '1,350% Net ROI in 1.2 months.'
  },
  petro_commissioning_pcc: {
    disciplineId: 'petro_commissioning_pcc',
    titleFa: 'پیش‌راه‌اندازی، پانچ و استارت‌آپ (PC&C)',
    titleEn: 'Pre-Commissioning & Start-Up',
    businessProblemFa: 'انباشت هزاران پانچ رده A (بحرانی) در زمان تحویل‌گیری مکانیکی، نشت گاز در تست نیتروژن-هلیوم و تاخیر در دستیابی به محصول استاندارد (On-Spec).',
    businessProblemEn: 'Accumulation of Category-A punchlist items blocking mechanical completion, nitrogen leak test breaches, and protracted timelines to on-spec production.',
    whyAiFa: 'سیستم‌های مدیریت تحویل‌گیری هوشمند با اولویت‌بندی خودکار ساب‌سیستم‌های راه‌اندازی و شبیه‌سازی مراحل تزریق خوراک مسیر بحرانی را کوتاه می‌کنند.',
    whyAiEn: 'Intelligent subsystem turnover matrices dynamically prioritizing punch clearance and feed-in ramp sequences compress start-up by weeks.',
    successCriteriaFa: [
      'بستن ۱۰۰٪ پانچ‌های بحرانی رده A ظرف مدت ۲ هفته',
      'تزریق ایمن خوراک (Feed-In) بدون حتی یک حادثه نشت فرآیندی',
      'دستیابی به تولید محصول استاندارد با مشخصات تضمین‌شده (PTR) در ۷۲ ساعت'
    ],
    successCriteriaEn: [
      'Clear 100% of critical Category-A punches inside a 14-day window',
      'Zero-leakage, 100% safe initial gas/feed introduction (Feed-In)',
      'Attain on-spec product and successful PTR within 72 hours of start-up'
    ],
    costBenefitSummaryFa: 'جلوگیری از تاخیر یک‌ماهه در تولید تجاری با ارزش بیش از ۴.۵ میلیون دلار سود ناخالص.',
    costBenefitSummaryEn: '$4.5M in early commercial production revenue unlocked through expedited commissioning turnover.',
    roiEstimateFa: 'بازگشت سرمایه ۲۸۰۰٪ در کمتر از ۲ هفته.',
    roiEstimateEn: '2,800% Net ROI within 14 days.'
  },
  // GENERAL LIFESTYLE & EVERYDAY DISCIPLINES CONTENT
  general_family_parenting: {
    disciplineId: 'general_family_parenting',
    titleFa: 'والدین هوشمند، آموزش کودک و تعامل با فرزندان',
    titleEn: 'Smart Parenting & Kids Engagement',
    businessProblemFa: 'لجبازی کودکان در انجام تکالیف، سردرگمی والدین در توضیح مباحث پایه علوم و ریاضی، و نبرد بی‌پایان خانوادگی بر سر محدودکردن اسکرین‌تایم بازی‌های کامپیوتری.',
    businessProblemEn: 'Homework resistance, parental frustration explaining school concepts, and continuous household battles over screen-time limits.',
    whyAiFa: 'مدل‌های زبانی با تسلط بر لحن داستانی و علایق اختصاصی کودک، هر درس خسته‌کننده را به ماجراجویی تعاملی تبدیل کرده و راهکارهای روانشناختی شخصی‌سازی‌شده پیشنهاد می‌دهند.',
    whyAiEn: 'LLMs dynamically adapt explanatory depth to a child exact passions (e.g., teaching fractions using Minecraft or Roblox mechanics), turning resistance into joyful curiosity.',
    successCriteriaFa: [
      'انجام داوطلبانه تکالیف در کمتر از ۴۵ دقیقه بدون اشک و فریاد',
      'کاهش ۶۰ درصدی چالش‌های خاموش کردن تبلت و کنسول بازی',
      'تسلط مفهومی کودک بر مبحث درسی هدف در ارزشیابی مدرسه'
    ],
    successCriteriaEn: [
      '45-minute tears-free homework completion',
      '60% reduction in screen-time transition tantrums',
      'Measurable improvement in school conceptual retention'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ماهیانه ۴ تا ۸ میلیون تومان در عدم نیاز به معلم خصوصی و ساعات بی‌پایان آرامش در محیط خانواده.',
    costBenefitSummaryEn: '$150-$300 monthly savings on remedial tutoring, coupled with priceless reduction in household evening stress.',
    roiEstimateFa: 'آرامش پایدار خانواده و بازگشت سرمایه ۵۰۰٪ در اولین ماه.',
    roiEstimateEn: '500% Net Value in restored domestic harmony and child academic confidence.'
  },
  general_household_finance: {
    disciplineId: 'general_household_finance',
    titleFa: 'مدیریت خرید، سبد مصرف و اقتصاد خانوار',
    titleEn: 'Smart Household Budgeting & Grocery Economy',
    businessProblemFa: 'دورریز مداوم ۲۰ تا ۳۰ درصدی خریدهای سوپرمارکت، خریدهای هیجانی اقلام حراجی که هیچ‌وقت مصرف نمی‌شوند، و احساس دائمی کمبود پول در پایان هر ماه.',
    businessProblemEn: '20-30% recurring perishable grocery spoilage, impulse spending on deceptive promotions, and month-end paycheck exhaustion.',
    whyAiFa: 'پیش‌بینی مصرف واقعی بر اساس تعداد اعضای خانواده و نرخ مصرف هفتگی، تهیه لیست خودکار خرید و ردیابی ریالی پس‌اندازهای خرد.',
    whyAiEn: 'Predictive consumption algorithms track pantry velocity, generate lean dynamic shopping lists, and capture stealth leaks.',
    successCriteriaFa: [
      'کاهش دورریز مواد غذایی یخچال به زیر ۵ درصد',
      'پس‌انداز ماهانه حداقل ۲۰ درصد از کل هزینه‌های سوپرمارکت',
      'پیش‌بینی دقیق مایحتاج قبل از تمام شدن نمک، روغن یا نان'
    ],
    successCriteriaEn: [
      'Reduce household food waste to under 5%',
      'Capture at least 20% recurring monthly grocery spend savings',
      '99% proactive pantry stock replenishment without stockouts'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی سالیانه ۲۵ تا ۳۵ میلیون تومان در سبد مصرفی خانوار و هدایت کامل آن به صندوق پس‌انداز خانواده.',
    costBenefitSummaryEn: '$1,200 annual household expenditure reduction channeled directly to family emergency or travel savings.',
    roiEstimateFa: 'بازگشت سرمایه ۱۲۰۰٪ در کمتر از ۴۵ روز.',
    roiEstimateEn: '1,200% Net ROI in 45 days.'
  },
  general_travel_lifestyle: {
    disciplineId: 'general_travel_lifestyle',
    titleFa: 'برنامه‌ریزی سفر، تعطیلات خانوادگی و ماجراجویی',
    titleEn: 'Family Vacation Planning & Travel Deals',
    businessProblemFa: 'خرید بلیت هواپیما و رزرو هتل با بالاترین نرخ ممکن به دلیل بی‌اطلاعی از نوسانات قیمت، برنامه‌ریزی شلوغ و خسته‌کننده سفر که باعث بدخلقی کودکان می‌شود، و اتلاف ساعت‌ها وقت در ترافیک یا مکان‌های بی‌کیفیت.',
    businessProblemEn: 'Paying peak booking fares due to price fluctuation blindness, exhausting over-scheduled itineraries sparking family meltdowns, and wasting precious vacation days in tourist traps.',
    whyAiFa: 'تحلیل الگوهای زمانی قیمت‌گذاری خطوط پروازی و هتل‌ها، و ساخت برنامه‌های منعطف روزانه بر مبنای انرژی و سلیقه کودکان و والدین.',
    whyAiEn: 'Mining fare volatility algorithms to target booking sweet spots, while synthesizing balanced, crowd-free itineraries accommodating both kids and seniors.',
    successCriteriaFa: [
      'خرید بلیت و اقامتگاه با حداقل ۳۰ درصد زیر قیمت بازار',
      'رضایت ۱۰۰ درصدی تمام اعضای خانواده از تنوع و آرامش سفر',
      'آماده‌سازی کامل چک‌لیست چمدان و داروها بدون حتی یک قلم فراموشی'
    ],
    successCriteriaEn: [
      '30%+ savings on combined flight and accommodation bookings',
      '100% positive post-trip family enjoyment rating',
      'Zero forgotten medication or luggage essentials'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ۱۲ تا ۳۰ میلیون تومانی در هر سفر خانوادگی و دو برابر شدن لذت و آرامش تعطیلات.',
    costBenefitSummaryEn: '$600-$1,500 direct cash savings per family holiday with zero logistical burnout.',
    roiEstimateFa: 'بازگشت سرمایه ۸۰۰٪ در اولین سفر.',
    roiEstimateEn: '800% Net ROI on the very first vacation booked.'
  },
  general_viral_content: {
    disciplineId: 'general_viral_content',
    titleFa: 'تولید محتوای وایرال، ایده‌های جذاب و ترندهای شبکه‌های اجتماعی',
    titleEn: 'Viral Social Media Ideation & Content Growth',
    businessProblemFa: 'قفل ذهنی در ایده‌پردازی برای پست و استوری، ریزش مخاطبان در ۳ ثانیه اول ویدیو، کپشن‌های تکراری و خسته‌کننده، و صرف ساعت‌ها زمان برای ویدیویی که دیده نمی‌شود.',
    businessProblemEn: 'Content creator writer block, viewer drop-off in the first 3 seconds, dry cookie-cutter captions, and spending 6 hours on videos that get 200 views.',
    whyAiFa: 'تسلط بر هوک‌های روانشناختی جلب توجه، تحلیل ساختار الگوهای پربازدید اینستاگرام و یوتیوب و بازنویسی متون با شوخ‌طبعی و لحن خودمانی.',
    whyAiEn: 'Deconstructing high-retention algorithmic hooks, pacing frameworks, and punchy conversational copywriting tailored to audience psychology.',
    successCriteriaFa: [
      '۳ برابر شدن نرخ مشاهده کامل ویدیوها (Watch Time)',
      'تولید ۱۰ ایده سناریوی جذاب در کمتر از ۱۵ دقیقه',
      'رشد چشمگیر کامنت‌ها و تعامل ارگانیک مخاطبان'
    ],
    successCriteriaEn: [
      '3x increase in video completion retention rate',
      'Generate 10 compelling hook concepts inside 15 minutes',
      '200% surge in organic comments and audience shares'
    ],
    costBenefitSummaryFa: 'حذف هزینه‌های استخدام ادمین و سناریونویس به ارزش ماهانه ۱۰ تا ۲۰ میلیون تومان با خروجی به مراتب خلاقانه‌تر.',
    costBenefitSummaryEn: '$300-$700 monthly copywriter agency savings alongside accelerated organic audience monetization.',
    roiEstimateFa: 'بازگشت سرمایه ۱۵۰۰٪ در ماه اول.',
    roiEstimateEn: '1,500% Net ROI in 30 days.'
  },
  general_ecommerce_retail: {
    disciplineId: 'general_ecommerce_retail',
    titleFa: 'خرید هوشمند آنلاین، کشف تخفیف‌ها و مقایسه قیمت کالاها',
    titleEn: 'Smart Online Shopping & Deals',
    businessProblemFa: 'خرید کالاهایی با تخفیف‌های دروغین در جشنواره‌ها، فریب خوردن با نظرات ساختگی و کامنت‌های فیک در فروشگاه‌ها، و خرید کالاهای نامرغوب.',
    businessProblemEn: 'Falling for artificial markup-discount traps, deceived by incentivized fake product reviews, and receiving substandard goods.',
    whyAiFa: 'تحلیل تاریخچه نوسان قیمت، بررسی هوشمند کامنت‌ها برای استخراج معایب واقعی و کشف کدهای تخفیف واقعی در کمتر از ۱۰ ثانیه.',
    whyAiEn: 'Natural language sentiment analysis on hundreds of buyer reviews isolating genuine flaws, coupled with automated real-time price history validation.',
    successCriteriaFa: [
      'کشف پایین‌ترین قیمت واقعی در بین تمام فروشگاه‌های آنلاین',
      'تفکیک دقیق نظرات سفارشی از تجربیات صادقانه خریداران',
      'صرفه‌جویی میانگین ۱۵ تا ۳۰ درصدی روی هر سفارش خرید'
    ],
    successCriteriaEn: [
      'Identify absolute lowest historic price across e-tailers',
      '98% accuracy in filtering sponsored or manipulated reviews',
      'Average 15-30% verified savings per online purchase'
    ],
    costBenefitSummaryFa: 'جلوگیری از زیان خرید کالاهای معیوب و بهره‌مندی از حداکثر تخفیف‌های پنهان فروشگاه‌ها.',
    costBenefitSummaryEn: 'Preventing costly buyer remorse and unlocking steep hidden promotional discounts.',
    roiEstimateFa: 'بازگشت سرمایه ۹۰۰٪ به ازای هر خرید عمده.',
    roiEstimateEn: '900% Net Savings on major household purchases.'
  },
  general_health_nutrition: {
    disciplineId: 'general_health_nutrition',
    titleFa: 'سلامت فردی، تغذیه سالم و تناسب اندام',
    titleEn: 'Personal Health & Nutrition',
    businessProblemFa: 'رژیم‌های سخت و غیرقابل‌تحمل که بعد از دو هفته رها می‌شوند، خستگی از سوال «امروز چی بپزیم؟»، مصرف مداوم غذاهای فست‌فودی و چاقی و خستگی مزمن.',
    businessProblemEn: 'Unsustainable crash diets abandoned in 10 days, daily meal fatigue, reliance on ultra-processed delivery, and creeping weight gain.',
    whyAiFa: 'ترکیب علایق غذایی اعضای خانواده، موجودی فعلی یخچال و اهداف سلامت در یک برنامه هفتگی خوشمزه، سریع و کم‌هزینه.',
    whyAiEn: 'Synthesizing real-time fridge ingredients, family flavor preferences, and caloric goals into effortless 20-minute whole-food menus.',
    successCriteriaFa: [
      'پخت غذاهای خانگی خوشمزه در کمتر از ۳۰ دقیقه بدون سردرگمی',
      'کاهش ۵۰ درصدی سفارش فست‌فود و غذاهای رستورانی',
      'بهبود سطح انرژی، خواب و تناسب اندام کل اعضای خانواده'
    ],
    successCriteriaEn: [
      'Nutritious family dinners prepared in < 30 minutes',
      '50% reduction in commercial fast-food delivery reliance',
      'Measurable improvement in family vitality, sleep, and body composition'
    ],
    costBenefitSummaryFa: 'صرفه‌جویی ماهیانه ۶ تا ۱۲ میلیون تومان در هزینه‌های سفارش رستوران و جلوگیری از هزینه‌های پزشکی آتی.',
    costBenefitSummaryEn: '$200-$400 monthly savings on restaurant bills plus long-term preventative health benefits.',
    roiEstimateFa: 'بازگشت سرمایه ۱۱۰۰٪ در کمتر از ۲ ماه.',
    roiEstimateEn: '1,100% Net ROI in healthy lifestyle longevity.'
  },
  general_personal_productivity: {
    disciplineId: 'general_personal_productivity',
    titleFa: 'بهره‌وری فردی، مدیریت زمان روزمره و غلبه بر تنبلی',
    titleEn: 'Personal Productivity & Time Management',
    businessProblemFa: 'به تعویق انداختن کارهای مهم، اعتیاد به اسکرول بی‌پایان در شبکه‌های اجتماعی، شلوغی ذهن و احساس گناه در پایان هر روز به خاطر کارهای ناتمام.',
    businessProblemEn: 'Chronic procrastination, addictive doom-scrolling, mental overwhelm, and evening guilt over unaccomplished priorities.',
    whyAiFa: 'تبدیل اهداف مبهم به فهرست‌های عملیاتی ۵ دقیقه‌ای، طراحی بلوک‌های تمرکز عمیق و نقش مربی همراه برای ایجاد انگیزه و نظم فردی.',
    whyAiEn: 'Breaking intimidating tasks into frictionless 5-minute micro-actions and designing hyper-focused Pomodoro deep-work sprints.',
    successCriteriaFa: [
      'انجام مهم‌ترین کار روز قبل از ساعت ۱۲ ظهر',
      'کاهش حداقل ۲ ساعته اسکرین‌تایم بیهوده گوشی',
      'پایان روز با ذهن آرام و رضایت درونی از پیشرفت کارها'
    ],
    successCriteriaEn: [
      'Complete #1 top priority before noon daily',
      '2+ hours daily reclaimed from aimless smartphone scrolling',
      'Evening peace of mind and consistent habit momentum'
    ],
    costBenefitSummaryFa: 'بازپس‌گیری ماهانه ۶۰ ساعت وقت تلف‌شده و تبدیل آن به درآمد، یادگیری یا تفریح مفید.',
    costBenefitSummaryEn: 'Reclaiming 60 high-value hours each month for career advancement or personal recreation.',
    roiEstimateFa: 'بازگشت سرمایه بی‌نهایت در آرامش روان و انضباط فردی.',
    roiEstimateEn: 'Boundless ROI in career trajectory and mental clarity.'
  },
  general_customer_care: {
    disciplineId: 'general_customer_care',
    titleFa: 'روابط اجتماعی، آداب معاشرت و نامه‌نگاری روزمره',
    titleEn: 'Social Etiquette & Conflict Resolution',
    businessProblemFa: 'خجالت در مطالبه حق یا پس‌گرفتن طلب از اطرافیان، پاسخ‌های عجولانه و عصبی در پیام‌ها که به دلخوری منجر می‌شود، و ناتوانی در نه گفتن محترمانه.',
    businessProblemEn: 'Awkwardness requesting owed money, reactionary text messages igniting unnecessary drama, and inability to say a polite, firm "No".',
    whyAiFa: 'بهره‌گیری از اصول ارتباط بدون خشونت (NVC)، بازنویسی پیام‌ها با لحن قاطع، محترمانه و گرم که احترام و رابطه را همزمان حفظ می‌کند.',
    whyAiEn: 'Applying Nonviolent Communication principles to reframe tense interpersonal texts into warm, diplomatic, and unassailable messages.',
    successCriteriaFa: [
      'بازپس‌گیری طلب‌ها و حل اختلافات مالی بدون کدورت و قطع رابطه',
      'گفتن نه قاطعانه و محترمانه به درخواست‌های غیرمنطقی',
      'تقویت احترام متقابل در روابط دوستانه، خانوادگی و کاری'
    ],
    successCriteriaEn: [
      '100% recovery of personal loans without broken friendships',
      'Setting healthy, boundary-affirming refusals gracefully',
      'Restoring warmth and respect across family and social circles'
    ],
    costBenefitSummaryFa: 'نجات روابط ارزشمند انسانی و جلوگیری از خسارات مالی ناشی از تعارفات بیجا.',
    costBenefitSummaryEn: 'Preserving invaluable relationships while eliminating financial losses from awkward timidity.',
    roiEstimateFa: 'بازگشت سرمایه فوری در اولین پیام ارسالی.',
    roiEstimateEn: 'Instant ROI on the very first delicate message sent.'
  },
  // PAYA SAMAN PARS HOLDING DISCIPLINES EXAMPLES (8)
  paya_portfolio_pmo: {
    disciplineId: 'paya_portfolio_pmo',
    titleFa: 'کنترل پورتفوی ۶۳ پروژه، PMO و مناقصات هلدینگ پایا سامان پارس',
    titleEn: '63-Project Portfolio PMO & Bidding Governance',
    businessProblemFa: 'پراکندگی گزارش‌های ۶۳ پروژه در ۱۴ شرکت تابعه (بدون تکمیل فیلدهای مبلغ/کارفرما/تاریخ در پورتال و با فایل‌های اکسل ناهمسان)، باعث تاخیر در شناسایی گلوگاه‌های مالی و ریسک مناقصات جدید هلدینگ می‌شود (داده‌های عددی جهت آموزش شبیه‌سازی شده‌اند).',
    businessProblemEn: 'Fragmented Excel reporting across 63 projects and 14 subsidiaries delays executive visibility into schedule bottlenecks and consortium bidding capacity (simulated training figures).',
    whyAiFa: 'تجمیع خودکار ساختارهای متنی و جدولی از دو بال پیمانکاری و مسکن و کشف الگوهای تاخیر مشترک میان شرکت‌های تابعه با قوانین ایستا ممکن نیست و نیاز به پایش شناختی چندمنبعی دارد.',
    whyAiEn: 'Cross-subsidiary anomaly detection across unstructured site logs, contract letters, and EVM tables exceeds static spreadsheet macros.',
    successCriteriaFa: [
      'کاهش ۳۵ درصدی زمان تهیه گزارش تلفیقی هیئت‌مدیره هلدینگ (شبیه‌سازی‌شده)',
      'تکمیل ۱۰۰ درصدی شناسنامه دیجیتال ۶۳ پروژه از ۸ حوزه کاری',
      'شناسایی زودهنگام پروژه‌های دارای انحراف SPI زیر ۰.۸۸ در دو بال اجرایی'
    ],
    successCriteriaEn: [
      '35% faster holding executive board portfolio consolidation (simulated)',
      '100% digital dossier completion across 63 cataloged projects',
      'Early detection of subsidiaries with SPI < 0.88 across both wings'
    ],
    costBenefitSummaryFa: 'جلوگیری از هم‌پوشانی مناقصه‌ای بین ۱۴ شرکت تابعه و آزادسازی ظرفیت مهندسان PMO از تجمیع دستی.',
    costBenefitSummaryEn: 'Eliminates bid cannibalization across 14 subsidiaries and frees PMO staff from manual aggregation.',
    roiEstimateFa: 'بازگشت سرمایه حدود ۱۶۰٪ در سال اول با بهبود تخصیص نقدینگی بین دو بال (شبیه‌سازی آموزشی).',
    roiEstimateEn: 'Estimated 160% first-year ROI via improved dual-wing capital allocation (simulated).'
  },
  paya_contracts_epcf_bot: {
    disciplineId: 'paya_contracts_epcf_bot',
    titleFa: 'امور قراردادها، کنسرسیوم و مدل‌های EPC+F / BOT / BLT',
    titleEn: 'EPC+F / BOT / BLT & Consortium Contracts Intelligence',
    businessProblemFa: 'تنوع بالای مدل‌های قراردادی هلدینگ (EPC، EPC+F، PC، BOT، BLT و کنسرسیوم) در پروژه‌های داخلی و امارات، ریسک جاافتادن بندهای فاینانس، مهلت اخطارهای تاخیر و تعارض سهم‌الشرکه شرکا را افزایش داده است.',
    businessProblemEn: 'Managing heterogeneous EPC, EPC+F, PC, BOT, BLT, and consortium covenants across domestic and UAE contracts creates missed notice time-bars and financing covenant risks.',
    whyAiFa: 'تقاطع‌گیری هم‌زمان مفاد موافقت‌نامه کنسرسیوم، شرایط خصوصی فاینانس و نامه‌های کارفرما برای کشف مغایرت‌های حقوقی نیازمند درک معنایی متون قراردادی است.',
    whyAiEn: 'Cross-referencing financing covenants, consortium split terms, and correspondence logs requires semantic contract reasoning rather than keyword search.',
    successCriteriaFa: [
      'صفر شدن اخطارهای قراردادی سوخت‌شده ناشی از عبور از فرجه زمانی',
      'کاهش ۵۰ درصدی زمان ممیزی پیش‌نویس قراردادهای کنسرسیوم و EPC+F (شبیه‌سازی‌شده)',
      'استخراج دقیق ماتریس ریسک فاینانس و بازپرداخت در طرح‌های BOT/BLT'
    ],
    successCriteriaEn: [
      'Zero missed contractual delay-notice time-bars across active contracts',
      '50% reduction in consortium & EPC+F pre-award review time (simulated)',
      'Exact cash-waterfall risk extraction for BOT/BLT concessions'
    ],
    costBenefitSummaryFa: 'حفظ حقوق مالی کنسرسیوم‌های هلدینگ و پیشگیری از جرایم قراردادی در پیمان‌های چندملیتی و داخلی.',
    costBenefitSummaryEn: 'Protects holding consortium margins and prevents liquidated damages in EPC+F and cross-border contracts.',
    roiEstimateFa: 'جلوگیری از حتی یک لایحه ردشده می‌تواند کل سرمایه‌گذاری هوش مصنوعی بخش حقوقی را پوشش دهد (شبیه‌سازی آموزشی).',
    roiEstimateEn: 'Preventing a single forfeited claim pays for the entire contracts AI initiative (simulated).'
  },
  paya_hr_fleet_support: {
    disciplineId: 'paya_hr_fleet_support',
    titleFa: 'سرمایه انسانی (۵۰۰۰ نیرو) و ناوگان ماشین‌آلات سنگین ۱۴ شرکت تابعه',
    titleEn: '5,000+ Workforce & Heavy Fleet Optimization Across 14 Subsidiaries',
    businessProblemFa: 'پراکندگی بیش از ۵۰۰۰ نیروی انسانی و ناوگان ماشین‌آلات سنگین بین پروژه‌های کوهستانی راه و تونل، سدها و کارگاه‌های مسکن، باعث خواب تجهیزات در یک شرکت همزمان با اجاره گران در شرکت هم‌گروه می‌شود.',
    businessProblemEn: 'Dispersing 5,000+ personnel and heavy equipment across mountain tunnels, dams, and housing sites causes idle machinery in one subsidiary while another rents externally.',
    whyAiFa: 'پیش‌بینی هم‌زمان زمان اتمام جبهه‌های کاری، خرابی تجهیزات بر اساس لاگ تعمیرات و تطبیق مهارت ۵۰۰۰ نیرو برای جابه‌جایی بین شرکتی نیازمند مدل پیش‌بینی و بهینه‌سازی است.',
    whyAiEn: 'Forecasting demobilization windows, breakdown probabilities, and crew skill matching across 14 companies requires predictive optimization.',
    successCriteriaFa: [
      'افزایش ۱۲ درصدی نرخ آماده‌به‌کاری و بهره‌برداری داخلی ناوگان سنگین (شبیه‌سازی‌شده)',
      'کاهش ۲۵ درصدی هزینه اجاره تجهیزات برون‌سازمانی در زمان هم‌افزایی دو بال',
      'پایش ۱۰۰ درصدی اضافه‌کاری، خستگی کارگاهی و آموزش‌های ایمنی HSE'
    ],
    successCriteriaEn: [
      '12% boost in internal cross-subsidiary heavy fleet utilization (simulated)',
      '25% reduction in external equipment rental spend via intra-holding dispatch',
      '100% visibility over overtime fatigue limits and HSE readiness'
    ],
    costBenefitSummaryFa: 'هم‌افزایی واقعی میان ناوگان و سرمایه انسانی شرکت‌های ملی ساختمان، جنرال مکانیک، دی و رامان.',
    costBenefitSummaryEn: 'Unlocks real machinery and talent synergy across Melli Sakhteman, General Mechanic, Dey, and Raman.',
    roiEstimateFa: 'صرفه‌جویی قابل توجه در هزینه تجهیز کارگاه و استیجاری ناوگان طی ۶ ماه (شبیه‌سازی آموزشی).',
    roiEstimateEn: 'Substantial mobilization and rental savings within 6 months (simulated).'
  },
  paya_roads_rail_airports: {
    disciplineId: 'paya_roads_rail_airports',
    titleFa: 'راه، پل، تونل، ریل و فرودگاه (داخلی و امارات)',
    titleEn: 'Highways, Bridges, Tunnels, Rail & Airports (Domestic & UAE)',
    businessProblemFa: 'شرایط سخت زمین‌شناسی در پروژه‌هایی مانند آزادراه تهران–شمال، تونل قلاجه–ایلام و محورهای کوهستانی امارات (SKF2 شیص–خورفکان، R1000C شارجه، جبل‌الکتاب) همراه با هماهنگی دوخطه‌سازی ریلی (میانه–اردبیل، کرج–قزوین) و ترمینال‌های فرودگاهی (امام/سلام، کیش)، ریسک تاخیرات مسیر بحرانی را بالا برده است.',
    businessProblemEn: 'Complex mountain geology on Tehran-North, Qalajeh, and UAE highways (SKF2, R1000C, Jebel Al-Kitab), alongside rail double-tracking and airport terminals (IKIA Salam, Kish), drives critical-path volatility.',
    whyAiFa: 'تحلیل گزارش‌های حفاری تونل، نقشه‌های ژئوتکنیک، صورت‌جلسات معارضین و داده‌های راه‌آهن/فرودگاه نیازمند استخراج خودکار الگوهای ریسک پیش از وقوع توقف است.',
    whyAiEn: 'Synthesizing tunnel geology logs, UAE/domestic progress reports, and utility interference records requires cognitive risk forecasting.',
    successCriteriaFa: [
      'کاهش ۲۰ درصدی تاخیرات ناشی از برآورد نادقیق زمین‌شناسی و معارضین (شبیه‌سازی‌شده)',
      'پایش لحظه‌ای جبهه‌های برون‌مرزی امارات و پروژه‌های مترو تبریز/تهران',
      'مستندسازی دقیق روزهای قابل تمدید در پیمان‌های راه، ریل و فرودگاه'
    ],
    successCriteriaEn: [
      '20% reduction in geology and utility-driven critical delays (simulated)',
      'Unified tracking of UAE export corridors and Tabriz/Tehran metro stations',
      'Substantiated time-extension dossiers across road, rail, and airport assets'
    ],
    costBenefitSummaryFa: 'کاهش ریسک جریمه تاخیرات در بزرگ‌ترین سبد هلدینگ (۲۸ پروژه راه + ۸ ریل + ۵ فرودگاه).',
    costBenefitSummaryEn: 'De-risks the holding’s largest backlog (28 road + 8 rail + 5 airport projects).',
    roiEstimateFa: 'جلوگیری از توقف جبهه‌های پرهزینه راهسازی و تونل با بازگشت سرمایه سریع در اسپرینت اول (شبیه‌سازی آموزشی).',
    roiEstimateEn: 'Prevents costly highway/tunnel workfront stoppages with rapid Sprint-1 payback (simulated).'
  },
  paya_dams_marine_industrial: {
    disciplineId: 'paya_dams_marine_industrial',
    titleFa: 'سد، تأسیسات آبی، سازه‌های دریایی و ابنیه صنعتی',
    titleEn: 'Dams, Hydraulic Works, Marine & Heavy Industrial Civil',
    businessProblemFa: 'هماهنگی هم‌زمان پروژه‌های سد مخزنی و باطله (شهری‌کور، مخملکوه، هشتجین، عمارت، قصرشیرین، فولاد شرق کاوه)، پروژه‌های ساحلی/دریایی (بندرانزلی، نگین بوشهر، موج‌شکن کلبا) و سیویل کارخانه‌های فولاد کاوه جنوب کیش و سیمان هگمتان با گلوگاه‌های کیفیت بتن، هیدرولوژی و تحویل نقشه‌های صنعتی روبه‌روست.',
    businessProblemEn: 'Coordinating reservoir/tailings dams (Shahri-Kour, Makhmalkuh, Hashtjin, Emarat), marine works (Anzali, Bushehr, Kalba), and heavy steel/cement civil plants faces concrete QA, hydrology, and IFC drawing bottlenecks.',
    whyAiFa: 'تطبیق داده‌های آزمایشگاه بتن، ابزاردقیق پیزومتر/نشست سد و ماتریس تحویل مدارک کارخانه‌های صنعتی بدون کمک هوش مصنوعی بسیار کند و خطاپذیر است.',
    whyAiEn: 'Correlating dam piezometer telemetry, concrete lab reports, and industrial civil IFC releases requires automated cognitive verification.',
    successCriteriaFa: [
      'کاهش خطای عدم انطباق کیفی (NCR) در بتن‌ریزی‌های حجیم سد و فونداسیون صنعتی (شبیه‌سازی‌شده)',
      'هشدار زودهنگام تاخیر در جبهه‌های موج‌شکن، خطوط انتقال آب و گندله‌سازی',
      'یکپارچه‌سازی پرونده تحویل (MDR) بین دی، ملی ساختمان و بن‌آب'
    ],
    successCriteriaEn: [
      'Lower concrete NCR rates across massive dams and industrial foundations (simulated)',
      'Early bottleneck alerts across marine breakwaters and pelletizing plants',
      'Unified QA/MDR handover tracking across Dey, Melli Sakhteman, and Bonab'
    ],
    costBenefitSummaryFa: 'حذف دوباره‌کاری بتن‌های سنگین و تسریع تحویل پروژه‌های آبی و صنعتی کلان.',
    costBenefitSummaryEn: 'Eliminates costly heavy-concrete rework and accelerates water and industrial turnarounds.',
    roiEstimateFa: 'صرفه‌جویی قابل توجه در هزینه‌های تست و اصلاح سازه‌ای (شبیه‌سازی آموزشی).',
    roiEstimateEn: 'Significant savings in structural testing and rework costs (simulated).'
  },
  paya_mep_tabiran_energy: {
    disciplineId: 'paya_mep_tabiran_energy',
    titleFa: 'تأسیسات MEP، نیروگاه خورشیدی و پلاسمای سرد (تابیران)',
    titleEn: 'MEP Systems, 5MW Solar PV & Cold-Plasma Effluent (Tabiran)',
    businessProblemFa: 'در پروژه‌های تأسیساتی (تهویه و دفع دود مترو شیراز و اصفهان، پست ۶۳kV یزدمهر، باب‌الجواد مشهد) و طرح‌های جدید کاوه (نیروگاه خورشیدی ۵ مگاواتی و تصفیه‌خانه پلاسمای سرد ۱۴۰۵)، تداخل تجهیزات الکتریکال/مکانیکال و تنظیم پارامترهای بهره‌برداری انرژی و پساب بهره‌وری را تهدید می‌کند.',
    businessProblemEn: 'Across metro ventilation (Shiraz/Isfahan), 63kV Yazdmehr substation, Bab-al-Javad MEP, and Kaveh’s new 5MW solar and cold-plasma plants, MEP clashes and operational tuning impact yield.',
    whyAiFa: 'تحلیل هم‌زمان پارامترهای تصفیه پلاسمای سرد، پیش‌بینی تولید پنل‌های خورشیدی با داده‌های اقلیمی ساوه و کنترل پانچ‌لیست‌های تست سرد و گرم MEP نیازمند مدل شناختی است.',
    whyAiEn: 'Tuning cold-plasma treatment efficiency, forecasting 5MW solar generation, and auditing multi-site MEP punch lists demand cognitive analytics.',
    successCriteriaFa: [
      'افزایش راندمان پیش‌بینی تولید نیروگاه خورشیدی ۵MW و کاهش افت دریفت (شبیه‌سازی‌شده)',
      'بهینه‌سازی مصرف انرژی و نرخ تصفیه در واحد پلاسمای سرد کاوه',
      'کاهش ۵۰ درصدی زمان بستن پانچ‌لیست‌های تأسیساتی مترو و پست‌های برق'
    ],
    successCriteriaEn: [
      'Higher 5MW solar forecast accuracy and earlier inverter/dust alerts (simulated)',
      'Optimized energy-to-COD efficiency in Kaveh cold-plasma treatment',
      '50% faster MEP commissioning punch-list clearance in metro & substation works'
    ],
    costBenefitSummaryFa: 'هم‌افزایی فنی شرکت تابیران با بخش انرژی‌های نو و تصفیه پیشرفته شهر صنعتی کاوه.',
    costBenefitSummaryEn: 'Connects Tabiran’s MEP engineering depth with Kaveh’s clean energy and cold-plasma assets.',
    roiEstimateFa: 'بهبود راندمان انرژی و تسریع تحویل پروژه‌های MEP در کمتر از ۴ ماه (شبیه‌سازی آموزشی).',
    roiEstimateEn: 'Improved energy yield and accelerated MEP handover inside 4 months (simulated).'
  },
  paya_housing_urban: {
    disciplineId: 'paya_housing_urban',
    titleFa: 'انبوه‌سازی، برج‌سازی و بازآفرینی شهری (بال سرمایه‌گذاری مسکن)',
    titleEn: 'Mass Housing, High-Rise & Urban Renewal (Housing Wing)',
    businessProblemFa: 'تعدد شرکت‌های بال مسکن (آتی‌ساز، شرکت خانه، عمران و مسکن ایران، شمال، اصفهان و معین کوثر) در کنار کامل‌نبودن ثبت پروژه‌های ابنیه ساختمانی و مدیریت شهری روی پورتال (۰ پروژه ثبت‌شده در دسته ابنیه)، هماهنگی بهای تمام‌شده، برنامه فروش و بازآفرینی بافت فرسوده را دشوار کرده است.',
    businessProblemEn: 'Six housing subsidiaries (Atisaz, Khaneh, Omran Maskan Iran/Shomal/Isfahan, Moein Kowsar) plus unlogged urban/building projects on the portal create fragmented cost tracking and sales-to-construction timing.',
    whyAiFa: 'تحلیل هم‌زمان شاخص قیمت مصالح، سرعت پیشرفت طبقات، کشف گلوگاه‌های پیمانکاران جزء و تطبیق جریان نقدی پیش‌فروش در شهرک‌های اقماری با اکسل سنتی به کندی انجام می‌شود.',
    whyAiEn: 'Synchronizing material cost inflation, multi-site floor completion velocity, and satellite-town pre-sale cashflows requires cognitive forecasting.',
    successCriteriaFa: [
      'برآورد دقیق‌تر بهای تمام‌شده ساخت در پروژه‌های برج‌سازی، ویلاسازی و بافت فرسوده (شبیه‌سازی‌شده)',
      'ساخت شناسنامه و کاتالوگ یکپارچه پروژه‌های بال مسکن و مدیریت شهری',
      'هماهنگی برنامه پیشرفت فیزیکی با تعهدات تحویل به خریداران'
    ],
    successCriteriaEn: [
      'Tighter unit-cost forecasting across towers, villas, and urban renewal (simulated)',
      'Complete digital catalog for previously unpopulated urban/building portfolio',
      'Synchronized site construction progress against buyer delivery milestones'
    ],
    costBenefitSummaryFa: 'شفاف‌سازی سودآوری واقعی پروژه‌های مسکونی و توریستی و پرکردن شکاف اطلاعاتی بال دوم هلدینگ.',
    costBenefitSummaryEn: 'Clarifies true project margins across housing/tourism developments and closes portal visibility gaps.',
    roiEstimateFa: 'کاهش انحراف بودجه ساخت و بهبود برنامه نقدینگی در بال سرمایه‌گذاری مسکن (شبیه‌سازی آموزشی).',
    roiEstimateEn: 'Reduced construction budget variance and stronger cashflow velocity in the housing wing (simulated).'
  },
  paya_kaveh_industrial_city: {
    disciplineId: 'paya_kaveh_industrial_city',
    titleFa: 'مدیریت شهر صنعتی و منطقه ویژه اقتصادی کاوه (۳۰۰۰ هکتار ساوه)',
    titleEn: 'Kaveh Industrial City & SEZ Operations (3,000 Hectares)',
    businessProblemFa: 'مدیریت زیرساخت‌های آب، برق، گاز، گمرک منطقه ویژه اقتصادی، نیروگاه خورشیدی ۵MW و تصفیه‌خانه پلاسمای سرد در مقیاس ۳۰۰۰ هکتار در ساوه با صدها واحد صنعتی مستقر، با درخواست‌های پراکنده بهره‌برداران و چالش بهینه‌سازی مصرف آب و انرژی مواجه است.',
    businessProblemEn: 'Operating utilities, SEZ customs corridors, 5MW solar power, and cold-plasma wastewater reuse across 3,000 hectares in Saveh creates complex tenant SLA and resource-balancing challenges.',
    whyAiFa: 'پیش‌بینی بار مصرف آب و برق صنایع مستقر، پایش هوشمند کیفیت پساب بازچرخانی‌شده و پاسخگویی مستند به استعلام‌های سرمایه‌گذاران منطقه ویژه نیازمند دستیارهای دانش‌پایه و مدل پیش‌بینی است.',
    whyAiEn: 'Forecasting industrial tenant utility load, auditing treated effluent reuse, and handling SEZ investor compliance require grounded AI assistants and predictive telemetry.',
    successCriteriaFa: [
      'کاهش ۵۰ درصدی زمان پاسخگویی به استعلام‌های حقوقی و فنی سرمایه‌گذاران منطقه ویژه (شبیه‌سازی‌شده)',
      'افزایش سهم بازچرخانی آب صنعتی از تصفیه‌خانه پلاسمای سرد در واحدهای کاوه',
      'پایش ۲۴ ساعته توازن بار خورشیدی و شبکه توزیع شهر صنعتی'
    ],
    successCriteriaEn: [
      '50% faster SEZ investor compliance & technical inquiry turnaround (simulated)',
      'Higher industrial water reuse ratio from the cold-plasma effluent facility',
      '24/7 balancing across 5MW solar generation and Kaveh utility distribution'
    ],
    costBenefitSummaryFa: 'تبدیل شهر صنعتی کاوه به الگوی هوشمند زیرساخت سبز و بهره‌برداری پایدار در هلدینگ پایا سامان پارس.',
    costBenefitSummaryEn: 'Positions Kaveh Industrial City as Paya Saman Pars’s flagship smart green industrial ecosystem.',
    roiEstimateFa: 'بهبود بهره‌وری منابع آب/برق و تسریع جذب سرمایه‌گذار در منطقه ویژه اقتصادی (شبیه‌سازی آموزشی).',
    roiEstimateEn: 'Higher utility efficiency and faster SEZ investor onboarding (simulated).'
  }
};

export function getDisciplineMetadata(disciplineId: DisciplineId): DisciplineMetadata {
  return DISCIPLINE_REGISTRY[disciplineId] || DISCIPLINE_REGISTRY.civil_tbm_tunnel;
}

export function getDisciplineExampleContent(
  disciplineId: DisciplineId
): DisciplineExampleContent {
  return (
    DISCIPLINE_EXAMPLES_REGISTRY[disciplineId] ||
    DISCIPLINE_EXAMPLES_REGISTRY.civil_tbm_tunnel
  );
}

export function getDisciplinesByTrack(trackId: IndustryTrackId): DisciplineMetadata[] {
  return Object.values(DISCIPLINE_REGISTRY).filter((d) => d.trackId === trackId);
}

export interface DisciplinePromptPair {
  weakPromptFa: string;
  weakPromptEn: string;
  weakCritiqueFa: string;
  weakCritiqueEn: string;
  engineeredPromptFa: string;
  engineeredPromptEn: string;
  engineeredBreakdownFa: { role: string; context: string; task: string; output: string };
  engineeredBreakdownEn: { role: string; context: string; task: string; output: string };
}

const PROMPT_ROLE_HINTS: Record<
  EngineeringRoleId,
  { fa: string; en: string; focusFa: string; focusEn: string; everydayFa: string }
> = {
  director: {
    fa: 'مدیرعامل / مدیر ارشد تصمیم‌گیر',
    en: 'Executive Director / C-Suite',
    focusFa: 'تصمیم‌گیری کلان، ریسک مالی، جریان نقدینگی و اولویت‌بندی سبد پروژه‌ها',
    focusEn: 'executive trade-offs, cashflow risk, and portfolio prioritization',
    everydayFa: 'تصمیم‌گیر اصلی و مدیر بودجه و اولویت‌های خانواده'
  },
  lead_superintendent: {
    fa: 'مدیر واحد / سرپرست ارشد هماهنگ‌کننده',
    en: 'Unit Manager / Lead Superintendent',
    focusFa: 'رفع گلوگاه‌های بین‌واحدی، کنترل تحویل‌شدنی‌ها و هم‌ترازی برنامه هفتگی',
    focusEn: 'cross-team bottleneck removal, milestone compliance, and weekly alignment',
    everydayFa: 'هماهنگ‌کننده برنامه هفتگی، خریدها و کارهای مشترک خانواده'
  },
  technical_engineer: {
    fa: 'کارشناس ارشد فنی / تحلیلگر داده و قرارداد',
    en: 'Senior Technical Analyst / Specialist',
    focusFa: 'تحلیل دقیق اعداد، انحرافات استانداردها، کنترل مستندات و طراحی ساختاریافته',
    focusEn: 'root-cause metrics, code/standard validation, and technical accuracy',
    everydayFa: 'برنامه‌ریز دقیق جدول هزینه‌ها، چک‌لیست‌ها و مقایسه فنی گزینه‌ها'
  },
  site_operator: {
    fa: 'مجری میدانی / اپراتور خط اول',
    en: 'Field Executor / Frontline Operator',
    focusFa: 'چک‌لیست عملی فوری، پیشگیری از خطای روزمره و دستور کار شفاف گام‌به‌گام',
    focusEn: 'immediate actionable checklist, field error prevention, and shift clarity',
    everydayFa: 'مجری اقدام روزانه با چک‌لیست ساده، کوتاه و بی‌درنگ'
  }
};

export function getDisciplinePromptShowcase(
  disciplineId: DisciplineId,
  roleId?: EngineeringRoleId
): DisciplinePromptPair {
  const meta = getDisciplineMetadata(disciplineId);
  const content = getDisciplineExampleContent(disciplineId);
  const roleHint = roleId ? PROMPT_ROLE_HINTS[roleId] : undefined;

  // 0. PAYA SAMAN PARS HOLDING TRACK
  if (meta.trackId === 'PAYA_SAMAN_PARS') {
    const roleLabelFa = roleHint ? roleHint.fa : 'متخصص و مدیر ارشد';
    const roleLabelEn = roleHint ? roleHint.en : 'Senior Specialist';
    const roleFocusFa = roleHint ? ` با تمرکز ویژه بر ${roleHint.focusFa}` : '';
    const roleFocusEn = roleHint ? ` prioritizing ${roleHint.focusEn}` : '';

    return {
      weakPromptFa: `«یک گزارش درباره وضعیت ${meta.titleFa} در هلدینگ پایا سامان پارس بنویس.»`,
      weakPromptEn: `"Write a status update about ${meta.titleEn} at Paya Saman Pars Holding."`,
      weakCritiqueFa: `ایراد پرامپت: فاقد جایگاه سازمانی (${roleLabelFa}) در دو بال هلدینگ، بدون اشاره به شرکت‌های تابعه، مدل قراردادی (EPC/EPC+F/BOT/BLT) و شاخص‌های مشخص (${meta.performanceMetricsFa[0]}). خروجی کلی و غیرقابل استناد است.`,
      weakCritiqueEn: `Flaw: Lacks holding persona (${roleLabelEn}), subsidiary scope, contract model (EPC+F/BOT/BLT), and measurable KPIs (${meta.performanceMetricsEn[0]}). Unusable for decisions.`,
      engineeredPromptFa: `تو ${roleLabelFa} در حوزه ${meta.titleFa} در هلدینگ پایا سامان پارس (${meta.groupFa || 'دو بال اجرایی'}) بر مبنای ${meta.governingStandardsFa[0]} هستی [Role].
زمینه مسئله و چالش اجرایی در کارگاه یا ستاد هلدینگ: ${content.businessProblemFa} [Context].
شاخص‌های پایش و کنترل در اختیار تو شامل [${meta.performanceMetricsFa.join(' | ')}] است (با تفکیک فکت ثبت‌شده از اعداد نیازمند تکمیل).
وظیفه تو این است که گلوگاه‌های اجرایی، مالی یا قراردادی را${roleFocusFa} تحلیل کرده، هم‌افزایی شرکت‌های تابعه مرتبط را مشخص کنی و برنامه اقدام فوری تدوین نمایی [Task].
خروجی باید در قالب یک جدول مدیریتی ۴ ستونه با عناوین [محور / پروژه یا شرکت تابعه | ریسک یا گلوگاه کلیدی | اثر بر دو بال و مدل قراردادی | اقدام اصلاحی با مسئول و زمان] بدون مقدمه‌چینی اضافی ارائه شود [Output].`,
      engineeredPromptEn: `You are a ${roleLabelEn} in ${meta.titleEn} at Paya Saman Pars Holding (${meta.groupEn || 'Dual-Wing Operations'}) adhering to ${meta.governingStandardsEn[0]} [Role].
Operational & Holding Context: ${content.businessProblemEn} [Context].
Available control indicators include: [${meta.performanceMetricsEn.join(' | ')}] (strictly distinguishing verified facts from unpopulated portal fields).
Your task is to diagnose execution/contractual bottlenecks${roleFocusEn}, identify cross-subsidiary synergies, and prescribe concrete immediate actions [Task].
Output format must be a crisp 4-column executive Markdown table: [Project / Subsidiary | Key Bottleneck | Contract & Wing Impact | Action Owner & Timeline] with zero preamble [Output].`,
      engineeredBreakdownFa: {
        role: `${roleLabelFa} ${meta.shortTitleFa} · هلدینگ پایا سامان پارس`,
        context: content.businessProblemFa.slice(0, 100) + '...',
        task: `تحلیل گلوگاه‌های ${meta.performanceMetricsFa[0]}${roleFocusFa}`,
        output: `جدول ۴ ستونه: [پروژه/شرکت تابعه | ریسک کلیدی | اثر قراردادی | اقدام اصلاحی]`
      },
      engineeredBreakdownEn: {
        role: `${roleLabelEn} in ${meta.shortTitleEn} · Paya Saman Pars Holding`,
        context: content.businessProblemEn.slice(0, 100) + '...',
        task: `Diagnose ${meta.performanceMetricsEn[0]} bottlenecks across subsidiaries & contract models`,
        output: `4-column table: [Project / Subsidiary | Bottleneck | Contract Impact | Action Plan]`
      }
    };
  }

  // 1. GENERAL & EVERYDAY LIFESTYLE TRACK
  if (meta.trackId === 'GENERAL_EVERYDAY') {
    const generalRoleFaMap: Record<string, string> = {
      general_family_parenting: `مشاور و مربی هوشمند آموزش کودک و تعامل والدین بر مبنای ${meta.governingStandardsFa[0]}`,
      general_household_finance: `مشاور ارشد اقتصاد خانوار و مدیریت خرید هوشمند بر مبنای ${meta.governingStandardsFa[0]}`,
      general_travel_lifestyle: `برنامه‌ریز حرفه‌ای سفر و اوقات فراغت خانوادگی بر مبنای ${meta.governingStandardsFa[0]}`,
      general_viral_content: `سناریونویس خلاق و ایده‌پرداز محتوای وایرال شبکه‌های اجتماعی بر مبنای ${meta.governingStandardsFa[0]}`,
      general_ecommerce_retail: `کارشناس هوشمند خرید آنلاین و شکار تخفیف‌های واقعی بر مبنای ${meta.governingStandardsFa[0]}`,
      general_health_nutrition: `مربی سلامت، تغذیه و تناسب اندام خانوادگی بر مبنای ${meta.governingStandardsFa[0]}`,
      general_personal_productivity: `مربی بهره‌وری فردی، مدیریت زمان و غلبه بر تنبلی بر مبنای ${meta.governingStandardsFa[0]}`,
      general_customer_care: `مشاور آداب معاشرت، حل تعارض و ارتباط محترمانه بر مبنای ${meta.governingStandardsFa[0]}`
    };

    const generalRoleEnMap: Record<string, string> = {
      general_family_parenting: `Smart Parenting & Child Engagement Coach adhering to ${meta.governingStandardsEn[0]}`,
      general_household_finance: `Household Economics & Grocery Optimization Advisor adhering to ${meta.governingStandardsEn[0]}`,
      general_travel_lifestyle: `Family Vacation Planner & Travel Curator adhering to ${meta.governingStandardsEn[0]}`,
      general_viral_content: `Creative Viral Social Media Scriptwriter adhering to ${meta.governingStandardsEn[0]}`,
      general_ecommerce_retail: `Smart Online Shopping & Deals Specialist adhering to ${meta.governingStandardsEn[0]}`,
      general_health_nutrition: `Family Health, Nutrition & Vitality Coach adhering to ${meta.governingStandardsEn[0]}`,
      general_personal_productivity: `Personal Productivity & Time-Boxing Mentor adhering to ${meta.governingStandardsEn[0]}`,
      general_customer_care: `Social Etiquette & Diplomatic Conflict Negotiator adhering to ${meta.governingStandardsEn[0]}`
    };

    const roleFa = generalRoleFaMap[disciplineId] || `مشاور و راهنمای هوشمند در زمینه ${meta.titleFa}`;
    const roleEn = generalRoleEnMap[disciplineId] || `Smart Lifestyle Advisor in ${meta.titleEn}`;
    const everydayAngleFa = roleHint ? ` (مخاطب و سطح: ${roleHint.everydayFa})` : '';

    return {
      weakPromptFa: `«یک متن درباره ${meta.titleFa} برای من بنویس و چند توصیه کلی بده.»`,
      weakPromptEn: `"Write some text and generic tips about ${meta.titleEn}."`,
      weakCritiqueFa: `ایراد پرامپت: فاقد نقش مشخص، فاقد شرایط عینی زندگی، بدون اشاره به شاخص‌های ملموس (${meta.performanceMetricsFa[0]}) و با خروجی مبهم و توصیه‌ای تکراری.`,
      weakCritiqueEn: `Flaw: Lacks persona, family/real-life context, specific metrics (${meta.performanceMetricsEn[0]}), and actionable constraints. Yields superficial advice.`,
      engineeredPromptFa: `تو ${roleFa} هستی [Role].
دغدغه و وضعیت فعلی در زندگی روزمره${everydayAngleFa}: ${content.businessProblemFa} [Context].
اطلاعات و شاخص‌های در دسترس خانواده بر اساس [${meta.performanceMetricsFa.join(' | ')}] است.
وظیفه تو این است که با زبانی صمیمی، ملموس و خودمانی، راهکارهای عملی و بی‌درنگ برای حل این دغدغه تدوین کنی [Task].
خروجی باید در قالب یک جدول کاربردی ۴ ستونه با عناوین [دغدغه اصلی | راهکار هوشمند روزمره | صرفه‌جویی زمان / هزینه | اقدام عملی مشخص برای امروز] بدون مقدمه‌چینی اضافی ارائه شود [Output].`,
      engineeredPromptEn: `You are a ${roleEn} [Role].
Real-world household context: ${content.businessProblemEn} [Context].
Available lifestyle indicators include: [${meta.performanceMetricsEn.join(' | ')}].
Your task is to craft practical, empathetic, and actionable everyday solutions [Task].
Output format must be a structured 4-column Markdown table: [Core Concern | Smart Lifestyle Solution | Time / Cost Saved | Immediate Today Action] with zero preamble [Output].`,
      engineeredBreakdownFa: {
        role: `${roleFa}${everydayAngleFa}`,
        context: content.businessProblemFa.slice(0, 100) + '...',
        task: `ارائه راهکارهای ملموس حل دغدغه بر پایه ${meta.performanceMetricsFa[0]}`,
        output: `جدول ۴ ستونه: [دغدغه اصلی | راهکار هوشمند | صرفه‌جویی | اقدام عملی]`
      },
      engineeredBreakdownEn: {
        role: roleEn,
        context: content.businessProblemEn.slice(0, 100) + '...',
        task: `Formulate actionable solutions addressing ${meta.performanceMetricsEn[0]}`,
        output: `4-column table: [Core Concern | Smart Solution | Savings | Action]`
      }
    };
  }

  // 2. OIL, GAS & PETROCHEMICAL EPCC TRACK
  if (meta.trackId === 'ENERGY_PETRO') {
    const roleLabelFa = roleHint ? roleHint.fa : 'مهندس ارشد فرآیند و هماهنگ‌کننده تخصصی';
    const roleLabelEn = roleHint ? roleHint.en : 'Lead Process Engineer';
    const roleFocusFa = roleHint ? ` با اولویت ${roleHint.focusFa}` : '';

    return {
      weakPromptFa: `«وضعیت واحد ${meta.titleFa} را تحلیل کن و یک گزارش کلی بده.»`,
      weakPromptEn: `"Analyze unit status in ${meta.titleEn} and give a generic summary."`,
      weakCritiqueFa: `ایراد پرامپت: فاقد نقش تخصصی (${roleLabelFa})، بدون تلمتری DCS و بدون استانداردهای مرجع فرآیندی (${meta.governingStandardsFa[0]}). خروجی فاقد ارزش عملیاتی است.`,
      weakCritiqueEn: `Flaw: Lacks plant persona (${roleLabelEn}), DCS historian telemetry, reference codes (${meta.governingStandardsEn[0]}), and safety boundaries. Useless for CCR operators.`,
      engineeredPromptFa: `تو ${roleLabelFa} در واحد ${meta.titleFa} بر مبنای استاندارد ${meta.governingStandardsFa[0]} هستی [Role].
در حال حاضر با چالش عملیاتی و ریسک ایمنی فرآیندی در پلنت روبرو هستیم: ${content.businessProblemFa} [Context].
داده‌های بلادرنگ تلمتری سیستم DCS و سنسورهای صنعتی بر اساس شاخص‌های [${meta.performanceMetricsFa.join(' | ')}] در اختیار توست.
وظیفه تو این است که${roleFocusFa} ریشه افت راندمان یا ریسک شات‌دان را تحلیل کرده، انطباق با حدود ایمنی را ارزیابی و سناریوی بهینه را پیشنهاد دهی [Task].
خروجی باید در یک ماتریس ایمنی فرآیندی ۴ ستونه با عناوین [تجهیز / تگ فرآیندی | حد مجاز عملیاتی (SOP/MAWP) | انحراف سنسوری DCS | دستور کار فوری اتاق کنترل و بهره‌برداری] بدون زیاده‌گویی استخراج شود [Output].`,
      engineeredPromptEn: `You are a ${roleLabelEn} in ${meta.titleEn} adhering to ${meta.governingStandardsEn[0]} [Role].
Plant Operational Challenge: ${content.businessProblemEn} [Context].
Input DCS telemetry encompasses continuous metrics: [${meta.performanceMetricsEn.join(' | ')}].
Your task is to analyze hydraulic/thermal root anomalies, evaluate safety limits, and formulate operational mitigation protocols [Task].
Output format must be a structured 4-column Process Safety Matrix: [Critical Tag / Equipment | Operating Limit (SOP/MAWP) | Observed DCS Deviation | CCR Action Directive] with zero preamble [Output].`,
      engineeredBreakdownFa: {
        role: `${roleLabelFa} در ${meta.shortTitleFa} (${meta.governingStandardsFa[0]})`,
        context: content.businessProblemFa.slice(0, 100) + '...',
        task: `تحلیل ریشه انحرافات DCS در ${meta.performanceMetricsFa[0]}${roleFocusFa}`,
        output: `ماتریس ۴ ستونه: [تگ فرآیندی | حد مجاز عملیاتی | انحراف DCS | اقدام اتاق کنترل]`
      },
      engineeredBreakdownEn: {
        role: `${roleLabelEn} in ${meta.shortTitleEn} (${meta.governingStandardsEn[0]})`,
        context: content.businessProblemEn.slice(0, 100) + '...',
        task: `Analyze root DCS deviations in ${meta.performanceMetricsEn[0]} and prescribe CCR actions`,
        output: `4-column matrix: [Process Tag | Operating Limit | DCS Deviation | CCR Directive]`
      }
    };
  }

  // 3. CIVIL & INFRASTRUCTURE TRACK (Default)
  const roleLabelFa = roleHint ? roleHint.fa : 'مهندس ارشد و هماهنگ‌کننده تخصصی';
  const roleLabelEn = roleHint ? roleHint.en : 'Lead Specialist';
  const roleFocusFa = roleHint ? ` با تمرکز ویژه بر ${roleHint.focusFa}` : '';

  return {
    weakPromptFa: `«یک گزارش درباره وضعیت ${meta.titleFa} برای من بنویس.»`,
    weakPromptEn: `"Write a report and analysis about ${meta.titleEn}."`,
    weakCritiqueFa: `ایراد پرامپت: فاقد جایگاه (${roleLabelFa})، فاقد داده‌های میدانی و استانداردهای مرجع (${meta.governingStandardsFa[0]}) و بدون خروجی ساختاریافته. نتیجه متنی کلی و غیرقابل استناد خواهد بود.`,
    weakCritiqueEn: `Flaw: Lacks specialist persona (${roleLabelEn}), project metrics (${meta.performanceMetricsEn[0]}), reference standards, and contractual constraints. Yields generic textbook fluff.`,
    engineeredPromptFa: `تو ${roleLabelFa} در واحد ${meta.titleFa} بر مبنای استاندارد ${meta.governingStandardsFa[0]} هستی [Role].
در حال حاضر با چالش اجرایی و قراردادی زیر در پروژه روبرو هستیم: ${content.businessProblemFa} [Context].
داده‌های میدانی و پارامترهای کنترل بر اساس شاخص‌های [${meta.performanceMetricsFa.join(' | ')}] در اختیار توست.
وظیفه تو این است که${roleFocusFa} ریشه انحرافات را تحلیل کرده، ریسک‌های فنی و مالی را پیشگیری کنی و دستور کار مشخصی ارائه دهی [Task].
خروجی باید در یک جدول ۴ ستونه با عناوین [عامل بحرانی | حد مجاز استاندارد | انحراف اندازه‌گیری‌شده | اقدام اصلاحی با مسئول و زمان] بدون مقدمه و حاشیه استخراج شود [Output].`,
    engineeredPromptEn: `You are a ${roleLabelEn} in ${meta.titleEn} adhering to ${meta.governingStandardsEn[0]} [Role].
Operational Context: ${content.businessProblemEn} [Context].
Input telemetry encompasses key metrics: [${meta.performanceMetricsEn.join(' | ')}].
Your task is to analyze root causes and formulate risk mitigation protocols [Task].
Output format must be a structured 4-column Markdown table: [Critical Anomaly | Engineering Limit | Current Deviation | Action Plan] with zero preamble [Output].`,
    engineeredBreakdownFa: {
      role: `${roleLabelFa} در ${meta.shortTitleFa} (${meta.governingStandardsFa[0]})`,
      context: content.businessProblemFa.slice(0, 100) + '...',
      task: `واکاوی ریشه انحرافات ${meta.performanceMetricsFa[0]}${roleFocusFa}`,
      output: `جدول ۴ ستونه: [عامل بحرانی | حد استاندارد | انحراف | اقدام اصلاحی]`
    },
    engineeredBreakdownEn: {
      role: `${roleLabelEn} in ${meta.shortTitleEn} (${meta.governingStandardsEn[0]})`,
      context: content.businessProblemEn.slice(0, 100) + '...',
      task: `Analyze root anomalies in ${meta.performanceMetricsEn[0]} and prescribe action plans`,
      output: `4-column Markdown table: [Anomaly | Standard Limit | Deviation | Action Plan]`
    }
  };
}

