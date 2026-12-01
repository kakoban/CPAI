import { ModuleExerciseItem } from '../data/moduleExercises';

export interface ExerciseDeckSummary {
  totalCount: number;
  doneCount: number;
  totalMinutes: number;
  completedIndices: Set<number>;
  allCompleted: boolean;
}

export interface ExerciseSelfCheckSummary {
  checkedCount: number;
  totalCount: number;
  allChecked: boolean;
}

/**
 * Aggregates real completion count, total estimated minutes, and completed index Set
 * for any module exercise deck.
 */
export function computeExerciseDeckSummary(
  exercises: readonly Pick<ModuleExerciseItem, 'id' | 'estimatedMinutes'>[],
  completedMap: Record<string, boolean>
): ExerciseDeckSummary {
  const totalCount = exercises.length;
  const completedIndices = new Set<number>();
  let totalMinutes = 0;

  exercises.forEach((ex, idx) => {
    totalMinutes += Number.isFinite(ex.estimatedMinutes) ? Math.max(0, ex.estimatedMinutes) : 0;
    if (completedMap[ex.id]) {
      completedIndices.add(idx);
    }
  });

  const doneCount = completedIndices.size;
  return {
    totalCount,
    doneCount,
    totalMinutes,
    completedIndices,
    allCompleted: totalCount > 0 && doneCount === totalCount
  };
}

/**
 * Counts how many self-check rubric criteria have been ticked for a single exercise.
 */
export function computeExerciseSelfCheckProgress(
  exerciseId: string,
  criteriaCount: number,
  checksMap: Record<string, boolean>
): ExerciseSelfCheckSummary {
  const safeTotal = Number.isFinite(criteriaCount) && criteriaCount > 0 ? Math.floor(criteriaCount) : 0;
  let checkedCount = 0;
  for (let i = 0; i < safeTotal; i += 1) {
    if (checksMap[`${exerciseId}__${i}`]) {
      checkedCount += 1;
    }
  }
  return {
    checkedCount,
    totalCount: safeTotal,
    allChecked: safeTotal > 0 && checkedCount === safeTotal
  };
}

/**
 * Resolves the best starting exercise index when opening a module's exercise deck:
 * selects the first incomplete exercise, or 0 if all are completed or deck is empty.
 */
export function resolveInitialExerciseIndex(
  exercises: readonly Pick<ModuleExerciseItem, 'id'>[],
  completedMap: Record<string, boolean>
): number {
  if (exercises.length === 0) return 0;
  const firstIncomplete = exercises.findIndex((ex) => !completedMap[ex.id]);
  return firstIncomplete >= 0 ? firstIncomplete : 0;
}

export interface InlineCodeSegment {
  type: 'text' | 'code';
  value: string;
}

export type InlineRichSegment =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string }
  | { type: 'bold'; children: InlineRichSegment[] }
  | { type: 'italic'; children: InlineRichSegment[] }
  | { type: 'link'; label: string; url: string };

/**
 * Splits prose containing markdown backtick code spans (e.g. `SKILL.md`) into
 * structured text and code segments so UI can render clean inline <code> chips.
 */
export function parseInlineCodeSegments(raw: string): InlineCodeSegment[] {
  if (!raw) return [];
  const parts = raw.split(/(`[^`]+`)/g);
  const result: InlineCodeSegment[] = [];
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      result.push({ type: 'code', value: part.slice(1, -1) });
    } else {
      result.push({ type: 'text', value: part });
    }
  }
  return result;
}

function findClosingDelimiterOutsideBackticks(
  input: string,
  fromIdx: number,
  delimiter: '**' | '*'
): number {
  let inBacktick = false;
  for (let i = fromIdx; i < input.length; i++) {
    if (input[i] === '`') {
      inBacktick = !inBacktick;
      continue;
    }
    if (inBacktick) continue;

    if (delimiter === '**') {
      if (input[i] === '*' && input[i + 1] === '*') {
        return i;
      }
    } else if (input[i] === '*') {
      // Skip ** pairs and whitespace-preceded single *
      if (input[i + 1] === '*' || input[i - 1] === '*') continue;
      if (i > fromIdx && /\s/.test(input[i - 1])) continue;
      return i;
    }
  }
  return -1;
}

function scanInlineRich(input: string, allowItalic = true): InlineRichSegment[] {
  if (!input) return [];
  const result: InlineRichSegment[] = [];
  let pos = 0;

  const pushText = (txt: string) => {
    if (!txt) return;
    const prev = result[result.length - 1];
    if (prev && prev.type === 'text') {
      prev.value += txt;
    } else {
      result.push({ type: 'text', value: txt });
    }
  };

  while (pos < input.length) {
    const ch = input[pos];

    // 1. Inline code span (`...`) takes highest precedence so tokens inside stay verbatim
    if (ch === '`') {
      const closeIdx = input.indexOf('`', pos + 1);
      if (closeIdx > pos + 1) {
        result.push({ type: 'code', value: input.slice(pos + 1, closeIdx) });
        pos = closeIdx + 1;
        continue;
      }
      // Drop stray orphan backtick outside valid code spans
      pos += 1;
      continue;
    }

    // 2. Bold (**...**); skip any unclosed stray double asterisks cleanly
    if (ch === '*' && input[pos + 1] === '*') {
      const closeIdx = findClosingDelimiterOutsideBackticks(input, pos + 2, '**');
      if (closeIdx > pos + 2) {
        const inner = input.slice(pos + 2, closeIdx);
        result.push({ type: 'bold', children: scanInlineRich(inner, allowItalic) });
        pos = closeIdx + 2;
        continue;
      }
      pos += 2;
      continue;
    }

    // 3. Markdown HTTP/HTTPS link ([label](url))
    if (ch === '[') {
      const linkMatch = input.slice(pos).match(/^\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/);
      if (linkMatch) {
        result.push({
          type: 'link',
          label: linkMatch[1],
          url: linkMatch[2]
        });
        pos += linkMatch[0].length;
        continue;
      }
    }

    // 4. Single-asterisk emphasis (*word*), ignoring spaced math/bullets like "2 * 3"
    if (allowItalic && ch === '*') {
      const nextChar = input[pos + 1] || '';
      const prevChar = input[pos - 1] || '';
      if (nextChar && !/\s/.test(nextChar) && !/[A-Za-z0-9\u06F0-\u06F9]/.test(prevChar)) {
        const closeIdx = findClosingDelimiterOutsideBackticks(input, pos + 1, '*');
        if (closeIdx > pos + 1) {
          const inner = input.slice(pos + 1, closeIdx);
          result.push({ type: 'italic', children: scanInlineRich(inner, false) });
          pos = closeIdx + 1;
          continue;
        }
      }
    }

    pushText(ch);
    pos += 1;
  }

  return result;
}

/**
 * Parses inline Markdown prose into structured rich segments:
 * `code` -> copyable chip, **bold** -> <strong>, *italic* -> <em>, [label](url) -> link.
 * Strips orphan ** markers so raw markdown asterisks never leak to rendered UI text.
 */
export function parseInlineRichSegments(raw: string): InlineRichSegment[] {
  if (!raw) return [];
  return scanInlineRich(raw, true);
}

/**
 * Strips raw Markdown inline delimiters (` and **) for plain-text targets
 * such as sidebar navigation labels and HTML titles.
 */
export function stripInlineMarkdownForPlainText(raw: string): string {
  if (!raw) return '';
  return raw.replace(/`/g, '').replace(/\*\*/g, '').trim();
}

