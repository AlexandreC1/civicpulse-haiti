import type { PledgeStatus } from "@prisma/client";

export type PledgeStatusCounts = Record<PledgeStatus, number>;

export interface CandidateWithStats {
  id: string;
  slug: string;
  firstName: string;
  lastName: string;
  photoUrl: string | null;
  party: {
    nameHt: string;
    nameFr: string;
    nameEn: string;
    abbreviation: string | null;
    color: string | null;
  } | null;
  _count: {
    pledges: number;
  };
  pledgeStats: PledgeStatusCounts;
}

export interface DashboardStats {
  totalPledges: number;
  totalCandidates: number;
  statusCounts: PledgeStatusCounts;
  keptRate: number;
  brokenRate: number;
  inProgressRate: number;
}
