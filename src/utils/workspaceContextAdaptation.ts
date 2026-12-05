import {
  DisciplineId,
  EngineeringRoleId,
  INDUSTRY_TRACKS,
  IndustryTrackId
} from '../types/industryTrack';
import {
  getDisciplineExampleContent,
  getDisciplineMetadata
} from '../data/disciplineExamplesRegistry';
import {
  getRoleChallengeProfile,
  getRoleDisplayMeta
} from './disciplineAdaptation';

export interface DisciplineWorkspaceProfile {
  orgUnitFa: string;
  hubTitleFa: string;
  unitPluralFa: string;
  sourceANameFa: string;
  sourceBNameFa: string;
  sourceASlug: string;
  sourceBSlug: string;
  rootFolderName: string;
  sampleFolderA: string;
  sampleFolderB: string;
  filePrefix: string;
  docTypeCode: string;
  emailDomain: string;
  emailSubjectKeywordsFa: [string, string];
  tabName: string;
  sheetDocName: string;
  menuNameFa: string;
  formTitleFa: string;
  formFieldsFa: [string, string, string, string];
  badExcelHeaderFa: string;
  badSectionLabelFa: string;
  badActivity1Fa: string;
  badActivity2Fa: string;
  csvHeaders: [string, string, string, string, string, string, string];
  csvRows: Array<[string, string, string, string, string, string, string]>;
  evmPackages: Array<{ nameFa: string; bac: number; planPct: number; actualPct: number; ac: number }>;
  repoSlug: string;
}

const DEFAULT_SUBFOLDERS_ENGINEERING: Array<{ code: string; descFa: string }> = [
  { code: '01_Contracts_Specs', descFa: 'اسناد قرارداد، مشخصات فنی و آیین‌نامه‌های مبنا' },
  { code: '02_Monthly_Reports', descFa: 'گزارش‌های دوره‌ای، شیت‌های تمیز و صورت‌وضعیت‌ها' },
  { code: '03_Audits_QA', descFa: 'ممیزی کنترل پروژه، پانچ‌لیست‌ها و بازرسی کیفیت' }
];

const DEFAULT_SUBFOLDERS_EVERYDAY: Array<{ code: string; descFa: string }> = [
  { code: '01_Docs_Receipts', descFa: 'فاکتورها، قراردادها، قبض‌ها و مدارک مرجع خانواده' },
  { code: '02_Monthly_Trackers', descFa: 'شیت‌های هفتگی و ماهانه بودجه، برنامه یا چک‌لیست' },
  { code: '03_Reviews_Plans', descFa: 'جمع‌بندی‌های ماهانه، برنامه‌های سفر و مرور اهداف' }
];

const DISCIPLINE_WORKSPACE_PROFILES: Record<DisciplineId, DisciplineWorkspaceProfile> = {
  // ---------------- CIVIL_INFRA ----------------
  civil_tbm_tunnel: {
    orgUnitFa: 'پروژه احداث خط مترو و حفاری مکانیزه TBM',
    hubTitleFa: 'سامانه پایش پیشرفت و ایمنی حفاری مکانیزه (TBM)',
    unitPluralFa: 'شیفت‌ها و جبهه‌های حفاری TBM',
    sourceANameFa: 'دستگاه TBM-01 (قطعه شمالی)',
    sourceBNameFa: 'دستگاه TBM-02 (ایستگاه مرکزی)',
    sourceASlug: 'SHEET_ID_TBM_01',
    sourceBSlug: 'SHEET_ID_TBM_02',
    rootFolderName: '00_Metro_TBM_Shared_Drive',
    sampleFolderA: '01_TBM_Drive_North',
    sampleFolderB: '02_TBM_Drive_Central',
    filePrefix: 'TBM01',
    docTypeCode: 'ShiftTelemetry',
    emailDomain: 'metro-tbm.ir',
    emailSubjectKeywordsFa: ['گزارش TBM', 'هشدار نشست'],
    tabName: 'Reports',
    sheetDocName: 'MetroTBM_Monitor',
    menuNameFa: 'سامانه کنترل TBM',
    formTitleFa: 'فرم ثبت گزارش شیفت و هشدار نشست TBM',
    formFieldsFa: ['کد دستگاه / شفت', 'متراژ پیشروی و سگمنت', 'حداکثر نشست سطحی (mm)', 'شرح مانع یا تعمیر کاترهد'],
    badExcelHeaderFa: 'گزارش هفتگی کارگاه حفاری خط ۲ مترو',
    badSectionLabelFa: 'ایستگاه A (Merge)',
    badActivity1Fa: 'حفاری مکانیزه TBM',
    badActivity2Fa: 'سگمنت‌گذاری و تزریق دوغاب',
    csvHeaders: ['Record_ID', 'Date', 'Workfront', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['TBM-101', '2026-11-10', 'North_Drive_01', 'Segment_Ring_Erection', '85', '74', 'Grout pump pressure drop'],
      ['TBM-102', '2026-11-11', 'Central_Shaft', 'Face_Pressure_Balance', '90', '91', 'Normal advance rate'],
      ['TBM-103', '2026-11-12', 'South_Drive_02', 'Cutterhead_Inspection', '70', '56', 'Boulders & disc wear'],
      ['TBM-104', '2026-11-13', 'Yard_Precast', 'C50_Ring_Curing', '80', '80', 'Approved by QC']
    ],
    evmPackages: [
      { nameFa: 'تجهیز شفت و مونتاژ TBM', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'حفاری مکانیزه قطعه ۱', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'نصب رینگ سگمنتی C50', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'تزریق دوغاب و ابزاردقیق', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'لاینینگ و تحویل شفت خروج', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'metro-tbm-ai-hub'
  },
  civil_stations_natm: {
    orgUnitFa: 'جبهه ساخت ایستگاه‌های زیرزمینی و گودبرداری عمیق',
    hubTitleFa: 'سامانه پایش سازه نگهبان و اجرای ایستگاه زیرزمینی',
    unitPluralFa: 'ایستگاه‌ها و جبهه‌های گود عمیق',
    sourceANameFa: 'ایستگاه زیرزمینی ۱۲ (دیوار دیافراگمی)',
    sourceBNameFa: 'ایستگاه تقاطعی ۱۴ (مغار NATM)',
    sourceASlug: 'SHEET_ID_STN_12',
    sourceBSlug: 'SHEET_ID_STN_14',
    rootFolderName: '00_Stations_NATM_Shared_Drive',
    sampleFolderA: '01_Station_12_Shoring',
    sampleFolderB: '02_Station_14_NATM',
    filePrefix: 'STN12',
    docTypeCode: 'ShoringLog',
    emailDomain: 'metro-stations.ir',
    emailSubjectKeywordsFa: ['گزارش گودبرداری', 'هشدار انحراف دیواره'],
    tabName: 'Reports',
    sheetDocName: 'StationsShoring_Monitor',
    menuNameFa: 'سامانه پایش ایستگاه‌ها',
    formTitleFa: 'فرم ثبت تغییرشکل دیواره گود و پیشرفت بتن ایستگاه',
    formFieldsFa: ['نام ایستگاه / محور', 'حجم خاکبرداری / بتن‌ریزی', 'جابجایی انکلینومتر (mm)', 'وضعیت استرات و ایمنی گود'],
    badExcelHeaderFa: 'گزارش پیشرفت سازه نگهبان ایستگاه ۱۲',
    badSectionLabelFa: 'جبهه شرقی (Merge)',
    badActivity1Fa: 'اجرای شمع بتنی و دیوار دیافراگمی',
    badActivity2Fa: 'نصب استرات فلزی تراز ۲',
    csvHeaders: ['Record_ID', 'Date', 'Station', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['STN-201', '2026-11-10', 'Station_12', 'Diaphragm_Wall_Panels', '88', '76', 'Utility water main clash'],
      ['STN-202', '2026-11-11', 'Station_12', 'Strut_Level2_Welding', '75', '75', 'Approved NDT check'],
      ['STN-203', '2026-11-12', 'Station_14', 'NATM_Shotcrete_Arch', '62', '49', 'Accelerator dosing delay'],
      ['STN-204', '2026-11-13', 'Station_14', 'Base_Slab_Rebar', '40', '41', 'On schedule']
    ],
    evmPackages: [
      { nameFa: 'شمع‌کوبی و دیوار دیافراگمی', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'خاکبرداری و استرات‌گذاری', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'سازه بتنی دال سقف و تیکتینگ', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'مغار NATM و شاتکریت', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'آب‌بندی و عایق ایستگاه', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'stations-natm-ai-hub'
  },
  civil_precast_segment: {
    orgUnitFa: 'کارخانه تولید سگمنت بتنی و قطعات پیش‌ساخته',
    hubTitleFa: 'سامانه کنترل تولید رینگ سگمنتی و کیفیت بتن C50',
    unitPluralFa: 'خطوط کاروسل و دپوی سگمنت',
    sourceANameFa: 'خط کاروسل شماره ۱',
    sourceBNameFa: 'واحد کنترل کیفیت بتن و دپو',
    sourceASlug: 'SHEET_ID_CAROUSEL_1',
    sourceBSlug: 'SHEET_ID_SEGMENT_QC',
    rootFolderName: '00_Precast_Plant_Shared_Drive',
    sampleFolderA: '01_Carousel_Line_01',
    sampleFolderB: '02_QC_Lab_C50',
    filePrefix: 'SEG01',
    docTypeCode: 'ProductionLog',
    emailDomain: 'precast-plant.ir',
    emailSubjectKeywordsFa: ['آمار تولید سگمنت', 'عدم انطباق بتن'],
    tabName: 'Reports',
    sheetDocName: 'PrecastSegments_Monitor',
    menuNameFa: 'سامانه کارخانه سگمنت',
    formTitleFa: 'فرم ثبت تولید روزانه رینگ و تست مقاومت سگمنت',
    formFieldsFa: ['کد خط / قالب', 'تعداد رینگ تولیدی', 'مقاومت ۲۸ روزه (MPa)', 'گزارش عیوب سطحی یا گسکت'],
    badExcelHeaderFa: 'آمار تولید روزانه سگمنت پیش‌ساخته',
    badSectionLabelFa: 'خط کاروسل ۱ (Merge)',
    badActivity1Fa: 'قالب‌بندی و مونتاژ آرماتور',
    badActivity2Fa: 'عمل‌آوری بخار و نصب گسکت',
    csvHeaders: ['Record_ID', 'Date', 'Line_Zone', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['SEG-301', '2026-11-10', 'Carousel_1', 'Rebar_Cage_Assembly', '90', '82', 'Spacer shortage in shift B'],
      ['SEG-302', '2026-11-11', 'Carousel_1', 'Steam_Curing_Cycle', '85', '86', 'Temperature curve verified'],
      ['SEG-303', '2026-11-12', 'Yard_A', 'EPDM_Gasket_Gluing', '70', '55', 'Adhesive humidity alert'],
      ['SEG-304', '2026-11-13', 'Lab_QC', '28Day_Cube_Test_C50', '95', '96', '54.2 MPa passed']
    ],
    evmPackages: [
      { nameFa: 'کالیبراسیون قالب‌های دقیق', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'تولید رینگ‌های تیپ A و B', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'نصب گسکت EPDM و کنترل کیفیت', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'عمل‌آوری و تست مقاومت C50', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'لجستیک حمل به شفت مترو', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'precast-segment-ai-hub'
  },
  civil_track_systems: {
    orgUnitFa: 'واحد روسازی ریلی، ریل سوم و سیستم‌های علائم (CBTC)',
    hubTitleFa: 'سامانه پایش پیشرفت تراک‌ورک و تست سیستم‌های ریلی',
    unitPluralFa: 'قطعات خط بتنی و لوپ‌های سیگنالینگ',
    sourceANameFa: 'جبهه روسازی Slab Track',
    sourceBNameFa: 'واحد برق کششی و سیگنالینگ',
    sourceASlug: 'SHEET_ID_TRACK_SLAB',
    sourceBSlug: 'SHEET_ID_SIGNALING',
    rootFolderName: '00_Rail_Systems_Shared_Drive',
    sampleFolderA: '01_Slab_Track_SecA',
    sampleFolderB: '02_Traction_CBTC',
    filePrefix: 'TRK01',
    docTypeCode: 'TrackProgress',
    emailDomain: 'rail-systems.ir',
    emailSubjectKeywordsFa: ['گزارش ریل‌گذاری', 'تست اینترلاکینگ'],
    tabName: 'Reports',
    sheetDocName: 'TrackSystems_Monitor',
    menuNameFa: 'سامانه روسازی و علائم',
    formTitleFa: 'فرم گزارش جوشکاری ریل و تست‌های سیگنالینگ',
    formFieldsFa: ['بلاک / کیلومتراژ خط', 'متراژ ریل بتنی / جوش CWR', 'انحراف خط هادی (mm)', 'نتیجه تست اینترلاکینگ'],
    badExcelHeaderFa: 'گزارش پیشرفت روسازی ریلی و ریل سوم',
    badSectionLabelFa: 'قطعه تونل ۳ (Merge)',
    badActivity1Fa: 'تنظیم تراورس و بتن‌ریزی Slab',
    badActivity2Fa: 'جوشکاری فلش‌بات و ریل سوم',
    csvHeaders: ['Record_ID', 'Date', 'Block_Zone', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['TRK-401', '2026-11-10', 'Block_3A', 'Concrete_Slab_Track', '80', '68', 'Concrete pump access lag'],
      ['TRK-402', '2026-11-11', 'Block_3B', 'Flash_Butt_Welding', '75', '76', 'Ultrasonic weld test passed'],
      ['TRK-403', '2026-11-12', 'Substation_2', 'Third_Rail_Brackets', '60', '44', 'Insulator delivery delay'],
      ['TRK-404', '2026-11-13', 'OCC_Room', 'CBTC_Interlocking_Test', '50', '50', '12 loops verified']
    ],
    evmPackages: [
      { nameFa: 'نقشه‌برداری و پروفیل طولی خط', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'بتن‌ریزی دال خط (Slab Track)', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'جوشکاری CWR و نصب ریل سوم', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'کابل‌کشی و سیگنالینگ CBTC', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'تست گرم ناوگان و اینترلاکینگ', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'rail-systems-ai-hub'
  },
  civil_highways_bridges: {
    orgUnitFa: 'پروژه احداث آزادراه، روسازی آسفالتی و پل‌های طره‌ای',
    hubTitleFa: 'سامانه پایش عملیات خاکی، آسفالت و عرشه پل‌های بزرگ',
    unitPluralFa: 'قطعات آزادراه و جبهه‌های پل‌سازی',
    sourceANameFa: 'قطعه ۱ آزادراه (روسازی و آسفالت)',
    sourceBNameFa: 'پل دره‌ای طره‌ای شماره ۳',
    sourceASlug: 'SHEET_ID_HWY_PAVE',
    sourceBSlug: 'SHEET_ID_BRIDGE_03',
    rootFolderName: '00_Highway_Bridge_Shared_Drive',
    sampleFolderA: '01_Highway_Paving_Sec1',
    sampleFolderB: '02_Cantilever_Bridge_03',
    filePrefix: 'HWY01',
    docTypeCode: 'RoadReport',
    emailDomain: 'highway-epc.ir',
    emailSubjectKeywordsFa: ['گزارش آسفالت و پل', 'تاخیر جبهه'],
    tabName: 'Reports',
    sheetDocName: 'HighwaysBridges_Monitor',
    menuNameFa: 'سامانه راه و پل',
    formTitleFa: 'فرم گزارش روزانه پخش آسفالت و عرشه پل',
    formFieldsFa: ['کیلومتراژ / شماره پایه پل', 'تناژ آسفالت یا سگمنت عرشه', 'شاخص ناهمواری (IRI) / تراکم', 'موانع تملک یا آب‌وهوا'],
    badExcelHeaderFa: 'گزارش ماهانه عملیات آزادراه و پل',
    badSectionLabelFa: 'کیلومتر ۱۲ تا ۱۸ (Merge)',
    badActivity1Fa: 'پخش قیر و لایه بیندر آسفالت',
    badActivity2Fa: 'پیش‌تنیدگی سگمنت عرشه طره‌ای',
    csvHeaders: ['Record_ID', 'Date', 'Corridor_Zone', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['HWY-501', '2026-11-10', 'KM_12_18', 'Polymer_Asphalt_Top', '84', '73', 'Bitumen tanker delay'],
      ['HWY-502', '2026-11-11', 'Bridge_03', 'Pier_Formwork_Climb', '92', '92', 'Passed plumb survey'],
      ['HWY-503', '2026-11-12', 'Bridge_03', 'Post_Tension_Cables', '65', '50', 'Grouting machine fault'],
      ['HWY-504', '2026-11-13', 'KM_19_24', 'Subbase_Compaction', '78', '79', '98% Proctor achieved']
    ],
    evmPackages: [
      { nameFa: 'خاکبرداری سنگی و ساب‌بیس', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'پایه‌ها و عرشه پل طره‌ای', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'تولید و پخش آسفالت پلیمری', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'گاردریل، علائم و زهکشی', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'تست IRI و تحویل بهره‌برداری', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'highways-bridges-ai-hub'
  },
  civil_technical_claims: {
    orgUnitFa: 'واحد دفتر فنی، امور پیمان و مدیریت ادعاها (نشریه ۴۳۱۱)',
    hubTitleFa: 'سامانه پایش صورت‌وضعیت‌ها، تعدیل و لوایح تاخیرات ماده ۳۰',
    unitPluralFa: 'پرونده‌های صورت‌وضعیت و لوایح ادعا',
    sourceANameFa: 'دفتر فنی جبهه ابنیه و تونل',
    sourceBNameFa: 'امور قراردادها و لوایح تاخیرات',
    sourceASlug: 'SHEET_ID_QS_IPC',
    sourceBSlug: 'SHEET_ID_CLAIMS_30',
    rootFolderName: '00_Technical_Claims_Shared_Drive',
    sampleFolderA: '01_IPC_Statements',
    sampleFolderB: '02_Clause30_Claims',
    filePrefix: 'CLM01',
    docTypeCode: 'ContractLog',
    emailDomain: 'tech-office.ir',
    emailSubjectKeywordsFa: ['صورت‌وضعیت', 'اخطار ماده ۳۰'],
    tabName: 'Reports',
    sheetDocName: 'TechnicalClaims_Monitor',
    menuNameFa: 'سامانه دفتر فنی و پیمان',
    formTitleFa: 'فرم ثبت مغایرت متره، اخطار تاخیر و وضعیت صورت‌وضعیت',
    formFieldsFa: ['شماره پیمان / صورت‌وضعیت', 'مبلغ ادعا یا تعدیل', 'فرجه اخطار ۲۱ روزه (روز)', 'وضعیت تایید مشاور / کارفرما'],
    badExcelHeaderFa: 'جدول پیگیری صورت‌وضعیت و دعاوی پیمان',
    badSectionLabelFa: 'پیمان جبهه اصلی (Merge)',
    badActivity1Fa: 'رسیدگی صورت‌وضعیت دوره ۸',
    badActivity2Fa: 'لایحه تاخیرات معارضین تاسیسات',
    csvHeaders: ['Record_ID', 'Date', 'Dossier_Type', 'Clause_Ref', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['CLM-601', '2026-11-10', 'IPC_Cycle_08', 'Circular_4311_Art37', '100', '82', 'Missing rebar shop backup'],
      ['CLM-602', '2026-11-11', 'EOT_Claim_03', 'Circular_4311_Art30', '85', '60', 'Utility clash minutes pending'],
      ['CLM-603', '2026-11-12', 'Escalation_Q3', 'Circular_173073', '90', '91', 'Index batch verified'],
      ['CLM-604', '2026-11-13', 'Variation_Order_4', 'Circular_4311_Art29', '70', '55', 'Consultant unit rate review']
    ],
    evmPackages: [
      { nameFa: 'متره پایه و WBS قراردادی', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'تهیه و تایید صورت‌وضعیت‌ها', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'لوایح تاخیرات ماده ۳۰ (EOT)', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'تعدیل آحاد بها و تغییر مقادیر', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'مستندسازی تحویل موقت و قطعی', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'technical-claims-ai-hub'
  },
  civil_geotech_monitoring: {
    orgUnitFa: 'واحد ژئودزی، نقشه‌برداری زیرزمینی و مانیتورینگ نشست',
    hubTitleFa: 'سامانه پایش پین‌های نشست و انحراف‌سنجی ابزاردقیق',
    unitPluralFa: 'زنجیره‌های مانیتورینگ و شفت‌های ژئودزی',
    sourceANameFa: 'شبکه پین‌های نشست سطحی',
    sourceBNameFa: 'انکلینومترها و پیزومتر گود',
    sourceASlug: 'SHEET_ID_SETTLEMENT',
    sourceBSlug: 'SHEET_ID_INCLINOMETER',
    rootFolderName: '00_Geotech_Survey_Shared_Drive',
    sampleFolderA: '01_Surface_Settlement_Pins',
    sampleFolderB: '02_Borehole_Inclinometers',
    filePrefix: 'GEO01',
    docTypeCode: 'TelemetryLog',
    emailDomain: 'geotech-survey.ir',
    emailSubjectKeywordsFa: ['گزارش نشست', 'آستانه قرمز ابزاردقیق'],
    tabName: 'Reports',
    sheetDocName: 'GeotechTelemetry_Monitor',
    menuNameFa: 'سامانه ژئودزی و نشست',
    formTitleFa: 'فرم قرائت روزانه پین نشست و انکلینومتر',
    formFieldsFa: ['کد ایستگاه / پین ژئوتکنیک', 'قرائت نشست (mm)', 'حد مجاز مبحث ۷ (mm)', 'نیاز به تزریق جبرانی یا هشدار'],
    badExcelHeaderFa: 'جدول قرائت ابزاردقیق و نشست سطحی',
    badSectionLabelFa: 'زنجیره CH 1+200 (Merge)',
    badActivity1Fa: 'ترازیابی پین‌های ساختمان مجاور',
    badActivity2Fa: 'انتقال بنچ‌مارک ژیروسکوپی شفت',
    csvHeaders: ['Record_ID', 'Date', 'Sensor_Zone', 'Measurement_Type', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['GEO-701', '2026-11-10', 'CH_1200_Surface', 'Settlement_Pins', '95', '80', '14.2mm warning near gas main'],
      ['GEO-702', '2026-11-11', 'Shaft_B', 'Gyro_Plumbing', '100', '100', 'Closure error < 2mm'],
      ['GEO-703', '2026-11-12', 'Station_West', 'Inclinometer_BH04', '85', '68', 'Water table rise after rain'],
      ['GEO-704', '2026-11-13', 'CH_1450_Surface', 'Piezometer_P09', '90', '91', 'Normal pore pressure']
    ],
    evmPackages: [
      { nameFa: 'شبکه ژئودزی و انتقال بنچ‌مارک', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'نصب پین‌ها و انکلینومترها', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'هدایت لیزری محور TBM', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'پایش پیوسته GIS و مبحث ۷', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'گزارش نهایی پایداری سازه‌ها', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'geotech-monitoring-ai-hub'
  },
  civil_heavy_fleet: {
    orgUnitFa: 'مدیریت ناوگان ماشین‌آلات سنگین، بچینگ و لجستیک کارگاه',
    hubTitleFa: 'سامانه پایش آماده‌به‌کاری (Availability) ناوگان و بچینگ',
    unitPluralFa: 'ماشین‌آلات سنگین و ایستگاه‌های بچینگ',
    sourceANameFa: 'ناوگان جرثقیل و لوکوموتیو شفت',
    sourceBNameFa: 'بچینگ پلنت و تراک‌میکسرها',
    sourceASlug: 'SHEET_ID_CRANES_LOCO',
    sourceBSlug: 'SHEET_ID_BATCHING',
    rootFolderName: '00_Heavy_Fleet_Shared_Drive',
    sampleFolderA: '01_Cranes_And_Locos',
    sampleFolderB: '02_Batching_Plants',
    filePrefix: 'FLT01',
    docTypeCode: 'FleetPM',
    emailDomain: 'fleet-logistics.ir',
    emailSubjectKeywordsFa: ['گزارش ناوگان', 'توقف اضطراری تجهیز'],
    tabName: 'Reports',
    sheetDocName: 'HeavyFleet_Monitor',
    menuNameFa: 'سامانه ناوگان سنگین',
    formTitleFa: 'فرم ثبت خرابی، سرویس PM و مصرف سوخت ماشین‌آلات',
    formFieldsFa: ['کد تجهیز / پلاک کارگاهی', 'ساعات کارکرد مفید (Availability %)', 'نوع خرابی یا سرویس PM', 'قطعه یدکی مورد نیاز'],
    badExcelHeaderFa: 'گزارش آماده‌به‌کاری ناوگان و بچینگ کارگاه',
    badSectionLabelFa: 'پورتال شفت ۱ (Merge)',
    badActivity1Fa: 'سرویس دوره‌ای جرثقیل پورتال',
    badActivity2Fa: 'کالیبراسیون باسکول بچینگ ۲',
    csvHeaders: ['Record_ID', 'Date', 'Fleet_Group', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['FLT-801', '2026-11-10', 'Gantry_Crane_01', 'Hoist_Brake_PM', '92', '78', 'Hydraulic seal backorder'],
      ['FLT-802', '2026-11-11', 'Batching_Plant_2', 'Mixer_Blade_Check', '88', '89', 'Ready for concrete pour'],
      ['FLT-803', '2026-11-12', 'Tunnel_Loco_03', 'Battery_Pack_Swap', '85', '65', 'Charger inverter fault'],
      ['FLT-804', '2026-11-13', 'Truck_Mixers', 'Fuel_Telemetry_Audit', '90', '91', 'Within target burn rate']
    ],
    evmPackages: [
      { nameFa: 'تجهیز و استقرار بچینگ پلنت', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'نگهداری جرثقیل‌ها و لوکوموتیو', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'ناوگان حمل خاک و سگمنت', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'تامین قطعات یدکی بحرانی PM', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'تجمیع سوخت و راندمان MTBF', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'heavy-fleet-ai-hub'
  },

  // ---------------- ENERGY_PETRO ----------------
  petro_process_safety: {
    orgUnitFa: 'واحد مهندسی فرآیند، P&ID و ایمنی فرآیند (PSM/HAZOP)',
    hubTitleFa: 'سامانه پایش گره‌های HAZOP، فلرینگ و راندمان فرآیند',
    unitPluralFa: 'واحدهای فرآیندی و گره‌های HAZOP',
    sourceANameFa: 'واحد الفین و برج تقطیر (CDU-01)',
    sourceBNameFa: 'سیستم ایمنی فلر و شیرهای اطمینان',
    sourceASlug: 'SHEET_ID_OLEFIN_UNIT',
    sourceBSlug: 'SHEET_ID_HAZOP_FLARE',
    rootFolderName: '00_Process_Safety_Shared_Drive',
    sampleFolderA: '01_Unit_CDU_Olefin',
    sampleFolderB: '02_HAZOP_PSM_Nodes',
    filePrefix: 'PSM01',
    docTypeCode: 'ProcessLog',
    emailDomain: 'petro-process.ir',
    emailSubjectKeywordsFa: ['گزارش HAZOP', 'هشدار ایمنی فرآیند'],
    tabName: 'Reports',
    sheetDocName: 'ProcessSafety_Monitor',
    menuNameFa: 'سامانه ایمنی و فرآیند',
    formTitleFa: 'فرم ثبت انحراف فرآیندی، فلرینگ و اقدام HAZOP',
    formFieldsFa: ['کد واحد / گره HAZOP', 'نرخ فلر یا راندمان کوره (%)', 'سطح SIL / ریسک فرآیندی', 'اقدام اصلاحی ایمنی فرآیند'],
    badExcelHeaderFa: 'گزارش روزانه موازنه انرژی و ایمنی HAZOP',
    badSectionLabelFa: 'برج الفین ۱ (Merge)',
    badActivity1Fa: 'پایش دمای فلر و شیرهای PSV',
    badActivity2Fa: 'بستن گره‌های ریسک HAZOP',
    csvHeaders: ['Record_ID', 'Date', 'Process_Unit', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['PSM-101', '2026-11-10', 'Olefin_Tower', 'Mass_Energy_Balance', '90', '78', 'Feed sulfur spike anomaly'],
      ['PSM-102', '2026-11-11', 'Flare_Header', 'API_521_Relief_Check', '85', '86', 'Verified within SIL-2 limit'],
      ['PSM-103', '2026-11-12', 'Furnace_F101', 'Thermal_Efficiency_Audit', '80', '64', 'Tube skin fouling detected'],
      ['PSM-104', '2026-11-13', 'HDT_Unit', 'HAZOP_Action_Closure', '75', '76', 'All Cat-1 nodes closed']
    ],
    evmPackages: [
      { nameFa: 'شبیه‌سازی HYSYS و موازنه جرم', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'بازبینی P&ID و گره‌های HAZOP', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'بهینه‌سازی کوره و کاهش فلرینگ', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'ممیزی ایمنی PSM و سطوح SIL', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'بستن اقدامات PSSR پیش از خوراک', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'petro-process-safety-hub'
  },
  petro_piping_layout: {
    orgUnitFa: 'واحد پایپینگ فرآیندی، تحلیل تنش و جوشکاری آلیاژی',
    hubTitleFa: 'سامانه پایش اینچ‌قطر جوشکاری، اسپول و تست هیدرواستاتیک',
    unitPluralFa: 'لایسنس‌ها، اسپول‌ها و پکیج‌های تست پایپینگ',
    sourceANameFa: 'شاپ پیش‌ساخت اسپول (Spool Shop)',
    sourceBNameFa: 'خطوط فرآیندی و هیدروتست (Area 104)',
    sourceASlug: 'SHEET_ID_SPOOL_SHOP',
    sourceBSlug: 'SHEET_ID_PIPING_104',
    rootFolderName: '00_Piping_Welding_Shared_Drive',
    sampleFolderA: '01_Spool_Fabrication',
    sampleFolderB: '02_Hydrotest_Packs',
    filePrefix: 'PIP01',
    docTypeCode: 'WeldLog',
    emailDomain: 'petro-piping.ir',
    emailSubjectKeywordsFa: ['گزارش جوشکاری', 'هشدار نرخ ریپیر'],
    tabName: 'Reports',
    sheetDocName: 'PipingWelding_Monitor',
    menuNameFa: 'سامانه پایپینگ و جوش',
    formTitleFa: 'فرم ثبت اینچ‌قطر جوش روزانه و وضعیت تست هیدرواستاتیک',
    formFieldsFa: ['کد لاین / پکیج تست', 'اینچ‌قطر جوش یا پیشرفت (%)', 'نرخ ریپیر رادیوگرافی (%)', 'مانع جوشکاری یا فیت‌آپ'],
    badExcelHeaderFa: 'گزارش هفتگی جوشکاری و تست پکیج‌های پایپینگ',
    badSectionLabelFa: 'ناحیه ۱0۴ پالایشگاه (Merge)',
    badActivity1Fa: 'جوشکاری آرگون خطوط فشار قوی',
    badActivity2Fa: 'بستن پانچ پیش از هیدروتست',
    csvHeaders: ['Record_ID', 'Date', 'Piping_Area', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['PIP-201', '2026-11-10', 'Unit_104_Rack', 'Alloy_TIG_Welding', '85', '71', '3.8% RT repair rate spike'],
      ['PIP-202', '2026-11-11', 'Spool_Shop_A', 'Isometric_Prefab', '90', '91', 'Released 42 spools'],
      ['PIP-203', '2026-11-12', 'Pack_HT_09', 'ASME_B31_3_Hydrotest', '70', '55', 'Blind flange gasket missing'],
      ['PIP-204', '2026-11-13', 'Line_HP_22', 'Caesar_II_Stress_Check', '80', '80', 'Spring hanger verified']
    ],
    evmPackages: [
      { nameFa: 'ایزومتریک و تحلیل تنش Caesar II', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'ساخت اسپول در شاپ پیش‌ساخت', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'نصب و جوشکاری خطوط فشار قوی', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'آزمایش‌های NDT و پکیج هیدروتست', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'تحویل لاین‌چک و بازگشت عایق', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'petro-piping-ai-hub'
  },
  petro_mechanical_heavy: {
    orgUnitFa: 'واحد تجهیزات مکانیک ثابت، دوار و باربرداری فوق‌سنگین',
    hubTitleFa: 'سامانه پایش نصب برج‌ها، هم‌محوری کمپرسور و تست Solo Run',
    unitPluralFa: 'تجهیزات دوار و ثابت پالایشگاه',
    sourceANameFa: 'تجهیزات دوار و توربوکمپرسورها',
    sourceBNameFa: 'برج‌های تقطیر و مخازن API 650',
    sourceASlug: 'SHEET_ID_ROTARY_COMP',
    sourceBSlug: 'SHEET_ID_STATIC_TOWERS',
    rootFolderName: '00_Mechanical_Heavy_Shared_Drive',
    sampleFolderA: '01_Rotary_Compressors',
    sampleFolderB: '02_Static_Vessels_Rigging',
    filePrefix: 'MEC01',
    docTypeCode: 'EquipInstall',
    emailDomain: 'petro-mech.ir',
    emailSubjectKeywordsFa: ['گزارش هم‌محوری', 'هشدار ارتعاش تجهیز'],
    tabName: 'Reports',
    sheetDocName: 'MechanicalEquip_Monitor',
    menuNameFa: 'سامانه مکانیک و دوار',
    formTitleFa: 'فرم ثبت نصب تجهیزات سنگین، هم‌محوری لیزری و تست Solo Run',
    formFieldsFa: ['تگ تجهیز (مثلاً C-201 / P-105B)', 'پیشرفت نصب یا تست (%)', 'انحراف هم‌محوری / ارتعاش (mm/s)', 'توضیح عدم‌انطباق یا ریگینگ'],
    badExcelHeaderFa: 'گزارش نصب تجهیزات مکانیک ثابت و دوار',
    badSectionLabelFa: 'کمپرسورهاس گاز (Merge)',
    badActivity1Fa: 'هم‌محوری لیزری توربوکمپرسور',
    badActivity2Fa: 'باربرداری و نصب برج تقطیر V-101',
    csvHeaders: ['Record_ID', 'Date', 'Equip_Tag', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['MEC-301', '2026-11-10', 'P-105B_Pump', 'Laser_Shaft_Alignment', '90', '72', '4.8mm/s vibration rejected'],
      ['MEC-302', '2026-11-11', 'V-101_Column', 'Heavy_Crane_Erection', '95', '96', 'Anchor torque verified'],
      ['MEC-303', '2026-11-12', 'C-201_Comp', 'Lube_Oil_Flushing', '75', '58', 'Filter differential high'],
      ['MEC-304', '2026-11-13', 'TK-301_Tank', 'API_650_Water_Fill', '85', '85', 'Settlement gauge normal']
    ],
    evmPackages: [
      { nameFa: 'طراحی ریگینگ و باربرداری سنگین', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'نصب برج‌ها، راکتورها و مخازن', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'نصب پمپ‌ها و توربوکمپرسور', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'فلاشینگ روغن و هم‌محوری لیزری', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'تست ۷۲ ساعته بدون بار (Solo Run)', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'petro-mechanical-ai-hub'
  },
  petro_electrical_inst: {
    orgUnitFa: 'واحد برق صنعتی، ابزاردقیق، کالیبراسیون و اتوماسیون DCS/ESD',
    hubTitleFa: 'سامانه پایش لوپ‌چک ابزاردقیق، کالیبراسیون و پست‌های برق',
    unitPluralFa: 'پست‌های برق و لوپ‌های ابزاردقیق',
    sourceANameFa: 'واحد کالیبراسیون و تیوبینگ میدانی',
    sourceBNameFa: 'تست لوپ با اتاق کنترل (DCS/ESD)',
    sourceASlug: 'SHEET_ID_INST_CALIB',
    sourceBSlug: 'SHEET_ID_DCS_LOOPS',
    rootFolderName: '00_Elec_Inst_Shared_Drive',
    sampleFolderA: '01_Substations_Cabling',
    sampleFolderB: '02_DCS_Loop_Checks',
    filePrefix: 'ELC01',
    docTypeCode: 'LoopCheck',
    emailDomain: 'petro-automation.ir',
    emailSubjectKeywordsFa: ['گزارش لوپ‌چک', 'خطای کالیبراسیون'],
    tabName: 'Reports',
    sheetDocName: 'ElecInstDCS_Monitor',
    menuNameFa: 'سامانه برق و ابزاردقیق',
    formTitleFa: 'فرم ثبت تست لوپ DCS، کالیبراسیون و ایمنی ضدانفجار ATEX',
    formFieldsFa: ['تگ لوپ / پست برق', 'تعداد لوپ‌های تست‌شده', 'وضعیت استاندارد ATEX / ESD', 'نقص وایرینگ یا کمبود گلند'],
    badExcelHeaderFa: 'گزارش پیشرفت کابل‌کشی و لوپ‌چک ابزاردقیق',
    badSectionLabelFa: 'اتاق کنترل CCR (Merge)',
    badActivity1Fa: 'کالیبراسیون ترانسمیتر فشار',
    badActivity2Fa: 'تست لاجیک توقف اضطراری ESD',
    csvHeaders: ['Record_ID', 'Date', 'Loop_Tag', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['ELC-401', '2026-11-10', 'PT-1042_Loop', 'Bench_Calibration', '88', '74', 'Hart communicator mismatch'],
      ['ELC-402', '2026-11-11', 'SUB-02_HV', 'Transformer_HiPot', '92', '93', 'Passed IEC test'],
      ['ELC-403', '2026-11-12', 'ESD-Zone4', 'Shutdown_Trip_Test', '70', '54', 'Solenoid valve backorder'],
      ['ELC-404', '2026-11-13', 'Rack_JB_18', 'ATEX_Gland_Inspection', '85', '85', 'Zero punch items']
    ],
    evmPackages: [
      { nameFa: 'سینی‌گذاری و کابل‌کشی قدرت', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'نصب جانکشن‌باکس و تیوبینگ', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'کالیبراسیون ترانسمیترها و ولوها', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'برنامه‌ریزی و لوپ‌چک DCS/ESD', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'برق‌دار کردن پست و تست ATEX', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'petro-automation-ai-hub'
  },
  petro_civil_structure: {
    orgUnitFa: 'واحد سیویل صنعتی، پایپ‌رک‌های سنگین و پوشش ضدحریق (PFP)',
    hubTitleFa: 'سامانه پایش فونداسیون دینامیکی، پایپ‌رک و فایرپروفینگ',
    unitPluralFa: 'زیرساخت‌های سیویل و پایپ‌رک‌های پلنت',
    sourceANameFa: 'فونداسیون‌های توربین و کمپرسور',
    sourceBNameFa: 'اسکلت پایپ‌رک و پوشش ضدحریق',
    sourceASlug: 'SHEET_ID_DYN_FOUND',
    sourceBSlug: 'SHEET_ID_PIPERACK_PFP',
    rootFolderName: '00_Industrial_Civil_Shared_Drive',
    sampleFolderA: '01_Dynamic_Foundations',
    sampleFolderB: '02_Piperacks_Fireproofing',
    filePrefix: 'CIV01',
    docTypeCode: 'CivilPFP',
    emailDomain: 'petro-civil.ir',
    emailSubjectKeywordsFa: ['گزارش فونداسیون صنعتی', 'تست ضدحریق PFP'],
    tabName: 'Reports',
    sheetDocName: 'IndustrialCivil_Monitor',
    menuNameFa: 'سامانه سیویل صنعتی',
    formTitleFa: 'فرم گزارش بتن‌ریزی فونداسیون و ضخامت ضدحریق پایپ‌رک',
    formFieldsFa: ['کد فونداسیون / پایپ‌رک', 'مترمکعب بتن یا سطح ضدحریق (m2)', 'انطباق انکربولت / ضخامت PFP', 'موانع تست یا قالب‌بندی'],
    badExcelHeaderFa: 'گزارش پیشرفت سیویل و پایپ‌رک پالایشگاه',
    badSectionLabelFa: 'پایپ‌رک ۱0۲ (Merge)',
    badActivity1Fa: 'نصب اسکلت فلزی پایپ‌رک',
    badActivity2Fa: 'اعمال پوشش ضدحریق اپوکسی',
    csvHeaders: ['Record_ID', 'Date', 'Structure_ID', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['CIV-501', '2026-11-10', 'FDN_Comp_01', 'Dynamic_Concrete_Pour', '90', '77', 'Anchor bolt template rework'],
      ['CIV-502', '2026-11-11', 'PR_102_East', 'Steel_Erection_Torque', '86', '86', 'Passed bolt tension test'],
      ['CIV-503', '2026-11-12', 'PR_102_West', 'Epoxy_Fireproofing_PFP', '68', '52', 'Ambient dew-point hold'],
      ['CIV-504', '2026-11-13', 'CCR_Blast_Bldg', 'Blast_Door_Install', '75', '76', 'Approved by safety']
    ],
    evmPackages: [
      { nameFa: 'بهسازی خاک و تست تراکم پلنت', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'فونداسیون دینامیکی تجهیزات', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'ساخت و نصب اسکلت پایپ‌رک', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'ساختمان ضدانفجار کنترل مرکزی', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'پوشش نسوز و ضدحریق (PFP)', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'petro-civil-ai-hub'
  },
  petro_procurement_expediting: {
    orgUnitFa: 'واحد تدارکات کالا، پیگیری ساخت (Expediting) و اقلام LLI',
    hubTitleFa: 'سامانه پایش سفارشات خرید (PO)، اقلام LLI و ترخیص گمرکی',
    unitPluralFa: 'سفارشات خرید، وندورها و محموله‌های LLI',
    sourceANameFa: 'پکیج تجهیزات با زمان ساخت بالا (LLI)',
    sourceBNameFa: 'پالایش متریال بالک و گمرک (OS&D)',
    sourceASlug: 'SHEET_ID_LLI_VENDORS',
    sourceBSlug: 'SHEET_ID_CUSTOMS_OSD',
    rootFolderName: '00_Procurement_LLI_Shared_Drive',
    sampleFolderA: '01_LLI_Vendor_Expediting',
    sampleFolderB: '02_Customs_Warehouse_OSD',
    filePrefix: 'PRC01',
    docTypeCode: 'ExpediteLog',
    emailDomain: 'petro-procure.ir',
    emailSubjectKeywordsFa: ['گزارش پیگیری کالا', 'تاخیر ترخیص LLI'],
    tabName: 'Reports',
    sheetDocName: 'ProcurementLLI_Monitor',
    menuNameFa: 'سامانه تدارکات و LLI',
    formTitleFa: 'فرم ثبت وضعیت سفارش PO، بازرسی وندور و گمرک',
    formFieldsFa: ['شماره PO / نام وندور', 'پیشرفت ساخت در کارخانه (%)', 'وضعیت صدور IRC / گمرک', 'گلوگاه حمل یا کمبود مدرک'],
    badExcelHeaderFa: 'جدول پیگیری سفارشات و اقلام بحرانی LLI',
    badSectionLabelFa: 'وندور کمپرسور (Merge)',
    badActivity1Fa: 'تست کارخانه (FAT) راکتور',
    badActivity2Fa: 'ترخیص گمرکی شیرآلات آلیاژی',
    csvHeaders: ['Record_ID', 'Date', 'PO_Vendor', 'Material_Group', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['PRC-601', '2026-11-10', 'PO-8812_VendorA', 'Alloy_Control_Valves', '82', '67', 'Customs tariff query delay'],
      ['PRC-602', '2026-11-11', 'PO-8815_VendorB', 'Reactor_Shell_Plate', '90', '91', 'IRC certificate issued'],
      ['PRC-603', '2026-11-12', 'PO-8820_VendorC', 'Turbocompressor_LLI', '75', '59', 'Sub-vendor forging lag'],
      ['PRC-604', '2026-11-13', 'PO-8824_Local', 'Stainless_Tubing_MTO', '88', '88', 'OS&D site receipt OK']
    ],
    evmPackages: [
      { nameFa: 'ارزیابی فنی-مالی وندورها (CBE)', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'ساخت اقلام بلندمدت (LLI)', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'بازرسی ساخت و صدور IRC', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'حمل فوق‌سنگین و ترخیص گمرکی', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'تحویل انبار کارگاه و کنترل OS&D', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'petro-procurement-ai-hub'
  },
  petro_qaqc_ndt: {
    orgUnitFa: 'واحد کنترل کیفیت، تست‌های غیرمخرب (NDT/PMI) و کتابچه MDR',
    hubTitleFa: 'سامانه پایش رادیوگرافی جوش، تست PMI و تکمیل کتابچه کیفیت',
    unitPluralFa: 'تست‌های NDT و پرونده‌های کیفیت MDR',
    sourceANameFa: 'بازرسی رادیوگرافی و التراسونیک (NDT)',
    sourceBNameFa: 'واحد تجمیع کتابچه کیفیت (MDR)',
    sourceASlug: 'SHEET_ID_NDT_LAB',
    sourceBSlug: 'SHEET_ID_MDR_DOSSIER',
    rootFolderName: '00_QAQC_NDT_Shared_Drive',
    sampleFolderA: '01_RT_UT_PMI_Logs',
    sampleFolderB: '02_MDR_Final_Dossiers',
    filePrefix: 'QA01',
    docTypeCode: 'NdtAudit',
    emailDomain: 'petro-qaqc.ir',
    emailSubjectKeywordsFa: ['گزارش بازرسی NDT', 'عدم انطباق NCR'],
    tabName: 'Reports',
    sheetDocName: 'QaqcNdt_Monitor',
    menuNameFa: 'سامانه کنترل کیفیت NDT',
    formTitleFa: 'فرم ثبت تفسیر فیلم رادیوگرافی، تست PMI و NCR',
    formFieldsFa: ['کد جوینت / پکیج بازرسی', 'نرخ قبولی دفعه اول RFI (%)', 'تعداد NCR باز و بحرانی', 'وضعیت اسناد کتابچه MDR'],
    badExcelHeaderFa: 'گزارش کنترل کیفیت تست‌های غیرمخرب NDT',
    badSectionLabelFa: 'واحد ۲0۱ (Merge)',
    badActivity1Fa: 'تفسیر فیلم رادیوگرافی (RT)',
    badActivity2Fa: 'کوانتومتری آلیاژی XRF (PMI)',
    csvHeaders: ['Record_ID', 'Date', 'Inspection_Zone', 'Test_Method', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['QA-701', '2026-11-10', 'Unit_201_Lines', 'RT_Film_Review', '90', '75', 'Backlog in darkroom scan'],
      ['QA-702', '2026-11-11', 'Flange_Batch_9', 'PMI_XRF_Alloy', '95', '96', '100% SS316L confirmed'],
      ['QA-703', '2026-11-12', 'Tank_Shell_02', 'UT_PWHT_Check', '80', '64', '2 NCRs awaiting rework'],
      ['QA-704', '2026-11-13', 'MDR_Subsystem_3', 'Dossier_Compile', '85', '85', 'Ready for client signoff']
    ],
    evmPackages: [
      { nameFa: 'کالیبراسیون ITP و صلاحیت جوشکار', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'رادیوگرافی و التراسونیک خط لوله', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'تست PMI و کنترل رنگ DFT', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'بستن گزارش‌های عدم انطباق NCR', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'تدوین و تحویل کتابچه نهایی MDR', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'petro-qaqc-ai-hub'
  },
  petro_commissioning_pcc: {
    orgUnitFa: 'واحد پیش‌راه‌اندازی، تکمیل مکانیکی (MC) و استارت‌آپ پلنت',
    hubTitleFa: 'سامانه پایش گواهی‌های MCC، پانچ دسته A و آمادگی خوراک',
    unitPluralFa: 'زیرسیستم‌های تکمیل مکانیکی و پانچ‌لیست',
    sourceANameFa: 'پانچ‌لیست گشت تکمیل مکانیکی (MC)',
    sourceBNameFa: 'عملیات بخارشویی، نیتروژن و PSSR',
    sourceASlug: 'SHEET_ID_MC_PUNCH',
    sourceBSlug: 'SHEET_ID_PSSR_STARTUP',
    rootFolderName: '00_Commissioning_MC_Shared_Drive',
    sampleFolderA: '01_MC_Subsystems_Punch',
    sampleFolderB: '02_PSSR_Feed_In',
    filePrefix: 'MC01',
    docTypeCode: 'PunchStatus',
    emailDomain: 'petro-startup.ir',
    emailSubjectKeywordsFa: ['گزارش تکمیل مکانیکی', 'پانچ بحرانی دسته A'],
    tabName: 'Reports',
    sheetDocName: 'CommissioningMC_Monitor',
    menuNameFa: 'سامانه پیش‌راه‌اندازی',
    formTitleFa: 'فرم ثبت پانچ‌لیست دسته A/B و گواهی تکمیل مکانیکی (MCC)',
    formFieldsFa: ['کد ساب‌سیستم (مثلاً SS-104)', 'تعداد پانچ باز دسته A', 'وضعیت فلاشینگ / گازپرانی N2', 'آمادگی صدور گواهی RFSU'],
    badExcelHeaderFa: 'گزارش بستن پانچ‌لیست و تکمیل مکانیکی MC',
    badSectionLabelFa: 'ساب‌سیستم بویلر (Merge)',
    badActivity1Fa: 'بستن پانچ‌های دسته A با کارفرما',
    badActivity2Fa: 'شستشوی شیمیایی و بخارشویی',
    csvHeaders: ['Record_ID', 'Date', 'Subsystem', 'Milestone', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['MC-801', '2026-11-10', 'SS_Boiler_01', 'CatA_Punch_Clearance', '92', '76', '3 PSV calibration tags open'],
      ['MC-802', '2026-11-11', 'SS_Flare_02', 'Nitrogen_Purge_O2', '95', '96', 'O2 < 0.5% verified'],
      ['MC-803', '2026-11-12', 'SS_HDT_04', 'Chemical_Cleaning', '78', '61', 'Temp circulation pump trip'],
      ['MC-804', '2026-11-13', 'SS_Tank_01', 'PSSR_Safety_Walkdown', '88', '88', 'MCC certificate signed']
    ],
    evmPackages: [
      { nameFa: 'تفکیک ساب‌سیستم‌ها و گشت مشترک', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'بستن پانچ‌های مسدودکننده دسته A', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'فلاشینگ، بخارشویی و شستشوی شیمیایی', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'گازپرانی نیتروژن و بارگذاری کاتالیست', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'ممیزی ایمنی PSSR و تزریق خوراک', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'petro-commissioning-ai-hub'
  },

  // ---------------- PAYA_SAMAN_PARS ----------------
  paya_portfolio_pmo: {
    orgUnitFa: 'ستاد هلدینگ پایا سامان پارس (پورتفوی ۶۳ پروژه و ۱۴ شرکت تابعه)',
    hubTitleFa: 'سامانه دریافت و پایش گزارش ماهانه ۱۴ شرکت تابعه هلدینگ',
    unitPluralFa: '۱۴ شرکت تابعه و پروژه‌های دو بال هلدینگ',
    sourceANameFa: 'شهر صنعتی کاوه و بال مسکن',
    sourceBNameFa: 'شرکت‌های بال پیمانکاری (رامان / دی / جنرال)',
    sourceASlug: 'SHEET_ID_KAVEH',
    sourceBSlug: 'SHEET_ID_RAMAN_DEY',
    rootFolderName: '00_Paya_Holding_Shared_Drive',
    sampleFolderA: '01_Kaveh_Industrial_City',
    sampleFolderB: '02_Raman_Civil_Wing',
    filePrefix: 'PAYA_PMO',
    docTypeCode: 'MonthlyPortfolio',
    emailDomain: 'paya-subsidiary.ir',
    emailSubjectKeywordsFa: ['گزارش ماهانه شرکت تابعه', 'پروژه بحرانی'],
    tabName: 'Reports',
    sheetDocName: 'PayaHoldingMonitor',
    menuNameFa: 'سامانه پورتفوی هلدینگ',
    formTitleFa: 'فرم گزارش ماهانه پیشرفت و گلوگاه شرکت‌های تابعه هلدینگ',
    formFieldsFa: ['نام شرکت تابعه / پروژه', 'درصد پیشرفت برنامه و واقعی', 'فیلدهای ناقص پورتال (کارفرما/مبلغ)', 'مهم‌ترین گلوگاه نیازمند مصوبه ستاد'],
    badExcelHeaderFa: 'گزارش تجمیعی ماهانه شرکت‌های تابعه پایا',
    badSectionLabelFa: 'بال پیمانکاری (Merge)',
    badActivity1Fa: 'تکمیل شناسنامه پروژه‌های رامان',
    badActivity2Fa: 'گزارش انرژی کاوه و بال مسکن',
    csvHeaders: ['Record_ID', 'Date', 'Subsidiary', 'Project_Wing', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['PSP-101', '2026-11-10', 'General_Mechanic', 'Tehran_North_Freeway', '78', '71', 'Tunnel rock support variance'],
      ['PSP-102', '2026-11-11', 'Raman', 'UAE_SKF2_Corridor', '92', '90', 'On track for export handover'],
      ['PSP-103', '2026-11-12', 'Dey', 'Makhmalkuh_Dam', '64', '55', 'Missing portal employer field'],
      ['PSP-104', '2026-11-13', 'Kaveh_City', 'Solar_5MW_Substation', '91', '91', 'Grid sync verified']
    ],
    evmPackages: [
      { nameFa: 'استانداردسازی داده ۱۴ شرکت', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'پایش بال پیمانکاری (۲۸ راه و ۱۴ سد)', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'تکمیل پورتال بال مسکن و ابنیه', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'داشبورد پروژه‌های کاوه و تابیران', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'گزارش تلفیقی هیئت‌مدیره هلدینگ', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'paya-holding-pmo-hub'
  },
  paya_contracts_epcf_bot: {
    orgUnitFa: 'واحد امور قراردادها، کنسرسیوم و مدل‌های مالی EPC+F / BOT / BLT',
    hubTitleFa: 'سامانه پایش تعهدات کنسرسیوم، اخطارهای فیدیک و مدل‌های BOT/BLT',
    unitPluralFa: 'قراردادهای EPC+F، BOT، BLT و کنسرسیوم‌ها',
    sourceANameFa: 'قراردادهای EPC+F داخلی و امارات',
    sourceBNameFa: 'مشارکت‌های BOT / BLT شهر کاوه و مسکن',
    sourceASlug: 'SHEET_ID_EPCF_CLAIMS',
    sourceBSlug: 'SHEET_ID_BOT_BLT',
    rootFolderName: '00_Paya_Contracts_Shared_Drive',
    sampleFolderA: '01_EPCF_Consortium_Docs',
    sampleFolderB: '02_BOT_BLT_Concessions',
    filePrefix: 'CNT_BOT',
    docTypeCode: 'ContractRisk',
    emailDomain: 'paya-contracts.ir',
    emailSubjectKeywordsFa: ['اخطار قراردادی فیدیک', 'وصول مطالبات EPC+F'],
    tabName: 'Reports',
    sheetDocName: 'PayaContracts_Monitor',
    menuNameFa: 'سامانه پیمان EPC+F/BOT',
    formTitleFa: 'فرم ثبت مهلت اخطار پیمان، لایحه تاخیر و تعهدات کنسرسیوم',
    formFieldsFa: ['کد قرارداد / مدل (EPC+F/BOT)', 'مهلت باقی‌مانده اخطار (روز)', 'وضعیت تایید مشاور / فاینانسور', 'ریسک جریمه یا تغییر نرخ ارز'],
    badExcelHeaderFa: 'ماتریس پیگیری تعهدات و لوایح قراردادهای هلدینگ',
    badSectionLabelFa: 'کنسرسیوم راه (Merge)',
    badActivity1Fa: 'بند پرداخت ارزی EPC+F',
    badActivity2Fa: 'ضمانت‌نامه بهره‌برداری BOT ۱۵ ساله',
    csvHeaders: ['Record_ID', 'Date', 'Contract_Model', 'Project_Ref', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['CNT-201', '2026-11-10', 'EPC_F_UAE', 'SKF2_Sharjah', '94', '91', 'FX milestone invoice check'],
      ['CNT-202', '2026-11-11', 'BOT_15Y', 'Kaveh_Solar_5MW', '90', '90', 'Tariff escalation signed'],
      ['CNT-203', '2026-11-12', 'PC_Domestic', 'Dam_Makhmalkuh', '75', '58', 'Clause 30 21-day notice alert'],
      ['CNT-204', '2026-11-13', 'BLT_10Y', 'Cold_Plasma_Plant', '85', '84', 'COD SLA covenant clear']
    ],
    evmPackages: [
      { nameFa: 'ممیزی مفاد کنسرسیوم و پیش‌پرداخت', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'مدیریت مطالبات و فاینانس EPC+F', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'لوایح تاخیرات نشریه ۴۳۱۱ و فیدیک', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'مدل مالی و نرخ تعرفه BOT/BLT', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'آزادسازی ضمانت‌نامه‌ها و تحویل', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'paya-contracts-epcf-hub'
  },
  paya_hr_fleet_support: {
    orgUnitFa: 'واحد سرمایه انسانی (۵۰۰۰ نیرو) و ناوگان ماشین‌آلات سنگین',
    hubTitleFa: 'سامانه هم‌افزایی ناوگان سنگین و منابع انسانی ۱۴ شرکت تابعه',
    unitPluralFa: 'کارگاه‌ها، نیروهای متخصص و ماشین‌آلات سنگین',
    sourceANameFa: 'پایش ناوگان سنگین بین‌شرکتی',
    sourceBNameFa: 'آمار شیفت، آموزش و ایمنی ۵۰۰۰ نیرو',
    sourceASlug: 'SHEET_ID_FLEET_14CO',
    sourceBSlug: 'SHEET_ID_HR_5000',
    rootFolderName: '00_Paya_HR_Fleet_Shared_Drive',
    sampleFolderA: '01_Heavy_Machinery_Pool',
    sampleFolderB: '02_Workforce_HSE_Training',
    filePrefix: 'HR_FLT',
    docTypeCode: 'FleetStaff',
    emailDomain: 'paya-support.ir',
    emailSubjectKeywordsFa: ['جابه‌جایی ناوگان', 'گزارش نیروی انسانی HSE'],
    tabName: 'Reports',
    sheetDocName: 'PayaHrFleet_Monitor',
    menuNameFa: 'سامانه ناوگان و منابع انسانی',
    formTitleFa: 'فرم درخواست اعزام ماشین‌آلات سنگین و گزارش حضور/HSE',
    formFieldsFa: ['شرکت مبدأ / مقصد ناوگان', 'نوع دستگاه یا رده شغلی', 'نرخ آماده‌به‌کاری / اضافه‌کاری (%)', 'نیاز فوری تعمیرات یا اعزام نیرو'],
    badExcelHeaderFa: 'توزیع ماشین‌آلات سنگین و نیروی انسانی ۱۴ شرکت',
    badSectionLabelFa: 'ماشین‌آلات رامان (Merge)',
    badActivity1Fa: 'تخصیص بلدوزر و بیل مکانیکی',
    badActivity2Fa: 'گزارش اضافه‌کاری و ایمنی کارگاه',
    csvHeaders: ['Record_ID', 'Date', 'Subsidiary', 'Resource_Type', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['HRF-301', '2026-11-10', 'General_Mechanic', 'Tunnel_Excavators', '90', '76', '2 machines awaiting overhaul'],
      ['HRF-302', '2026-11-11', 'Raman_UAE', 'Asphalt_Paver_Crew', '95', '95', 'Zero LTI incidents'],
      ['HRF-303', '2026-11-12', 'Melli_Sakhteman', 'Tower_Crane_Operators', '80', '64', 'Shift rotation shortage'],
      ['HRF-304', '2026-11-13', 'Holding_HQ', 'AI_Readiness_Cohort', '85', '87', '410 staff certified']
    ],
    evmPackages: [
      { nameFa: 'کدینگ متمرکز ناوگان ۱۴ شرکت', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'سرویس PM ماشین‌آلات راه‌سازی و سد', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'جابه‌جایی تجهیز بین دو بال (کاهش اجاره)', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'پایش خستگی شیفت و ایمنی HSE', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'ارتقای مهارت تیم‌ها و تجمیع گزارش', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'paya-hr-fleet-hub'
  },
  paya_roads_rail_airports: {
    orgUnitFa: 'حوزه راه، تونل، حمل‌ونقل ریلی و فرودگاه (داخلی و امارات)',
    hubTitleFa: 'سامانه پایش جبهه‌های آزادراه تهران–شمال، امارات SKF2، ریل و فرودگاه',
    unitPluralFa: 'محورهای راه و تونل، ریل و پایانه‌های فرودگاهی',
    sourceANameFa: 'محورهای داخلی (تهران–شمال، قلاجه، میانه–اردبیل)',
    sourceBNameFa: 'پروژه‌های برون‌مرزی امارات (SKF2 و R1000C)',
    sourceASlug: 'SHEET_ID_DOMESTIC_ROAD',
    sourceBSlug: 'SHEET_ID_UAE_SKF2',
    rootFolderName: '00_Paya_Transport_Shared_Drive',
    sampleFolderA: '01_Tehran_North_And_Rail',
    sampleFolderB: '02_UAE_SKF2_R1000C',
    filePrefix: 'TRN_UAE',
    docTypeCode: 'CorridorLog',
    emailDomain: 'raman-transport.ir',
    emailSubjectKeywordsFa: ['گزارش آزادراه و تونل', 'پیشرفت پروژه امارات'],
    tabName: 'Reports',
    sheetDocName: 'PayaRoadsRail_Monitor',
    menuNameFa: 'سامانه راه، ریل و امارات',
    formTitleFa: 'فرم ثبت پیشروی تونل، آزادراه، ریل و پروژه‌های امارات',
    formFieldsFa: ['نام پروژه (تهران–شمال / SKF2 / ریل)', 'درصد پیشرفت قطعه', 'موانع زمین‌شناسی یا معارضین', 'اقدام فوری تجهیز کارگاه'],
    badExcelHeaderFa: 'گزارش پیشرفت جبهه‌های راه، تونل و امارات',
    badSectionLabelFa: 'آزادراه و SKF2 (Merge)',
    badActivity1Fa: 'تثبیت سینه کار تونل قلاجه',
    badActivity2Fa: 'روسازی محور شیص–خورفکان SKF2',
    csvHeaders: ['Record_ID', 'Date', 'Project_Corridor', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['RRA-401', '2026-11-10', 'Tehran_North', 'Tunnel_Rock_Support', '78', '71', 'Class-IV weak fault zone'],
      ['RRA-402', '2026-11-11', 'UAE_SKF2', 'Mountain_Highway_Base', '92', '90', 'RTA milestone check passed'],
      ['RRA-403', '2026-11-12', 'Mianeh_Ardabil_Rail', 'Ballast_And_Bridge', '79', '66', 'Abutment rebar delivery lag'],
      ['RRA-404', '2026-11-13', 'IKIA_Salam_Airport', 'Apron_Lighting_Test', '96', '95', 'ICAO checklist verified']
    ],
    evmPackages: [
      { nameFa: 'خاکبرداری کوهستانی و ترانشه', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'حفاری تونل‌های تهران–شمال و قلاجه', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'دوخطه‌سازی ریلی و مترو تبریز', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'جبهه صادراتی امارات (SKF2 / R1000C)', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'باند فرودگاه و تست نهایی ICAO', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'paya-roads-rail-hub'
  },
  paya_dams_marine_industrial: {
    orgUnitFa: 'حوزه سد، تأسیسات آبی، سازه‌های دریایی و ابنیه صنعتی سنگین',
    hubTitleFa: 'سامانه پایش سدها (مخملکوه/شهری‌کور)، اسکله‌ها و صنایع فولاد/سیمان',
    unitPluralFa: 'پروژه‌های سدسازی، دریایی و ابنیه صنعتی',
    sourceANameFa: 'سدها و انتقال آب (دی و ملی ساختمان)',
    sourceBNameFa: 'سازه‌های دریایی و صنایع فولاد/سیمان',
    sourceASlug: 'SHEET_ID_DEY_DAMS',
    sourceBSlug: 'SHEET_ID_MARINE_STEEL',
    rootFolderName: '00_Paya_Dams_Marine_Drive',
    sampleFolderA: '01_Dams_Makhmalkuh_ShahriKour',
    sampleFolderB: '02_Anzali_KishSteel_Plants',
    filePrefix: 'DAM_IND',
    docTypeCode: 'HydraulicCivil',
    emailDomain: 'dey-hydraulic.ir',
    emailSubjectKeywordsFa: ['گزارش بتن‌ریزی سد', 'وضعیت موج‌شکن و فولاد'],
    tabName: 'Reports',
    sheetDocName: 'PayaDamsMarine_Monitor',
    menuNameFa: 'سامانه سد و صنعتی',
    formTitleFa: 'فرم گزارش حجم بتن‌ریزی سد، موج‌شکن و فونداسیون صنعتی',
    formFieldsFa: ['نام سد یا مجتمع صنعتی', 'حجم بتن / خاکریزی یا سنگ‌چینی', 'قرائت پیزومتر یا تست آزمایشگاه بتن', 'موانع هیدرولوژی یا تامین میلگرد'],
    badExcelHeaderFa: 'گزارش پیشرفت سدهای مخزنی، دریایی و فولاد',
    badSectionLabelFa: 'سد مخملکوه (Merge)',
    badActivity1Fa: 'بتن‌ریزی سرریز و بدنه سد',
    badActivity2Fa: 'شمع‌کوبی اسکله بندرانزلی',
    csvHeaders: ['Record_ID', 'Date', 'Asset_Site', 'Activity', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['DMI-501', '2026-11-10', 'Makhmalkuh_Dam', 'Spillway_Concrete', '64', '52', 'Seasonal flood diversion hold'],
      ['DMI-502', '2026-11-11', 'Anzali_Marine', 'Breakwater_Armour', '72', '70', 'Sea swell paused barge 2d'],
      ['DMI-503', '2026-11-12', 'Kaveh_South_Kish', 'Steel_Meltshop_Fdn', '81', '76', 'Anchor bolt QA pending'],
      ['DMI-504', '2026-11-13', 'Bam_Water_Line', 'GRP_Pipe_Hydrotest', '88', '89', 'Passed pressure test']
    ],
    evmPackages: [
      { nameFa: 'انحراف آب و فرازبند سدها', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'بدنه سد مخملکوه و شهری‌کور', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'اسکله و موج‌شکن بندرانزلی/بوشهر', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'فونداسیون سنگین فولاد کاوه و سیمان', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'نصب ابزاردقیق سد و تحویل MDR', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'paya-dams-marine-hub'
  },
  paya_mep_tabiran_energy: {
    orgUnitFa: 'حوزه تأسیسات MEP، پست‌های برق و انرژی‌های نو (شرکت تابیران)',
    hubTitleFa: 'سامانه پایش پروژه‌های MEP تابیران، پست ۶۳kV و خورشیدی ۵MW',
    unitPluralFa: 'پروژه‌های تأسیساتی مترو، پست برق و نیروگاه',
    sourceANameFa: 'پروژه‌های تهویه مترو و پست یزدمهر',
    sourceBNameFa: 'نیروگاه خورشیدی ۵MW و پلاسمای سرد',
    sourceASlug: 'SHEET_ID_TABIRAN_MEP',
    sourceBSlug: 'SHEET_ID_SOLAR_PLASMA',
    rootFolderName: '00_Tabiran_MEP_Energy_Drive',
    sampleFolderA: '01_Metro_MEP_Substation63kV',
    sampleFolderB: '02_Solar_5MW_ColdPlasma',
    filePrefix: 'MEP_TBR',
    docTypeCode: 'EnergyMep',
    emailDomain: 'tabiran-mep.ir',
    emailSubjectKeywordsFa: ['گزارش MEP تابیران', 'تست سرد و گرم'],
    tabName: 'Reports',
    sheetDocName: 'TabiranMEP_Monitor',
    menuNameFa: 'سامانه MEP و انرژی',
    formTitleFa: 'فرم ثبت تست جت‌فن، رله پست ۶۳kV و تولید خورشیدی',
    formFieldsFa: ['نام پروژه MEP یا نیروگاه', 'پیشرفت نصب / تست (%)', 'شاخص راندمان یا ولتاژ/جریان', 'پانچ‌لیست باز الکتریکال/مکانیکال'],
    badExcelHeaderFa: 'گزارش پیشرفت پروژه‌های MEP تابیران و انرژی',
    badSectionLabelFa: 'مترو شیراز و یزدمهر (Merge)',
    badActivity1Fa: 'تست دود و جت‌فن ایستگاه مترو',
    badActivity2Fa: 'سنکرون اینورتر نیروگاه ۵MW',
    csvHeaders: ['Record_ID', 'Date', 'MEP_Project', 'System_Scope', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['MEP-601', '2026-11-10', 'Shiraz_Metro_Vent', 'JetFan_Smoke_Test', '89', '78', 'VFD panel harmonics tuning'],
      ['MEP-602', '2026-11-11', 'Yazdmehr_63kV', 'Relay_Protection_QA', '93', '94', 'Passed dispatch check'],
      ['MEP-603', '2026-11-12', 'Kaveh_Solar_5MW', 'Inverter_Grid_Sync', '91', '82', 'Dust fouling reduced output'],
      ['MEP-604', '2026-11-13', 'BabAlJavad_MEP', 'Chiller_Commissioning', '85', '85', 'Handover checklist clean']
    ],
    evmPackages: [
      { nameFa: 'طراحی و شاپ نقشه‌های MEP', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'اجرای تهویه و دفع دود مترو', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'تجهیز پست ۶۳kV و رله حفاظتی', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'نصب پنل‌های خورشیدی ۵MW کاوه', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'راه‌اندازی پلاسمای سرد و تست گرم', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'tabiran-mep-energy-hub'
  },
  paya_housing_urban: {
    orgUnitFa: 'بال سرمایه‌گذاری مسکن، برج‌سازی و بازآفرینی شهری',
    hubTitleFa: 'سامانه پایش بهای تمام‌شده، پیشرفت طبقات و پورتال مسکن',
    unitPluralFa: 'شرکت‌های بال مسکن (آتی‌ساز، خانه، عمران مسکن)',
    sourceANameFa: 'پروژه‌های آتی‌ساز و شهرک‌های شمال/اصفهان',
    sourceBNameFa: 'مجتمع‌های شرکت خانه و معین کوثر',
    sourceASlug: 'SHEET_ID_ATISAZ_OMRAN',
    sourceBSlug: 'SHEET_ID_KHANEH_KOWSAR',
    rootFolderName: '00_Paya_Housing_Shared_Drive',
    sampleFolderA: '01_Atisaz_Omran_Towns',
    sampleFolderB: '02_Khaneh_Urban_Renewal',
    filePrefix: 'HSG_W2',
    docTypeCode: 'HousingCost',
    emailDomain: 'paya-housing.ir',
    emailSubjectKeywordsFa: ['گزارش پیشرفت مسکن', 'بهای تمام‌شده و پورتال'],
    tabName: 'Reports',
    sheetDocName: 'PayaHousing_Monitor',
    menuNameFa: 'سامانه بال مسکن',
    formTitleFa: 'فرم گزارش پیشرفت طبقات، هزینه ساخت و تکمیل پورتال مسکن',
    formFieldsFa: ['شرکت تابعه / نام شهرک', 'سقف یا نازک‌کاری انجام‌شده (%)', 'انحراف بهای تمام‌شده هر مترمربع', 'تعداد واحد آماده تحویل یا پیش‌فروش'],
    badExcelHeaderFa: 'گزارش تجمیعی پروژه‌های بال مسکن و بازآفرینی',
    badSectionLabelFa: 'عمران مسکن اصفهان (Merge)',
    badActivity1Fa: 'سفت‌کاری و نازک‌کاری بلوک B',
    badActivity2Fa: 'ثبت شناسنامه در پورتال ابنیه',
    csvHeaders: ['Record_ID', 'Date', 'Housing_Sub', 'Development', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['HSG-701', '2026-11-10', 'Atisaz', 'DaryaKenar_Towers', '95', '94', 'Portal catalog digitization due'],
      ['HSG-702', '2026-11-11', 'Khaneh_Co', 'Commercial_Complex', '74', '63', 'Facade aluminum escalation'],
      ['HSG-703', '2026-11-12', 'Omran_Shomal', 'Coast_Villa_Phase2', '78', '70', 'Pre-sale cashflow gap'],
      ['HSG-704', '2026-11-13', 'Omran_Isfahan', 'Baharestan_Blocks', '76', '77', 'Elevator shaft accepted']
    ],
    evmPackages: [
      { nameFa: 'اخذ پروانه و آماده‌سازی زمین', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'اسکلت و سفت‌کاری بلوک‌های مسکونی', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'تأسیسات و نما در پروژه‌های آتی‌ساز/خانه', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'نازک‌کاری و محوطه‌سازی شهرک', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'ثبت کامل پورتال و تحویل به خریدار', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'paya-housing-wing-hub'
  },
  paya_kaveh_industrial_city: {
    orgUnitFa: 'شهر صنعتی و منطقه ویژه اقتصادی کاوه (۳۰۰۰ هکتار ساوه)',
    hubTitleFa: 'سامانه مدیریت زیرساخت کاوه، خورشیدی ۵MW و پلاسمای سرد',
    unitPluralFa: 'واحدهای مستقر، گمرک، آب و انرژی شهر صنعتی کاوه',
    sourceANameFa: 'نیروگاه خورشیدی ۵MW و شبکه برق کاوه',
    sourceBNameFa: 'تصفیه‌خانه پلاسمای سرد و امور سرمایه‌گذاران',
    sourceASlug: 'SHEET_ID_KAVEH_SOLAR',
    sourceBSlug: 'SHEET_ID_KAVEH_PLASMA',
    rootFolderName: '00_Kaveh_SEZ_Shared_Drive',
    sampleFolderA: '01_Kaveh_5MW_Solar_Grid',
    sampleFolderB: '02_Kaveh_ColdPlasma_SEZ',
    filePrefix: 'KAVEH',
    docTypeCode: 'KavehOps',
    emailDomain: 'kaveh-city.ir',
    emailSubjectKeywordsFa: ['گزارش شهر صنعتی کاوه', 'هشدار پساب یا شبکه'],
    tabName: 'Reports',
    sheetDocName: 'KavehCity_Monitor',
    menuNameFa: 'سامانه شهر صنعتی کاوه',
    formTitleFa: 'فرم پایش بار انرژی، کیفیت پساب پلاسمای سرد و استعلام کاوه',
    formFieldsFa: ['زون صنعتی / واحد مستقر', 'تولید خورشیدی یا کاهش COD پساب (%)', 'درخواست سرمایه‌گذار / گمرک منطقه ویژه', 'اقدام فوری تیم بهره‌برداری'],
    badExcelHeaderFa: 'گزارش بهره‌برداری زیرساخت شهر صنعتی کاوه',
    badSectionLabelFa: 'منطقه ویژه کاوه (Merge)',
    badActivity1Fa: 'تولید روزانه نیروگاه ۵ مگاواتی',
    badActivity2Fa: 'بازچرخانی پساب تصفیه‌خانه پلاسمای سرد',
    csvHeaders: ['Record_ID', 'Date', 'Kaveh_Unit', 'Asset_Scope', 'Planned_Pct', 'Actual_Pct', 'Bottleneck_Note'],
    csvRows: [
      ['KAV-801', '2026-11-10', 'Solar_Plant_5MW', 'Peak_Grid_Injection', '91', '88', 'Panel wash scheduled'],
      ['KAV-802', '2026-11-11', 'Cold_Plasma_1405', 'COD_Reduction_88Pct', '88', '89', 'Reuse water SLA met'],
      ['KAV-803', '2026-11-12', 'SEZ_Customs_Gate', 'Investor_Permits', '85', '70', '3 environmental clearances due'],
      ['KAV-804', '2026-11-13', 'Utility_Water_Net', 'Industrial_Flow_Meter', '92', '92', 'Zero leakage detected']
    ],
    evmPackages: [
      { nameFa: 'شبکه توزیع آب، برق و گمرک کاوه', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'احداث و سنکرون نیروگاه ۵MW', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'تصفیه‌خانه پساب پلاسمای سرد', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'پاسخگویی و اتصال واحدهای مستقر', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'بازچرخانی آب سبز و داشبورد کاوه', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'kaveh-sez-smart-hub'
  },

  // ---------------- GENERAL_EVERYDAY ----------------
  general_family_parenting: {
    orgUnitFa: 'برنامه آموزشی کودک، تکالیف و هماهنگی والدین',
    hubTitleFa: 'سامانه هوشمند برنامه‌ریزی آموزش، اسکرین‌تایم و رشد کودک',
    unitPluralFa: 'دروس، فعالیت‌های هفتگی و عادت‌های کودک',
    sourceANameFa: 'برنامه درسی و قصه‌های آموزشی',
    sourceBNameFa: 'تقویم اسکرین‌تایم و بازی‌های فکری',
    sourceASlug: 'SHEET_ID_KIDS_STUDY',
    sourceBSlug: 'SHEET_ID_PLAY_HABITS',
    rootFolderName: '00_Family_Kids_Shared_Drive',
    sampleFolderA: '01_School_Homework_Stories',
    sampleFolderB: '02_Weekly_Play_Habits',
    filePrefix: 'KIDS',
    docTypeCode: 'ParentingLog',
    emailDomain: 'family-hub.local',
    emailSubjectKeywordsFa: ['برنامه هفتگی کودک', 'تکلیف مدرسه'],
    tabName: 'Reports',
    sheetDocName: 'FamilyParenting_Tracker',
    menuNameFa: 'سامانه والدین هوشمند',
    formTitleFa: 'فرم ثبت پیشرفت درس، مطالعه و زمان بازی کودک',
    formFieldsFa: ['نام درس یا مهارت', 'دقایق مطالعه با شوق', 'زمان بازی/صفحه نمایش (دقیقه)', 'نکته تشویقی یا بازی پیشنهادی'],
    badExcelHeaderFa: 'جدول هفتگی تکالیف و بازی‌های کودک',
    badSectionLabelFa: 'دروس پایه (Merge)',
    badActivity1Fa: 'ریاضی و داستان کسرها',
    badActivity2Fa: 'کاردستی و آزمایش علوم',
    csvHeaders: ['Record_ID', 'Date', 'Subject', 'Activity_Type', 'Planned_Min', 'Actual_Min', 'Parent_Note'],
    csvRows: [
      ['KID-101', '2026-11-10', 'Math_Fractions', 'Story_Game', '30', '35', 'Loved pizza story analogy'],
      ['KID-102', '2026-11-11', 'Reading_Farsi', 'Bedtime_Tale', '25', '25', 'Completed chapter 3'],
      ['KID-103', '2026-11-12', 'Science_Water', 'Home_Experiment', '30', '18', 'Tired after school - retry Fri'],
      ['KID-104', '2026-11-13', 'English_Words', 'Flashcard_Play', '20', '22', 'Zero screen tantrum']
    ],
    evmPackages: [
      { nameFa: 'روتین صبحگاهی و آمادگی مدرسه', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'آموزش ریاضی و علوم با قصه', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'مطالعه آزاد و مهارت‌آموزی', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'کنترل اسکرین‌تایم و بازی هدفمند', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'تفریح آخر هفته و مرور ماهانه', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'smart-parenting-hub'
  },
  general_household_finance: {
    orgUnitFa: 'اقتصاد خانوار، بودجه‌بندی ۵۰/۳۰/۲۰ و سبد خرید بدون دورریز',
    hubTitleFa: 'سامانه هوشمند مدیریت هزینه‌ها، پس‌انداز و موجودی یخچال خانواده',
    unitPluralFa: 'دسته‌های هزینه، سبد خرید و صندوق‌های پس‌انداز',
    sourceANameFa: 'هزینه‌های خوراکی و خرید هفتگی',
    sourceBNameFa: 'قبض‌ها، اقساط و صندوق پس‌انداز سفر',
    sourceASlug: 'SHEET_ID_GROCERY_LOG',
    sourceBSlug: 'SHEET_ID_FAMILY_SAVINGS',
    rootFolderName: '00_Family_Budget_Shared_Drive',
    sampleFolderA: '01_Monthly_Expenses_Invoices',
    sampleFolderB: '02_Savings_ZeroWaste_Plan',
    filePrefix: 'BUDGET',
    docTypeCode: 'ExpenseSheet',
    emailDomain: 'family-finance.local',
    emailSubjectKeywordsFa: ['رسید خرید', 'صورتحساب ماهانه'],
    tabName: 'Reports',
    sheetDocName: 'FamilyBudget_Monitor',
    menuNameFa: 'سامانه بودجه خانواده',
    formTitleFa: 'فرم سریع ثبت خرید روزانه، قبوض و کنترل سقف بودجه ۵۰/۳۰/۲۰',
    formFieldsFa: ['دسته هزینه (ضروری/تفریح/پس‌انداز)', 'مبلغ هزینه یا بودجه (تومان)', 'آیا خرید برنامه‌ریزی‌شده بود؟', 'توضیح یا صرفه‌جویی به‌دست‌آمده'],
    badExcelHeaderFa: 'جدول هزینه‌ها و خرید ماهانه خانواده',
    badSectionLabelFa: 'خوراکی و منزل (Merge)',
    badActivity1Fa: 'خرید میوه و پروتئین هفته',
    badActivity2Fa: 'قبوض و شارژ ساختمان',
    csvHeaders: ['Record_ID', 'Date', 'Category', 'Item_Group', 'Budget_M', 'Actual_M', 'Savings_Note'],
    csvRows: [
      ['FIN-101', '2026-11-10', 'Needs_50', 'Groceries_Weekly', '8.0', '7.2', 'Saved 800k via meal list'],
      ['FIN-102', '2026-11-11', 'Needs_50', 'Bills_Utilities', '4.5', '4.5', 'Paid on due date'],
      ['FIN-103', '2026-11-12', 'Wants_30', 'Dining_Delivery', '3.0', '4.2', 'Over budget - cook at home'],
      ['FIN-104', '2026-11-13', 'Savings_20', 'Travel_Emergency_Fund', '5.0', '5.0', 'Auto-transferred to fund']
    ],
    evmPackages: [
      { nameFa: 'مسکن، قبوض و هزینه‌های ثابت', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'سبد خرید هفتگی و صفر دورریز', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'آموزش، درمان و حمل‌ونقل', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'تفریح و خریدهای انتخابی (۳۰٪)', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'صندوق پس‌انداز و سفر سالیانه', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'family-budget-ai-hub'
  },
  general_travel_lifestyle: {
    orgUnitFa: 'برنامه‌ریزی سفر خانوادگی، شکار بلیت و مدیریت بودجه تعطیلات',
    hubTitleFa: 'سامانه هوشمند برنامه‌ریزی سفر، چک‌لیست چمدان و هزینه اقامت',
    unitPluralFa: 'مسیرهای سفر، رزروها و برنامه روزبه‌روز گردش',
    sourceANameFa: 'مقایسه نرخ بلیت و اقامتگاه',
    sourceBNameFa: 'برنامه روزانه گردش و چک‌لیست چمدان',
    sourceASlug: 'SHEET_ID_FLIGHT_HOTEL',
    sourceBSlug: 'SHEET_ID_ITINERARY',
    rootFolderName: '00_Travel_Plans_Shared_Drive',
    sampleFolderA: '01_Tickets_Hotels_Compare',
    sampleFolderB: '02_Daily_Itinerary_Checklist',
    filePrefix: 'TRV01',
    docTypeCode: 'TripPlan',
    emailDomain: 'travel-notes.local',
    emailSubjectKeywordsFa: ['رزرو بلیت و هتل', 'برنامه سفر'],
    tabName: 'Reports',
    sheetDocName: 'TravelPlanner_Monitor',
    menuNameFa: 'سامانه برنامه‌ریزی سفر',
    formTitleFa: 'فرم ثبت هزینه رزروها، جاذبه‌ها و اقلام چمدان سفر',
    formFieldsFa: ['بخش سفر (پرواز/اقامت/غذا/گشت)', 'برآورد هزینه در برابر سقف بودجه', 'ساعت مناسب کودک و استراحت', 'لینک رزرو یا چک‌لیست مدرک'],
    badExcelHeaderFa: 'برنامه و بودجه سفر ۴ روزه خانوادگی',
    badSectionLabelFa: 'روز اول و دوم (Merge)',
    badActivity1Fa: 'رزرو پرواز و هتل ساحلی',
    badActivity2Fa: 'تور تفریحی و رستوران محلی',
    csvHeaders: ['Record_ID', 'Date', 'Trip_Day', 'Booking_Item', 'Budget_M', 'Actual_M', 'Trip_Note'],
    csvRows: [
      ['TRV-101', '2026-11-10', 'Pre_Trip', 'Flight_Tickets_3Pax', '14.0', '12.5', 'Booked mid-week discount'],
      ['TRV-102', '2026-11-11', 'Day_01', 'Eco_Boutique_Hotel', '9.0', '9.0', 'Confirmed near park'],
      ['TRV-103', '2026-11-12', 'Day_02', 'Waterpark_Excursion', '3.5', '4.3', 'Added snack budget'],
      ['TRV-104', '2026-11-13', 'Pre_Trip', 'Luggage_FirstAid_Check', '1.5', '1.4', '100% packed']
    ],
    evmPackages: [
      { nameFa: 'تحقیق مقصد و خرید بلیت اقتصادی', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'رزرو اقامتگاه مناسب خانواده', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'برنامه‌ریزی گشت‌های روزانه', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'انتخاب رستوران‌های اصیل محلی', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'چمدان، مدارک و مرور هزینه‌ها', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'smart-travel-ai-hub'
  },
  general_viral_content: {
    orgUnitFa: 'استودیو تولید محتوای وایرال، سناریو ریلز و تقویم شبکه‌های اجتماعی',
    hubTitleFa: 'سامانه مدیریت تقویم محتوا، نرخ حفظ مخاطب (Retention) و ایده‌های وایرال',
    unitPluralFa: 'کمپین‌ها، ریلزها و قلاب‌های ۳ ثانیه اول',
    sourceANameFa: 'بانک ایده‌ها و قلاب‌های ۳ ثانیه‌ای',
    sourceBNameFa: 'آمار بازدید و نرخ تعامل پست‌ها',
    sourceASlug: 'SHEET_ID_HOOK_BANK',
    sourceBSlug: 'SHEET_ID_REELS_METRICS',
    rootFolderName: '00_Content_Studio_Shared_Drive',
    sampleFolderA: '01_Scripts_And_Hooks',
    sampleFolderB: '02_Analytics_Calendar',
    filePrefix: 'CNT01',
    docTypeCode: 'ContentCal',
    emailDomain: 'creator-studio.local',
    emailSubjectKeywordsFa: ['تقویم محتوا', 'سناریو ریلز'],
    tabName: 'Reports',
    sheetDocName: 'CreatorStudio_Monitor',
    menuNameFa: 'سامانه تولید محتوا',
    formTitleFa: 'فرم ثبت ایده ریلز، قلاب ۳ ثانیه‌ای و آمار تعامل',
    formFieldsFa: ['موضوع و پلتفرم (Instagram/YouTube)', 'نوع قلاب ۳ ثانیه اول', 'نرخ تعامل / هدف بازدید', 'وضعیت فیلم‌برداری و انتشار'],
    badExcelHeaderFa: 'تقویم انتشار و تحلیل ریلزهای ماهانه',
    badSectionLabelFa: 'کمپین آبان (Merge)',
    badActivity1Fa: 'ریلز ترفند صرفه‌جویی ۳ سوته',
    badActivity2Fa: 'کپشن و هشتگ‌پردازی هوشمند',
    csvHeaders: ['Record_ID', 'Date', 'Platform', 'Content_Topic', 'Target_Views_K', 'Actual_Views_K', 'Creator_Note'],
    csvRows: [
      ['VID-101', '2026-11-10', 'Instagram_Reels', '3_Money_Leaks_Hook', '25', '42', 'Strong 3-sec question hook'],
      ['VID-102', '2026-11-11', 'YouTube_Shorts', 'Zero_Waste_Meal_Prep', '15', '16', 'High save-to-view ratio'],
      ['VID-103', '2026-11-12', 'Instagram_Carousel', 'AI_Prompt_Guide', '20', '11', 'First slide text too dense'],
      ['VID-104', '2026-11-13', 'Telegram_Channel', 'Weekly_Prompt_Pack', '10', '12', 'Great share rate']
    ],
    evmPackages: [
      { nameFa: 'شکار ترند و بانک قلاب ۳ ثانیه‌ای', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'سناریونویسی و B-Roll ریلزها', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'ضبط و تدوین ریتمیک ویدیو', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'کپشن‌نویسی و Call-to-Action', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'تحلیل آمار و تکرار فرمت موفق', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'viral-content-ai-hub'
  },
  general_ecommerce_retail: {
    orgUnitFa: 'سامانه خرید هوشمند آنلاین، مقایسه قیمت و شکار تخفیف واقعی',
    hubTitleFa: 'داشبورد مقایسه فروشگاه‌ها، ممیزی نظرات کاربران و کدهای تخفیف',
    unitPluralFa: 'اقلام مورد نیاز، فروشگاه‌ها و تاریخچه قیمت',
    sourceANameFa: 'لیست مقایسه قیمت ۵ فروشگاه برتر',
    sourceBNameFa: 'تحلیل نقدهای واقعی و کدهای تخفیف',
    sourceASlug: 'SHEET_ID_PRICE_COMPARE',
    sourceBSlug: 'SHEET_ID_COUPONS_REVIEWS',
    rootFolderName: '00_Smart_Shopping_Shared_Drive',
    sampleFolderA: '01_Price_History_Logs',
    sampleFolderB: '02_Warranty_Receipts',
    filePrefix: 'SHOP',
    docTypeCode: 'PriceWatch',
    emailDomain: 'smart-buyer.local',
    emailSubjectKeywordsFa: ['تخفیف شگفت‌انگیز', 'فاکتور خرید گارانتی'],
    tabName: 'Reports',
    sheetDocName: 'SmartShopping_Monitor',
    menuNameFa: 'سامانه خرید هوشمند',
    formTitleFa: 'فرم ثبت قیمت فروشگاه‌ها و بررسی اصالت کالا',
    formFieldsFa: ['نام کالا و مدل دقیق', 'کف قیمت مشاهده‌شده در فروشگاه', 'امتیاز واقعی خریداران (بدون فیک)', 'مهلت کد تخفیف یا گارانتی'],
    badExcelHeaderFa: 'جدول مقایسه قیمت و نقد خرید لوازم منزل',
    badSectionLabelFa: 'لوازم برقی (Merge)',
    badActivity1Fa: 'مقایسه قیمت در دیجی‌کالا و ترب',
    badActivity2Fa: 'بررسی شکایت‌های گارانتی',
    csvHeaders: ['Record_ID', 'Date', 'Store_Name', 'Product_Model', 'Target_Price_M', 'Found_Price_M', 'Buyer_Note'],
    csvRows: [
      ['SHP-101', '2026-11-10', 'Store_Alpha', 'Espresso_Maker_X', '12.0', '10.6', 'Coupon saved 1.4M'],
      ['SHP-102', '2026-11-11', 'Store_Beta', 'Air_Purifier_Pro', '18.0', '18.0', 'Official warranty verified'],
      ['SHP-103', '2026-11-12', 'Store_Gamma', 'Headphones_ANC', '6.5', '7.9', 'Fake reviews flagged - skip'],
      ['SHP-104', '2026-11-13', 'Store_Alpha', 'Ergonomic_Chair', '9.5', '9.2', 'Ready to order']
    ],
    evmPackages: [
      { nameFa: 'فهرست نیاز واقعی و بودجه خرید', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'رصد قیمت ۵ فروشگاه و تاریخچه', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'فیلتر نظرات تقلبی و گارانتی', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'کشف کد تخفیف و خرید در کف قیمت', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'بایگانی فاکتور و گارانتی دیجیتال', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'smart-shopping-ai-hub'
  },
  general_health_nutrition: {
    orgUnitFa: 'برنامه‌ریزی تغذیه سالم، وعده‌های غذایی خانواده و تناسب اندام',
    hubTitleFa: 'سامانه پایش تغذیه هفتگی، کالری و تمرین ۱۵ دقیقه‌ای منزل',
    unitPluralFa: 'وعده‌های غذایی، سبد خرید سالم و جلسات ورزش',
    sourceANameFa: 'برنامه غذایی هفتگی متناسب با ذائقه',
    sourceBNameFa: 'ثبت ورزش ۱۵ دقیقه‌ای و میزان قند/فست‌فود',
    sourceASlug: 'SHEET_ID_MEAL_PLAN',
    sourceBSlug: 'SHEET_ID_FITNESS_LOG',
    rootFolderName: '00_Health_Nutrition_Shared_Drive',
    sampleFolderA: '01_Weekly_Meal_Menus',
    sampleFolderB: '02_Workouts_Checkups',
    filePrefix: 'HLTH',
    docTypeCode: 'HealthLog',
    emailDomain: 'wellness-hub.local',
    emailSubjectKeywordsFa: ['برنامه تغذیه هفته', 'نتیجه آزمایش سلامت'],
    tabName: 'Reports',
    sheetDocName: 'FamilyHealth_Monitor',
    menuNameFa: 'سامانه سلامت و تغذیه',
    formTitleFa: 'فرم ثبت وعده سالم روزانه، پروتئین و ورزش ۱۵ دقیقه‌ای',
    formFieldsFa: ['وعده / روز هفته', 'تامین پروتئین و فیبر (امتیاز)', 'دقایق ورزش خانگی انجام‌شده', 'مصرف فست‌فود یا جایگزین سالم'],
    badExcelHeaderFa: 'برنامه هفتگی غذا و ورزش خانواده',
    badSectionLabelFa: 'هفته سوم آبان (Merge)',
    badActivity1Fa: 'ناهار کم‌روغن و پرپروتئین',
    badActivity2Fa: 'تمرین کششی ۱۵ دقیقه‌ای عصر',
    csvHeaders: ['Record_ID', 'Date', 'Meal_Workout', 'Focus_Metric', 'Target_Score', 'Actual_Score', 'Wellness_Note'],
    csvRows: [
      ['HLT-101', '2026-11-10', 'Breakfast_Oats', 'Protein_Fiber_g', '30', '32', 'Kids liked cinnamon apple'],
      ['HLT-102', '2026-11-11', 'Home_Mobility', 'Workout_Minutes', '20', '20', 'Consistent 7-day streak'],
      ['HLT-103', '2026-11-12', 'Dinner_Quick', 'Zero_FastFood', '100', '60', 'Late work -> prepped wrap'],
      ['HLT-104', '2026-11-13', 'Hydration_Log', 'Water_Glasses', '8', '8', 'Energy level improved']
    ],
    evmPackages: [
      { nameFa: 'ثبت ذائقه و اهداف سلامت اعضا', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'چیدمان منوی هفتگی و خرید سالم', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'روتین ۱۵ دقیقه‌ای ورزش در منزل', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'کاهش تدریجی قند و فست‌فود', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'پایش ماهانه انرژی و چکاپ‌ها', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'family-health-ai-hub'
  },
  general_personal_productivity: {
    orgUnitFa: 'مدیریت زمان، بلوک‌بندی ۳۰ دقیقه‌ای (Time-Boxing) و عادت‌سازی',
    hubTitleFa: 'سامانه پایش بلوک‌های تمرکز عمیق و غلبه بر اهمال‌کاری',
    unitPluralFa: 'بلوک‌های کار عمیق و اهداف هفتگی',
    sourceANameFa: 'برنامه بلوک‌های ۳۰ دقیقه‌ای روزانه',
    sourceBNameFa: 'پایش اسکرین‌تایم و انجام مهم‌ترین کار روز',
    sourceASlug: 'SHEET_ID_TIMEBOX',
    sourceBSlug: 'SHEET_ID_HABIT_STREAK',
    rootFolderName: '00_Productivity_Shared_Drive',
    sampleFolderA: '01_Daily_TimeBoxing',
    sampleFolderB: '02_Weekly_Reviews',
    filePrefix: 'PROD',
    docTypeCode: 'FocusLog',
    emailDomain: 'focus-hub.local',
    emailSubjectKeywordsFa: ['مرور هفتگی اهداف', 'برنامه فردا'],
    tabName: 'Reports',
    sheetDocName: 'Productivity_Monitor',
    menuNameFa: 'سامانه تمرکز و زمان',
    formTitleFa: 'فرم ثبت بلوک تمرکز پومودورو و تسک شماره ۱ روز',
    formFieldsFa: ['نام کار عمیق / هدف', 'تعداد بلوک ۳۰ دقیقه‌ای', 'انجام قبل از ۱۲ ظهر؟ (بله/خیر)', 'عامل حواس‌پرتی و راه‌حل'],
    badExcelHeaderFa: 'گزارش هفتگی تمرکز و کارهای انجام‌شده',
    badSectionLabelFa: 'دوشنبه تا چهارشنبه (Merge)',
    badActivity1Fa: 'بلوک کار عمیق بدون موبایل',
    badActivity2Fa: 'مرور فهرست ۳ کار طلایی فردا',
    csvHeaders: ['Record_ID', 'Date', 'Focus_Area', 'Task_Name', 'Planned_Min', 'Actual_Min', 'Focus_Note'],
    csvRows: [
      ['PRD-101', '2026-11-10', 'Deep_Work', 'Proposal_Drafting', '90', '95', 'Phone in other room worked'],
      ['PRD-102', '2026-11-11', 'Learning', 'AI_Skill_Practice', '45', '45', 'Finished before noon'],
      ['PRD-103', '2026-11-12', 'Admin_Batch', 'Inbox_Zero_30Min', '30', '55', 'Too many chats interrupted'],
      ['PRD-104', '2026-11-13', 'Evening_Review', 'Plan_Top3_Tomorrow', '15', '15', '7-day streak active']
    ],
    evmPackages: [
      { nameFa: 'ممیزی بلوک‌های ۳۰ دقیقه‌ای فعلی', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'اجرای مهم‌ترین کار قبل از ظهر', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'کاهش ۲ ساعته اسکرین‌تایم گوشی', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'تجمیع کارهای اداری در یک بلوک', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'مرور یکشنبه‌ها و تنظیم عادت', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'personal-focus-ai-hub'
  },
  general_customer_care: {
    orgUnitFa: 'ارتباطات محترمانه، مذاکره روزمره و پیگیری تعهدات (NVC)',
    hubTitleFa: 'سامانه پیگیری مذاکرات روزمره، اجاره‌بها و نامه‌نگاری محترمانه',
    unitPluralFa: 'پرونده‌های ارتباطی، پیگیری طلب و توافقات',
    sourceANameFa: 'بانک قالب پیام‌های مؤدبانه و قاطع',
    sourceBNameFa: 'تقویم پیگیری تعهدات و سررسیدها',
    sourceASlug: 'SHEET_ID_NVC_TEMPLATES',
    sourceBSlug: 'SHEET_ID_FOLLOWUPS',
    rootFolderName: '00_Negotiation_Comms_Drive',
    sampleFolderA: '01_Polite_Message_Scripts',
    sampleFolderB: '02_Commitments_Followups',
    filePrefix: 'COMM',
    docTypeCode: 'FollowUp',
    emailDomain: 'comms-hub.local',
    emailSubjectKeywordsFa: ['پیگیری توافق', 'یادآور سررسید محترمانه'],
    tabName: 'Reports',
    sheetDocName: 'NegotiationFollowup_Monitor',
    menuNameFa: 'سامانه پیگیری و مذاکره',
    formTitleFa: 'فرم ثبت موقعیت مذاکره، مهلت پیگیری و لحن مناسب',
    formFieldsFa: ['طرف مقابل / موضوع گفتگو', 'هدف توافق (تخفیف/بازپرداخت/مرز)', 'تاریخ یادآور پیگیری محترمانه', 'نتیجه و حفظ کیفیت رابطه'],
    badExcelHeaderFa: 'لیست پیگیری تعهدات و مذاکرات روزمره',
    badSectionLabelFa: 'امور ملکی و کاری (Merge)',
    badActivity1Fa: 'تمدید اجاره‌نامه با نرخ منصفانه',
    badActivity2Fa: 'یادآوری دوستانه تسویه قرض',
    csvHeaders: ['Record_ID', 'Date', 'Topic_Type', 'Counterparty', 'Target_Days', 'Elapsed_Days', 'Outcome_Note'],
    csvRows: [
      ['COM-101', '2026-11-10', 'Rent_Renewal', 'Landlord_Negotiation', '10', '7', 'Agreed 18% below market'],
      ['COM-102', '2026-11-11', 'Loan_Recovery', 'Friend_Installment_1', '15', '15', 'First tranche received warmly'],
      ['COM-103', '2026-11-12', 'Client_Scope', 'Polite_No_Boundary', '5', '8', 'Draft NVC reply ready'],
      ['COM-104', '2026-11-13', 'Service_Claim', 'Warranty_Escalation', '7', '6', 'Full replacement approved']
    ],
    evmPackages: [
      { nameFa: 'شفاف‌سازی فکت‌ها و هدف مذاکره', bac: 400, planPct: 1, actualPct: 1, ac: 420 },
      { nameFa: 'طراحی ۳ گزینه پیام NVC بدون تنش', bac: 600, planPct: 0.8, actualPct: 0.7, ac: 450 },
      { nameFa: 'پیشنهاد مصالحه برد-برد هاروارد', bac: 300, planPct: 0.5, actualPct: 0.4, ac: 140 },
      { nameFa: 'تقویم یادآور سررسید محترمانه', bac: 500, planPct: 0.3, actualPct: 0.3, ac: 140 },
      { nameFa: 'جمع‌بندی توافق مکتوب و حفظ رابطه', bac: 200, planPct: 0.2, actualPct: 0.1, ac: 30 }
    ],
    repoSlug: 'everyday-negotiation-ai-hub'
  }
};

export interface RoleToneBundle {
  roleFocusBannerFa: string;
  roleDecisionLensFa: string;
  roleQueryOrderFa: string;
  roleSlideAudienceFa: string;
  roleScriptActionFa: string;
}

const ROLE_TONE_BY_ID: Record<EngineeringRoleId, RoleToneBundle> = {
  director: {
    roleFocusBannerFa: 'نگاه کلان پورتفوی، حاشیه ریسک مالی و خلاصه تصمیم‌گیری هیئت‌مدیره',
    roleDecisionLensFa: 'شاخص CPI/SPI کلان، برآورد هزینه نهایی (EAC) و مصوبات فوری سطح مدیریت',
    roleQueryOrderFa: 'گزارش خلاصه و اولویت‌دار موارد بحرانی برای تصمیم‌گیری در جلسه مدیریت',
    roleSlideAudienceFa: 'هیئت‌مدیره و مدیران ارشد',
    roleScriptActionFa: 'ارسال گزارش خلاصه انحراف بودجه/برنامه به همراه دعوت‌نامه جلسه تصمیم‌گیری به مدیران'
  },
  lead_superintendent: {
    roleFocusBannerFa: 'هماهنگی جبهه‌های کاری، رفع گلوگاه‌های میدانی و تخصیص منابع بین شیفت‌ها/واحدها',
    roleDecisionLensFa: 'تأخیرهای عملیاتی هفته جاری، تداخل منابع و برنامه اقدام جبرانی ۷۲ ساعته',
    roleQueryOrderFa: 'فهرست گلوگاه‌های باز جبهه‌ها مرتب‌شده بر اساس بیشترین تاخیر برای هماهنگی میدانی',
    roleSlideAudienceFa: 'سرپرستان واحدها و جلسه هماهنگی هفتگی',
    roleScriptActionFa: 'ثبت رویداد هماهنگی منابع و هشدار به سرپرست واحد هنگام افت پیشرفت'
  },
  technical_engineer: {
    roleFocusBannerFa: 'دقت محاسباتی، تطبیق استانداردها/اسناد و یکدست‌سازی جدول خام بدون خطای عددی',
    roleDecisionLensFa: 'مغایرت‌های دیتای ورودی، فرمول‌های EVM/QUERY و مستندسازی قابل دفاع',
    roleQueryOrderFa: 'جدول ممیزی دقیق موارد دارای اختلاف برنامه و واقعی همراه با دلیل ثبت‌شده',
    roleSlideAudienceFa: 'تیم دفتر فنی، کنترل پروژه و ممیزی اسناد',
    roleScriptActionFa: 'ساخت خودکار درختواره پوشه‌های استاندارد و ارسال هشدار کسری مدرک یا خطای داده'
  },
  site_operator: {
    roleFocusBannerFa: 'اجرای سریع خط مقدم، ورود داده بی‌خطا با فرم، و هشدار فوری عبور از خط قرمزها',
    roleDecisionLensFa: 'چک‌لیست روزانه شیفت، حدود مجاز عملیاتی و گزارش فوری ناهنجاری در محل',
    roleQueryOrderFa: 'فهرست قرمز موارد نیازمند توقف یا اقدام فوری در خط مقدم امروز',
    roleSlideAudienceFa: 'تیم اجرایی خط مقدم و جلسه ایمنی/کیفی شیفت',
    roleScriptActionFa: 'اعلان فوری عبور پارامتر از حد مجاز به مسئول شیفت و ثبت در تقویم بازرسی'
  }
};

export interface WorkspaceContextAdaptation {
  trackId: IndustryTrackId;
  disciplineId: DisciplineId;
  roleId: EngineeringRoleId;
  trackTitleFa: string;
  trackShortFa: string;
  disciplineTitleFa: string;
  disciplineShortFa: string;
  roleTitleFa: string;
  roleShortFa: string;
  roleChallengeFa: string;
  roleCoreConcernFa: string;
  roleDeliverableFa: string;
  primaryStandardFa: string;
  primaryKpiFa: string;
  secondaryKpiFa: string;
  businessProblemFa: string;
  profile: DisciplineWorkspaceProfile;
  roleTone: RoleToneBundle;
  isEveryday: boolean;
  statusOptionsFa: [string, string, string];
  subFolders: Array<{ code: string; descFa: string }>;
  folderTreeBlueprint: string;
  sampleFileName: string;
  gmailFilterQuery: string;
  contactMentionFa: string;
  cleanCsvFileName: string;
  cleanCsvContent: string;
  importRangeFormula: string;
  consolidatedQueryFormula: string;
  driveFolderGeneratorScript: string;
  alertEmailCalendarScript: string;
  markdownCheatsheet: string;
  mermaidWorkflowSnippet: string;
  readmeMd: string;
  commitMessageSamples: string;
  staticDashboardHtml: string;
  punchCommitExample: string;
  releaseNotesSample: string;
  masterOrchestrationPrompt: string;
  aiPrompts: {
    s1_1_map: string;
    s1_1_audit: string;
    s1_2_evm_calc: string;
    s1_2_vba_gen: string;
    s1_2_vba_debug: string;
    s1_2_js_html: string;
    s1_2_office_scripts_gen: string;
    s1_2_coach_tutor: string;
    s1_2_coach_quiz: string;
    s1_2_coach_data: string;
    s1_2_coach_review: string;
    s1_3_drive_tree: string;
    s1_3_drive_audit: string;
    s1_4_clean_csv: string;
    s1_4_forms_validation: string;
    s1_4_query_importrange: string;
    s1_5_slides_commentary: string;
    s1_5_gmail_calendar_docs: string;
    s1_6_apps_script: string;
    s1_6_apps_script_extend: string;
    s1_7_colab_ml: string;
    s2_1_md_mermaid: string;
    s2_2_git_commit_pr: string;
    s2_3_static_html: string;
    s2_4_issues_release: string;
  };
}

export function resolveEffectiveDisciplineForTrack(
  trackId: IndustryTrackId,
  disciplineId?: DisciplineId
): DisciplineId {
  if (disciplineId) {
    const meta = getDisciplineMetadata(disciplineId);
    if (meta.trackId === trackId) return disciplineId;
  }
  if (trackId === 'ENERGY_PETRO') return 'petro_process_safety';
  if (trackId === 'GENERAL_EVERYDAY') return 'general_household_finance';
  if (trackId === 'PAYA_SAMAN_PARS') return 'paya_portfolio_pmo';
  return 'civil_tbm_tunnel';
}

export function getWorkspaceAdaptation(
  trackId: IndustryTrackId = 'CIVIL_INFRA',
  disciplineId?: DisciplineId,
  roleId: EngineeringRoleId = 'technical_engineer'
): WorkspaceContextAdaptation {
  const effectiveDiscipline = resolveEffectiveDisciplineForTrack(trackId, disciplineId);
  const track = INDUSTRY_TRACKS[trackId] || INDUSTRY_TRACKS.CIVIL_INFRA;
  const meta = getDisciplineMetadata(effectiveDiscipline);
  const example = getDisciplineExampleContent(effectiveDiscipline);
  const roleMeta = getRoleDisplayMeta(roleId, trackId);
  const roleProfile = getRoleChallengeProfile(roleId, trackId);
  const profile =
    DISCIPLINE_WORKSPACE_PROFILES[effectiveDiscipline] ||
    DISCIPLINE_WORKSPACE_PROFILES.civil_tbm_tunnel;
  const roleTone = ROLE_TONE_BY_ID[roleId] || ROLE_TONE_BY_ID.technical_engineer;
  const isEveryday = trackId === 'GENERAL_EVERYDAY';

  const primaryStandardFa =
    meta.governingStandardsFa[0] || track.governingStandardsFa[0] || 'استاندارد مرجع';
  const primaryKpiFa = meta.performanceMetricsFa[0] || 'شاخص کلیدی پیشرفت';
  const secondaryKpiFa = meta.performanceMetricsFa[1] || primaryKpiFa;

  const statusOptionsFa: [string, string, string] = isEveryday
    ? ['طبق برنامه', 'نزدیک سقف / تاخیر', 'بحرانی / فوری']
    : ['عادی', 'نیازمند پیگیری', 'بحرانی'];

  const subFolders = isEveryday ? DEFAULT_SUBFOLDERS_EVERYDAY : DEFAULT_SUBFOLDERS_ENGINEERING;

  const sampleFileName = `2026-11_${profile.filePrefix}_${profile.docTypeCode}_${roleId === 'director' ? 'Exec' : roleId === 'site_operator' ? 'Field' : 'Rev01'}.xlsx`;

  const folderTreeBlueprint = `${profile.rootFolderName}/
├── 01_Active_Units/
│   ├── ${profile.sampleFolderA}/
│   │   ├── ${subFolders[0].code}/
│   │   ├── ${subFolders[1].code}/
│   │   └── ${subFolders[2].code}/
│   └── ${profile.sampleFolderB}/
│       ├── ${subFolders[0].code}/
│       ├── ${subFolders[1].code}/
│       └── ${subFolders[2].code}/
├── 02_Master_Sheets_Dashboard/
└── 03_Executive_Reports_Slides/

Naming Standard (Machine-Readable · ${roleMeta.shortFa}):
YYYY-MM_UnitCode_DocType_RevXX.xlsx
Example: ${sampleFileName}`;

  const gmailFilterQuery = isEveryday
    ? `subject:("${profile.emailSubjectKeywordsFa[0]}" OR "${profile.emailSubjectKeywordsFa[1]}") has:attachment`
    : `from:(*@${profile.emailDomain}) OR subject:("${profile.emailSubjectKeywordsFa[0]}" OR "${profile.emailSubjectKeywordsFa[1]}")`;

  const contactMentionFa = isEveryday
    ? roleId === 'director'
      ? '@هماهنگ‌کننده_خانواده'
      : roleId === 'technical_engineer'
      ? '@مشتری_یا_همکار'
      : '@عضو_خانواده'
    : roleId === 'director'
    ? `@معاون_${meta.shortTitleFa.replace(/\s+/g, '_')}`
    : roleId === 'lead_superintendent'
    ? '@سرپرست_جبهه_اجرایی'
    : roleId === 'site_operator'
    ? '@بازرس_کیفی_شیفت'
    : '@مهندس_دفتر_فنی';

  const cleanCsvFileName = `${profile.repoSlug.replace(/-/g, '_')}_clean.csv`;
  const cleanCsvContent = [
    profile.csvHeaders.join(','),
    ...profile.csvRows.map((row) => row.join(','))
  ].join('\n');

  const importRangeFormula = `=IMPORTRANGE("https://docs.google.com/spreadsheets/d/${profile.sourceASlug}/edit", "${profile.tabName}!A2:G")`;

  const roleOrderClause =
    roleId === 'director'
      ? 'ORDER BY Col5 - Col6 DESC LIMIT 10'
      : roleId === 'lead_superintendent'
      ? 'ORDER BY Col6 ASC'
      : roleId === 'site_operator'
      ? 'ORDER BY Col2 DESC LIMIT 15'
      : 'ORDER BY Col1 ASC';

  const consolidatedQueryFormula = `=QUERY(
  {
    IMPORTRANGE("${profile.sourceASlug}", "${profile.tabName}!A2:G");
    IMPORTRANGE("${profile.sourceBSlug}", "${profile.tabName}!A2:G")
  },
  "SELECT Col1, Col2, Col3, Col5, Col6, Col7 WHERE Col1 IS NOT NULL AND Col6 < Col5 ${roleOrderClause}",
  0
)`;

  const driveFolderGeneratorScript = `/**
 * پروژه ۱ (${meta.shortTitleFa} · سطح ${roleMeta.shortFa}): پوشه‌ساز خودکار در Google Drive
 * مسیر نصب: Extensions -> Apps Script -> جایگذاری کد -> Save -> Reload Sheet
 */
const PARENT_FOLDER_ID = 'PUT_YOUR_${isEveryday ? 'SHARED' : 'SHARED_DRIVE'}_FOLDER_ID_HERE';

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('${profile.menuNameFa}')
    .addItem('ساخت خودکار پوشه‌های ${meta.shortTitleFa}', 'createUnitFolderTrees')
    .addItem('بررسی موارد بحرانی و ارسال هشدار (${roleMeta.shortFa})', 'sendCriticalAlerts')
    .addToUi();
}

function createUnitFolderTrees() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('${profile.tabName}');
  if (!sheet) throw new Error('شیت ${profile.tabName} پیدا نشد.');

  const parentFolder = DriveApp.getFolderById(PARENT_FOLDER_ID);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  // ستون A = نام واحد/آیتم | ستون B = لینک پوشه ساخته شده
  const names = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  const links = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  const subFolders = ['${subFolders[0].code}', '${subFolders[1].code}', '${subFolders[2].code}'];

  for (let i = 0; i < names.length; i++) {
    const itemName = String(names[i][0] || '').trim();
    const existingLink = String(links[i][0] || '').trim();

    if (itemName && !existingLink) {
      const folder = parentFolder.createFolder(itemName);
      subFolders.forEach((sub) => folder.createFolder(sub));
      sheet.getRange(i + 2, 2).setValue(folder.getUrl());
    }
  }
  SpreadsheetApp.getUi().alert('ساخت درختواره پوشه‌های ${meta.shortTitleFa} با موفقیت انجام شد.');
}`;

  const alertEmailCalendarScript = `/**
 * پروژه ۲ (${meta.shortTitleFa} · سطح ${roleMeta.shortFa}): هشدار هوشمند ایمیل + یادآور Calendar
 * Trigger پیشنهادی: Apps Script -> Triggers -> From spreadsheet -> On change / On form submit
 */
function sendCriticalAlerts() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('${profile.tabName}');
  if (!sheet) return;

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  // ستون‌ها: A=عنوان/واحد | B=لینک | C=انحراف(%) | D=وضعیت | E=ایمیل مسئول | F=وضعیت ارسال
  const data = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
  const calendar = CalendarApp.getDefaultCalendar();

  for (let i = 0; i < data.length; i++) {
    const [unitName, folderUrl, variancePct, status, ownerEmail, alertSent] = data[i];
    const isCritical =
      String(status).trim() === '${statusOptionsFa[2]}' || Number(variancePct) > 10;

    if (unitName && ownerEmail && isCritical && alertSent !== 'SENT') {
      const subject = 'هشدار وضعیت بحرانی (${meta.shortTitleFa}): ' + unitName;
      const body =
        'همکار گرامی (${roleMeta.shortFa})،\\n\\n' +
        'مورد «' + unitName + '» در پایش «${profile.orgUnitFa}» با وضعیت «' + status + '» ' +
        '(انحراف ' + variancePct + ' درصد) ثبت شده است.\\n' +
        'پوشه مستندات: ' + (folderUrl || 'ثبت نشده') + '\\n\\n' +
        'یک جلسه بررسی فوری برای فردا ساعت ۱۰ صبح در تقویم ثبت شد.';

      GmailApp.sendEmail(String(ownerEmail).trim(), subject, body);

      const start = new Date();
      start.setDate(start.getDate() + 1);
      start.setHours(10, 0, 0, 0);
      const end = new Date(start.getTime() + 45 * 60 * 1000);

      calendar.createEvent('بررسی وضعیت بحرانی (${meta.shortTitleFa}): ' + unitName, start, end, {
        guests: String(ownerEmail).trim(),
        description: '${roleTone.roleScriptActionFa}'
      });

      sheet.getRange(i + 2, 6).setValue('SENT');
    }
  }
}`;

  const markdownCheatsheet = `# گزارش ممیزی ${meta.shortTitleFa} | سطح ${roleMeta.shortFa}
**بافت سازمانی:** ${track.shortTitleFa} · **استاندارد مبنا:** ${primaryStandardFa}

## ۱. جدول شاخص‌های کلیدی (${primaryKpiFa})
| ردیف | بخش / بسته | برنامه | واقعی | وضعیت |
| :--- | :--- | :---: | :---: | :---: |
| ۱ | ${profile.sourceANameFa} | ${profile.csvRows[0][4]}% | ${profile.csvRows[0][5]}% | ${statusOptionsFa[2]} |
| ۲ | ${profile.sourceBNameFa} | ${profile.csvRows[1][4]}% | ${profile.csvRows[1][5]}% | ${statusOptionsFa[0]} |

## ۲. چک‌لیست اقدامات سطح ${roleMeta.shortFa}
- [x] تطبیق داده‌های ${profile.sourceANameFa} با ${primaryStandardFa}
- [ ] تکمیل خروجی مطلوب: ${roleProfile.deliverableShapeFa}

> نکته کنترلی (${roleMeta.shortFa}): ${roleProfile.coreConcernFa}`;

  const mermaidWorkflowSnippet = `\`\`\`mermaid
flowchart LR
  A[ورودی ${profile.sourceANameFa}] --> B{ممیزی ${roleMeta.shortFa}}
  B -->|تایید| C[ثبت Commit: Rev.01]
  B -->|اصلاح ${meta.shortTitleFa}| D[ایجاد Branch: review-fixes]
  D --> E[بررسی Diff و تایید]
  E --> F[Merge در main و انتشار گزارش]
\`\`\``;

  const readmeMd = `# پرونده هوشمند ${meta.titleFa} (${track.shortTitleFa})
- **رده سازمانی مسئول:** ${roleMeta.titleFa}
- **تمرکز اصلی:** ${roleProfile.challengeTypeFa}
- **استاندارد مرجع:** ${primaryStandardFa}

---

## ۱. قوانین طلایی کنترل داده و هوش مصنوعی (Zero-Hallucination)
1. **عدم حدس اعداد:** هیچ عددی درباره «${primaryKpiFa}» بدون استناد به ردیف فایل \`${cleanCsvFileName}\` گزارش نشود.
2. **جداسازی فکت از تخمین:** داده‌های بدون تاییدیه با برچسب \`[نیازمند راستی‌آزمایی ⚠️]\` مشخص شوند.
3. **خروجی استاندارد این سطح:** تمام گزارش‌ها در قالب «${roleProfile.deliverableShapeFa}» ارائه شوند.

---

## ۲. نقشه پوشه‌های مخزن
| پوشه | کاربرد در ${meta.shortTitleFa} | جلسه |
|---|---|---|
| \`/prompts\` | پرامپت‌های RCTO و کوئری‌های ${meta.shortTitleFa} | جلسه ۱ و ۳ |
| \`/skills\` | مهارت‌های \`SKILL.md\` برای ${roleMeta.shortFa} | جلسه ۴ |
| \`/dashboards\` | داشبوردهای تعاملی و گزارش‌های ${primaryKpiFa} | جلسه ۲ و ۶ |`;

  const commitMessageSamples = `Rev.00: ایجاد ساختار مخزن ${profile.repoSlug} برای ${meta.shortTitleFa}
Rev.01: به‌روزرسانی جدول شاخص‌های ${primaryKpiFa} در شاخه review-fixes (${roleMeta.shortFa})
Rev.02: انتشار نسخه نهایی داشبورد ${profile.sourceANameFa} (#2)`;

  const staticDashboardHtml = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>داشبورد ${meta.shortTitleFa} · ${roleMeta.shortFa}</title>
  <style>
    body { font-family: Tahoma, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; padding: 32px; }
    .card { max-width: 720px; margin: auto; background: #fff; border: 1px solid #cbd5e1; border-radius: 16px; padding: 24px; }
    .kpi { display: flex; justify-content: space-between; margin-top: 16px; padding: 14px; background: #eff6ff; border-radius: 12px; }
    .val { font-weight: bold; color: #1d4ed8; font-size: 18px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>پورتال پایش ${meta.shortTitleFa}</h1>
    <p>${track.shortTitleFa} · سطح ${roleMeta.shortFa} (منتشرشده از GitHub Pages)</p>
    <div class="kpi">
      <span>شاخص اول (${primaryKpiFa}):</span>
      <span class="val">${profile.csvRows[0][5]}% از ${profile.csvRows[0][4]}%</span>
    </div>
    <div class="kpi">
      <span>گزارش مرجع (${profile.sourceANameFa}):</span>
      <span class="val">${profile.csvRows[0][6]}</span>
    </div>
  </div>
</body>
</html>`;

  const punchCommitExample = `fix: رفع مغایرت ${primaryKpiFa} در ${profile.sourceANameFa} (${roleMeta.shortFa})

Closes #1`;

  const releaseNotesSample = `## نسخه رسمی v1.0 - Rev.01 | ممیزی ${meta.shortTitleFa} (${roleMeta.shortFa})
- تکمیل شناسنامه README.md و فلوچارت Mermaid منطبق بر ${primaryStandardFa}
- اعمال اصلاحات ${profile.sourceANameFa} در شاخه review-fixes
- بسته‌شدن مورد #1 و به‌روزرسانی لینک زنده داشبورد ${track.shortTitleFa}`;

  const masterOrchestrationPrompt = `لطفاً مراحل زیر را برای «${profile.orgUnitFa}» در جایگاه «${roleMeta.titleFa}» (${track.shortTitleFa}) به ترتیب اجرا کن:
۱. از طریق Filesystem یا Drive MCP فایل داده تمیز (${cleanCsvFileName}) را بخوان و هیچ عددی را حدس نزن.
۲. طبق قواعد مهارت ممیزی «${meta.shortTitleFa}» و چارچوب «${primaryStandardFa}»، موارد دارای انحراف در شاخص‌های [${meta.performanceMetricsFa.slice(0, 3).join(' | ')}] را استخراج کن.
۳. یک خروجی تعاملی HTML/React در Artifact دقیقاً در قالب «${roleProfile.deliverableShapeFa}» بساز.
۴. پس از تایید نهایی من (Human-in-the-Loop)، گزارش Markdown و داشبورد را در مخزن گیت‌هاب (${profile.repoSlug}) ثبت کن.`;

  const aiPrompts = {
    s1_1_map: `[Role] تو معمار اتوماسیون اداری مسلط بر ترکیب Microsoft Office (Excel/VBA و HTML آفلاین) و Google Workspace (Drive/Sheets/Forms/Apps Script) هستی.
[Context] من در «${track.shortTitleFa}»، دیسیپلین «${meta.titleFa}» و در رده «${roleMeta.titleFa}» فعالیت می‌کنم. دغدغه اصلی من: ${roleProfile.coreConcernFa}.
[Task] یک نقشه جریان داده عملی طراحی کن که نشان دهد کدام کار را در اکسل دسکتاپ/VBA نگه دارم و کدام بخش را به Google Drive + Forms + Sheets + Calendar/Apps Script منتقل کنم.
[Output] جدول ۵ سطری [ابزار مایکروسافت یا گوگل | کاربرد دقیق در ${meta.shortTitleFa} | ورودی | خروجی برای ${roleMeta.shortFa} | صرفه‌جویی زمانی هفتگی].`,

    s1_1_audit: `من در جایگاه «${roleMeta.titleFa}» در «${profile.orgUnitFa}» روزانه با فایل‌های پراکنده ${profile.sourceANameFa} و ${profile.sourceBNameFa} درگیر هستم.
بر اساس قانون بلوک‌های ۱۵ و ۳۰ دقیقه‌ای، ۱) یک جدول نمونه برای شناسایی ۵ کار اداری تکراری (مثل کپی‌پیست جدول، ارسال ایمیل پیگیری و تجمیع گزارش) بساز، ۲) مشخص کن کدام بخش با فرمول یا ماکرو Excel VBA و کدام بخش با Google Forms + QUERY خودکار می‌شود تا وقت من صرف تصمیم‌گیری و ${roleProfile.deliverableShapeFa} شود.`,

    s1_2_evm_calc: `[Role] تو کنترلر پروژه و تحلیلگر داده‌های عددی مسلط بر مدیریت ارزش کسب‌شده (EVM) در «${track.shortTitleFa}» هستی.
[Context] من در دیسیپلین «${meta.titleFa}» و رده «${roleMeta.titleFa}» این ۵ بسته کاری را دارم:
${profile.evmPackages.map((p, idx) => `${idx + 1}. ${p.nameFa}: BAC=${p.bac}, برنامه=${Math.round(p.planPct * 100)}%, واقعی=${Math.round(p.actualPct * 100)}%, AC=${p.ac}`).join('\n')}
[Task] برای هر بسته و کل پروژه، PV، EV، CV، SV، CPI، SPI، EAC، ETC، VAC و TCPI را محاسبه کن، وضعیت (سالم >= 1، هشدار 0.9 تا 1، بحرانی < 0.9) را مشخص کن و در ۳ نکته تفسیری بگو برای «${roleMeta.shortFa}» چه تصمیم فوری باید گرفت (مواردی که AC > BAC دارند را N/A بگذار).`,

    s1_2_vba_gen: `نقش: برنامه‌نویس ارشد Excel VBA با تجربه کدنویسی بدون باگ برای فایل‌های فارسی.
زمینه: در «${profile.orgUnitFa}» (رده ${roleMeta.titleFa}) شیت «داده» ستون‌های A تا N را دارد (A=نام بسته/بخش، B=BAC، C=برنامه، D=واقعی، E=AC، H=CPI، I=SPI، J=وضعیت). ردیف ۱ سرستون است و داده‌ها از ردیف ۲ تا آخرین ردیف پر قرار دارند.
وظیفه: یک ماکرو VBA با Option Explicit بنویس که:
۱) تمام متن‌های فارسی را با تابع Unicode Helper (ChrW) بنویسد تا در ادیتور VBA خراب نشود؛
۲) بسته‌هایی را که MIN(CPI, SPI) < 0.9 دارند در شیت «گزارش مدیریتی» با فقط مقادیر (.Value = .Value) کپی کند و در شیت «داده» قرمز ملایم کند؛
۳) در پایان تعداد موارد بحرانی «${meta.shortTitleFa}» را در MsgBox نمایش دهد.
خروجی: کد کامل قابل paste در Module + توضیح خط‌به‌خط + ۳ نکته عیب‌یابی.`,

    s1_2_vba_debug: `این ماکرو VBA مربوط به گزارش «${profile.orgUnitFa}» خطای زیر را می‌دهد.
خطا: <متن دقیق خطا را اینجا بگذارید، مثلاً Subscript out of range یا Type mismatch>
خط زردشده: <خط مشکل‌دار کد را اینجا پیست کنید>
ساختار فایل من: شیت «داده» (ستون A نام بخش ${meta.shortTitleFa}، H=CPI، I=SPI، آخرین ردیف متغیر).
علت دقیق خطا را توضیح بده، کد اصلاح‌شده را با تابع یونیکد فارسی کامل بنویس و چک‌لیست ۳ مرحله‌ای تست در Excel را بگو.`,

    s1_2_js_html: `[Role] تو توسعه‌دهنده فرانت‌اند ابزارهای آفلاین مهندسی (Single-File HTML + Vanilla JS) و Office Scripts هستی.
[Context] می‌خواهیم برای ارائه در جلسه «${roleTone.roleSlideAudienceFa}» در حوزه «${meta.titleFa}»، یک فایل تک‌صفحه‌ای کاملاً آفلاین به نام evm-class.html (راست‌به‌چپ فارسی، بدون نیاز به اینترنت و اکسل) بسازیم.
[Task] کد کامل HTML+CSS+JS را تولید کن که شامل ۱) جدول قابل ویرایش ۵ بسته «${meta.shortTitleFa}»، ۲) محاسبه آنی PV, EV, CPI, SPI, TCPI، ۳) دکمه فیلتر موارد بحرانی (<0.9)، ۴) نمودار میله‌ای CPI/SPI با Canvas یا SVG خالص، و ۵) دکمه خروجی CSV و ریست داده‌ها باشد.`,

    s1_2_office_scripts_gen: `[Role] تو مهندس اتوماسیون اکسل آنلاین مسلط به Office Scripts (TypeScript در تب Automate) و داشبوردهای تک‌فایلی HTML+JS هستی.
[Context] فایل اکسل ورودی ما برای «${profile.orgUnitFa}» شیت «داده» با ستون‌های A تا E (نام بسته، BAC، برنامه%، واقعی%، AC) را دارد و مخاطب گزارش نهایی «${roleMeta.titleFa}» است.
[Task] یک Office Script تمیز (function main(workbook: ExcelScript.Workbook)) بنویس که: ۱) ستون‌های PV، EV، CPI، SPI، EAC و TCPI را محاسبه کند و برای AC >= BAC مقدار N/A بگذارد؛ ۲) ردیف‌های با MIN(CPI, SPI) < 0.9 را در شیت «گزارش بحرانی» جمع کند و قرمز ملایم بزند. همچنین بگو همین منطق چطور در فایل HTML+JS آفلاین بدون اکسل نمایش داده شود.`,

    s1_2_coach_tutor: `تو مربی کارگاه «خودکارسازی ${meta.shortTitleFa} با اکسل، VBA، جاوااسکریپت و AI» برای رده «${roleMeta.titleFa}» هستی و درسنامه EVM ماژول ۱-۲ را در اختیار داری.
تمرین شماره <N از ۱ تا ۱۱> را بدون جواب به من بده (با مثال‌های ${profile.sourceANameFa}). بعد از پاسخ من آن را با پاسخ‌نامه بسنج، اشتباهات محاسباتی یا کدی را نشان بده و فقط اگر خواستم جواب کامل را بنویس.`,

    s1_2_coach_quiz: `۵ سؤال چهارگزینه‌ای کاربردی از مفاهیم EVM (مثل تله AC>BAC در TCPI یا تفسیر هزینه کمتر از برنامه)، نکات یونیکد VBA، تفاوت Office Scripts و HTML آفلاین در «${meta.titleFa}» یکی‌یکی از من بپرس و بعد از هر پاسخ، توضیح دقیق بده.`,

    s1_2_coach_data: `داده تمرین EVM جدید برای «${profile.orgUnitFa}» با ۷ بسته کاری واقعی‌نما بساز به‌طوری که دقیقاً ۲ بسته بحرانی (کمینه زیر ۰.۹)، ۲ بسته هشدار و ۱ بسته با AC > BAC (دارای TCPI = N/A) داشته باشد؛ جدول پاسخ‌نامه را جداگانه در پایان بده.`,

    s1_2_coach_review: `این کد (VBA / HTML+JS / Office Scripts / Apps Script) را که برای «${meta.shortTitleFa}» نوشته‌ام بررسی کن. خطاهای احتمالی (تقسیم بر صفر، سلول خالی، تغییر تعداد ردیف‌ها، فرمت درصد ۸۰ در برابر ۰.۸ و خراب‌شدن متن فارسی) را پیدا کن و نسخه مقاوم‌شده آن را بده.`,

    s1_3_drive_tree: `[Role] تو مدیر کنترل مدارک ابری در «${track.shortTitleFa}» هستی.
[Context] ما برای واحد «${profile.orgUnitFa}» در جایگاه «${roleMeta.titleFa}» می‌خواهیم از وضعیت فایل‌های پراکنده به یک Shared Drive منظم با زیرپوشه‌های ${subFolders.map((s) => s.code).join('، ')} برویم.
[Task] ۱) درختواره پوشه استاندارد با نام‌گذاری ماشین‌خوان (YYYY-MM_Unit_DocType_RevXX)، ۲) جدول ماتریس سطوح دسترسی (Viewer / Commenter / Editor / Manager) برای ۴ نقش تیمی، و ۳) آیین‌نامه استفاده از Manage Versions بدون شکستن لینک‌ها را تولید کن.`,

    s1_3_drive_audit: `در محیط Gemini (با فعال‌سازی @Google Drive) فرض کن پوشه «${profile.rootFolderName}» را در اختیار داری:
لطفاً تمام فایل‌های مربوط به «${profile.sourceANameFa}» و «${profile.sourceBNameFa}» در ماه جاری را پیدا کن، فهرست اسنادی که استاندارد نام‌گذاری YYYY-MM را رعایت نکرده‌اند استخراج کن و در یک جدول به من («${roleMeta.titleFa}») گزارش بده کدام فایل‌ها فاقد نسخه Rev تاییدشده هستند.`,

    s1_4_clean_csv: `جدول نامنظم زیر از «${profile.orgUnitFa}» را که دارای سلول‌های Merge، سطرهای جمع میانی (Subtotal) و متن چسبیده به عدد است، به یک Flat Table استاندارد با فرمت CSV تبدیل کن.
ستون‌های خروجی: ${profile.csvHeaders.join(' | ')}.
قیود: ردیف‌های خالی زیر Merge را با مقدار واقعی بالاسری پر کن، عدد و توضیح را جدا کن، تاریخ را YYYY-MM-DD بنویس و هیچ ردیف جمع کل نگذار:`,

    s1_4_forms_validation: `[Role] تو مهندس سیستم‌های ورود داده بدون خطا (Google Forms + Data Validation) برای «${meta.shortTitleFa}» هستی.
[Context] همکاران ما هنگام تایپ نام بخش‌ها (${profile.sourceANameFa} و ${profile.sourceBNameFa}) و وضعیت‌ها (${statusOptionsFa.join(' / ')}) خطای املایی یا فاصله اضافه می‌گذارند و گزارش‌ها به هم می‌ریزد.
[Task] ۱) ساختار دقیق یک Google Form با ۴ تا ۵ فیلد اجباری (${profile.formFieldsFa.join('، ')}) طراحی کن؛ ۲) فهرست دقیق قواعد Data Validation برای ستون‌های شیت بنویس؛ ۳) بگو چطور تب پاسخ فرم‌ها (Form Responses) را با یک فرمول ARRAYFORMULA به تب گزارش تمیز متصل کنیم.`,

    s1_4_query_importrange: `[Role] تو متخصص فرمول‌های پیشرفته Google Sheets (IMPORTRANGE + QUERY) هستی.
[Context] ما برای «${profile.orgUnitFa}» دو شیت مجزا داریم:
- منبع ۱: شناسه ${profile.sourceASlug}، برگه ${profile.tabName}!A2:G (${profile.sourceANameFa})
- منبع ۲: شناسه ${profile.sourceBSlug}، برگه ${profile.tabName}!A2:G (${profile.sourceBNameFa})
ستون‌ها: A=شناسه، B=تاریخ، C=بخش، D=شرح، E=برنامه، F=واقعی، G=یادداشت.
[Task] ۱) فرمول دقیق ترکیبی {IMPORTRANGE(...); IMPORTRANGE(...)} داخل QUERY بنویس تا فقط ردیف‌های غیرخالی با انحراف منفی (Col6 < Col5) برای «${roleMeta.titleFa}» مرتب‌شده برگردند (${roleTone.roleQueryOrderFa})؛ ۲) دقیقاً توضیح بده اگر خطای #REF! یا #VALUE! یا Formula parse error آمد، چطور مرحله‌به‌مرحله رفعش کنم.`,

    s1_5_slides_commentary: `[Role] تو دستیار تهیه گزارش‌های مدیریتی در «${track.shortTitleFa}» برای «${roleTone.roleSlideAudienceFa}» هستی.
[Context] دو نمودار زنده از Google Sheets (مقایسه ${primaryKpiFa} بین ${profile.sourceANameFa} و ${profile.sourceBNameFa}) به Google Slides لینک شده‌اند.
[Task] برای اسلاید گزارش ماهانه «${meta.shortTitleFa}»، دو باکس متن کوتاه و قاطع کنار نمودارها بنویس: ۱) خلاصه عددی وضعیت فعلی (فقط بر اساس داده‌های ورودی بدون حدس)، ۲) ۳ اقدام پیشنهادی متناسب با اختیارات «${roleMeta.titleFa}».`,

    s1_5_gmail_calendar_docs: `[Role] تو دستیار تنظیم دفتر کار یکپارچه Google Workspace (Gmail + Calendar + Docs) برای «${meta.shortTitleFa}» هستی.
[Context] ما می‌خواهیم ایمیل‌های مرتبط با «${profile.sourceANameFa}» خودکار برچسب بخورند، صورت‌جلسه در Google Docs با Smart Chips (@) نوشته شود و ددلاین‌ها در Calendar تیمی ثبت شوند.
[Task] ۱) عبارت دقیق جستجو و ساخت Filter در Gmail بنویس؛ ۲) یک قالب صورت‌جلسه استاندارد با جدول مصوبات (شامل ${contactMentionFa} و تاریخ سررسید) برای Google Docs بساز؛ ۳) برنامه ۳ رویداد تکرارشونده در تقویم مشترک را با شرح دقیق بنویس.`,

    s1_6_apps_script: `نقش: متخصص ارشد اتوماسیون Google Workspace و Apps Script هستی.
زمینه: یک Google Sheet به نام "${profile.sheetDocName}" با برگه "${profile.tabName}" برای «${profile.orgUnitFa}» داریم.
ستون A = نام واحد/آیتم (از ردیف ۲ به بعد) | ستون B = لینک پوشه درایو | ستون C = درصد انحراف | ستون D = وضعیت ("${statusOptionsFa[0]}" یا "${statusOptionsFa[2]}") | ستون E = ایمیل مسئول (${roleMeta.shortFa}) | ستون F = وضعیت ارسال (SENT).
وظیفه: کد Apps Script تمیز با کامنت فارسی و try/catch بنویس که:
۱) منوی اختصاصی "${profile.menuNameFa}" بسازد؛
۲) برای ردیف‌های فاقد لینک در ستون B، زیرپوشه‌های ${subFolders.map((s) => s.code).join('، ')} را بسازد؛
۳) برای موارد «${statusOptionsFa[2]}» که SENT نشده‌اند، ایمیل هشدار بفرستد و رویداد Calendar بسازد.`,

    s1_6_apps_script_extend: `کد Apps Script ماژول ۱-۶ (${profile.sheetDocName}) را طوری ارتقا بده که علاوه بر ساخت پوشه‌های ${subFolders.map((s) => s.code).join(' و ')}، داخل پوشه دوم یک کپی از فایل الگوی Google Sheet به نام TEMPLATE_ID بسازد، نام آن را به YYYY-MM_<UnitName> تغییر دهد و قبل از ارسال ایمیل در sendCriticalAlerts چک کند ایمیل معتبر باشد (با ثبت لاگ در تب Error_Log).`,

    s1_7_colab_ml: `[Role] تو مدرس و مهندس ارشد علم داده (Python + Scikit-Learn در Google Colab) و بهره‌برداری انرژی در «${track.shortTitleFa}» هستی.
[Context] ما جدول تمیز ۳۰ روز گذشته مصرف انرژی در دماوند (ستون‌های Unit شامل Boiler_Room_Main و Chiller_Plant_01، Ambient_Temp_C، Gas_m3 و Power_kWh) را از Google Drive / Sheets وارد دفترچه Google Colab کرده‌ایم تا برای «${roleMeta.titleFa}» پیش‌بینی بار مصرفی در روزهای سرد آینده ([10, 5, 0, -5] درجه) را بسازیم.
[Task] کد فعلی رگرسیون خطی ساده (Simple Linear Regression) را طوری ارتقا بده که: ۱) علاوه بر نمایش R² Score و معادله خط، RMSE (خطای استاندارد برحسب مترمکعب/کیلووات‌ساعت) را هم محاسبه کند؛ ۲) برای رعایت محدودیت واقعی تجهیزات، خروجی پیش‌بینی را با ظرفیت نامی ماکزیمم بویلر و چیلر محدود (Clip / Saturation Limit) کند تا عدد غیرواقعی ندهد؛ ۳) جدول پیش‌بینی آینده را مستقیماً به‌صورت یک CSV در Google Drive ذخیره کند.`,

    s2_1_md_mermaid: `متن گزارش یا صورت‌جلسه قدیمی Word مربوط به «${profile.orgUnitFa}» را به فرمت Markdown (.md) خالص تبدیل کن:
۱) هیچ عدد یا بندی را حذف نکن؛ ۲) برای شاخص‌های [${meta.performanceMetricsFa.slice(0, 3).join(' | ')}] جدول Markdown با | بساز؛ ۳) یک بلوک \`\`\`mermaid flowchart LR\`\`\` برای گردش کار تایید «${roleMeta.shortFa}» طراحی کن؛ ۴) بالای فایل YAML Frontmatter استاندارد بگذار.`,

    s2_2_git_commit_pr: `بر اساس تغییرات زیر در فایل گزارش یا کد «${meta.shortTitleFa}» (تفاوت بین نسخه قبلی و جدید):
۱) یک پیام Commit استاندارد به فارسی (با شماره ریویژن Rev.XX) بنویس؛
۲) متن آماده Pull Request شامل: خلاصه تغییر، اثر بر شاخص «${primaryKpiFa}»، و چک‌لیست بررسی برای ${roleMeta.shortFa} تولید کن.`,

    s2_3_static_html: `یک فایل تک‌صفحه‌ای index.html راست‌به‌چپ فارسی (آماده دیپلوی مستقیم روی GitHub Pages یا Vercel) برای نمایش وضعیت «${profile.orgUnitFa}» به «${roleTone.roleSlideAudienceFa}» بساز:
- کارت‌های KPI برای ${primaryKpiFa} و ${secondaryKpiFa}
- جدول رنگی وضعیت ${profile.sourceANameFa} و ${profile.sourceBNameFa}
- فیلتر ساده جاوااسکریپت و تاریخ آخرین ریویژن (Rev.01).`,

    s2_4_issues_release: `بر اساس لیست اشکالات و مغایرت‌های «${meta.shortTitleFa}» که در ادامه می‌آید:
۱) برای هر مورد یک متن استاندارد GitHub Issue با برچسب اولویت (High / Medium) و اقدام اصلاحی بنویس؛
۲) پیش‌نویس Release Notes نسخه v1.0 - Rev.01 و یک فایل .gitignore استاندارد برای جلوگیری از لو رفتن فایل‌های محرمانه و موقت آفیس بساز.`
  };

  return {
    trackId,
    disciplineId: effectiveDiscipline,
    roleId,
    trackTitleFa: track.titleFa,
    trackShortFa: track.shortTitleFa,
    disciplineTitleFa: meta.titleFa,
    disciplineShortFa: meta.shortTitleFa,
    roleTitleFa: roleMeta.titleFa,
    roleShortFa: roleMeta.shortFa,
    roleChallengeFa: roleProfile.challengeTypeFa,
    roleCoreConcernFa: roleProfile.coreConcernFa,
    roleDeliverableFa: roleProfile.deliverableShapeFa,
    primaryStandardFa,
    primaryKpiFa,
    secondaryKpiFa,
    businessProblemFa: example.businessProblemFa,
    profile,
    roleTone,
    isEveryday,
    statusOptionsFa,
    subFolders,
    folderTreeBlueprint,
    sampleFileName,
    gmailFilterQuery,
    contactMentionFa,
    cleanCsvFileName,
    cleanCsvContent,
    importRangeFormula,
    consolidatedQueryFormula,
    driveFolderGeneratorScript,
    alertEmailCalendarScript,
    markdownCheatsheet,
    mermaidWorkflowSnippet,
    readmeMd,
    commitMessageSamples,
    staticDashboardHtml,
    punchCommitExample,
    releaseNotesSample,
    masterOrchestrationPrompt,
    aiPrompts
  };
}
