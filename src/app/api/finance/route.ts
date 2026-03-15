import { NextResponse } from "next/server";

/**
 * Finance endpoint for revenue, COGS, expenses, and net-profit snapshots.
 */
export async function GET() {
  return NextResponse.json({ message: "Finance API placeholder" });
}
