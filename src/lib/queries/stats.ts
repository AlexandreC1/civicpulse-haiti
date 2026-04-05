import { db } from "@/lib/db";
import type { PledgeStatus } from "@prisma/client";
import type { DashboardStats, PledgeStatusCounts } from "@/types";

const EMPTY_COUNTS: PledgeStatusCounts = {
  NOT_YET_RATED: 0,
  IN_PROGRESS: 0,
  STALLED: 0,
  PARTIALLY_KEPT: 0,
  KEPT: 0,
  BROKEN: 0,
};

export async function getDashboardStats(): Promise<DashboardStats> {
  const [totalPledges, totalCandidates, statusGroups] = await Promise.all([
    db.pledge.count(),
    db.candidate.count(),
    db.pledge.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  const statusCounts = { ...EMPTY_COUNTS };
  for (const group of statusGroups) {
    statusCounts[group.status] = group._count.status;
  }

  const rated = totalPledges - statusCounts.NOT_YET_RATED;
  const keptRate = rated > 0 ? (statusCounts.KEPT / rated) * 100 : 0;
  const brokenRate = rated > 0 ? (statusCounts.BROKEN / rated) * 100 : 0;
  const inProgressRate =
    rated > 0 ? (statusCounts.IN_PROGRESS / rated) * 100 : 0;

  return {
    totalPledges,
    totalCandidates,
    statusCounts,
    keptRate,
    brokenRate,
    inProgressRate,
  };
}

export async function getCategoryStats() {
  const categories = await db.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      _count: { select: { pledges: true } },
      pledges: {
        select: { status: true },
      },
    },
  });

  return categories.map((cat) => {
    const statusCounts = { ...EMPTY_COUNTS };
    for (const pledge of cat.pledges) {
      statusCounts[pledge.status]++;
    }
    return {
      id: cat.id,
      slug: cat.slug,
      nameHt: cat.nameHt,
      nameFr: cat.nameFr,
      nameEn: cat.nameEn,
      icon: cat.icon,
      totalPledges: cat._count.pledges,
      statusCounts,
    };
  });
}

export async function getRecentUpdates(limit: number = 10) {
  return db.statusUpdate.findMany({
    take: limit,
    orderBy: { createdAt: "desc" },
    include: {
      pledge: {
        include: {
          candidate: {
            select: { firstName: true, lastName: true, slug: true },
          },
        },
      },
      updatedBy: {
        select: { name: true },
      },
    },
  });
}
