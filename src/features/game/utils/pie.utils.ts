export const TOTAL = 1000;
export const RADIUS = 100;
export const SLICE_COLORS = 8;

const HANDLE_GAP = 36;
const HANDLE_EDGE = 18;

export function evenSplit(count: number){
    return Array.from(
        { length: count },
        (_, i) => Math.floor(TOTAL / count) + (i < TOTAL % count ? 1 : 0)
    );
}

export function sumTo(values: number[], count: number){
    let total = 0;

    for(let i = 0; i < count && i < values.length; i++){
        total += values[i];
    }

    return total;
}

export function sliceColor(index: number){
    return `var(--slice-${(index % SLICE_COLORS) + 1})`;
}

export function toRadians(t: number){
    return (t * Math.PI) / 500;
}

export function polar(t: number, r = RADIUS): [number, number]{
    const angle = toRadians(t);
    return [r * Math.sin(angle), -r * Math.cos(angle)];
}

export function isFull(start: number, end: number){
    return end - start >= TOTAL - 0.1;
}

export function sectorPath(start: number, end: number){
    const [x1, y1] = polar(start);
    const [x2, y2] = polar(end);
    const large = end - start > TOTAL / 2 ? 1 : 0;

    return `M0 0L${x1},${y1}A${RADIUS} ${RADIUS} 0 ${large} 1 ${x2},${y2}Z`;
}

// Moves boundary k (between slice k-1 and k) and keeps every size a whole number that adds up to TOTAL.
export function moveBoundary(values: number[], locks: boolean[], k: number, to: number){
    if(k < 1 || k >= values.length || locks[k - 1] || locks[k]){
        return values;
    }

    const low = sumTo(values, k - 1);
    const high = sumTo(values, k + 1);
    const target = Math.min(high, Math.max(low, Math.round(to)));
    const delta = target - sumTo(values, k);

    if(delta === 0){
        return values;
    }

    const next = [...values];
    next[k - 1] += delta;
    next[k] -= delta;

    return next;
}

// Where each handle is drawn: boundaries that sit too close are pushed apart so every handle stays reachable.
export function spreadHandles(values: number[], movable: boolean[]){
    const angles = movable.map((_, i) => sumTo(values, i + 1));
    const active = movable.flatMap((isMovable, i) => isMovable ? [i] : []);

    active.forEach((handle, j) => {
        angles[handle] = Math.max(angles[handle], j ? angles[active[j - 1]] + HANDLE_GAP : HANDLE_EDGE);
    });

    for(let j = active.length - 1; j >= 0; j--){
        const handle = active[j];
        const ceiling = j < active.length - 1 ? angles[active[j + 1]] - HANDLE_GAP : TOTAL - HANDLE_EDGE;
        angles[handle] = Math.min(angles[handle], ceiling);
    }

    return angles;
}
