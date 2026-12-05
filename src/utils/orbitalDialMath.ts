/**
 * Pure geometric and angular math utilities for the Frameless Hollow Floating Orbital Dial.
 * Keeps shortest-path anti-flip rotation, 12-o'clock snapping, polar spoke coordinates,
 * and viewport boundary clamping 100% deterministic and unit-testable.
 */

export function shortestAngleTarget(targetDeg: number, currentDeg: number): number {
  const diff = ((((targetDeg - currentDeg) % 360) + 540) % 360) - 180;
  return currentDeg + diff;
}

export function getOrbitalNodeAtAngle<T>(
  wheelAngleDeg: number,
  nodes: readonly T[]
): { node: T; index: number; snappedAngle: number } {
  if (nodes.length === 0) {
    throw new Error('Orbital dial requires at least 1 node');
  }
  const stepDeg = 360 / nodes.length;
  const stepIndex = Math.round(-wheelAngleDeg / stepDeg);
  const index = ((stepIndex % nodes.length) + nodes.length) % nodes.length;
  return {
    node: nodes[index],
    index,
    snappedAngle: -stepIndex * stepDeg
  };
}

export interface OrbitalNodeCoords {
  angleDeg: number;
  nx: number;
  ny: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export function computeOrbitalNodeCoords(
  index: number,
  total: number,
  center: number,
  orbitRadius: number,
  rInner: number,
  rOuter: number
): OrbitalNodeCoords {
  const safeTotal = Math.max(1, total);
  const stepDeg = 360 / safeTotal;
  const angleDeg = -90 + index * stepDeg;
  const rad = (angleDeg * Math.PI) / 180;

  return {
    angleDeg,
    nx: center + orbitRadius * Math.cos(rad),
    ny: center + orbitRadius * Math.sin(rad),
    x1: center + rInner * Math.cos(rad),
    y1: center + rInner * Math.sin(rad),
    x2: center + rOuter * Math.cos(rad),
    y2: center + rOuter * Math.sin(rad)
  };
}

export function clampDialPosition(
  x: number,
  y: number,
  panelWidth: number,
  panelHeight: number,
  viewportWidth: number,
  viewportHeight: number,
  margin = 8
): { x: number; y: number } {
  const maxX = Math.max(margin, viewportWidth - panelWidth - margin);
  const maxY = Math.max(margin, viewportHeight - panelHeight - margin);
  return {
    x: Math.min(Math.max(margin, Math.round(x)), maxX),
    y: Math.min(Math.max(margin, Math.round(y)), maxY)
  };
}

export function computeAngleDeltaDeg(
  prevAngleDeg: number,
  nextAngleDeg: number
): number {
  let delta = nextAngleDeg - prevAngleDeg;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  return delta;
}
