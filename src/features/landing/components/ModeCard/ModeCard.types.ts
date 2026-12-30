export interface ModeCardProps {
  path: string;
  label: string;
  summary: string;
  variant?: "primary" | "solid";
  isLocked?: boolean;
  premiumOnly?: boolean;
  // Already played today: the outline fades without changing the card's size
  done?: boolean;
}
