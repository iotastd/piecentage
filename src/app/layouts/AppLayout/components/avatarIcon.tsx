import type { IconType } from "react-icons";

import { getColorFromLabel, getIconFromLabel } from "@types";

const cache = new Map<string, IconType>();

// The signed-in person's avatar, usable anywhere a navbar icon is expected (and exactly the same size).
// Cached so React sees the same component on every render.
export function avatarIconFor(user: { avatarColor: string; avatarIcon: string }) {
  const key = `${user.avatarColor}:${user.avatarIcon}`;
  let icon = cache.get(key);

  if (!icon) {
    const background = getColorFromLabel(user.avatarColor);
    const Glyph = getIconFromLabel(user.avatarIcon);

    icon = ({ className }) => (
      <span
        className={className}
        aria-hidden="true"
        style={{
          width: "1em",
          height: "1em",
          borderRadius: "50%",
          alignItems: "center",
          justifyContent: "center",
          background,
        }}
      >
        <Glyph
          style={{ width: "0.7em", height: "0.7em", fill: "var(--color-background)" }}
        />
      </span>
    );
    cache.set(key, icon);
  }

  return icon;
}
