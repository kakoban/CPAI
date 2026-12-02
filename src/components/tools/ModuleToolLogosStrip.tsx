import React from 'react';
import {
  dispatchOpenModuleTool,
  getToolsForModule,
  ModuleToolItem
} from '../../data/moduleToolsRegistry';
import { Language } from '../../types/cpmai';
import { ToolBrandLogo } from './ToolBrandLogo';

interface ModuleToolLogosStripProps {
  lang: Language;
  moduleKey?: string;
  moduleTitle?: string;
  toolsOverride?: ModuleToolItem[];
  compact?: boolean;
}

/**
 * Logo-only quick launcher strip rendered inside EVERY module header.
 * Clicking any logo opens the tool alongside or over the platform without leaving Presentation Mode.
 */
export const ModuleToolLogosStrip: React.FC<ModuleToolLogosStripProps> = ({
  lang,
  moduleKey,
  moduleTitle,
  toolsOverride,
  compact = false
}) => {
  const isFa = lang === 'fa';
  const tools = toolsOverride || getToolsForModule(moduleKey, moduleTitle);

  if (!tools.length) return null;

  return (
    <div
      data-testid="module-header-tool-logos"
      data-spotlight-ignore="true"
      role="toolbar"
      aria-label={isFa ? 'ابزارهای مرتبط با این ماژول' : 'Module tools'}
      className="inline-flex items-center gap-1.5 flex-wrap shrink-0"
    >
      {tools.map((tool) => {
        const label = isFa
          ? `${tool.nameFa} — باز کردن در کنار یا روی پلتفرم`
          : `${tool.nameEn} — Open inside or beside platform`;
        return (
          <button
            key={tool.id}
            type="button"
            data-testid={`module-tool-logo-${tool.id}`}
            onClick={() => dispatchOpenModuleTool(tool)}
            title={label}
            aria-label={label}
            className={`${
              compact ? 'w-7 h-7 rounded-lg' : 'w-8 h-8 rounded-lg'
            } inline-flex items-center justify-center border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-soft)] shadow-2xs transition-all cursor-pointer shrink-0`}
          >
            <ToolBrandLogo
              toolId={tool.id}
              className={compact ? 'w-4 h-4' : 'w-4.5 h-4.5'}
            />
          </button>
        );
      })}
    </div>
  );
};
