import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import { PageHeader } from "@components";
import { gameApi } from "@features/game/api/game.api";

import { ModeCard, SocialFooter } from "./components";

export function LandingPage() {
  useEffect(() => {
    document.title = "Piecentage";
  }, []);

  const daily = useQuery({
    queryKey: ["daily-status"],
    queryFn: () => gameApi.current("daily"),
  });
  const dailyDone = !!daily.data && daily.data.game.status !== "inProgress";

  return (
    <main
      id="page-landing"
      className="page"
    >
      <PageHeader
        title="Pick your pie."
        subtitle="(Answers are based on real surveys)"
      />
      <section
        id="modes"
        className="container-y"
        aria-label="Game modes"
      >
        <ModeCard
          variant="primary"
          done={dailyDone}
          path="/daily"
          label="Daily"
          summary="The same questions for everyone once a day."
        />
        <ModeCard
          path="/room/join"
          label="Online"
          summary="Play multiplayer with friends or ranked."
        />
        <ModeCard
          path="/solo"
          label="Solo"
          summary="Singleplayer mode with unlimited pies."
          premiumOnly
        />
      </section>
      <SocialFooter />
    </main>
  );
}
