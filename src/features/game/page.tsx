import { useEffect } from "react";
import { useParams } from "@tanstack/react-router";

import { useRouteName } from "@hooks";
import { LoadingView, ResultView, RoundView } from "@features/game/components";
import { useGameSession } from "@features/game/hooks";
import { useGameStore } from "@features/game/stores";
import { useOnlineSession } from "@features/room/hooks";
import type { GameMode, RoundSession } from "@features/game/types";

interface GamePageProps {
  mode: GameMode;
}

// Shows the round, or the results once the game is over, whichever mode is feeding it
function Screen({ session }: { session: RoundSession }) {
  const setPhase = useGameStore((state) => state.setPhase);

  useEffect(() => {
    setPhase(session.phase, session.game?.history);
  }, [session.phase, session.game, setPhase]);

  if (session.phase === "loading") {
    return (
      <LoadingView
        error={session.error}
        onRetry={session.retry}
      />
    );
  }

  if (session.phase === "over" && session.game) {
    return (
      <ResultView
        mode={session.mode}
        game={session.game}
      />
    );
  }

  return (
    <RoundView
      key={session.index}
      session={session}
    />
  );
}

function PlayDailyOrSolo({ mode }: { mode: "daily" | "solo" }) {
  return <Screen session={useGameSession(mode)} />;
}

function PlayOnline() {
  const { roomId = "" } = useParams({ strict: false });
  return <Screen session={useOnlineSession(roomId)} />;
}

export function GamePage({ mode }: GamePageProps) {
  const routeName = useRouteName();
  const lockMode = useGameStore((state) => state.lockMode);
  const setLockMode = useGameStore((state) => state.setLockMode);

  useEffect(() => {
    document.title = "Piecentage - " + routeName;
  }, [routeName]);

  // Lock view ends with Escape, or a tap anywhere except a slice or the lock button
  useEffect(() => {
    if (!lockMode) {
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLockMode(false);
        document.getElementById("button-lock")?.focus();
      }
    };

    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-lock], #button-lock")) {
        setLockMode(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, [lockMode, setLockMode]);

  return (
    <main
      id="page-game"
      className="page"
    >
      {mode === "online" ? (
        <PlayOnline />
      ) : (
        <PlayDailyOrSolo
          key={mode}
          mode={mode}
        />
      )}
    </main>
  );
}
