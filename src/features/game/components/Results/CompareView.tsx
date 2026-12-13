import { Card } from "@components";
import { roundScore, tierFor } from "../../utils/score.utils";
import { Legend } from "../Legend/Legend";
import { MiniPie } from "../MiniPie/MiniPie";
import type { ResultViewProps } from "./results.types";
import styles from "./results.module.css";

export function CompareView({ game }: ResultViewProps){
    return(
        <>
        {game.history.map(round => (
            <Card key={round.question.prompt} title={round.question.prompt}>
                <div className={styles.duo}>
                    <MiniPie values={round.guess} label="You" caption="You" />
                    <MiniPie values={round.question.answer} label="Actual" caption="Actual" />
                </div>
                <Legend labels={round.question.labels} />
                <small className={styles.label}>{tierFor(roundScore(round)).label}</small>
            </Card>
        ))}
        </>
    );
}
