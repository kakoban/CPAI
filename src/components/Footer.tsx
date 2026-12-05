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
        className="shrink-0 w-full px-4 sm:px-6 py-2 border-t border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[13px] text-[var(--cpai-muted)] flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-3 flex-wrap">
          <div>
            <span>{t.by} </span>
            <a
              href="https://owjbc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--cpai-text)] hover:text-[var(--cpai-primary)] transition-colors underline decoration-[var(--cpai-primary)]/40 underline-offset-4"
            >
              {t.org}
            </a>
          </div>
          <span className="text-[var(--cpai-border)] hidden sm:inline">·</span>
          <div className="flex items-center gap-3 font-medium">
            <a href="https://owjbc.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--cpai-primary)] transition-colors">
              owjbc.com
            </a>
            <span className="text-[var(--cpai-border)]">·</span>
            <a href="https://www.instagram.com/owjbc/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--cpai-primary)] transition-colors">
              {t.instagram}
            </a>
            <span className="text-[var(--cpai-border)]">·</span>
            <a href="https://t.me/OWJBC" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--cpai-primary)] transition-colors">
              {t.telegram}
            </a>
          </div>
        </div>

        <div className="text-[13px] text-[var(--cpai-muted)] leading-relaxed max-w-full" dir="ltr">
          &copy; {new Date().getFullYear()} Project Management Institute, Inc. Provided as part of a PMI&copy; CPMAI course by OWJ Business Council.
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-10 pt-5 border-t border-[var(--cpai-border)] text-[13px] text-[var(--cpai-muted)] space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span>{t.by} </span>
          <a
            href="https://owjbc.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--cpai-text)] hover:text-[var(--cpai-primary)] transition-colors underline decoration-[var(--cpai-primary)]/40 underline-offset-4"
          >
            {t.org}
          </a>
        </div>

        <div className="flex items-center gap-4 text-[13px] font-medium">
          <a
            href="https://owjbc.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--cpai-primary)] transition-colors"
          >
            owjbc.com
          </a>
          <span className="text-[var(--cpai-border)]">·</span>
          <a
            href="https://www.instagram.com/owjbc/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--cpai-primary)] transition-colors"
          >
            {t.instagram}
          </a>
          <span className="text-[var(--cpai-border)]">·</span>
          <a
            href="https://t.me/OWJBC"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--cpai-primary)] transition-colors"
          >
            {t.telegram}
          </a>
        </div>
      </div>

      <div className="text-[13px] text-[var(--cpai-muted)] leading-relaxed" dir="ltr">
        &copy; {new Date().getFullYear()} Project Management Institute, Inc. All rights reserved. This material is being provided as part of a PMI&copy; CPMAI course by OWJ Business Council.
      </div>
    </footer>
  );
};
