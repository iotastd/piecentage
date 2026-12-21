import { useEffect, useRef, useState } from "react";
import type { RoundTimerProps } from "./RoundTimer.types";
import styles from "./RoundTimer.module.css";

const LOW_SECONDS = 5;

// A pie that empties as the round runs out. The server decides when a round really ends; this only shows it.
export function RoundTimer({ deadline, limitMs, onExpire }: RoundTimerProps){
    const [remaining, setRemaining] = useState(() => Math.max(0, deadline - Date.now()));
    const expired = useRef(false);
    const callback = useRef(onExpire);

    useEffect(() => {
        callback.current = onExpire;
    }, [onExpire]);

    useEffect(() => {
        expired.current = false;
        let frame = 0;

        const tick = () => {
            const left = Math.max(0, deadline - Date.now());
            setRemaining(left);

            if(left === 0){
                if(!expired.current){
                    expired.current = true;
                    callback.current();
                }

                return;
            }

            frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [deadline]);

    const seconds = Math.ceil(remaining / 1000);
    const fraction = Math.min(1, remaining / limitMs);
    const low = seconds <= LOW_SECONDS;

    return(
        <div
            className={`${styles.timer} ${low ? styles.low : ""}`}
            role="timer"
            title={`${seconds} seconds left`}
            aria-label={`${seconds} seconds left`}
            style={{ background: `conic-gradient(var(--${low ? "error" : "primary"}) ${fraction}turn, var(--surface-overlay) 0)` }}
        >
            <strong className={styles.number} aria-hidden="true">{seconds}</strong>
        </div>
    );
}
