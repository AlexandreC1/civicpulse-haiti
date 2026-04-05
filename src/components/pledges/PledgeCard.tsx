import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PledgeStatusBadge } from "./PledgeStatusBadge";
import { t as getField } from "@/lib/locale-helpers";
import { formatDate } from "@/lib/utils";
import type { PledgeStatus } from "@prisma/client";
import { Calendar, User } from "lucide-react";

interface PledgeCardProps {
  pledge: {
    slug: string;
    titleHt: string;
    titleFr: string;
    titleEn: string;
    status: PledgeStatus;
    dateMade: Date | string;
    candidate: {
      firstName: string;
      lastName: string;
      slug: string;
      party?: {
        abbreviation: string | null;
        color: string | null;
      } | null;
    };
    category: {
      nameHt: string;
      nameFr: string;
      nameEn: string;
      icon: string;
    };
  };
}

export function PledgeCard({ pledge }: PledgeCardProps) {
  const locale = useLocale();
  const tCat = useTranslations("pledges");

  const title = getField(pledge, "title", locale);
  const categoryName = getField(pledge.category, "name", locale);

  return (
    <Link
      href={`/pledges/${pledge.slug}`}
      className="group block rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
          {categoryName}
        </span>
        <PledgeStatusBadge status={pledge.status} />
      </div>

      <h3 className="mb-3 text-base font-semibold leading-snug text-card-foreground group-hover:text-primary transition-colors line-clamp-2">
        {title}
      </h3>

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <User className="h-3.5 w-3.5" />
          {pledge.candidate.firstName} {pledge.candidate.lastName}
          {pledge.candidate.party?.abbreviation && (
            <span
              className="ml-1 rounded px-1 py-0.5 text-[10px] font-bold text-white"
              style={{
                backgroundColor: pledge.candidate.party.color || "#6b7280",
              }}
            >
              {pledge.candidate.party.abbreviation}
            </span>
          )}
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          {formatDate(pledge.dateMade, locale)}
        </span>
      </div>
    </Link>
  );
}
