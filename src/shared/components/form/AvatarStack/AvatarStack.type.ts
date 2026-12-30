export interface AvatarStackProps {
  users: { id: string; avatarColor: string; avatarIcon: string; name?: string }[];
  max?: number;
  size?: string;
  className?: string;
  fillForDemo?: boolean;
  placeholders?: "show" | "hide";
}
