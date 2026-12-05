import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampDialPosition,
  computeAngleDeltaDeg,
  computeOrbitalNodeCoords,
  getOrbitalNodeAtAngle,
  shortestAngleTarget
} from '../src/utils/orbitalDialMath';

test('shortestAngleTarget prevents 315-degree reverse flips across 0/360 boundary', () => {
  assert.equal(shortestAngleTarget(-315, 0), 45);
  assert.equal(shortestAngleTarget(-45, -315), -405);
  assert.equal(shortestAngleTarget(0, -45), 0);
});

test('getOrbitalNodeAtAngle snaps wheel angle to nearest 12-o-clock node accurately', () => {
  const nodes = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const atTop = getOrbitalNodeAtAngle(-2, nodes);
  assert.equal(atTop.node, 'a');
  assert.equal(atTop.index, 0);
  assert.equal(Math.abs(atTop.snappedAngle), 0);

  const atThree = getOrbitalNodeAtAngle(-131, nodes);
  assert.equal(atThree.node, 'd');
  assert.equal(atThree.index, 3);
  assert.equal(atThree.snappedAngle, -135);

  const wrappedBackward = getOrbitalNodeAtAngle(46, nodes);
  assert.equal(wrappedBackward.node, 'h');
  assert.equal(wrappedBackward.index, 7);
  assert.equal(wrappedBackward.snappedAngle, 45);
});

test('computeOrbitalNodeCoords places 12-o-clock node at top with radial spoke bounds', () => {
  const c = computeOrbitalNodeCoords(0, 8, 128, 90, 45, 68);
  assert.equal(Math.round(c.nx), 128);
  assert.equal(Math.round(c.ny), 38);
  assert.equal(Math.round(c.x1), 128);
  assert.equal(Math.round(c.y1), 83);
  assert.equal(Math.round(c.x2), 128);
  assert.equal(Math.round(c.y2), 60);
});

test('computeAngleDeltaDeg handles +/-180 atan2 wrap-around seamlessly', () => {
  assert.equal(computeAngleDeltaDeg(175, -175), 10);
  assert.equal(computeAngleDeltaDeg(-175, 175), -10);
  assert.equal(computeAngleDeltaDeg(30, 42), 12);
});

test('clampDialPosition keeps floating dial safely inside viewport bounds with margin', () => {
  const clippedNeg = clampDialPosition(-50, -20, 276, 368, 1280, 800, 8);
  assert.deepEqual(clippedNeg, { x: 8, y: 8 });

  const clippedMax = clampDialPosition(1400, 900, 276, 368, 1280, 800, 8);
  assert.deepEqual(clippedMax, { x: 996, y: 424 });
});
