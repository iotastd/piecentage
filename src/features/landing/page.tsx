import { useEffect } from "react";
import { PageHeader } from "@components";
import { ModeCard } from "./components";

export function LandingPage(){
    useEffect(() => {
        document.title = "Piecentage";
    }, []);

    return(
        <main id="page-landing" className="page">
            <PageHeader
                title="Pick your pie."
                subtitle="(Answers are based on real surveys)"
            />
            <section id="modes" className="container-y" aria-label="Game modes">
                <ModeCard
                    variant="primary"
                    path="/daily"
                    label="Daily"
                    summary="The same questions for everyone once a day."
                />
                <ModeCard
                    path="/solo"
                    label="Solo"
                    summary="Singleplayer mode with unlimited pies."
                    premiumOnly
                />
                <ModeCard
                    path="/"
                    label="Online"
                    summary="Play multiplayer with friends or ranked."
                    isLocked
                />
            </section>
        </main>
    );
}
