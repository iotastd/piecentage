let enabled = false;

export function setHapticsEnabled(value: boolean) {
  enabled = value;
}

export function vibrate(milliseconds = 25) {
  if (enabled && typeof navigator !== "undefined") {
    navigator.vibrate?.(milliseconds);
  }
}
