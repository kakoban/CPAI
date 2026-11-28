import React, { useEffect, useState } from 'react';
import { Building2, CheckCircle2, Layers, Loader2, Search, X } from 'lucide-react';
import { lmsApi } from '../services/lmsApi';
import {
  OrganizationLookupOption,
  getDefaultCohortSchedules,
  inferCohortIdFromOrganization,
  matchCohortOrganizationsForUserInput
} from '../utils/cohortScheduleEngine';

interface OrganizationInputFieldProps {
  organization: string;
  onChangeOrganization: (value: string) => void;
  organizationUnit: string;
  onChangeOrganizationUnit: (value: string) => void;
  matchedCohortId: string | null | undefined;
  onSelectMatchedCohortId: (cohortId: string | null) => void;
  onResolvedTitleChange?: (title: string | null) => void;
  required?: boolean;
  compact?: boolean;
  label?: string;
}

export const OrganizationInputField: React.FC<OrganizationInputFieldProps> = ({
  organization,
  onChangeOrganization,
  organizationUnit,
  onChangeOrganizationUnit,
  matchedCohortId,
  onSelectMatchedCohortId,
  onResolvedTitleChange,
  required = true,
  compact = false,
  label = 'نام سازمان / شرکت / مجموعه محل فعالیت'
}) => {
  const [lookupStatus, setLookupStatus] = useState<
    'idle' | 'too_short' | 'generic' | 'matched' | 'not_found'
  >('idle');
  const [matches, setMatches] = useState<OrganizationLookupOption[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [pickedLabel, setPickedLabel] = useState<string | null>(null);

  useEffect(() => {
    const trimmed = organization.trim();
    if (!trimmed) {
      setLookupStatus('idle');
      setMatches([]);
      setIsSearching(false);
      return;
    }

    if (trimmed.length < 3) {
      setLookupStatus('too_short');
      setMatches([]);
      setIsSearching(false);
      return;
    }

    // Immediate deterministic local check first for instant zero-jank UI, then verify against DB via API
    let cancelled = false;
    const localRes = matchCohortOrganizationsForUserInput(getDefaultCohortSchedules(), trimmed);
    setLookupStatus(localRes.status);
    setMatches(localRes.matches);

    const timer = setTimeout(async () => {
      if (cancelled) return;
      setIsSearching(true);
      try {
        const res = await lmsApi.matchOrganizationByKeyword(trimmed);
        if (cancelled) return;
        setLookupStatus(res.status);
        setMatches(res.matches);
      } catch {
        // Keep localRes fallback
      } finally {
        if (!cancelled) setIsSearching(false);
      }
    }, 220);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [organization]);

  useEffect(() => {
    if (!onResolvedTitleChange) return;
    if (pickedLabel && matchedCohortId) {
      onResolvedTitleChange(pickedLabel);
      return;
    }
    const inferred = inferCohortIdFromOrganization(organization, organizationUnit);
    const matchObj = matches.find((m) => m.id === (matchedCohortId || inferred));
    onResolvedTitleChange(matchObj?.title || null);
  }, [matchedCohortId, pickedLabel, organization, organizationUnit, matches, onResolvedTitleChange]);

  const handleTextChange = (nextValue: string) => {
    onChangeOrganization(nextValue);
    // Clear manual pill selection when user edits text freely
    if (matchedCohortId !== undefined) {
      onSelectMatchedCohortId(null);
      setPickedLabel(null);
    }
  };

  const handlePickMatch = (option: OrganizationLookupOption) => {
    onChangeOrganization(option.organization);
    onSelectMatchedCohortId(option.id);
    setPickedLabel(option.title);
  };

  const paddingClass = compact ? 'py-2' : 'py-2.5';

  return (
    <div className={compact ? 'space-y-2' : 'space-y-2.5'}>
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs font-bold text-[#1c2830] dark:text-[#e8ebe9] flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-[#1f5163] dark:text-[#6fb3c6]" />
            <span>{label}</span>
            {required && <span className="text-rose-600">*</span>}
          </label>
          {matchedCohortId && pickedLabel && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
              <CheckCircle2 className="w-3 h-3" />
              <span>تطبیق‌شده</span>
              <button
                type="button"
                onClick={() => {
                  onSelectMatchedCohortId(null);
                  setPickedLabel(null);
                }}
                className="hover:text-rose-600 cursor-pointer"
                title="لغو انتخاب و ثبت به صورت آزاد"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#5d6b73] absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            required={required}
            value={organization}
            onChange={(e) => handleTextChange(e.target.value)}
            placeholder="نام کامل یا کلیدواژه اصلی شرکت / مجموعه خود را بنویسید..."
            className={`w-full pr-9 pl-9 ${paddingClass} text-xs rounded-xl border border-black/[0.12] dark:border-white/[0.15] bg-white dark:bg-[#12181d] text-[#1c2830] dark:text-[#e8ebe9] focus:outline-hidden focus:ring-2 focus:ring-[#1f5163]`}
          />
          {isSearching && (
            <Loader2 className="w-3.5 h-3.5 text-[#1f5163] animate-spin absolute left-3 top-1/2 -translate-y-1/2" />
          )}
        </div>

        <p className="text-[11px] text-[#5d6b73] dark:text-[#9aa8b0] leading-relaxed">
          با وارد کردن یک مشخصه کلیدی از مجموعه خود، در صورت شناسایی امکان انتخاب سریع نمایش داده می‌شود؛ در غیر این صورت می‌توانید عین نام شرکت خود را ثبت کنید.
        </p>
      </div>

      {/* Generic keyword guard hint (zero leakage of holdings/institutes) */}
      {lookupStatus === 'generic' && (
        <div className="px-3 py-2 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] text-[11px] text-[#5d6b73] dark:text-[#9aa8b0]">
          واژگانی مانند «هلدینگ»، «موسسه»، «طرح» یا «شرکت» به‌تنهایی کافی نیستند؛ لطفاً بخش متمایز نام مجموعه خود را ادامه دهید یا نام کامل آن را ثبت نمایید.
        </div>
      )}

      {/* Privacy-preserving dynamic match suggestions (strictly ONLY matching keyword) */}
      {matches.length > 0 && (
        <div
          data-testid="org-keyword-matches"
          className="p-2.5 rounded-xl bg-[#1f5163]/[0.05] dark:bg-[#6fb3c6]/10 border border-[#1f5163]/20 dark:border-[#6fb3c6]/25 space-y-1.5 animate-fadeIn"
        >
          <span className="block text-[10px] font-bold text-[#1f5163] dark:text-[#6fb3c6]">
            مجموعه شناسایی‌شده (در صورت مطابقت کلیک کنید، یا متن دلخواه خود را ثبت نمایید):
          </span>
          <div className="flex flex-wrap gap-1.5">
            {matches.map((item) => {
              const isSelected = matchedCohortId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePickMatch(item)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1f5163] text-white border-[#1f5163] shadow-2xs'
                      : 'bg-white dark:bg-[#161e24] text-[#1c2830] dark:text-[#e8ebe9] border-black/[0.1] dark:border-white/[0.15] hover:border-[#1f5163]'
                  }`}
                >
                  <CheckCircle2 className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-emerald-600'}`} />
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional subsidiary / unit / project input */}
      <div className="relative">
        <Layers className="w-3.5 h-3.5 text-[#5d6b73] absolute right-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={organizationUnit}
          onChange={(e) => onChangeOrganizationUnit(e.target.value)}
          placeholder="واحد سازمانی / شرکت زیرمجموعه / نام پروژه یا شهر (اختیاری)"
          className={`w-full pr-9 pl-3 ${paddingClass} text-xs rounded-xl border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-[#12181d] text-[#1c2830] dark:text-[#e8ebe9] focus:outline-hidden focus:ring-2 focus:ring-[#1f5163]`}
        />
      </div>
    </div>
  );
};
