// Strength 0 to 10. Browsers only offer duration, so stronger means a longer buzz.
export function vibrate(strength: number) {
  if (strength > 0 && typeof navigator !== "undefined") {
    navigator.vibrate?.(strength * 10);
  }
}
