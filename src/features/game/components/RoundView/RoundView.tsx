import { useState } from "react";
import { MdCompareArrows } from "react-icons/md";
import { Button } from "@components";
import { useGameStore } from "../../stores/game.store";
import { scoreGuess, tierFor } from "../../utils/score.utils";
import { PieChart } from "../PieChart/PieChart";
import { ProgressDots } from "../ProgressDots/ProgressDots";
import { QueryHeader } from "../QueryHeader/QueryHeader";
import { ScoreDial } from "../ScoreDial/ScoreDial";
import type { RoundViewProps } from "./RoundView.types";
import styles from "./RoundView.module.css";

export function RoundView({ mode }: RoundViewProps){
    const game = useGameStore(state => state.games[mode]);
    const lockMode = useGameStore(state => state.lockMode);
    const setValues = useGameStore(state => state.setValues);
    const toggleLock = useGameStore(state => state.toggleLock);
    const submit = useGameStore(state => state.submit);
    const next = useGameStore(state => state.next);
    const [showGuess, setShowGuess] = useState(false);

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
            <div className={styles.score}>
                {game.done && <ScoreDial score={score} numbered caption={tierFor(score).label} />}
            </div>
            <ProgressDots total={game.deck.length} current={game.round} />
            <div className="container-x">
                {game.done && (
                    <Button
                        id="button-switch"
                        icon={MdCompareArrows}
                        ariaLabel="Switch view"
                        pressed={showGuess}
                        onClick={() => setShowGuess(current => !current)}
                    />
                )}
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
