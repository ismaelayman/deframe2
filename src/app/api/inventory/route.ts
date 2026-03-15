import { NextResponse } from "next/server";

/**
 * Inventory is derived from movement rows. This endpoint will expose
 * aggregate stock by variant and location.
 */
export async function GET() {
  return NextResponse.json({ message: "Inventory API placeholder" });
}
