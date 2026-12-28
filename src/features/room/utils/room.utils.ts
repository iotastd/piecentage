export const ROOM_CODE_LENGTH = 6;
export const ROOM_CODE_PATTERN = /^\d{6}$/;

// Text, not a number: leading zeros are part of the code
export function normalizeCode(value: string) {
  return value.replace(/\D/g, "");
}

export const isRoomCode = (value: string) => ROOM_CODE_PATTERN.test(value);

export const roomPath = (code: string, page: "lobby" | "result" | "play" = "lobby") =>
  page === "play" ? `/room/${code}` : `/room/${code}/${page}`;
