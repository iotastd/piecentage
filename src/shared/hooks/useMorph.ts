import { useEffect, useState } from "react";

const DEFAULT_DURATION = 900;

interface Tween{
    from: number[];
    to: number[];
    progress: number;
}

function blend(from: number[], to: number[], progress: number){
    if(progress >= 1 || from.length !== to.length){
        return to;
    }

    const eased = 1 - (1 - progress) ** 3;
    return to.map((value, i) => from[i] + (value - from[i]) * eased);
}

function prefersReducedMotion(){
    return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Follows `target`. Changes are instant unless `animate` is set, then the sizes glide to the new target.
export function useMorph(target: number[], animate: boolean, duration = DEFAULT_DURATION){
    const key = target.join(",");
    const [seen, setSeen] = useState(key);
    const [tween, setTween] = useState<Tween>({ from: target, to: target, progress: 1 });

    if(key !== seen){
        setSeen(key);
        setTween({
            from: blend(tween.from, tween.to, tween.progress),
            to: target,
            progress: animate && !prefersReducedMotion() ? 0 : 1,
        });
    }

    const running = tween.progress < 1;

    useEffect(() => {
        if(!running){
            return;
        }

        let start: number | null = null;
        let frame = 0;

        const tick = (now: number) => {
            start ??= now;
            const progress = Math.max(0, Math.min(1, (now - start) / duration));
            setTween(current => ({ ...current, progress }));

            if(progress < 1){
                frame = requestAnimationFrame(tick);
            }
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [running, seen, duration]);

    return blend(tween.from, tween.to, tween.progress);
}
