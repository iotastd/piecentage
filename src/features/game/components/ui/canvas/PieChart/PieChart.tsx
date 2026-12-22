import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { MdOutlineLock, MdOutlineLockOpen } from "react-icons/md";

import { useMorph } from "@hooks";
import { cx, moveBoundary, polar, sliceColor, sumTo } from "@utils";
import { PieSlice } from "@features/game/components";

import { beginDrag, stepDrag } from "./PieChart.drag";
import type { DragState } from "./PieChart.drag";
import { layoutLabels } from "./PieChart.labels";
import type { PieChartProps } from "./PieChart.types";
import styles from "./PieChart.module.css";

const KEY_STEPS: Record<string, number> = {
    ArrowRight: 5,
    ArrowUp: 5,
    ArrowLeft: -5,
    ArrowDown: -5,
};

function pointerAngle(e: PointerEvent<SVGSVGElement>){
    const svg = e.currentTarget;
    const ctm = svg.getScreenCTM();

    if(ctm){
        const point = svg.createSVGPoint();
        point.x = e.clientX;
        point.y = e.clientY;
        const local = point.matrixTransform(ctm.inverse());

        // Right at the centre the angle is meaningless, so it is ignored.
        return { angle: Math.atan2(local.x, -local.y), near: Math.hypot(local.x, local.y) < 10 };
    }

    const box = svg.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;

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
    const morphed = useMorph(values, animate);
    const shown = morphed.length === values.length ? morphed : values;
    const live = useRef(values);
    const drag = useRef<DragState | null>(null);
    const [activeHandle, setActiveHandle] = useState<number | null>(null);

    useEffect(() => {
        live.current = values;
    }, [values]);

    const movable = shown.slice(1).map((_, i) => editable && !locks[i] && !locks[i + 1]);
    const angles = shown.slice(1).map((_, i) => sumTo(shown, i + 1));
    const { slices, bounds } = layoutLabels(labels, shown, lockMode);
    const [halfW, halfH] = useMorph([bounds.halfW, bounds.halfH], true, 220);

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
        setActiveHandle(started.group[0] ?? null);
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
        if(step.drag.k !== null && step.drag.k !== activeHandle){
            setActiveHandle(step.drag.k);
        }
        commit(step.values);
    }

    function handlePointerEnd(e: PointerEvent<SVGSVGElement>){
        if(drag.current?.pointerId === e.pointerId){
            drag.current = null;
            setActiveHandle(null);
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

    const handleIndices = movable.flatMap((isMovable, i) => isMovable && !lockMode ? [i] : []);
    if(activeHandle !== null){
        const activeIndex = activeHandle - 1;
        const pos = handleIndices.indexOf(activeIndex);
        if(pos !== -1){
            handleIndices.splice(pos, 1);
            handleIndices.push(activeIndex);
        }
    }

    return(
        <svg
            className={cx(styles.chart, editable && styles.editable)}
            viewBox={`${-halfW} ${-halfH} ${halfW * 2} ${halfH * 2}`}
            role="group"
            aria-label={editable ? "Interactive pie chart" : "Pie chart"}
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
                                    className={cx(styles.lock, locked && styles.active)}
                                    data-lock=""
                                    tabIndex={0}
                                    role="button"
                                    aria-pressed={locked}
                                    aria-label={`${locked ? "Unlock" : "Lock"} ${labels[label.index]}`}
                                    onClick={() => onToggleLock(label.index)}
                                    onKeyDown={e => handleLockKey(e, label.index)}
                                >
                                    <title>{`${locked ? "Unlock" : "Lock"} ${labels[label.index]}`}</title>
                                    <circle className={styles.hit} cx={label.chip.cx} cy={label.chip.cy} r={15} />
                                    <circle className={styles.chip} cx={label.chip.cx} cy={label.chip.cy} r={11} />
                                    <Icon className={styles.icon} x={label.chip.cx - 6} y={label.chip.cy - 6} size={12} aria-hidden="true" />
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
                {handleIndices.map(i => {
                    const [x, y] = polar(angles[i]);
                    const isActive = activeHandle === i + 1;

                    return(
                        <circle
                            key={i}
                            className={cx(styles.handle, isActive && styles.active)}
                            r={1}
                            cx={x}
                            cy={y}
                            tabIndex={0}
                            role="slider"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(sumTo(shown, i + 1) / 10)}
                            aria-valuetext={`${labels[i]} ${Math.round(shown[i] / 10)}%, ${labels[i + 1]} ${Math.round(shown[i + 1] / 10)}%`}
                            aria-label={`Boundary between ${labels[i]} and ${labels[i + 1]}`}
                            onKeyDown={e => handleNudge(e, i + 1)}
                        >
                            <title>{`Adjust boundary between ${labels[i]} and ${labels[i + 1]}`}</title>
                        </circle>
                    );
                })}
            </g>
        </svg>
    );
}
