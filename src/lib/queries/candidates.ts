import { db } from "@/lib/db";

export async function getCandidates(filters?: {
  partyId?: string;
  electionId?: string;
  search?: string;
}) {
  return db.candidate.findMany({
    where: {
      ...(filters?.partyId && { partyId: filters.partyId }),
      ...(filters?.electionId && {
        elections: { some: { electionId: filters.electionId } },
      }),
      ...(filters?.search && {
        OR: [
          { firstName: { contains: filters.search, mode: "insensitive" } },
          { lastName: { contains: filters.search, mode: "insensitive" } },
        ],
      }),
    },
    include: {
      party: {
        select: {
          nameHt: true,
          nameFr: true,
          nameEn: true,
          abbreviation: true,
          color: true,
          slug: true,
        },
      },
      _count: { select: { pledges: true } },
      pledges: { select: { status: true } },
    },
    orderBy: { lastName: "asc" },
  });
}

export async function getCandidateBySlug(slug: string) {
  return db.candidate.findUnique({
    where: { slug },
    include: {
      party: true,
      elections: {
        include: { election: true },
      },
      pledges: {
        include: {
          category: true,
          statusUpdates: {
            orderBy: { createdAt: "desc" },
            take: 1,
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

export async function getCandidatesForSelect() {
  return db.candidate.findMany({
    select: {
      id: true,
      slug: true,
      firstName: true,
      lastName: true,
      party: {
        select: { abbreviation: true },
      },
    },
    orderBy: { lastName: "asc" },
  });
}
