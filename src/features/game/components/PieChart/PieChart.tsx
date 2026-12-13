import { useEffect, useRef } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { MdOutlineLock, MdOutlineLockOpen } from "react-icons/md";
import { cx } from "@utils";
import { useMorph } from "../../hooks/useMorph";
import { beginDrag, stepDrag } from "../../utils/drag.utils";
import type { DragState } from "../../utils/drag.utils";
import { layoutLabels } from "../../utils/labels.utils";
import { moveBoundary, polar, sliceColor, spreadHandles, sumTo } from "../../utils/pie.utils";
import { PieSlice } from "../PieSlice/PieSlice";
import type { PieChartProps } from "./PieChart.types";
import styles from "./PieChart.module.css";

const KEY_STEPS: Record<string, number> = {
    ArrowRight: 5,
    ArrowUp: 5,
    ArrowLeft: -5,
    ArrowDown: -5,
};

function pointerAngle(e: PointerEvent<SVGSVGElement>){
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;

    // Right at the centre the angle is meaningless, so it is ignored.
    return { angle: Math.atan2(x, -y), near: Math.hypot(x, y) < 10 };
}

export function PieChart({
    labels,
    values,
    locks,
    lockMode,
    editable,
    animate,
    onChange,
    onToggleLock,
}: PieChartProps){
    const shown = useMorph(values, animate);
    const live = useRef(values);
    const drag = useRef<DragState | null>(null);

    useEffect(() => {
        live.current = values;
    }, [values]);

    const movable = shown.slice(1).map((_, i) => editable && !locks[i] && !locks[i + 1]);
    const angles = spreadHandles(shown, movable);
    const slices = layoutLabels(labels, shown, lockMode);

    function commit(next: number[]){
        if(next !== live.current){
            live.current = next;
            onChange(next);
        }
    }

    function handlePointerDown(e: PointerEvent<SVGSVGElement>){
        if(!editable || lockMode || drag.current){
            return;
        }

        const { angle, near } = pointerAngle(e);
        const started = near ? null : beginDrag(e.pointerId, angle, angles, movable, live.current);

        if(!started){
            return;
        }

        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = started;
    }

    function handlePointerMove(e: PointerEvent<SVGSVGElement>){
        const state = drag.current;

        if(!state || state.pointerId !== e.pointerId){
            return;
        }

        const { angle, near } = pointerAngle(e);

        if(near){
            return;
        }

        const step = stepDrag(state, angle, live.current, locks);
        drag.current = step.drag;
        commit(step.values);
    }

    function handlePointerEnd(e: PointerEvent<SVGSVGElement>){
        if(drag.current?.pointerId === e.pointerId){
            drag.current = null;
        }
    }

    function handleNudge(e: KeyboardEvent<SVGCircleElement>, k: number){
        const step = KEY_STEPS[e.key];

        if(step === undefined){
            return;
        }

        e.preventDefault();
        commit(moveBoundary(live.current, locks, k, sumTo(live.current, k) + step));
    }

    function handleLockKey(e: KeyboardEvent<SVGGElement>, index: number){
        if(e.key === "Enter" || e.key === " "){
            e.preventDefault();
            onToggleLock(index);
        }
    }

    return(
        <svg
            className={cx(styles.chart, editable && styles.editable)}
            viewBox="-172 -180 344 360"
            role="group"
            aria-label="Pie chart"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onLostPointerCapture={handlePointerEnd}
        >
            <g>
                {shown.map((size, i) => (
                    <PieSlice
                        key={i}
                        start={sumTo(shown, i)}
                        end={sumTo(shown, i) + size}
                        fill={sliceColor(i)}
                        className={cx(styles.slice, lockMode && styles.pickable)}
                        onClick={lockMode ? () => onToggleLock(i) : undefined}
                    />
                ))}
            </g>
            <g>
                {slices.map(label => {
                    const locked = locks[label.index];
                    const Icon = locked ? MdOutlineLock : MdOutlineLockOpen;

                    return(
                        <g key={label.index} className={label.inside ? styles.inside : styles.outside}>
                            {label.leader && (
                                <path d={label.leader} className={styles.leader} style={{ stroke: sliceColor(label.index) }} />
                            )}
                            {label.chip && (
                                <g
                                    className={cx(styles.lock, locked && styles.locked)}
                                    data-lock=""
                                    tabIndex={0}
                                    role="button"
                                    aria-pressed={locked}
                                    aria-label={`Lock ${labels[label.index]}`}
                                    onClick={() => onToggleLock(label.index)}
                                    onKeyDown={e => handleLockKey(e, label.index)}
                                >
                                    <circle className={styles.hit} cx={label.chip.cx} cy={label.chip.cy} r={15} />
                                    <circle className={styles.chip} cx={label.chip.cx} cy={label.chip.cy} r={11} />
                                    <Icon className={styles.icon} x={label.chip.cx - 6} y={label.chip.cy - 6} size={12} />
                                </g>
                            )}
                            {label.lines.map(line => (
                                <text key={line.y} className={styles.text} x={label.x} y={line.y} textAnchor={label.anchor}>
                                    {line.text}
                                </text>
                            ))}
                        </g>
                    );
                })}
            </g>
            <g>
                {movable.map((isMovable, i) => {
                    if(!isMovable || lockMode){
                        return null;
                    }

                    const [x, y] = polar(angles[i]);

                    return(
                        <circle
                            key={i}
                            className={styles.handle}
                            r={5}
                            cx={x}
                            cy={y}
                            tabIndex={0}
                            role="slider"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(sumTo(shown, i + 1) / 10)}
                            aria-label={`Boundary between ${labels[i]} and ${labels[i + 1]}`}
                            onKeyDown={e => handleNudge(e, i + 1)}
                        />
                    );
                })}
            </g>
        </svg>
    );
}
