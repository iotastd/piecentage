import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

import { evenSplit, moveBoundary } from "../src/shared/utils/pie.utils";
import { isRoomCode, normalizeCode } from "../src/features/room/utils/room.utils";
import { profileColorOptions, profileIconOptions } from "../src/shared/types/api.types";

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

describe("pie precision", () => {
  test("every split is whole, non-negative and totals 1000 after any move", () => {
    for (let slices = 2; slices <= 7; slices++) {
      let values = evenSplit(slices);
      for (const to of [-50, 0, 1, 333.4, 999.6, 5000]) {
        for (let k = 1; k < slices; k++) {
          values = moveBoundary(
            values,
            values.map(() => false),
            k,
            to,
          );
          expect(sum(values)).toBe(1000);
          expect(values.every((v) => Number.isInteger(v) && v >= 0)).toBe(true);
        }
      }
    }
  });

  test("a locked neighbour never changes", () => {
    const values = evenSplit(3);
    expect(moveBoundary(values, [true, false, false], 1, 900)).toBe(values);
  });
});

describe("room codes", () => {
  test("six digits, leading zeros kept", () => {
    expect(normalizeCode(" 00-12 34")).toBe("001234");
    expect(isRoomCode("001234")).toBe(true);
    expect(isRoomCode("12345")).toBe(false);
    expect(isRoomCode("ABC123")).toBe(false);
  });
});

// The backend list is read as text: importing it would require the server's environment
const serverList = (name: string) => {
  const file = new URL(
    "../../backend/src/shared/consts/app.consts.ts",
    import.meta.url,
  );
  const body = readFileSync(file, "utf8")
    .split(`export const ${name} = [`)[1]
    .split("]")[0];
  return [...body.matchAll(/"(\w+)"/g)].map((match) => match[1]);
};

test("the website and the API offer the same avatar choices", () => {
  expect(profileColorOptions.map((o) => o.label)).toEqual(serverList("AVATAR_COLORS"));
  expect(profileIconOptions.map((o) => o.label)).toEqual(serverList("AVATAR_ICONS"));
});
