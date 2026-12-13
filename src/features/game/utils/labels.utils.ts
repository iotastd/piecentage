import { isFull, polar } from "./pie.utils";

const LINE_HEIGHT = 10;
const CHIP_SPACE = 26;
const MAX_LINE = 10;
const CHAR_WIDTH = 5.4;
const SAFE_RADIUS = 89;
const SIDE_X = 108;
const BOUND_Y = 176;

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
    const first = top + (lockMode ? 31 : 5);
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

export function layoutLabels(names: string[], values: number[], lockMode: boolean){
    const labels: SliceLabel[] = [];
    const sides: Pending[][] = [[], []];
    let start = 0;

    values.forEach((size, index) => {
        const end = start + size;
        const mid = start + size / 2;
        const lines = wrapName(names[index]);
        const width = Math.max(16, ...lines.map(line => line.length * CHAR_WIDTH));
        const height = lines.length * LINE_HEIGHT + (lockMode ? CHIP_SPACE : 0);
        const radii = isFull(start, end) ? [0] : [60, 72, 48];
        const spot = radii.map(r => polar(mid, r)).find(([x, y]) => fits(x, y, width, height, start, end));

        if(spot){
            labels.push(place(index, lines, spot[0], spot[1], "middle", lockMode, true));
        }else{
            const [ax, ay] = polar(mid, 94);
            sides[ax >= 0 ? 0 : 1].push({ index, ax, ay, y: ay * 1.3, lines, height: height + 6 });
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
            labels.push(place(item.index, item.lines, direction * SIDE_X, item.y, side ? "end" : "start", lockMode, false, leader));
        });
    });

    return labels;
}
