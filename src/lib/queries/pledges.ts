import { db } from "@/lib/db";
import type { PledgeStatus } from "@prisma/client";

export async function getPledges(filters?: {
  candidateId?: string;
  categoryId?: string;
  status?: PledgeStatus;
  search?: string;
  sort?: "newest" | "oldest" | "updated";
  page?: number;
  pageSize?: number;
}) {
  const page = filters?.page ?? 1;
  const pageSize = filters?.pageSize ?? 12;
  const skip = (page - 1) * pageSize;

  const where = {
    ...(filters?.candidateId && { candidateId: filters.candidateId }),
    ...(filters?.categoryId && { categoryId: filters.categoryId }),
    ...(filters?.status && { status: filters.status }),
    ...(filters?.search && {
      OR: [
        { titleHt: { contains: filters.search, mode: "insensitive" as const } },
        { titleFr: { contains: filters.search, mode: "insensitive" as const } },
        { titleEn: { contains: filters.search, mode: "insensitive" as const } },
      ],
    }),
  };

  const orderBy =
    filters?.sort === "oldest"
      ? { dateMade: "asc" as const }
      : filters?.sort === "updated"
        ? { updatedAt: "desc" as const }
        : { dateMade: "desc" as const };

  const [pledges, total] = await Promise.all([
    db.pledge.findMany({
      where,
      include: {
        candidate: {
          select: {
            firstName: true,
            lastName: true,
            slug: true,
            photoUrl: true,
            party: {
              select: { abbreviation: true, color: true },
            },
          },
        },
        category: true,
      },
      orderBy,
      skip,
      take: pageSize,
    }),
    db.pledge.count({ where }),
  ]);

  return {
    pledges,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

export async function getPledgeBySlug(slug: string) {
  return db.pledge.findUnique({
    where: { slug },
    include: {
      candidate: {
        include: {
          party: true,
        },
      },
      category: true,
      statusUpdates: {
        orderBy: { createdAt: "asc" },
        include: {
          updatedBy: {
            select: { name: true },
          },
        },
      },
    },
  });
}

export async function getFeaturedPledges(limit: number = 4) {
  return db.pledge.findMany({
    where: { isFeatured: true },
    take: limit,
    include: {
      candidate: {
        select: {
          firstName: true,
          lastName: true,
          slug: true,
          photoUrl: true,
          party: {
            select: { abbreviation: true, color: true },
          },
        },
      },
      category: true,
    },
    orderBy: { createdAt: "desc" },
  });
}
