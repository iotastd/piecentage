import { useEffect, useState } from "react";

// Seconds left as the value of a 0 to 1000 score dial (ten points a second, so it starts full at 100s)
export function useCountdownDial(
  remainingMs: number | null,
  receivedAt: number,
  onEnd: () => unknown,
) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, []);

  const seconds =
    remainingMs === null
      ? null
      : Math.ceil(Math.max(0, remainingMs - Math.max(0, now - receivedAt)) / 1000);
  const over = seconds === 0;

  useEffect(() => {
    if (!over) {
      return;
    }

    // Ask until the server has started the game or dismissed the room
    const id = setInterval(() => void onEnd(), 1000);
    return () => clearInterval(id);
  }, [over, onEnd]);

  // No dial at all rather than a stray "0"
  return seconds ? seconds * 10 : undefined;
}
