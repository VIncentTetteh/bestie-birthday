import { NextResponse } from "next/server";

import { getRevealContentForTime } from "../../../lib/reveal";

export function GET() {
  const content = getRevealContentForTime();

  if (!content) {
    return NextResponse.json(
      { error: "This birthday gift is still sealed.", unlocked: false },
      {
        status: 423,
        headers: {
          "Cache-Control": "no-store"
        }
      }
    );
  }

  return NextResponse.json(content, {
    headers: {
      "Cache-Control": "no-store"
    }
  });
}
