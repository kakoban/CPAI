import React, { useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';
import {
  InlineRichSegment,
  parseInlineRichSegments
} from '../../utils/exerciseDeckEngine';
import { parseLessonBlocks } from '../../utils/focusedLessonEngine';
import { Language } from '../../types/cpmai';

function copyWithFallback(text: string): void {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {
      fallbackTextareaCopy(text);
    });
    return;
  }
  fallbackTextareaCopy(text);
}

function fallbackTextareaCopy(text: string): void {
  if (typeof document === 'undefined') return;
  const el = document.createElement('textarea');
  el.value = text;
  el.setAttribute('readonly', '');
  el.style.position = 'fixed';
  el.style.opacity = '0';
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand('copy');
  } finally {
    document.body.removeChild(el);
  }
}

export interface CopyableCodeChipProps {
  value: string;
  interactive?: boolean;
  className?: string;
}

/**
 * Framed inline code box with 1-click copy & visual check badge.
 * Uses semantic <code> (never nested <button>) so it is safe inside links, buttons, or prose.
 */
export const CopyableCodeChip: React.FC<CopyableCodeChipProps> = ({
  value,
  interactive = true,
  className = ''
}) => {
  const [copied, setCopied] = useState(false);

  const triggerCopy = (e?: React.SyntheticEvent) => {
    if (!interactive) return;
    e?.stopPropagation();
    copyWithFallback(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!interactive) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerCopy(e);
    }
  };

  return (
    <code
      dir="ltr"
      onClick={interactive ? triggerCopy : undefined}
      onKeyDown={interactive ? handleKeyDown : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? (copied ? `کپی شد: ${value}` : `کپی ${value}`) : undefined}
      title={interactive ? (copied ? 'کپی شد ✓' : `کلیک برای کپی: ${value}`) : value}
      className={`allow-copy select-text inline-flex items-center gap-1.5 align-middle mx-0.5 px-2 py-0.5 rounded-md border font-mono text-[max(13px,0.88em)] font-medium transition-colors ${
        copied
          ? 'border-[var(--cpai-success-border)] bg-[var(--cpai-success-bg)] text-[var(--cpai-success-text)]'
          : 'border-[var(--cpai-border)] bg-[var(--cpai-surface-subtle)] text-[var(--cpai-text)] hover:border-[var(--cpai-primary)]'
      } ${interactive ? 'cursor-pointer active:scale-[0.98]' : ''} ${className}`}
    >
      <span className="break-all">{value}</span>
      {interactive && (
        <span
          aria-hidden="true"
          className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[4px] border shrink-0 transition-colors ${
            copied
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-[var(--cpai-primary)]/40 bg-[var(--cpai-surface)]/80 text-[var(--cpai-primary)]'
          }`}
        >
          {copied ? <Check className="w-2.5 h-2.5 stroke-[2.75]" /> : <Copy className="w-2.5 h-2.5" />}
        </span>
      )}
    </code>
  );
};

interface RichInlineTextProps {
  text: string;
  interactiveCode?: boolean;
  className?: string;
}

function renderRichSegments(
  segments: InlineRichSegment[],
  interactiveCode: boolean,
  keyPrefix = 'seg'
): React.ReactNode {
  return segments.map((seg, idx) => {
    const key = `${keyPrefix}_${idx}`;
    if (seg.type === 'text') {
      return <React.Fragment key={key}>{seg.value}</React.Fragment>;
    }
    if (seg.type === 'code') {
      return <CopyableCodeChip key={key} value={seg.value} interactive={interactiveCode} />;
    }
    if (seg.type === 'bold') {
      return (
        <strong key={key} className="font-semibold text-[var(--cpai-text)]">
          {renderRichSegments(seg.children, interactiveCode, key)}
        </strong>
      );
    }
    if (seg.type === 'italic') {
      return (
        <em key={key} className="italic text-[var(--cpai-muted)]">
          {renderRichSegments(seg.children, interactiveCode, key)}
        </em>
      );
    }
    return (
      <a
        key={key}
        href={seg.url}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-[var(--cpai-primary)]/50 underline-offset-4 text-[var(--cpai-primary-strong)] hover:opacity-80"
      >
        {seg.label}
      </a>
    );
  });
}

/**
 * Renders inline Markdown safely without any literal asterisks (*) or backticks (`):
 * `code` becomes a 1-click CopyableCodeChip, **bold** renders as semibold prose.
 */
export const RichInlineText: React.FC<RichInlineTextProps> = ({
  text,
  interactiveCode = true,
  className
}) => {
  const segments = parseInlineRichSegments(text);
  const content = renderRichSegments(segments, interactiveCode);
  if (className) {
    return <span className={className}>{content}</span>;
  }
  return <>{content}</>;
};

interface RichLessonBlocksProps {
  text: string;
  interactiveCode?: boolean;
  className?: string;
}

/**
 * Structured multi-paragraph, heading, and bullet-list renderer backed by RichInlineText.
 */
export const RichLessonBlocks: React.FC<RichLessonBlocksProps> = ({
  text,
  interactiveCode = true,
  className = 'space-y-4'
}) => {
  const blocks = parseLessonBlocks(text);
  return (
    <div className={className}>
      {blocks.map((block, bIdx) => {
        if (block.type === 'paragraph') {
          if (block.headingLevel === 1 || block.headingLevel === 2) {
            return (
              <h4
                key={bIdx}
                className="text-base sm:text-lg font-bold text-[var(--cpai-text)] pt-2 first:pt-0 leading-snug"
              >
                <RichInlineText text={block.text} interactiveCode={interactiveCode} />
              </h4>
            );
          }
          if (block.headingLevel === 3 || block.headingLevel === 4) {
            return (
              <h5
                key={bIdx}
                className="text-sm sm:text-base font-semibold text-[var(--cpai-primary-strong)] pt-1 leading-snug"
              >
                <RichInlineText text={block.text} interactiveCode={interactiveCode} />
              </h5>
            );
          }
          return (
            <p key={bIdx} className="leading-[1.85]">
              <RichInlineText text={block.text} interactiveCode={interactiveCode} />
            </p>
          );
        }

        return (
          <ul
            key={bIdx}
            className="space-y-2.5 ps-5 list-disc marker:text-[var(--cpai-primary)]"
          >
            {block.items.map((item, iIdx) => (
              <li key={iIdx} className="ps-1 leading-[1.8]">
                {item.label ? (
                  <>
                    <strong className="font-semibold text-[var(--cpai-text)]">
                      <RichInlineText text={item.label} interactiveCode={interactiveCode} />:
                    </strong>{' '}
                    <RichInlineText text={item.text} interactiveCode={interactiveCode} />
                  </>
                ) : (
                  <RichInlineText text={item.text} interactiveCode={interactiveCode} />
                )}
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
};

export interface CopyableCodeBoxProps {
  code: string;
  title?: string;
  badge?: string;
  lang?: Language;
  dir?: 'ltr' | 'rtl' | 'auto';
  variant?: 'code' | 'prompt';
  maxHeightClass?: string;
  copied?: boolean;
  onCopy?: () => void;
  copyLabel?: string;
  copiedLabel?: string;
  copyButtonTestId?: string;
  extraActions?: React.ReactNode;
  footerNote?: React.ReactNode;
  className?: string;
}

/**
 * Platform-standard framed copyable box for code snippets, Remote URLs, JSON configs, and ready prompts.
 * Built-in clipboard fallback works even without external state props.
 */
export const CopyableCodeBox: React.FC<CopyableCodeBoxProps> = ({
  code,
  title,
  badge,
  lang = 'fa',
  dir = 'auto',
  variant = 'code',
  maxHeightClass = '',
  copied: externalCopied,
  onCopy,
  copyLabel,
  copiedLabel,
  copyButtonTestId,
  extraActions,
  footerNote,
  className = ''
}) => {
  const [internalCopied, setInternalCopied] = useState(false);
  const isCopied = externalCopied !== undefined ? externalCopied : internalCopied;
  const isFa = lang === 'fa';

  const resolvedDir: 'ltr' | 'rtl' =
    dir === 'auto' ? (variant === 'prompt' ? 'rtl' : 'ltr') : dir;

  const resolvedCopyLabel = copyLabel || (isFa ? 'کپی' : 'Copy');
  const resolvedCopiedLabel = copiedLabel || (isFa ? 'کپی شد' : 'Copied');

  const handleCopyClick = () => {
    if (onCopy) {
      onCopy();
    } else {
      copyWithFallback(code);
    }
    setInternalCopied(true);
    window.setTimeout(() => setInternalCopied(false), 1800);
  };

  return (
    <div
      className={`rounded-[12px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] overflow-hidden shadow-[var(--cpai-shadow)] ${className}`}
    >
      <div className="px-4 py-3 bg-[var(--cpai-surface-subtle)] border-b border-[var(--cpai-border)] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Code2 aria-hidden="true" className="w-4 h-4 text-[var(--cpai-primary)] shrink-0" />
          {title && (
            <span className="text-[14px] font-semibold text-[var(--cpai-text)] leading-snug whitespace-normal break-words">
              {title}
            </span>
          )}
          {badge && (
            <span
              dir="ltr"
              className="px-2 py-0.5 rounded-md text-[13px] font-mono font-medium bg-[var(--cpai-surface)] text-[var(--cpai-muted)] border border-[var(--cpai-border)] shrink-0"
            >
              {badge}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {extraActions}
          <button
            type="button"
            data-testid={copyButtonTestId}
            onClick={handleCopyClick}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-[10px] border text-[13px] font-semibold transition-colors cursor-pointer shrink-0 ${
              isCopied
                ? 'border-[var(--cpai-success-border)] bg-[var(--cpai-success-bg)] text-[var(--cpai-success-text)]'
                : 'border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[var(--cpai-text)]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`inline-flex items-center justify-center w-4 h-4 rounded border transition-colors ${
                isCopied
                  ? 'border-[var(--cpai-success-text)] bg-[var(--cpai-success-text)] text-white'
                  : 'border-[var(--cpai-border)] bg-[var(--cpai-surface-subtle)] text-[var(--cpai-primary)]'
              }`}
            >
              {isCopied ? <Check className="w-3 h-3 stroke-[2.75]" /> : <Copy className="w-3 h-3" />}
            </span>
            <span>{isCopied ? resolvedCopiedLabel : resolvedCopyLabel}</span>
          </button>
        </div>
      </div>

      <pre
        dir={resolvedDir}
        className={`allow-copy select-text p-4 sm:p-5 overflow-x-auto leading-[1.85] whitespace-pre-wrap ${
          resolvedDir === 'rtl' ? 'text-right' : 'text-left'
        } ${
          variant === 'prompt'
            ? 'bg-[var(--cpai-code-bg)] text-[var(--cpai-code-text)] text-[14.5px] font-sans'
            : 'bg-[#1F2328] text-[#F3F4F6] text-[13.5px] font-mono'
        }`}
      >
        <code>{code}</code>
      </pre>

      {footerNote && (
        <div className="px-4 py-3 bg-[var(--cpai-surface-subtle)] border-t border-[var(--cpai-border)] text-[13.5px] text-[var(--cpai-muted)] leading-relaxed">
          {footerNote}
        </div>
      )}
    </div>
  );
};
