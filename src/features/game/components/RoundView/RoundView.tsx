import { useState } from "react";
import { MdCompareArrows } from "react-icons/md";

import { cx } from "@utils";
import { Button, PieChart, ScoreDial } from "@components";
import { useGameStore } from "@features/game/stores";
import { scoreGuess, tierFor } from "@features/game/utils";
import { QueryHeader, ProgressDots } from "@features/game/components";

import type { RoundViewProps } from "./RoundView.types";
import styles from "./RoundView.module.css";

export function RoundView({ mode }: RoundViewProps){
    const game = useGameStore(state => state.games[mode]);
    const lockMode = useGameStore(state => state.lockMode);
    const setValues = useGameStore(state => state.setValues);
    const toggleLock = useGameStore(state => state.toggleLock);
    const submit = useGameStore(state => state.submit);
    const next = useGameStore(state => state.next);
    const showGuess = useGameStore(state => state.showGuess);

    const question = game.deck[game.round];
    const last = game.round === game.deck.length - 1;
    const score = scoreGuess(game.values, question.answer);
    const target = game.done && !showGuess ? question.answer : game.values;

    return(
        <>
        <QueryHeader query={question.prompt} />
        <PieChart
            labels={question.labels}
            values={target}
            locks={game.locks}
            lockMode={lockMode && !game.done}
            editable={!game.done}
            animate={game.done}
            onChange={values => setValues(mode, values)}
            onToggleLock={index => toggleLock(mode, index)}
        />
        <div className={styles.controls}>
            <div className={cx(styles.scoreWrap, game.done && styles.active)} aria-live="polite">
                <div className={styles.score}>
                    {game.done && <ScoreDial score={score} numbered caption={tierFor(score).label} />}
                </div>
            </div>
            <ProgressDots total={game.deck.length} current={game.round} />
            <div className="container-x">
                <Button
                    id="button-action"
                    variant="primary"
                    label={!game.done ? "Submit guess" : last ? "See how you did" : "Next question"}
                    onClick={() => game.done ? next(mode) : submit(mode)}
                />
            </div>
        </div>
        </>
    );
}
