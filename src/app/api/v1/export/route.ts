import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") ?? "json";

  try {
    const pledges = await db.pledge.findMany({
      include: {
        candidate: { select: { firstName: true, lastName: true, slug: true } },
        category: { select: { slug: true, nameEn: true } },
      },
      orderBy: { dateMade: "desc" },
    });

    if (format === "csv") {
      const rows = [
        [
          "slug",
          "candidate",
          "category",
          "title_en",
          "status",
          "date_made",
          "source_url",
        ].join(","),
        ...pledges.map((p) =>
          [
            p.slug,
            `"${p.candidate.firstName} ${p.candidate.lastName}"`,
            p.category.slug,
            `"${p.titleEn.replace(/"/g, '""')}"`,
            p.status,
            p.dateMade.toISOString(),
            p.sourceUrl,
          ].join(",")
        ),
      ].join("\n");

      return new NextResponse(rows, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename="civicpulse-pledges.csv"`,
        },
      });
    }

    return NextResponse.json({ data: pledges, count: pledges.length });
  } catch (e) {
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
