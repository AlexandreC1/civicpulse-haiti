import { db } from "@/lib/db";

export async function search(query: string) {
  if (!query || query.length < 2) return { candidates: [], pledges: [] };

  const [candidates, pledges] = await Promise.all([
    db.candidate.findMany({
      where: {
        OR: [
          { firstName: { contains: query, mode: "insensitive" } },
          { lastName: { contains: query, mode: "insensitive" } },
        ],
      },
      select: {
        slug: true,
        firstName: true,
        lastName: true,
        party: { select: { abbreviation: true } },
      },
      take: 5,
    }),
    db.pledge.findMany({
      where: {
        OR: [
          { titleHt: { contains: query, mode: "insensitive" } },
          { titleFr: { contains: query, mode: "insensitive" } },
          { titleEn: { contains: query, mode: "insensitive" } },
        ],
      },
      select: {
        slug: true,
        titleHt: true,
        titleFr: true,
        titleEn: true,
        status: true,
        candidate: {
          select: { firstName: true, lastName: true },
        },
      },
      take: 10,
    }),
  ]);

  return { candidates, pledges };
}
