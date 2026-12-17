export interface AvatarStackProps {
    users: { id: string; avatarUrl?: string }[];
    max?: number;
    size?: string;
    className?: string;
}