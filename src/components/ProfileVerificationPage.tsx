import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  User
} from 'lucide-react';
import { UserProfile, AiFamiliarityLevel } from '../types/auth';
import { OWJ_LOGO, OWJ_LOGO_FALLBACK } from '../data/logo';
import { authApi } from '../services/authApi';
import {
  CohortScheduleRecord,
  inferCohortIdFromOrganization
} from '../utils/cohortScheduleEngine';
import { resolveUserOrgTrack } from '../utils/userWorkspaceEngine';
import { OrganizationInputField } from './OrganizationInputField';

interface ProfileVerificationPageProps {
  currentUser: UserProfile;
  myCohort?: CohortScheduleRecord | null;
  onVerificationComplete: (updatedUser: UserProfile, cohort?: CohortScheduleRecord | null) => void;
  onBackToPlatform: () => void;
}

const AI_LEVEL_OPTIONS: Array<{
  id: 'beginner' | 'intermediate' | 'advanced';
  titleFa: string;
  descFa: string;
}> = [
  {
    id: 'beginner',
    titleFa: 'شروع و آشنایی پایه',
    descFa: 'به تازگی یا به صورت محدود از ابزارهای هوش مصنوعی استفاده می‌کنم.'
  },
  {
    id: 'intermediate',
    titleFa: 'کاربری منظم در کار',
    descFa: 'در گزارش‌نویسی، تحلیل داده یا پرامپت‌نویسی از AI استفاده می‌کنم.'
  },
  {
    id: 'advanced',
    titleFa: 'پیشرفته و پروژه‌ای',
    descFa: 'تجربه پیاده‌سازی، اتوماسیون یا تعریف پروژه هوش مصنوعی دارم.'
  }
];

function normalizeAiLevel(raw?: string | null): 'beginner' | 'intermediate' | 'advanced' {
  const val = (raw || 'beginner').toLowerCase();
  if (val.includes('adv')) return 'advanced';
  if (val.includes('inter')) return 'intermediate';
  return 'beginner';
}

const GENERIC_SPECIALTY_SUGGESTIONS = [
  'مدیریت پروژه و کنترل پروژه',
  'دفتر فنی و برآورد',
  'مدیریت و رهبری کسب‌وکار',
  'تحلیل داده، فناوری اطلاعات و تحول دیجیتال',
  'مهندسی و عملیات اجرایی',
  'منابع انسانی و توسعه سرمایه انسانی',
  'حقوقی و امور قراردادها',
  'مالی، حسابداری و سرمایه‌گذاری',
  'ارتباطات، روابط عمومی و برندینگ'
];

export const ProfileVerificationPage: React.FC<ProfileVerificationPageProps> = ({
  currentUser,
  onVerificationComplete,
  onBackToPlatform
}) => {
  const [fullName, setFullName] = useState(currentUser.displayName || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [organization, setOrganization] = useState(currentUser.organization || '');
  const [organizationUnit, setOrganizationUnit] = useState(currentUser.organizationUnit || '');
  const [selectedCohortId, setSelectedCohortId] = useState<string | null>(
    currentUser.organizationConfirmed && currentUser.organization
      ? currentUser.weekdayCohortId ?? null
      : null
  );
  const [resolvedTitle, setResolvedTitle] = useState<string | null>(null);
  const [specialty, setSpecialty] = useState(currentUser.specialty || '');
  const [isOtherSpecialty, setIsOtherSpecialty] = useState<boolean>(false);
  const specialtyInputRef = React.useRef<HTMLInputElement | null>(null);
  const [aiLevel, setAiLevel] = useState<'beginner' | 'intermediate' | 'advanced'>(
    normalizeAiLevel(currentUser.initialAiLevel || currentUser.aiLevel)
  );
  const [bio, setBio] = useState(currentUser.bio || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedResult, setSavedResult] = useState<{
    user: UserProfile;
    cohort?: CohortScheduleRecord | null;
  } | null>(null);

  useEffect(() => {
    setFullName(currentUser.displayName || '');
    setPhone(currentUser.phone || '');
    setOrganization(currentUser.organization || '');
    setOrganizationUnit(currentUser.organizationUnit || '');
    setSelectedCohortId(
      currentUser.organizationConfirmed && currentUser.organization
        ? currentUser.weekdayCohortId ?? null
        : null
    );
    setSpecialty(currentUser.specialty || '');
    setAiLevel(normalizeAiLevel(currentUser.initialAiLevel || currentUser.aiLevel));
    setBio(currentUser.bio || '');
  }, [currentUser]);

  const hasExistingVerifiedOrg = Boolean(
    currentUser.organizationConfirmed && currentUser.organization && currentUser.organization.trim()
  );

  const effectiveCohortId = useMemo(() => {
    if (selectedCohortId) return selectedCohortId;
    return inferCohortIdFromOrganization(organization, organizationUnit);
  }, [selectedCohortId, organization, organizationUnit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedOrg = organization.trim();
    if (!trimmedOrg) {
      setErrorMsg('درج نام سازمان یا شرکت شرکت‌کننده جهت دسته‌بندی صحیح الزامی است.');
      return;
    }

    const cleanPhone = phone.trim().replace(/\s+/g, '');
    if (cleanPhone && cleanPhone.length < 10) {
      setErrorMsg('شماره موبایل واردشده معتبر نیست (یا در صورت تمایل فیلد را خالی بگذارید).');
      return;
    }

    const trimmedName = (fullName || '').trim() || currentUser.displayName || 'کاربر گرامی';
    const resolvedTrack = resolveUserOrgTrack({
      currentUser: {
        organization: trimmedOrg,
        organizationUnit: organizationUnit.trim(),
        specialty: specialty.trim(),
        classCode: currentUser.classCode,
        email: currentUser.email,
        trackId: currentUser.trackId
      }
    });

    setIsSubmitting(true);
    try {
      const res = await authApi.verifyProfile({
        fullName: trimmedName,
        phone: cleanPhone,
        organization: trimmedOrg,
        organizationUnit: organizationUnit.trim() || undefined,
        cohortId: effectiveCohortId,
        specialty: specialty.trim() || (isOtherSpecialty ? 'سایر' : currentUser.specialty || ''),
        aiLevel: aiLevel as AiFamiliarityLevel,
        bio: bio.trim() || undefined,
        trackId: resolvedTrack
      });

      if (!res.success || !res.user) {
        setErrorMsg(res.error || 'خطا در ثبت مشخصات. لطفاً دوباره تلاش کنید.');
        return;
      }

      const confirmedCohort = (res.cohort as CohortScheduleRecord | undefined) || null;
      setSavedResult({ user: res.user, cohort: confirmedCohort });
      onVerificationComplete(res.user, confirmedCohort);
    } catch (err: any) {
      setErrorMsg(err?.message || 'ارتباط با سرور برقرار نشد.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f5f7f6] dark:bg-[#0d1317] text-[#1c2830] dark:text-[#e8ebe9] py-6 px-3 sm:px-6"
    >
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Top Nav & Brand Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#161e24] rounded-2xl border border-black/[0.08] dark:border-white/[0.1] px-4 py-3 shadow-xs">
          <div className="flex items-center gap-3">
            <img
              src={OWJ_LOGO}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = OWJ_LOGO_FALLBACK;
              }}
              alt="OWJ"
              className="h-9 w-auto rounded-lg object-contain bg-white p-1 border border-black/5"
            />
            <div>
              <h1 className="text-sm sm:text-base font-black text-[#12343b] dark:text-white">
                تدقیق مشخصات و سازمان شرکت‌کنندگان
              </h1>
              <p className="text-[11px] text-[#5d6b73] dark:text-[#9aa8b0]">
                تکمیل و تأیید اطلاعات جهت دسته‌بندی دقیق شرکت‌کنندگان دوره
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToPlatform}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-black/[0.05] dark:bg-white/[0.06] hover:bg-black/[0.1] dark:hover:bg-white/[0.12] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>بازگشت به پلتفرم</span>
          </button>
        </div>

        {/* Account & Neutral Privacy-Safe Status Notice */}
        <div className="rounded-2xl border border-[#1f5163]/20 dark:border-[#6fb3c6]/25 bg-white dark:bg-[#161e24] p-4 sm:p-5 space-y-3 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              <Mail className="w-4 h-4 text-[#1f5163] dark:text-[#6fb3c6]" />
              <span className="text-[#5d6b73] dark:text-[#9aa8b0]">حساب متصل:</span>
              <span dir="ltr" className="font-mono font-bold text-[#1c2830] dark:text-white">
                {currentUser.email}
              </span>
            </div>

            {hasExistingVerifiedOrg ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>سازمان ثبت‌شده: {currentUser.organization}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>در انتظار ثبت و تأیید سازمان شرکت‌کننده</span>
              </span>
            )}
          </div>

          <p className="text-xs leading-relaxed text-[#4b6068] dark:text-[#9cb1b8]">
            برای اطمینان از قرارگیری صحیح شما در گروه آموزشی مربوطه و دریافت کارگاه‌های متناسب با زمینه کاری خود، لطفاً نام{' '}
            <strong className="text-[#12343b] dark:text-white">سازمان، شرکت یا مجموعه</strong>{' '}
            و سایر مشخصات زیر را با دقت ثبت یا تدقیق نمایید.
          </p>
        </div>

        {/* Success State Card OR Verification Form */}
        {savedResult ? (
          <div className="rounded-2xl border-2 border-emerald-500/35 bg-white dark:bg-[#161e24] p-6 space-y-5 shadow-md animate-fadeIn">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0">
                <ClipboardCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h2 className="text-base sm:text-lg font-black text-emerald-800 dark:text-emerald-300">
                  مشخصات و سازمان شما با موفقیت ثبت شد
                </h2>
                <p className="text-xs text-[#5d6b73] dark:text-[#9aa8b0]">
                  اطلاعات سازمانی شما در پرونده آموزشی ثبت و دسته‌بندی شد.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-black/[0.025] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.08] text-xs">
              <div>
                <span className="text-[10px] text-[#5d6b73] block">نام شرکت‌کننده:</span>
                <span className="font-bold">{savedResult.user.displayName}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#5d6b73] block">سازمان ثبت‌شده:</span>
                <span className="font-bold text-[#1f5163] dark:text-[#6fb3c6]">
                  {savedResult.user.organization}
                </span>
              </div>
              {savedResult.user.organizationUnit && (
                <div>
                  <span className="text-[10px] text-[#5d6b73] block">واحد / پروژه:</span>
                  <span className="font-bold">{savedResult.user.organizationUnit}</span>
                </div>
              )}
              <div>
                <span className="text-[10px] text-[#5d6b73] block">وضعیت دسته‌بندی:</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-300">
                  {savedResult.cohort
                    ? `${savedResult.cohort.title} (${savedResult.cohort.weekdayFa})`
                    : 'ثبت‌شده با عنوان سازمانی فوق'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setSavedResult(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-black/[0.05] dark:bg-white/[0.06] hover:bg-black/[0.1] transition-colors cursor-pointer"
              >
                ویرایش مجدد مشخصات
              </button>

              <button
                type="button"
                onClick={onBackToPlatform}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1f5163] hover:bg-[#173d4b] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>ورود به پنل دوره و ادامه یادگیری</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#161e24] p-4 sm:p-6 space-y-6 shadow-xs"
          >
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-300 text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Step 1: Privacy-Preserving Organization Input */}
            <OrganizationInputField
              organization={organization}
              onChangeOrganization={(val) => {
                setOrganization(val);
                setErrorMsg(null);
              }}
              organizationUnit={organizationUnit}
              onChangeOrganizationUnit={setOrganizationUnit}
              matchedCohortId={selectedCohortId}
              onSelectMatchedCohortId={setSelectedCohortId}
              onResolvedTitleChange={setResolvedTitle}
              required={true}
            />

            {/* Step 2: Identity & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
              <div className="space-y-1">
                <label className="block text-xs font-bold">
                  نام و نام خانوادگی
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#5d6b73] absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="نام و نام خانوادگی کامل"
                    className="w-full pr-9 pl-3 py-2 text-xs rounded-xl border border-black/[0.12] dark:border-white/[0.15] bg-white dark:bg-[#12181d] focus:outline-hidden focus:ring-2 focus:ring-[#1f5163]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold">شماره موبایل / تماس</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#5d6b73] absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912xxxxxxx"
                    className="w-full pr-9 pl-3 py-2 text-xs rounded-xl border border-black/[0.12] dark:border-white/[0.15] bg-white dark:bg-[#12181d] focus:outline-hidden focus:ring-2 focus:ring-[#1f5163]"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Specialty + Neutral Suggestions */}
            <div className="space-y-2">
              <label className="block text-xs font-bold">حوزه تخصصی و سمت شغلی</label>
              <input
                ref={specialtyInputRef}
                type="text"
                value={specialty}
                onChange={(e) => {
                  setSpecialty(e.target.value);
                  if (!GENERIC_SPECIALTY_SUGGESTIONS.includes(e.target.value)) {
                    setIsOtherSpecialty(Boolean(e.target.value.trim()));
                  } else {
                    setIsOtherSpecialty(false);
                  }
                }}
                placeholder={
                  isOtherSpecialty
                    ? 'عنوان حوزه تخصصی یا سمت شغلی خود را بنویسید...'
                    : 'مثال: مدیر پروژه، منابع انسانی، حقوقی، مالی، روابط عمومی...'
                }
                className={`w-full px-3.5 py-2 text-xs rounded-xl border bg-white dark:bg-[#12181d] focus:outline-hidden focus:ring-2 focus:ring-[#1f5163] ${
                  isOtherSpecialty
                    ? 'border-[#1f5163] dark:border-[#6fb3c6]'
                    : 'border-black/[0.12] dark:border-white/[0.15]'
                }`}
              />
              <div className="flex flex-wrap gap-1.5">
                {GENERIC_SPECIALTY_SUGGESTIONS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setSpecialty(tag);
                      setIsOtherSpecialty(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer ${
                      specialty === tag && !isOtherSpecialty
                        ? 'bg-[#1f5163] text-white border-[#1f5163]'
                        : 'bg-black/[0.03] dark:bg-white/[0.04] border-black/[0.08] dark:border-white/[0.1] text-[#5d6b73] dark:text-[#9aa8b0] hover:text-[#1c2830]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setIsOtherSpecialty(true);
                    if (GENERIC_SPECIALTY_SUGGESTIONS.includes(specialty)) {
                      setSpecialty('');
                    }
                    setTimeout(() => specialtyInputRef.current?.focus(), 0);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer ${
                    isOtherSpecialty
                      ? 'bg-[#1f5163] text-white border-[#1f5163]'
                      : 'bg-black/[0.03] dark:bg-white/[0.04] border-black/[0.08] dark:border-white/[0.1] text-[#5d6b73] dark:text-[#9aa8b0] hover:text-[#1c2830]'
                  }`}
                >
                  سایر
                </button>
              </div>
            </div>

            {/* Step 4: AI Familiarity */}
            <div className="space-y-2">
              <label className="block text-xs font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                <span>سطح آشنایی فعلی با هوش مصنوعی</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {AI_LEVEL_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAiLevel(item.id)}
                    className={`text-right p-3 rounded-xl border transition-all cursor-pointer ${
                      aiLevel === item.id
                        ? 'border-purple-600 bg-purple-500/10'
                        : 'border-black/[0.08] dark:border-white/[0.1] hover:border-purple-400/50'
                    }`}
                  >
                    <div className="text-xs font-black text-[#1c2830] dark:text-white">
                      {item.titleFa}
                    </div>
                    <p className="text-[10px] text-[#5d6b73] dark:text-[#9aa8b0] mt-1 leading-relaxed">
                      {item.descFa}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Optional Note */}
            <div className="space-y-1">
              <label className="block text-xs font-bold">انتظار از دوره یا معرفی کوتاه (اختیاری)</label>
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="موضوعاتی که در پروژه یا سازمان خود به دنبال کاربرد AI در آن هستید..."
                className="w-full p-2.5 text-xs rounded-xl border border-black/[0.12] dark:border-white/[0.15] bg-white dark:bg-[#12181d] focus:outline-hidden focus:ring-2 focus:ring-[#1f5163] resize-none"
              />
            </div>

            {/* Submit Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-black/[0.06] dark:border-white/[0.08]">
              <div className="text-[11px] text-[#5d6b73] dark:text-[#9aa8b0]">
                {resolvedTitle ? (
                  <span>
                    مجموعه متصل: <strong className="text-[#1f5163] dark:text-[#6fb3c6]">{resolvedTitle}</strong>
                  </span>
                ) : organization.trim() ? (
                  <span>
                    ثبت با نام: <strong>{organization.trim()}</strong>
                  </span>
                ) : (
                  <span>نام سازمان یا شرکت خود را در کادر بالا وارد نمایید.</span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#1f5163] hover:bg-[#173d4b] disabled:opacity-60 text-white text-xs font-black shadow-sm transition-all cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isSubmitting ? 'در حال ثبت اطلاعات...' : 'تأیید و ثبت نهایی مشخصات'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
