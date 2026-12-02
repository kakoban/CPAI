import React from 'react';
import { Language } from '../types/cpmai';
import { UI_TRANSLATIONS } from '../data/translations';

interface FooterProps {
  lang: Language;
  compact?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ lang, compact = false }) => {
  const t = UI_TRANSLATIONS[lang];

  if (compact) {
    return (
      <footer
        data-testid="app-compact-footer"
        className="shrink-0 w-full px-3 sm:px-6 py-1.5 border-t border-[#d9dad5]/80 dark:border-[#2d3942] bg-white/85 dark:bg-[#0f1720]/85 backdrop-blur-sm text-[11px] text-[#5d6b73] dark:text-[#9aa8b0] flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-3 flex-wrap">
          <div>
            <span>{t.by} </span>
            <a
              href="https://owjbc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1c2830] dark:text-[#e8ebe9] hover:text-[#e0533c] dark:hover:text-[#fb7185] transition-colors underline decoration-[#e0533c]/40 underline-offset-2"
            >
              {t.org}
            </a>
          </div>
          <span className="text-[#d9dad5] dark:text-[#2d3942] hidden sm:inline">·</span>
          <div className="flex items-center gap-2.5 font-medium">
            <a href="https://owjbc.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#e0533c] dark:hover:text-[#fb7185] transition-colors">
              owjbc.com
            </a>
            <span className="text-[#d9dad5] dark:text-[#2d3942]">·</span>
            <a href="https://www.instagram.com/owjbc/" target="_blank" rel="noopener noreferrer" className="hover:text-[#e0533c] dark:hover:text-[#fb7185] transition-colors">
              {t.instagram}
            </a>
            <span className="text-[#d9dad5] dark:text-[#2d3942]">·</span>
            <a href="https://t.me/OWJBC" target="_blank" rel="noopener noreferrer" className="hover:text-[#e0533c] dark:hover:text-[#fb7185] transition-colors">
              {t.telegram}
            </a>
          </div>
        </div>

        <div className="text-[10.5px] text-[#5d6b73] dark:text-[#9aa8b0] truncate max-w-full" dir="ltr">
          &copy; {new Date().getFullYear()} Project Management Institute, Inc. Provided as part of a PMI&copy; CPMAI course by OWJ Business Council.
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-10 pt-5 border-t border-[#d9dad5] dark:border-[#2d3942] text-xs text-[#5d6b73] dark:text-[#9aa8b0] space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span>{t.by} </span>
          <a
            href="https://owjbc.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#1c2830] dark:text-[#e8ebe9] hover:text-[#e0533c] dark:hover:text-[#fb7185] transition-colors underline decoration-[#e0533c]/40 underline-offset-4"
          >
            {t.org}
          </a>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <a
            href="https://owjbc.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#e0533c] dark:hover:text-[#fb7185] transition-colors"
          >
            owjbc.com
          </a>
          <span className="text-[#d9dad5] dark:text-[#2d3942]">·</span>
          <a
            href="https://www.instagram.com/owjbc/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#e0533c] dark:hover:text-[#fb7185] transition-colors"
          >
            {t.instagram}
          </a>
          <span className="text-[#d9dad5] dark:text-[#2d3942]">·</span>
          <a
            href="https://t.me/OWJBC"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#e0533c] dark:hover:text-[#fb7185] transition-colors"
          >
            {t.telegram}
          </a>
        </div>
      </div>

      <div className="text-[11px] text-[#5d6b73] dark:text-[#9aa8b0] leading-relaxed" dir="ltr">
        &copy; {new Date().getFullYear()} Project Management Institute, Inc. All rights reserved. This material is being provided as part of a PMI&copy; CPMAI course by OWJ Business Council.
      </div>
    </footer>
  );
};
