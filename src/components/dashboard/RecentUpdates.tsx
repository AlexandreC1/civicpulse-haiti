import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PledgeStatusBadge } from "@/components/pledges/PledgeStatusBadge";
import { t as getField } from "@/lib/locale-helpers";
import { formatDate } from "@/lib/utils";
import type { PledgeStatus } from "@prisma/client";
import { ArrowRight, Clock } from "lucide-react";

interface Update {
  id: string;
  oldStatus: PledgeStatus;
  newStatus: PledgeStatus;
  createdAt: Date | string;
  pledge: {
    titleHt: string;
    titleFr: string;
    titleEn: string;
    slug: string;
    candidate: {
      firstName: string;
      lastName: string;
      slug: string;
    };
  };
}

export function RecentUpdates({ updates }: { updates: Update[] }) {
  const locale = useLocale();
  const t = useTranslations("home");

  if (updates.length === 0) return null;

  return (
    <section>
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
        <Clock className="h-5 w-5 text-muted-foreground" />
        {t("recentUpdates")}
      </h2>
      <div className="space-y-3">
        {updates.map((update) => (
          <Link
            key={update.id}
            href={`/pledges/${update.pledge.slug}`}
            className="flex items-start gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-muted/50"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-card-foreground truncate">
                {getField(update.pledge, "title", locale)}
              </p>
              <p className="text-xs text-muted-foreground">
                {update.pledge.candidate.firstName}{" "}
                {update.pledge.candidate.lastName}
              </p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <PledgeStatusBadge status={update.oldStatus} size="sm" />
                <ArrowRight className="h-3 w-3 text-muted-foreground" />
                <PledgeStatusBadge status={update.newStatus} size="sm" />
              </div>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {formatDate(update.createdAt, locale)}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
