import { describe, expect, it } from "vitest";

import { getRevealContentForTime } from "../lib/reveal";

describe("reveal content protection", () => {
  const unlockAt = "2026-05-26T00:00:00+00:00";

  it("does not return birthday content before unlock", () => {
    expect(getRevealContentForTime(new Date("2026-05-25T23:30:00Z"), unlockAt)).toBeNull();
  });

  it("returns Bestie's birthday content after unlock", () => {
    const content = getRevealContentForTime(new Date("2026-05-26T00:00:00Z"), unlockAt);

    expect(content?.hero.title).toBe("Happy Birthday, Bestie");
    expect(content?.hero.nickname).toBe("Oheema D");
    expect(content?.memories.length).toBeGreaterThan(0);
  });
});
