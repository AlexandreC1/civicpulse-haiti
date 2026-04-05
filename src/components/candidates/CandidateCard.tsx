import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { t as getField } from "@/lib/locale-helpers";
import { STATUS_CONFIG } from "@/lib/constants";
import type { PledgeStatus } from "@prisma/client";
import { User } from "lucide-react";

interface CandidateCardProps {
  candidate: {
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
      slug: string;
    } | null;
    _count: { pledges: number };
    pledges: { status: PledgeStatus }[];
  };
}

export function CandidateCard({ candidate }: CandidateCardProps) {
  const locale = useLocale();
  const t = useTranslations("candidates");

  const partyName = candidate.party
    ? getField(candidate.party, "name", locale)
    : "";

  // Calculate status distribution for mini chart
  const total = candidate.pledges.length;
  const statusCounts: Partial<Record<PledgeStatus, number>> = {};
  for (const p of candidate.pledges) {
    statusCounts[p.status] = (statusCounts[p.status] || 0) + 1;
  }

  return (
    <Link
      href={`/candidates/${candidate.slug}`}
      className="group block rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-muted">
          {candidate.photoUrl ? (
            <img
              src={candidate.photoUrl}
              alt={`${candidate.firstName} ${candidate.lastName}`}
              className="h-14 w-14 rounded-full object-cover"
            />
          ) : (
            <User className="h-7 w-7 text-muted-foreground" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-card-foreground group-hover:text-primary transition-colors">
            {candidate.firstName} {candidate.lastName}
          </h3>
          {candidate.party && (
            <div className="mt-1 flex items-center gap-2">
              {candidate.party.color && (
                <div
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: candidate.party.color }}
                />
              )}
              <span className="text-sm text-muted-foreground">
                {candidate.party.abbreviation || partyName}
              </span>
            </div>
          )}
          <p className="mt-1 text-xs text-muted-foreground">
            {t("pledgesCount", { count: candidate._count.pledges })}
          </p>
        </div>
      </div>

      {total > 0 && (
        <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-muted">
          {(
            Object.entries(statusCounts) as [PledgeStatus, number][]
          ).map(([status, count]) => (
            <div
              key={status}
              className="h-full transition-all"
              style={{
                width: `${(count / total) * 100}%`,
                backgroundColor: STATUS_CONFIG[status].chartColor,
              }}
            />
          ))}
        </div>
      )}
    </Link>
  );
}
