import { useState } from "react";
import { useNavigate } from "react-router";

import { Button, Navbar, Navigator } from "@components";
import { useGameStore } from "@features/game/stores";

import { CompareTab } from "./tabs/CompareTab";
import type { ResultsProps, ResultTab } from "./ResultView.types";
import { SummaryTab } from "./tabs/SummaryTab";
import styles from "./ResultView.module.css";

export function ResultView({ mode, game }: ResultsProps){
    const navigate = useNavigate();
    const restart = useGameStore(state => state.restart);
    const [tab, setTab] = useState<ResultTab>("summary");

    function handleAction(){
        restart("solo");

        if(mode === "daily"){
            navigate("/solo");
        }
    }

    return(
        <>
        <h1 className="sr-only">
            {mode === "daily" ? "Daily results" : mode === "solo" ? "Solo results" : "Online results"}
        </h1>
        <Navbar centered role="tablist" ariaLabel="Results view">
            <Navigator
                label="Summary"
                role="tab"
                active={tab === "summary"}
                title="Summary"
                onClick={() => setTab("summary")}
            />
            <Navigator
                label="Compare"
                role="tab"
                active={tab === "compare"}
                title="Compare"
                onClick={() => setTab("compare")}
            />
        </Navbar>
        <section
            key={tab}
            role="tabpanel"
            aria-label={tab === "summary" ? "Summary" : "Compare"}
            className={styles.scroll}
        >
            {tab === "summary" ? (
                <SummaryTab mode={mode} game={game} />
            ) : (
                <CompareTab mode={mode} game={game} />
            )}
        </section>
        <Button
            id="button-action"
            variant="primary"
            label={mode === "solo" ? "Next game" : "Play solo"}
            onClick={handleAction}
        />
        </>
    );
}
