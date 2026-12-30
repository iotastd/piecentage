import type { RoundSession } from "@features/game/types";

export interface LoadingViewProps {
  error?: RoundSession["error"];
  onRetry: () => void;
}
