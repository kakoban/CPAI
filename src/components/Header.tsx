import React from 'react';
import { Language, Theme } from '../types/cpmai';
import { UI_TRANSLATIONS } from '../data/translations';
import { Moon, Sun, Globe, FileDown, Settings, Printer, FileCode2 } from 'lucide-react';

interface HeaderProps {
  lang: Language;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenExport: () => void;
  onOpenSettings: () => void;
  onOpenMarkdownStudio?: () => void;
  overallProgress: number;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onOpenExport,
  onOpenSettings,
  onOpenMarkdownStudio,
  overallProgress
}) => {
  const t = UI_TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-30 w-full bg-[var(--cpai-surface)] border-b border-[var(--cpai-border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 flex items-center justify-between gap-4">
        {/* Zone 1: Brand title */}
        <div className="flex items-center gap-3">
          <span className="font-semibold text-base sm:text-lg tracking-tight text-[var(--cpai-text)]">
            {t.brand}
          </span>
          <span className="hidden sm:inline-block text-[13px] text-[var(--cpai-muted)]">
            · {t.brandTag}
          </span>
        </div>

        {/* Zone 2: Navigation / Progress indicator */}
        <div className="hidden md:flex items-center gap-2 text-[13px] text-[var(--cpai-muted)]">
          <span>{t.overallProg}</span>
          <span className="font-mono font-semibold text-[var(--cpai-primary)] tabular-nums">
            {overallProgress}%
          </span>
          <div className="w-24 h-2 bg-[var(--cpai-surface-subtle)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--cpai-primary)] transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2">
          {/* Markdown Studio Button */}
          {onOpenMarkdownStudio && (
            <button
              onClick={onOpenMarkdownStudio}
              title={lang === 'fa' ? 'استودیو مارک‌دان اوج (آپلود، مرور و ویرایش فایل‌های .md)' : 'OWJ Markdown Studio'}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-semibold rounded-[12px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white transition-colors cursor-pointer"
            >
              <FileCode2 className="w-4 h-4 shrink-0" />
              <span>{lang === 'fa' ? 'استودیو مارک‌دان' : 'Markdown Studio'}</span>
            </button>
          )}

          {/* Print / PDF Button */}
          <button
            onClick={() => window.print()}
            title={t.printBtn}
            className="p-2 rounded-[12px] border border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)] transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
          </button>

          {/* Export Dossier Modal Button */}
          <button
            onClick={onOpenExport}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)] transition-colors cursor-pointer"
          >
            <FileDown className="w-4 h-4 text-[var(--cpai-primary)]" />
            <span className="hidden sm:inline">{t.exportBtn}</span>
          </button>

          {/* Project Settings */}
          <button
            onClick={onOpenSettings}
            title={t.settingsBtn}
            className="p-2 rounded-[12px] border border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)] transition-colors cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Language Switcher */}
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] transition-colors cursor-pointer"
          >
            <Globe className="w-4 h-4" />
            <span>{t.switchLang}</span>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={onToggleTheme}
            title={t.themeToggle}
            className="p-2 rounded-[12px] border border-[var(--cpai-border)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)] hover:text-[var(--cpai-primary)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
