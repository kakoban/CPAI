export interface OrbitPoint {
  x: number;
  y: number;
  rad: number;
}

export const normalizeOrbitDeg = (deg: number): number =>
  ((((deg + 180) % 360) + 360) % 360) - 180;

export const computeOrbitStepDeg = (count: number): number =>
  count > 0 ? 360 / count : 72;

export const computeOrbitNodePosition = (
  index: number,
  count: number,
  rotationDeg: number,
  cx: number,
  cy: number,
  radius: number
): OrbitPoint => {
  const stepDeg = computeOrbitStepDeg(count);
  const rad = ((index * stepDeg + rotationDeg) * Math.PI) / 180;
  return {
    x: cx + radius * Math.sin(rad),
    y: cy - radius * Math.cos(rad),
    rad
  };
};

export const DEFAULT_ORBIT_SESSION_ORDER: readonly string[] = [
  's1',
  's_dcc',
  's2',
  's_nlm',
  's3',
  's4',
  's_db',
  's5'
];

export const getTopOrbitIndex = (rotationDeg: number, count: number): number => {
  if (count <= 0) return 0;
  const stepDeg = computeOrbitStepDeg(count);
  const steps = Math.round(-rotationDeg / stepDeg);
  return ((steps % count) + count) % count;
};

/**
 * Ensures any persisted/admin-submitted session order is a clean, deduplicated
 * permutation of allowedIds, appending any missing IDs in their canonical order.
 */
export const sanitizeOrbitSessionOrder = (
  rawOrder: unknown,
  allowedIds: readonly string[] = DEFAULT_ORBIT_SESSION_ORDER
): string[] => {
  const allowedSet = new Set(allowedIds);
  const seen = new Set<string>();
  const cleaned: string[] = [];

  if (Array.isArray(rawOrder)) {
    for (const item of rawOrder) {
      if (typeof item !== 'string') continue;
      if (!allowedSet.has(item) || seen.has(item)) continue;
      seen.add(item);
      cleaned.push(item);
    }
  }

  for (const id of allowedIds) {
    if (!seen.has(id)) {
      seen.add(id);
      cleaned.push(id);
    }
  }

  return cleaned;
};

/**
 * Moves sourceId to targetIndex (clamped cleanly within bounds) for drag-and-drop reordering.
 */
export const moveOrbitSessionInOrder = <T extends string>(
  order: readonly T[],
  sourceId: T,
  targetIndex: number
): T[] => {
  const fromIdx = order.indexOf(sourceId);
  if (fromIdx < 0 || order.length <= 1) return [...order];
  const clampedTarget = Math.max(0, Math.min(order.length - 1, targetIndex));
  if (fromIdx === clampedTarget) return [...order];

  const next = [...order];
  const [removed] = next.splice(fromIdx, 1);
  next.splice(clampedTarget, 0, removed);
  return next;
};

/**
 * Moves sourceId one slot forward (+1) or backward (-1) on the circular orbit,
 * wrapping cleanly between first and last slots.
 */
export const stepOrbitSessionInOrder = <T extends string>(
  order: readonly T[],
  sourceId: T,
  delta: -1 | 1
): T[] => {
  const len = order.length;
  const fromIdx = order.indexOf(sourceId);
  if (fromIdx < 0 || len <= 1) return [...order];
  const toIdx = (fromIdx + delta + len) % len;
  return moveOrbitSessionInOrder(order, sourceId, toIdx);
};

/**
 * Moves sourceId one slot up (-1) or down (+1) in a linear vertical list
 * without wrapping around the top or bottom edges.
 */
export const moveOrbitSessionByDelta = <T extends string>(
  order: readonly T[],
  sourceId: T,
  delta: -1 | 1
): T[] => {
  const fromIdx = order.indexOf(sourceId);
  if (fromIdx < 0 || order.length <= 1) return [...order];
  const targetIdx = fromIdx + delta;
  if (targetIdx < 0 || targetIdx >= order.length) return [...order];
  return moveOrbitSessionInOrder(order, sourceId, targetIdx);
};

export const sortSessionsByOrbitOrder = <T extends { id: string }>(
  sessions: readonly T[],
  order: unknown
): T[] => {
  const allowedIds = sessions.map((s) => s.id);
  const normalizedOrder = sanitizeOrbitSessionOrder(order, allowedIds);
  const byId = new Map(sessions.map((s) => [s.id, s]));
  return normalizedOrder.map((id) => byId.get(id)!).filter(Boolean);
};
