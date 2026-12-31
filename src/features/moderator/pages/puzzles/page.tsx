import { useTitle } from "@hooks";

import { PuzzlesModerationList } from "./sections/PuzzlesModerationList";

export function ReviewSuggestedPuzzles() {
  useTitle("Piecentage - Moderation");

  return (
    <main
      id="page-moderation"
      className="page page-user-settings"
    >
      <PuzzlesModerationList />
    </main>
  );
}
