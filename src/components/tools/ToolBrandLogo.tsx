import React from 'react';
import { ModuleToolId } from '../../data/moduleToolsRegistry';

interface ToolBrandLogoProps {
  toolId: ModuleToolId;
  className?: string;
}

/**
 * Crisp official-style vector brand marks for each tool.
 * Strictly logo-only (no text labels) for compact module headers and the in-platform tool dock.
 */
export const ToolBrandLogo: React.FC<ToolBrandLogoProps> = ({
  toolId,
  className = 'w-4 h-4'
}) => {
  switch (toolId) {
    case 'excel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="7" y="3" width="14" height="18" rx="2" fill="#21A366" />
          <path d="M14 3h5a2 2 0 0 1 2 2v4h-7V3z" fill="#33C481" />
          <path d="M14 9h7v6h-7V9z" fill="#107C41" />
          <rect x="2" y="6" width="11" height="12" rx="2" fill="#185C37" />
          <path d="M5.2 9.2h1.7l1.3 2.3 1.3-2.3h1.7l-2 3.3 2.1 3.5H9.6l-1.4-2.5L6.8 16H5.1l2.1-3.5-2-3.3z" fill="#fff" />
        </svg>
      );
    case 'word':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="7" y="3" width="14" height="18" rx="2" fill="#2B7CD3" />
          <path d="M7 13h14v6a2 2 0 0 1-2 2H7v-8z" fill="#185ABD" />
          <rect x="2" y="6" width="11" height="12" rx="2" fill="#103F91" />
          <path d="M4.4 9.5h1.5l1 4.2 1.1-4.2h1.2l1.1 4.2 1-4.2h1.5l-1.8 6H9.7l-1.1-3.9-1.1 3.9H6.2l-1.8-6z" fill="#fff" />
        </svg>
      );
    case 'powerpoint':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="14" cy="12" r="8" fill="#EB6C4D" />
          <path d="M14 4a8 8 0 0 1 8 8h-8V4z" fill="#FF8F6B" />
          <rect x="2" y="6" width="11" height="12" rx="2" fill="#C43E1C" />
          <path d="M5.5 9.2h2.4a2.1 2.1 0 0 1 0 4.2H7V16H5.5V9.2zm1.5 1.3v1.6h.8a.8.8 0 0 0 0-1.6H7z" fill="#fff" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M11.9 3c-4 0-3.7 1.7-3.7 1.7v1.8h3.8v.6H6.7S4 6.8 4 11s2.4 4.1 2.4 4.1h1.4v-2s-.1-2.4 2.4-2.4h3.9s2.2 0 2.2-2.2V4.9S16.6 3 11.9 3zm-2.1 1.1a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" fill="#3776AB" />
          <path d="M12.1 21c4 0 3.7-1.7 3.7-1.7v-1.8H12v-.6h5.3s2.7.3 2.7-3.9-2.4-4.1-2.4-4.1h-1.4v2s.1 2.4-2.4 2.4h-3.9s-2.2 0-2.2 2.2v3.6S7.4 21 12.1 21zm2.1-1.1a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" fill="#FFD43B" />
        </svg>
      );
    case 'colab':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4.5 12a4.5 4.5 0 0 1 8-2.8l-1.9 1.6a2 2 0 1 0 0 2.4l1.9 1.6A4.5 4.5 0 0 1 4.5 12z" fill="#E8710A" />
          <path d="M19.5 12a4.5 4.5 0 0 1-8-2.8l1.9 1.6a2 2 0 1 1 0 2.4l-1.9 1.6a4.5 4.5 0 0 0 8-2.8z" fill="#F9AB00" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M17.5 3L9.6 10.2 5 6.8 3 7.8v8.4l2 1 4.6-3.4L17.5 21l3.5-1.7V4.7L17.5 3zm0 4.3v9.4L12.1 12l5.4-4.7z" fill="#007ACC" />
        </svg>
      );
    case 'drive':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="8.5,3.5 15.5,3.5 21.5,14 14.5,14" fill="#FBBC04" />
          <polygon points="8.5,3.5 2.5,14 6,20 12,9.5" fill="#0F9D58" />
          <polygon points="6,20 18,20 21.5,14 9.5,14" fill="#4285F4" />
        </svg>
      );
    case 'sheets':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M6 2.5h8l5 5V19.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z" fill="#0F9D58" />
          <path d="M14 2.5v5h5l-5-5z" fill="#A8DAB5" />
          <path d="M7.5 10.5h9v7h-9v-7zm1.5 1.5v1.5h2.5V12H9zm3.5 0v1.5H15V12h-2.5zM9 14.5V16h2.5v-1.5H9zm3.5 0V16H15v-1.5h-2.5z" fill="#fff" />
        </svg>
      );
    case 'forms':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M6 2.5h8l5 5V19.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z" fill="#7248B9" />
          <path d="M14 2.5v5h5l-5-5z" fill="#C4B5FD" />
          <circle cx="8.5" cy="11.5" r="1" fill="#fff" />
          <rect x="10.8" y="10.8" width="5" height="1.4" rx=".6" fill="#fff" />
          <circle cx="8.5" cy="14.5" r="1" fill="#fff" />
          <rect x="10.8" y="13.8" width="5" height="1.4" rx=".6" fill="#fff" />
          <circle cx="8.5" cy="17.5" r="1" fill="#fff" />
          <rect x="10.8" y="16.8" width="5" height="1.4" rx=".6" fill="#fff" />
        </svg>
      );
    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3 7v11a2 2 0 0 0 2 2h2V10.5L12 14l5-3.5V20h2a2 2 0 0 0 2-2V7l-9 6.5L3 7z" fill="#EA4335" />
          <path d="M3 7a2 2 0 0 1 2-2h1.2L12 9.5 17.8 5H19a2 2 0 0 1 2 2l-9 6.5L3 7z" fill="#4285F4" />
          <path d="M17 10.5V20h2a2 2 0 0 0 2-2V7l-4 3.5z" fill="#34A853" />
          <path d="M3 7v11a2 2 0 0 0 2 2h2v-9.5L3 7z" fill="#C5221F" />
        </svg>
      );
    case 'calendar':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="17" rx="2.5" fill="#fff" stroke="#4285F4" strokeWidth="1.8" />
          <path d="M3 8.5h18V6.5A2.5 2.5 0 0 0 18.5 4h-13A2.5 2.5 0 0 0 3 6.5v2z" fill="#4285F4" />
          <text x="12" y="17.2" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1A73E8">31</text>
        </svg>
      );
    case 'docs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M6 2.5h8l5 5V19.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z" fill="#4285F4" />
          <path d="M14 2.5v5h5l-5-5z" fill="#A1C2FA" />
          <rect x="7.5" y="10.8" width="9" height="1.5" rx=".7" fill="#fff" />
          <rect x="7.5" y="13.8" width="9" height="1.5" rx=".7" fill="#fff" />
          <rect x="7.5" y="16.8" width="6" height="1.5" rx=".7" fill="#fff" />
        </svg>
      );
    case 'slides':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M6 2.5h8l5 5V19.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z" fill="#F4B400" />
          <path d="M14 2.5v5h5l-5-5z" fill="#FDE293" />
          <rect x="7.5" y="10.5" width="9" height="6.5" rx="1" stroke="#fff" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'apps_script':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5h-3A6.5 6.5 0 1 1 12 5.5v3l4.5-4.5L12 .5v2z" fill="#1A73E8" />
          <path d="M9.5 11.8l-1.8 1.7 1.8 1.7m5-3.4l1.8 1.7-1.8 1.7" stroke="#1A73E8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'markdown_studio':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="#1F5163" />
          <path d="M6 15V9h1.8l1.7 2.4L11.2 9H13v6h-1.8v-3.2L9.5 14.2 7.8 11.8V15H6zm10.5 0l-2.6-3h1.8V9h1.6v3h1.8l-2.6 3z" fill="#fff" />
        </svg>
      );
    case 'mermaid':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="4" width="6.5" height="5" rx="1.5" fill="#FF3670" />
          <rect x="14.5" y="4" width="6.5" height="5" rx="1.5" fill="#FF6B97" />
          <rect x="8.8" y="15" width="6.5" height="5" rx="1.5" fill="#C2185B" />
          <path d="M6.2 9v3h11.6V9M12 12v3" stroke="#FF3670" strokeWidth="1.8" fill="none" />
        </svg>
      );
    case 'diagrams':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="17" rx="3" fill="#F08705" />
          <rect x="6" y="7" width="5" height="3.5" rx=".8" fill="#fff" />
          <rect x="13" y="13.5" width="5" height="3.5" rx=".8" fill="#fff" />
          <path d="M11 8.8h4.5v4.7" stroke="#fff" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-slate-900 dark:text-white`} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.95c.85 0 1.7.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.25C22 6.59 17.52 2 12 2z" />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-slate-900 dark:text-white`} aria-hidden="true">
          <path d="M12 4L21 20H3L12 4z" />
        </svg>
      );
    case 'netlify':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.5 21.5,12 12,21.5 2.5,12" fill="#00C7B7" />
          <path d="M8.5 14.5V9.5h1.6l3.4 3.4V9.5H15v5h-1.6L10 11.1v3.4H8.5z" fill="#fff" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#10A37F" strokeWidth="1.9" className={className} aria-hidden="true">
          <path d="M12 3a4.5 4.5 0 0 1 4.1 2.65A4.5 4.5 0 0 1 19.5 12a4.5 4.5 0 0 1-3.4 6.35A4.5 4.5 0 0 1 12 21a4.5 4.5 0 0 1-4.1-2.65A4.5 4.5 0 0 1 4.5 12a4.5 4.5 0 0 1 3.4-6.35A4.5 4.5 0 0 1 12 3z" />
          <circle cx="12" cy="12" r="2.6" fill="#10A37F" stroke="none" />
        </svg>
      );
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5V21.5M2.5 12H21.5M5.2 5.2L18.8 18.8M18.8 5.2L5.2 18.8" stroke="#D97757" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2C12.8 8.2 15.8 11.2 22 12C15.8 12.8 12.8 15.8 12 22C11.2 15.8 8.2 12.8 2 12C8.2 11.2 11.2 8.2 12 2Z"
            fill="#4285F4"
          />
        </svg>
      );
    case 'deepseek':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M19 10.5c0-4.1-3.4-7-7.5-7S4 6.4 4 10.5c0 3.7 2.8 6.8 6.7 7.1l1.8 2.9 1.6-2.9c2.9-.5 4.9-3.3 4.9-7.1z" fill="#4D6BFE" />
          <circle cx="10" cy="10.2" r="1.4" fill="#fff" />
          <circle cx="14.5" cy="10.2" r="1.4" fill="#fff" />
        </svg>
      );
    case 'perplexity':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#20808D" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3v18M6.5 7L12 12l5.5-5M6.5 17L12 12l5.5 5M4 12h16" />
        </svg>
      );
    case 'qwen':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#615CED" strokeWidth="2" className={className} aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="#615CED" fillOpacity="0.15" />
          <path d="M12 8.5L16 14H8L12 8.5Z" fill="#615CED" stroke="none" />
        </svg>
      );
    case 'grok':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" className={`${className} text-slate-800 dark:text-slate-100`} aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M7.5 16.5L17.5 6.5" />
        </svg>
      );
    case 'mistral':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="5" width="3.5" height="3.5" fill="#F7D046" />
          <rect x="16.5" y="5" width="3.5" height="3.5" fill="#F7D046" />
          <rect x="4" y="10" width="7" height="3.5" fill="#FA520F" />
          <rect x="13" y="10" width="7" height="3.5" fill="#FA520F" />
          <rect x="4" y="15" width="3.5" height="4" fill="#E10500" />
          <rect x="10.25" y="15" width="3.5" height="4" fill="#E10500" />
          <rect x="16.5" y="15" width="3.5" height="4" fill="#E10500" />
        </svg>
      );
    case 'notebooklm':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#1A73E8" />
          <path d="M8 14.5c0-3 2-5.5 4-5.5s4 2.5 4 5.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M10 14.5c0-1.5 1-2.8 2-2.8s2 1.3 2 2.8" stroke="#A8C7FA" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'obsidian':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.5 19,8.5 16.5,20.5 7,21.5 4.5,11" fill="#7C3AED" />
          <polygon points="12,2.5 19,8.5 11.5,13" fill="#A78BFA" />
        </svg>
      );
    case 'mcp':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" fill="#0891B2" />
          <circle cx="18" cy="7" r="2.5" fill="#0891B2" />
          <circle cx="18" cy="17" r="2.5" fill="#0891B2" />
          <path d="M8.5 11L15.5 8M8.5 13L15.5 16" />
        </svg>
      );
    case 'prompt_sandbox':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" rx="3" fill="#1F5163" />
          <path d="M7.5 9.5l3 2.5-3 2.5M12 14.5h4.5" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};
