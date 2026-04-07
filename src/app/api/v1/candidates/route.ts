import { NextResponse } from "next/server";
import { getCandidates } from "@/lib/queries/candidates";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  try {
    const candidates = await getCandidates({
      partyId: searchParams.get("partyId") ?? undefined,
      electionId: searchParams.get("electionId") ?? undefined,
      search: searchParams.get("q") ?? undefined,
    });
    return NextResponse.json({ data: candidates, count: candidates.length });
  } catch (e) {
    return NextResponse.json({ error: "Failed to fetch candidates" }, { status: 500 });
  }
}
