export interface AvatarStackProps {
    users: { id: string; avatarUrl?: string; avatarColor?: number; name?: string }[];
    max?: number;
    size?: string;
    className?: string;
}