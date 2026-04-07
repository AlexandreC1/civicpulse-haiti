import { NextResponse } from "next/server";
import { getDashboardStats, getCategoryStats } from "@/lib/queries/stats";

export async function GET() {
  try {
    const [stats, categories] = await Promise.all([
      getDashboardStats(),
      getCategoryStats(),
    ]);
    return NextResponse.json({ stats, categories });
  } catch (e) {
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
