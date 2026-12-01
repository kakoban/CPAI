import { findTopLevelColonIndex } from './focusedLessonEngine';

export interface ProjectorSlideItem {
  stepNumber: string;
  keyHint?: string;
  badgeFa: string;
  titleFa: string;
  titleEn?: string;
  pointsFa: string[];
  proTipFa?: string;
  codeTitleFa?: string;
  codeSnippet?: string;
  codeDir?: 'ltr' | 'rtl';
}

function stripOuterBold(value: string): string {
  const trimmed = value.trim();
  if (trimmed.startsWith('**') && trimmed.endsWith('**') && trimmed.length > 4) {
    const inner = trimmed.slice(2, -2);
    if (!inner.includes('**')) {
      return inner.trim();
    }
  }
  return trimmed;
}

/**
 * Splits a bullet string like "عنوان کلیدی: توضیح کامل..." into a bold header + body
 * while skipping colons inside backtick code spans, URLs (https://), and numeric times.
 */
export function splitPointTitleAndBody(text: string): { heading: string | null; body: string } {
  const colonIdx = findTopLevelColonIndex(text, 90);
  if (colonIdx > 2) {
    let splitEnd = colonIdx + 1;
    // Keep closing markdown bold (:**) attached to the heading rather than dangling in body
    if (text.slice(splitEnd, splitEnd + 2) === '**') {
      splitEnd += 2;
    }
    const rawHeading = text.slice(0, splitEnd).trim();
    const body = text.slice(splitEnd).trim();
    return {
      heading: stripOuterBold(rawHeading),
      body
    };
  }
  return { heading: null, body: text };
}
