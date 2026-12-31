import { Card } from "@components";
import { roundScore, tierFor } from "@features/game/utils";
import { MiniPie, Legend } from "@features/game/components";

import type { ResultViewProps } from "../ResultView.types";

import styles from "../ResultView.module.css";

export function CompareTab({ game }: ResultViewProps) {
  return (
    <>
      {game.history.map((round) => (
        <Card
          key={round.question.prompt}
          title={round.question.prompt}
          caption={round.author ? `Suggested by @${round.author}` : undefined}
        >
          <div className={styles.duo}>
            <MiniPie
              values={round.guess}
              label="Your guess"
              caption="You"
            />
            <MiniPie
              values={round.question.answer}
              label="Actual split"
              caption="Actual"
            />
          </div>
          <Legend labels={round.question.labels} />
          <small className={styles.label}>{tierFor(roundScore(round)).label}</small>
        </Card>
      ))}
    </>
  );
}
