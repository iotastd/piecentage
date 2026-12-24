export const ROOM_CODE_PATTERN = /^[A-HJ-NP-Z2-9]{6}$/;

export function normalizeCode(value: string) {
  return value
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

export const isRoomCode = (value: string) => ROOM_CODE_PATTERN.test(value);

export const roomPath = (code: string, page: "lobby" | "result" | "play" = "lobby") =>
  page === "play" ? `/room/${code}` : `/room/${code}/${page}`;
