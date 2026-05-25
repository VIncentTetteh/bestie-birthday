import { describe, expect, it } from "vitest";

import { getUnlockStatus, isUnlockedAt } from "../lib/unlock";

describe("unlock timing", () => {
  const unlockAt = "2026-05-26T00:00:00+00:00";

  it("keeps the gift locked before midnight in Accra", () => {
    expect(isUnlockedAt(new Date("2026-05-25T23:59:59Z"), unlockAt)).toBe(false);
  });

  it("unlocks the gift exactly at midnight in Accra", () => {
    expect(isUnlockedAt(new Date("2026-05-26T00:00:00Z"), unlockAt)).toBe(true);
  });

  it("returns a serializable status payload for the countdown", () => {
    expect(getUnlockStatus(new Date("2026-05-25T22:30:00Z"), unlockAt)).toEqual({
      unlocked: false,
      unlockAt: "2026-05-26T00:00:00.000Z",
      timezone: "Africa/Accra"
    });
  });
});
