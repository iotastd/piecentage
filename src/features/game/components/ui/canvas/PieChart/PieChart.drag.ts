import { moveBoundary, sumTo, toRadians } from "@utils";

const START_DISTANCE = 3;
const OVERSHOOT = 150;
const SNAP_INTERVAL = 5; // 100 positions across 1000 points

export interface DragState {
  pointerId: number;
  angle: number;
  travel: number;
  group: number[];
  k: number | null;
  raw: number;
}

function wrapAngle(angle: number) {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

// Picks the movable handle closest to where the pointer went down.
export function beginDrag(
  pointerId: number,
  angle: number,
  handleAngles: number[],
  movable: boolean[],
  values: number[],
): DragState | null {
  let best = 0;
  let gap = Infinity;

  handleAngles.forEach((t, i) => {
    if (!movable[i]) return;

    const distance = Math.abs(wrapAngle(toRadians(t) - angle));

    if (distance < gap) {
      gap = distance;
      best = i + 1;
    }
  });

  if (!best) return null;

  // Handles sharing a position: drag direction decides which moves.
  const position = sumTo(values, best);

  const group = movable.flatMap((isMovable, i) =>
    isMovable && sumTo(values, i + 1) === position ? [i + 1] : [],
  );

  return {
    pointerId,
    angle,
    travel: 0,
    group,
    k: null,
    raw: 0,
  };
}

export function stepDrag(
  drag: DragState,
  angle: number,
  values: number[],
  locks: boolean[],
) {
  // Keep pointer movement continuous.
  const delta = (wrapAngle(angle - drag.angle) * 500) / Math.PI;

  const next: DragState = {
    ...drag,
    angle,
    travel: drag.travel + delta,
  };

  if (next.k === null) {
    if (Math.abs(next.travel) < START_DISTANCE) {
      return { drag: next, values };
    }

    next.k = next.travel > 0 ? Math.max(...next.group) : Math.min(...next.group);

    next.raw = sumTo(values, next.k) + next.travel;
  } else {
    next.raw += delta;
  }

  const low = sumTo(values, next.k - 1) - OVERSHOOT;
  const high = sumTo(values, next.k + 1) + OVERSHOOT;

  next.raw = Math.max(low, Math.min(high, next.raw));

  // Snap the rendered boundary, not the pointer movement.
  const snapped = Math.round(next.raw / SNAP_INTERVAL) * SNAP_INTERVAL;

  const nextValues = moveBoundary(values, locks, next.k, snapped);

  return {
    drag: next,
    values: nextValues,
    changed: nextValues !== values,
  };
}
