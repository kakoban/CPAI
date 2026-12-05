import React from 'react';
import { DisciplineId, EngineeringRoleId, IndustryTrackId } from '../../types/industryTrack';
import { getDisciplineMetadata } from '../../data/disciplineExamplesRegistry';
import { getRoleDisplayMeta } from '../../utils/disciplineAdaptation';
import { ChevronDown } from 'lucide-react';

interface DisciplineBadgeProps {
  currentTrack: IndustryTrackId;
  currentDiscipline: DisciplineId;
  currentRole?: EngineeringRoleId;
  onClick: () => void;
  lang?: 'fa' | 'en';
  className?: string;
}

export const DisciplineBadge: React.FC<DisciplineBadgeProps> = ({
  currentTrack,
  currentDiscipline,
  currentRole,
  onClick,
  lang = 'fa',
  className = ''
}) => {
  const meta = getDisciplineMetadata(currentDiscipline);
  const roleMeta = currentRole ? getRoleDisplayMeta(currentRole, currentTrack) : undefined;

  return (
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center gap-2 min-h-[38px] px-3 py-1 rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-soft)]/50 transition-colors group cursor-pointer text-start ${className}`}
        title={lang === 'fa' ? 'تغییر دیسیپلین و رده سازمانی' : 'Change Discipline & Role'}
      >
        <div className="w-2 h-2 rounded-full bg-[var(--cpai-primary)] shrink-0" />
        <span className="text-[13px] font-semibold text-[var(--cpai-text)] group-hover:text-[var(--cpai-primary-strong)] transition-colors whitespace-normal leading-snug max-w-[290px]">
          {lang === 'fa'
            ? `${meta.shortTitleFa}${roleMeta ? ` · ${roleMeta.shortFa}` : ''}`
            : `${meta.shortTitleEn}${roleMeta ? ` · ${roleMeta.shortEn}` : ''}`}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-[var(--cpai-muted)] group-hover:text-[var(--cpai-primary)] transition-colors shrink-0 ms-0.5" />
      </button>
  );
};
