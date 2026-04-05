import { useLocale, useTranslations } from "next-intl";
import { PledgeStatusBadge } from "./PledgeStatusBadge";
import { t as getField } from "@/lib/locale-helpers";
import { formatDate } from "@/lib/utils";
import type { PledgeStatus } from "@prisma/client";
import { ArrowRight, ExternalLink } from "lucide-react";

interface TimelineEntry {
  id: string;
  oldStatus: PledgeStatus;
  newStatus: PledgeStatus;
  notesHt: string | null;
  notesFr: string | null;
  notesEn: string | null;
  evidenceUrl: string | null;
  evidenceLabel: string | null;
  createdAt: Date | string;
  updatedBy: { name: string | null };
}

export function PledgeTimeline({ entries }: { entries: TimelineEntry[] }) {
  const locale = useLocale();
  const t = useTranslations("pledge");

  if (entries.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        {t("timeline")} — No updates yet.
      </p>
    );
  }

  return (
    <div className="relative space-y-0">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

      {entries.map((entry, i) => {
        const notes = getField(entry, "notes", locale);
        return (
          <div key={entry.id} className="relative flex gap-4 pb-8 last:pb-0">
            <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-border bg-background">
              <div className="h-2.5 w-2.5 rounded-full bg-primary" />
            </div>

            <div className="flex-1 pt-0.5">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <PledgeStatusBadge status={entry.oldStatus} size="sm" />
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                <PledgeStatusBadge status={entry.newStatus} size="sm" />
              </div>

              <p className="text-xs text-muted-foreground">
                {formatDate(entry.createdAt, locale)}
                {entry.updatedBy.name && (
                  <> &middot; {entry.updatedBy.name}</>
                )}
              </p>

              {notes && (
                <p className="mt-2 text-sm text-card-foreground">{notes}</p>
              )}

              {entry.evidenceUrl && (
                <a
                  href={entry.evidenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  <ExternalLink className="h-3 w-3" />
                  {entry.evidenceLabel || t("evidenceLink")}
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
