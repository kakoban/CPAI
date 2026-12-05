import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ORBIT_SESSION_ORDER,
  computeOrbitStepDeg,
  computeOrbitNodePosition,
  getTopOrbitIndex,
  moveOrbitSessionByDelta,
  moveOrbitSessionInOrder,
  normalizeOrbitDeg,
  sanitizeOrbitSessionOrder,
  sortSessionsByOrbitOrder,
  stepOrbitSessionInOrder
} from '../src/utils/orbitLayout';

test('computeOrbitStepDeg adapts dynamically for 5, 6, 7, and 8 orbit nodes', () => {
  assert.equal(computeOrbitStepDeg(5), 72);
  assert.equal(computeOrbitStepDeg(6), 60);
  assert.ok(Math.abs(computeOrbitStepDeg(7) - 360 / 7) < 1e-9);
  assert.equal(computeOrbitStepDeg(8), 45);
  assert.equal(computeOrbitStepDeg(0), 72);
});

test('computeOrbitNodePosition places 6 nodes symmetrically around hub at radius 246', () => {
  const cx = 400;
  const cy = 330;
  const r = 246;
  const top = computeOrbitNodePosition(0, 6, 0, cx, cy, r);
  assert.ok(Math.abs(top.x - 400) < 1e-6);
  assert.ok(Math.abs(top.y - (330 - 246)) < 1e-6);

  const bottom = computeOrbitNodePosition(3, 6, 0, cx, cy, r);
  assert.ok(Math.abs(bottom.x - 400) < 1e-6);
  assert.ok(Math.abs(bottom.y - (330 + 246)) < 1e-6);

  const upperRight = computeOrbitNodePosition(1, 6, 0, cx, cy, r);
  const upperLeft = computeOrbitNodePosition(5, 6, 0, cx, cy, r);
  assert.ok(Math.abs(upperRight.y - upperLeft.y) < 1e-6);
  assert.ok(upperRight.x > cx && upperLeft.x < cx);
});

test('getTopOrbitIndex resolves the snapped session index at 12 oclock for 6, 7, and 8 sections', () => {
  assert.equal(getTopOrbitIndex(0, 6), 0);
  assert.equal(getTopOrbitIndex(-60, 6), 1);
  assert.equal(getTopOrbitIndex(-120, 6), 2);
  assert.equal(getTopOrbitIndex(-180, 6), 3);
  assert.equal(getTopOrbitIndex(60, 6), 5);

  const step7 = computeOrbitStepDeg(7);
  assert.equal(getTopOrbitIndex(0, 7), 0);
  assert.equal(getTopOrbitIndex(-5 * step7, 7), 5);
  assert.equal(getTopOrbitIndex(-6 * step7, 7), 6);
  assert.equal(getTopOrbitIndex(step7, 7), 6);

  assert.equal(getTopOrbitIndex(0, 8), 0);
  assert.equal(getTopOrbitIndex(-45, 8), 1);
  assert.equal(getTopOrbitIndex(-90, 8), 2);
  assert.equal(getTopOrbitIndex(45, 8), 7);
});

test('normalizeOrbitDeg keeps shortest angular delta within [-180, 180)', () => {
  assert.equal(normalizeOrbitDeg(240), -120);
  assert.equal(normalizeOrbitDeg(-240), 120);
});

test('sanitizeOrbitSessionOrder deduplicates, drops unknown IDs, and appends missing canonical IDs', () => {
  const sanitized = sanitizeOrbitSessionOrder(['s3', 'invalid_node', 's1', 's3', 42, 's5']);
  assert.deepEqual(sanitized, ['s3', 's1', 's5', 's_dcc', 's2', 's_nlm', 's4', 's_db']);
  assert.equal(sanitized.length, DEFAULT_ORBIT_SESSION_ORDER.length);
  assert.deepEqual(sanitizeOrbitSessionOrder(null), [...DEFAULT_ORBIT_SESSION_ORDER]);
});

test('moveOrbitSessionInOrder and stepOrbitSessionInOrder support drag-and-drop and circular wrapping', () => {
  const start = ['s1', 's_dcc', 's2', 's_nlm', 's3'];
  assert.deepEqual(moveOrbitSessionInOrder(start, 's_nlm', 1), ['s1', 's_nlm', 's_dcc', 's2', 's3']);
  assert.deepEqual(stepOrbitSessionInOrder(start, 's1', -1), ['s_dcc', 's2', 's_nlm', 's3', 's1']);
  assert.deepEqual(stepOrbitSessionInOrder(start, 's3', 1), ['s3', 's1', 's_dcc', 's2', 's_nlm']);
});

test('moveOrbitSessionByDelta moves items up/down cleanly for linear top-to-bottom tree mode', () => {
  const start = ['s1', 's_dcc', 's2', 's3'];
  assert.deepEqual(moveOrbitSessionByDelta(start, 's1', -1), start);
  assert.deepEqual(moveOrbitSessionByDelta(start, 's3', 1), start);
  assert.deepEqual(moveOrbitSessionByDelta(start, 's2', -1), ['s1', 's2', 's_dcc', 's3']);
  assert.deepEqual(moveOrbitSessionByDelta(start, 's_dcc', 1), ['s1', 's2', 's_dcc', 's3']);
});

test('sortSessionsByOrbitOrder orders session objects cleanly by custom admin sequence', () => {
  const mockSessions = [
    { id: 's1', title: 'Workspace' },
    { id: 's_dcc', title: 'DCC' },
    { id: 's2', title: 'LLMs' }
  ];
  const sorted = sortSessionsByOrbitOrder(mockSessions, ['s2', 's1']);
  assert.deepEqual(
    sorted.map((s) => s.id),
    ['s2', 's1', 's_dcc']
  );
});
