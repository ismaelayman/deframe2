import { NextResponse } from "next/server";

/**
 * Placeholder endpoint for manual order entry and future integrations
 * (Shopify / Bosta / Paymob).
 */
export async function GET() {
  return NextResponse.json({ message: "Orders API placeholder" });
}
