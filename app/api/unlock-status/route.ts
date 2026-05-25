import { NextResponse } from "next/server";

import { getUnlockStatus } from "../../../lib/unlock";

export function GET() {
  return NextResponse.json(getUnlockStatus(), {
    headers: {
      "Cache-Control": "no-store"
    }
  });
}
