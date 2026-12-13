import { useState } from "react";
import { Button, Navbar, Navigator } from "@components";
import { useGameStore } from "../../stores/game.store";
import { totalScore } from "../../utils/score.utils";
import { CompareView } from "./CompareView";
import { SummaryView } from "./SummaryView";
import type { ResultsProps, ResultTab } from "./results.types";
import styles from "./results.module.css";

export function Results({ mode, game }: ResultsProps){
    const restart = useGameStore(state => state.restart);
    const [tab, setTab] = useState<ResultTab>("summary");
    const [copied, setCopied] = useState<string | null>(null);

    async function copyResult(){
        const average = totalScore(game.history) / (game.history.length || 1);
        const filled = Math.round(average / 200);
        const text = "Piecentage daily " + "●".repeat(filled) + "○".repeat(5 - filled);

        try{
            await navigator.clipboard.writeText(text);
            setCopied("Copied");
        }catch{
            setCopied(text);
        }
    }

    return(
        <>
        <Navbar centered>
            <Navigator label="Summary" active={tab === "summary"} onClick={() => setTab("summary")} />
            <Navigator label="Compare" active={tab === "compare"} onClick={() => setTab("compare")} />
        </Navbar>
        <section key={tab} className={styles.scroll}>
            {tab === "summary" ? <SummaryView mode={mode} game={game} /> : <CompareView mode={mode} game={game} />}
        </section>
        <Button
            id="button-action"
            variant={mode === "solo" ? "primary" : "solid"}
            label={mode === "solo" ? "Play again" : copied ?? "Copy my result"}
            onClick={mode === "solo" ? () => restart("solo") : copyResult}
        />
        </>
    );
}
