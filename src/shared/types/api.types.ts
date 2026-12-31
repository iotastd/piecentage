import type { IconType } from "react-icons";
import {
  MdPerson,
  MdStar,
  MdPets,
  MdBugReport,
  MdFavorite,
  MdBolt,
  MdLocalFireDepartment,
  MdEmojiEmotions,
  MdRocketLaunch,
  MdSportsEsports,
  MdMood,
  MdDiamond,
  MdMusicNote,
  MdFlashOn,
  MdDarkMode,
  MdWbSunny,
  MdFace,
  MdAutoAwesome,
} from "react-icons/md";
import { z } from "zod";

const iso = z.string();

export const preferencesSchema = z.object({
  theme: z.enum(["dark", "light", "system"]),
  language: z.enum(["en"]),
  motion: z.enum(["system", "reduce"]),
  publicStats: z.boolean(),
  friendRequests: z.boolean(),
  haptics: z.boolean(),
  sound: z.boolean(),
  allowInvites: z.boolean(),
  colorBlind: z.boolean(),
});

export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  displayName: z.string(),
  avatarColor: z.string(),
  avatarIcon: z.string(),
  email: z.string().nullable(),
  emailVerified: z.boolean(),
  role: z.enum(["guest", "user", "admin"]),
  isGuest: z.boolean(),
  isPremium: z.boolean(),
  preferences: preferencesSchema,
  createdAt: iso,
});

export const playerSchema = z.object({
  id: z.string(),
  displayName: z.string(),
  avatarColor: z.string(),
  avatarIcon: z.string(),
  isGuest: z.boolean(),
  username: z.string(),
});

const modeSummarySchema = z.object({
  played: z.number(),
  completed: z.number(),
  bestScore: z.number(),
  averageScore: z.number(),
});

export const publicProfileSchema = z.object({
  id: z.string(),
  username: z.string(),
  displayName: z.string(),
  avatarColor: z.string(),
  avatarIcon: z.string(),
  isGuest: z.boolean(),
  createdAt: iso,
  relationship: z.enum(["self", "none", "friends", "requested", "incoming", "blocked"]),
  stats: z
    .object({
      gamesCompleted: z.number(),
      daily: modeSummarySchema,
      solo: modeSummarySchema,
      room: modeSummarySchema.extend({ won: z.number() }),
      streak: z.number(),
      bestStreak: z.number(),
      lastPlayedAt: iso.nullable(),
    })
    .nullable(),
});

export const sessionSchema = z.object({
  id: z.string(),
  current: z.boolean(),
  userAgent: z.string(),
  createdAt: iso,
  lastUsedAt: iso,
});

const modeStats = z.object({
  played: z.number(),
  completed: z.number(),
  rounds: z.number(),
  totalScore: z.number(),
  bestScore: z.number(),
});

export const statsSchema = z.object({
  gamesPlayed: z.number(),
  gamesCompleted: z.number(),
  roundsPlayed: z.number(),
  roundsTimedOut: z.number(),
  averageRoundScore: z.number(),
  bestRoundScore: z.number(),
  averageRoundTimeMs: z.number(),
  totalTimeMs: z.number(),
  daily: modeStats,
  solo: modeStats,
  room: modeStats,
  roomWins: z.number(),
  streak: z.number(),
  bestStreak: z.number(),
});

// ---- solo and daily games ----

export const answerSchema = z.array(
  z.object({ label: z.string(), weight: z.number() }),
);

export const roundResultSchema = z.object({
  index: z.number(),
  prompt: z.string(),
  author: z.string().nullable(),
  status: z.enum(["active", "submitted", "timeout"]),
  guess: z.array(z.number()),
  answer: answerSchema,
  score: z.number(),
  timeMs: z.number(),
});

export const activeRoundSchema = z.object({
  index: z.number(),
  prompt: z.string(),
  labels: z.array(z.string()),
  startedAt: iso,
  deadlineAt: iso,
  remainingMs: z.number(),
  limitMs: z.number(),
});

export const gameStateSchema = z.object({
  game: z.object({
    id: z.string(),
    mode: z.enum(["daily", "solo"]),
    dailyDate: z.string().nullable(),
    status: z.enum(["inProgress", "completed", "expired", "abandoned"]),
    totalRounds: z.number(),
    currentRound: z.number(),
    totalScore: z.number(),
    totalTimeMs: z.number(),
    previousBest: z.number(),
    startedAt: iso,
    finishedAt: iso.nullable(),
    expiresAt: iso,
  }),
  round: activeRoundSchema.nullable(),
  results: z.array(roundResultSchema),
  serverTime: iso,
});

export const submitResultSchema = z.object({
  result: roundResultSchema,
  state: gameStateSchema,
});

// ---- rooms ----

const roomSettings = z.object({
  maxPlayers: z.number(),
  rounds: z.number(),
  roundSeconds: z.number(),
});
const roomSummary = z.object({
  code: z.string(),
  status: z.enum(["lobby", "playing", "finished", "closed"]),
  visibility: z.enum(["public", "private"]),
  host: playerSchema,
  settings: roomSettings,
  playerCount: z.number(),
});

export const roomEntrySchema = z.object({
  userId: z.string(),
  status: z.enum(["submitted", "timeout"]),
  guess: z.array(z.number()),
  score: z.number(),
  timeMs: z.number(),
});

export const closedRoundSchema = z.object({
  index: z.number(),
  prompt: z.string(),
  author: z.string().nullable(),
  answer: answerSchema,
  entries: z.array(roomEntrySchema),
});

export const roomStateSchema = z.object({
  room: roomSummary.extend({
    currentRound: z.number(),
    totalRounds: z.number(),
  }),
  players: z.array(
    z.object({
      player: playerSchema,
      isHost: z.boolean(),
      status: z.enum(["joined", "left", "kicked"]),
      score: z.number(),
      answered: z.boolean(),
    }),
  ),
  me: z.object({
    userId: z.string(),
    isHost: z.boolean(),
    answered: z.boolean(),
  }),
  round: z
    .object({
      index: z.number(),
      started: z.boolean(),
      startsInMs: z.number(),
      prompt: z.string(),
      labels: z.array(z.string()),
      startedAt: iso,
      deadlineAt: iso,
      remainingMs: z.number(),
      limitMs: z.number(),
    })
    .nullable(),
  results: z.array(closedRoundSchema),
  expiresInMs: z.number().nullable(),
  lastMatch: z
    .object({
      id: z.string(),
      endedEarly: z.boolean(),
      finalRound: closedRoundSchema.nullable(),
    })
    .nullable(),
  serverTime: iso,
});

export const roomPageSchema = z.object({
  items: z.array(
    z.object({
      code: z.string(),
      host: playerSchema,
      settings: roomSettings,
      playerCount: z.number(),
      players: z.array(playerSchema),
    }),
  ),
  nextCursor: z.string().nullable(),
});

export const roomResultSchema = z.object({
  code: z.string(),
  winnerId: z.string().nullable(),
  endedEarly: z.boolean(),
  ranking: z.array(
    z.object({
      rank: z.number(),
      player: playerSchema,
      totalScore: z.number(),
      totalTimeMs: z.number(),
      scores: z.array(z.number()),
      stayedToEnd: z.boolean(),
    }),
  ),
  rounds: z.array(closedRoundSchema),
});

export const myRoomSchema = z
  .object({ code: z.string(), status: z.string() })
  .nullable();

export type Preferences = z.infer<typeof preferencesSchema>;
export type ApiUser = z.infer<typeof userSchema>;
export type ApiPlayer = z.infer<typeof playerSchema>;
export type PublicProfile = z.infer<typeof publicProfileSchema>;
export type ApiSession = z.infer<typeof sessionSchema>;
export type ApiStats = z.infer<typeof statsSchema>;
export type RoundResult = z.infer<typeof roundResultSchema>;
export type GameState = z.infer<typeof gameStateSchema>;
export type SubmitResult = z.infer<typeof submitResultSchema>;
export type RoomState = z.infer<typeof roomStateSchema>;
export type RoomPage = z.infer<typeof roomPageSchema>;
export type RoomListItem = RoomPage["items"][number];
export type RoomResult = z.infer<typeof roomResultSchema>;
export type ClosedRound = z.infer<typeof closedRoundSchema>;
export type HexCode = `#${string}`;
export type CSSVariable = `--${string}`;
export type ColorType = HexCode;
export interface ProfileColorObject {
  label: string;
  color: ColorType;
}
export interface ProfileIconObject {
  label: string;
  Component: IconType;
}
export const profileColorOptions: ProfileColorObject[] = [
  {
    label: "default",
    color: "#999999",
  },
  {
    label: "red",
    color: "#af1c1c",
  },
  {
    label: "blue",
    color: "#2563eb",
  },
  {
    label: "green",
    color: "#16a34a",
  },
  {
    label: "yellow",
    color: "#eab308",
  },
  {
    label: "orange",
    color: "#ea580c",
  },
  {
    label: "pink",
    color: "#db2777",
  },
  {
    label: "purple",
    color: "#6a0dad",
  },
];
export const profileIconOptions: ProfileIconObject[] = [
  { label: "default", Component: MdPerson },
  { label: "star", Component: MdStar },
  { label: "paw", Component: MdPets },
  { label: "bug", Component: MdBugReport },
  { label: "heart", Component: MdFavorite },
  { label: "bolt", Component: MdBolt },
  { label: "fire", Component: MdLocalFireDepartment },
  { label: "happy", Component: MdEmojiEmotions },
  { label: "rocket", Component: MdRocketLaunch },
  { label: "gaming", Component: MdSportsEsports },
  { label: "mood", Component: MdMood },
  { label: "diamond", Component: MdDiamond },
  { label: "music", Component: MdMusicNote },
  { label: "flash", Component: MdFlashOn },
  { label: "moon", Component: MdDarkMode },
  { label: "sun", Component: MdWbSunny },
  { label: "face", Component: MdFace },
  { label: "sparkles", Component: MdAutoAwesome },
];
export const getIconFromLabel = (label: string) => {
  return (
    profileIconOptions.find((option) => option.label === label)?.Component ?? MdPerson
  );
};
export const getColorFromLabel = (label: string): ColorType => {
  const match = profileColorOptions.find((option) => option.label === label);
  return (match ?? profileColorOptions[0]).color;
};

// The two UserAvatar props for anyone the server describes
export const avatarProps = (who: { avatarColor: string; avatarIcon: string }) => ({
  color: getColorFromLabel(who.avatarColor),
  IconComponent: getIconFromLabel(who.avatarIcon),
});

export const friendOverviewSchema = z.object({
  friends: z.array(playerSchema),
  incoming: z.array(playerSchema),
  outgoing: z.array(playerSchema),
});
const reportBase = z.object({
  id: z.string(),
  targetType: z.enum(["user", "puzzle"]),
  player: playerSchema.nullable(),
  reason: z.string(),
  createdAt: iso,
});
export const reportSchema = reportBase.extend({
  blocked: z.boolean(),
  status: z.enum(["open", "resolved", "dismissed"]),
});
export const openReportSchema = reportBase.extend({
  targetId: z.string(),
  details: z.string(),
});
export const roomInviteSchema = z.object({
  id: z.string(),
  from: playerSchema,
  code: z.string(),
  expiresInMs: z.number(),
});
export const suggestionSchema = z.object({
  id: z.string(),
  prompt: z.string(),
  category: z.string(),
  slices: z.array(z.object({ label: z.string(), weight: z.number().nullable() })),
  status: z.enum(["pending", "approved", "rejected"]),
  note: z.string(),
  author: z.string().nullable(),
  createdAt: iso,
});

export const REPORT_REASONS = [
  { value: "harassment", label: "Harassment" },
  { value: "offensive_name", label: "Offensive name" },
  { value: "cheating", label: "Cheating" },
  { value: "spam", label: "Spam" },
  { value: "other", label: "Something else" },
] as const;

export type Player = z.infer<typeof playerSchema>;
export type FriendOverview = z.infer<typeof friendOverviewSchema>;
export type Suggestion = z.infer<typeof suggestionSchema>;
