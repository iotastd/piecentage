import { useEffect, useRef, useState } from "react";

import { playWarning } from "@utils";

import type { RoundTimerProps } from "./RoundTimer.types";

import styles from "./RoundTimer.module.css";

const LOW_SECONDS = 5;

// A pie that empties as the round runs out. The server decides when a round really ends; this only shows it.
export function RoundTimer({ deadline, limitMs, onExpire }: RoundTimerProps) {
  const [remaining, setRemaining] = useState(() => Math.max(0, deadline - Date.now()));
  const expired = useRef(false);
  const callback = useRef(onExpire);

  useEffect(() => {
    callback.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    expired.current = false;
    let frame = 0;
    const expire = () => {
      if (!expired.current) {
        expired.current = true;
        callback.current();
      }
    };
    // Animation frames stop in a hidden tab; this still fires there, so the guess is sent in time
    const fallback = setTimeout(expire, Math.max(0, deadline - Date.now()));

    const tick = () => {
      const left = Math.max(0, deadline - Date.now());
      setRemaining(left);

      if (left === 0) {
        expire();
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(fallback);
    };
  }, [deadline]);

  const seconds = Math.ceil(remaining / 1000);
  const fraction = Math.min(1, remaining / limitMs);
  const low = seconds <= LOW_SECONDS;

  useEffect(() => {
    if (low && seconds > 0) {
      playWarning();
    }
  }, [low, seconds]);

  return (
    <div
      className={`${styles.timer} ${low ? styles.low : ""}`}
      role="timer"
      title={`${seconds} seconds left`}
      aria-label={`${seconds} seconds left`}
      style={{
        background: `conic-gradient(var(--color-${low ? "status-error" : "brand-primary"}) ${fraction}turn, var(--color-surface-overlay) 0)`,
      }}
    >
      <strong
        className={styles.number}
        aria-hidden="true"
      >
        {seconds}
      </strong>
    </div>
  );
}
