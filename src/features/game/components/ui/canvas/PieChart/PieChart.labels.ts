import { isFull, polar } from "@utils";

const LINE_HEIGHT = 12;
const CHIP_SPACE = 26;
const MAX_LINE = 10;
const CHAR_WIDTH = 6.2;
const SAFE_RADIUS = 88;
const SIDE_X = 108;
const BOUND_Y = 160;
const BASE_HALF = 112;
const PAD = 8;

export interface LabelLine{
    text: string;
    y: number;
}

export interface SliceLabel{
    index: number;
    inside: boolean;
    x: number;
    anchor: "start" | "middle" | "end";
    lines: LabelLine[];
    chip?: { cx: number; cy: number };
    leader?: string;
}

export interface LabelLayout{
    slices: SliceLabel[];
    bounds: {
        halfW: number;
        halfH: number;
    };
}

interface Pending{
    index: number;
    ax: number;
    ay: number;
    y: number;
    lines: string[];
    height: number;
}

export function wrapName(name: string){
    return name.split(" ").reduce<string[]>((lines, word) => {
        const last = lines[lines.length - 1];

        if(last && `${last} ${word}`.length <= MAX_LINE){
            lines[lines.length - 1] = `${last} ${word}`;
        }else{
            lines.push(word);
        }

        return lines;
    }, []);
}

function angleOf(x: number, y: number){
    return ((Math.atan2(x, -y) * 500) / Math.PI + 1000) % 1000;
}

// True when the label's box sits completely inside the slice.
function fits(x: number, y: number, width: number, height: number, start: number, end: number){
    const full = isFull(start, end);

    return [-1, 0, 1].every(i => [-1, 0, 1].every(j => {
        const px = x + (i * width) / 2;
        const py = y + (j * height) / 2;
        const angle = angleOf(px, py);

        return Math.hypot(px, py) <= SAFE_RADIUS && (full || (angle >= start && angle <= end));
    }));
}

function place(
    index: number,
    lines: string[],
    x: number,
    y: number,
    anchor: SliceLabel["anchor"],
    lockMode: boolean,
    inside: boolean,
    leader?: string
): SliceLabel{
    const height = lines.length * LINE_HEIGHT + (lockMode ? CHIP_SPACE : 0);
    const top = y - height / 2;
    const first = top + (lockMode ? CHIP_SPACE + LINE_HEIGHT / 2 : LINE_HEIGHT / 2);
    const chipX = anchor === "start" ? x + 11 : anchor === "end" ? x - 11 : x;

    return {
        index,
        inside,
        x,
        anchor,
        leader,
        chip: lockMode ? { cx: chipX, cy: top + 11 } : undefined,
        lines: lines.map((text, j) => ({ text, y: first + j * LINE_HEIGHT })),
    };
}

export function layoutLabels(names: string[], values: number[], lockMode: boolean): LabelLayout{
    const slices: SliceLabel[] = [];
    const sides: Pending[][] = [[], []];
    let start = 0;

    let labelMinX = 0;
    let labelMaxX = 0;
    let labelMinY = 0;
    let labelMaxY = 0;

    values.forEach((size, index) => {
        const end = start + size;
        const mid = start + size / 2;
        const lines = wrapName(names[index]);
        const width = Math.max(18, ...lines.map(line => line.length * CHAR_WIDTH));
        const height = lines.length * LINE_HEIGHT + (lockMode ? CHIP_SPACE : 0);
        const radii = isFull(start, end) ? [0] : [58, 70, 46];
        const spot = radii.map(r => polar(mid, r)).find(([x, y]) => fits(x, y, width, height, start, end));

        if(spot){
            slices.push(place(index, lines, spot[0], spot[1], "middle", lockMode, true));
        }else{
            const [ax, ay] = polar(mid, 94);
            sides[ax >= 0 ? 0 : 1].push({ index, ax, ay, y: ay * 1.25, lines, height: height + 6 });
        }

        start = end;
    });

    sides.forEach((list, side) => {
        list.sort((a, b) => a.y - b.y);

        let top = -BOUND_Y;
        list.forEach(item => {
            item.y = Math.max(item.y, top + item.height / 2);
            top = item.y + item.height / 2;
        });

        let bottom = BOUND_Y;
        for(let j = list.length - 1; j >= 0; j--){
            const item = list[j];
            item.y = Math.min(item.y, bottom - item.height / 2);
            bottom = item.y - item.height / 2;
        }

        const direction = side ? -1 : 1;

        list.forEach(item => {
            const leader = `M${item.ax},${item.ay}C${item.ax * 1.25},${item.ay * 1.25} ${direction * 82},${item.y} ${direction * 105},${item.y}`;
            const placed = place(item.index, item.lines, direction * SIDE_X, item.y, side ? "end" : "start", lockMode, false, leader);
            slices.push(placed);

            const textWidth = Math.max(24, ...item.lines.map(line => line.length * CHAR_WIDTH));
            const reach = Math.max(textWidth, lockMode ? 24 : 0);

            if(side === 0){
                labelMaxX = Math.max(labelMaxX, SIDE_X + reach);
            }else{
                labelMinX = Math.min(labelMinX, -SIDE_X - reach);
            }

            const topY = placed.chip ? placed.chip.cy - 12 : placed.lines[0].y - LINE_HEIGHT / 2;
            const bottomY = placed.lines[placed.lines.length - 1].y + LINE_HEIGHT / 2;

            labelMinY = Math.min(labelMinY, topY, item.ay * 1.15);
            labelMaxY = Math.max(labelMaxY, bottomY, item.ay * 1.15);
        });
    });

    return {
        slices,
        bounds: {
            halfW: Math.ceil(Math.max(BASE_HALF, -labelMinX + PAD, labelMaxX + PAD)),
            halfH: Math.ceil(Math.max(BASE_HALF, -labelMinY + PAD, labelMaxY + PAD)),
        },
    };
}
