import { isFull, RADIUS, sectorPath } from "@utils";

import type { PieSliceProps } from "./PieSlice.types";

export function PieSlice({ start, end, fill, className, onClick }: PieSliceProps) {
  if (end - start <= 0.01) {
    return null;
  }

  const shared = {
    className,
    style: { fill },
    onClick,
    "data-lock": onClick ? "" : undefined,
  };

  if (isFull(start, end)) {
    return (
      <circle
        r={RADIUS}
        {...shared}
      />
    );
  }

  return (
    <path
      d={sectorPath(start, end)}
      {...shared}
    />
  );
}
