import { Card } from "@components";
import type { Round } from "@features/game/types";
import { TIERS, biggestMiss, roundScore, tierFor, totalScore } from "@features/game/utils";
import { MiniPie, Legend, ScoreDial } from "@features/game/components";

import type { ResultViewProps } from "../ResultView.types";
import styles from "../ResultView.module.css";

function Duo({ round }: { round: Round }) {
  return (
    <>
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
    </>
  );
}

export function SummaryTab({ mode, game }: ResultViewProps) {
  const { history } = game;
  const total = totalScore(history);
  const average = Math.round(total / (history.length || 1));
  const ranked = [...history].sort((a, b) => roundScore(b) - roundScore(a));
  const miss = biggestMiss(history);
  const counts = TIERS.map(
    (tier) => history.filter((round) => tierFor(roundScore(round)) === tier).length,
  );
  const bestAverage = Math.round(Math.max(game.previousBest, total) / (history.length || 1));

  return (
    <>
      <Card>
        <ScoreDial
          score={average}
          size="lg"
          numbered
          caption={tierFor(average).label}
        />
        <small className={styles.summary}>The fuller the pie, the closer you were</small>
      </Card>
      {history.length > 1 && (
        <>
          <Card title="How your rounds went">
            <MiniPie
              label="Rounds by rating"
              values={counts.map((count) => (count * 1000) / history.length)}
              colors={TIERS.map((tier) => tier.color)}
            />
            <Legend
              labels={TIERS.map((tier) => tier.label)}
              colors={TIERS.map((tier) => tier.color)}
            />
          </Card>
          <Card
            caption="Your best round"
            title={ranked[0].question.prompt}
          >
            <Duo round={ranked[0]} />
          </Card>
          <Card
            caption="Your trickiest round"
            title={ranked[ranked.length - 1].question.prompt}
          >
            <Duo round={ranked[ranked.length - 1]} />
          </Card>
        </>
      )}
      {miss && (
        <Card
          caption="Biggest miss"
          title={`You ${miss.under ? "underestimated" : "overestimated"} ${miss.label}`}
        >
          <Duo round={miss.round} />
        </Card>
      )}
      {mode === "solo" && (
        <Card title={total > game.previousBest ? "A new personal best" : "Against your best"}>
          <div className={styles.duo}>
            <ScoreDial
              score={average}
              caption="This game"
            />
            <ScoreDial
              score={bestAverage}
              caption="Best"
            />
          </div>
        </Card>
      )}
    </>
  );
}
