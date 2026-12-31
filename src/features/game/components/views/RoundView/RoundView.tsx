import { useEffect, useState } from "react";
import { MdArrowForward, MdCheck } from "react-icons/md";

import { playScore, playSliderTick, playTimeUp, vibrate } from "@utils";
import { cx } from "@utils";
import { Button } from "@components";
import { useGameStore } from "@features/game/stores";
import { evenSplit } from "@utils";
import { tierFor } from "@features/game/utils";
import {
  QueryHeader,
  ProgressDots,
  PieChart,
  RoundTimer,
  ScoreDial,
} from "@features/game/components";

import type { RoundViewProps } from "./RoundView.types";

import styles from "./RoundView.module.css";

export type ButtonStates =
  | "waiting-for-round"
  | "game-finished"
  | "round-finished"
  | "waiting-for-others"
  | "submit-guess";

// One round when u first you size the slices against the clock, then u look at the answer
export function RoundView({ session }: RoundViewProps) {
  const lockMode = useGameStore((state) => state.lockMode);
  const showGuess = useGameStore((state) => state.showGuess);
  const { question, review } = session;
  const labels = review?.labels ?? question?.labels ?? [];
  const reviewing = session.phase === "reviewing" && review !== null;

  const [values, setValues] = useState(() => evenSplit(labels.length));
  const [locks, setLocks] = useState(() => labels.map(() => false));

  const target = reviewing ? (showGuess ? review.guess : review.answer) : values;
  const waiting = session.waiting;

  const handleExpire = () => {
    // Whatever is on the chart when time runs out is the answer
    session.submit(values);
    session.expire();
    playTimeUp();
    vibrate(150);
  };

  const score = reviewing ? review.score : null;

  useEffect(() => {
    if (score !== null) {
      playScore(score);
    }
  }, [score]);

  const label = reviewing
    ? session.countdown !== null
      ? `Next round in ${Math.max(1, Math.ceil(session.countdown / 1000))}`
      : session.last
        ? "View results"
        : "Continue"
    : waiting
      ? "Waiting for others.."
      : session.expired
        ? "Time's up"
        : "Lock it in";
  const buttonClassName: ButtonStates = reviewing
    ? session.countdown !== null
      ? "waiting-for-round"
      : session.last
        ? "game-finished"
        : "round-finished"
    : waiting
      ? "waiting-for-others"
      : "submit-guess";

  const locked = !reviewing && (session.submitting || waiting || session.expired);
  const disabled =
    session.submitting || locked || (reviewing && session.countdown !== null);

  return (
    <>
      <QueryHeader query={review?.prompt ?? question?.prompt ?? ""} />
      <PieChart
        labels={labels}
        values={target}
        locks={locks}
        lockMode={lockMode && !reviewing && !locked}
        editable={!reviewing && !locked}
        animate={reviewing}
        onChange={(next) => {
          if (next.some((value, i) => value !== values[i])) {
            playSliderTick();
          }
          setValues(next);
        }}
        onToggleLock={(index) => {
          vibrate();
          setLocks((current) =>
            current.map((locked, i) => (i === index ? !locked : locked)),
          );
        }}
      />
      <div className={styles.controls}>
        <div
          className={cx(styles.scoreWrap, styles.active)}
          aria-live="polite"
        >
          <div className={styles.score}>
            {reviewing ? (
              <ScoreDial
                score={review.score}
                numbered
                caption={tierFor(review.score).label}
              />
            ) : session.timer && !waiting ? (
              <RoundTimer
                deadline={session.timer.deadline}
                limitMs={session.timer.limitMs}
                onExpire={handleExpire}
              />
            ) : null}
          </div>
        </div>
        <ProgressDots
          total={session.total}
          current={session.index}
        />
        <div className="container-x">
          <Button
            id="button-action"
            variant={
              buttonClassName === "waiting-for-others" ||
              buttonClassName === "waiting-for-round"
                ? "text"
                : buttonClassName === "game-finished"
                  ? "solid"
                  : buttonClassName === "round-finished"
                    ? "solid-raised"
                    : "primary"
            }
            label={label}
            icon={
              buttonClassName === "game-finished" ||
              buttonClassName === "round-finished"
                ? MdArrowForward
                : buttonClassName === "submit-guess"
                  ? MdCheck
                  : undefined
            }
            iconPosition="right"
            disabled={disabled}
            className={cx(styles[buttonClassName], styles.button)}
            onClick={() => {
              if (reviewing) {
                session.next();
              } else {
                vibrate();
                session.submit(values);
              }
            }}
          />
        </div>
      </div>
    </>
  );
}
