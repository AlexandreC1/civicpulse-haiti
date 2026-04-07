import { NextResponse } from "next/server";
import { getPledges } from "@/lib/queries/pledges";
import type { PledgeStatus } from "@prisma/client";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  try {
    const result = await getPledges({
      candidateId: searchParams.get("candidateId") ?? undefined,
      categoryId: searchParams.get("categoryId") ?? undefined,
      status: (searchParams.get("status") as PledgeStatus) ?? undefined,
      search: searchParams.get("q") ?? undefined,
      sort: (searchParams.get("sort") as "newest" | "oldest" | "updated") ?? undefined,
      page: searchParams.get("page") ? parseInt(searchParams.get("page")!) : undefined,
      pageSize: searchParams.get("pageSize") ? parseInt(searchParams.get("pageSize")!) : undefined,
    });
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json({ error: "Failed to fetch pledges" }, { status: 500 });
  }
}
