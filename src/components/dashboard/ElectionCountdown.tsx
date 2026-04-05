"use client";

import { useTranslations } from "next-intl";
import { ELECTION_DATES } from "@/lib/constants";
import { Timer } from "lucide-react";

export function ElectionCountdown() {
  const t = useTranslations("home");

  const now = new Date();
  const diff = ELECTION_DATES.firstRound.getTime() - now.getTime();
  const days = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));

  return (
    <div className="flex items-center gap-3 rounded-xl border border-secondary/20 bg-secondary/5 px-4 py-3">
      <Timer className="h-5 w-5 text-secondary" />
      <div>
        <span className="text-2xl font-bold tabular-nums text-secondary">
          {days}
        </span>
        <span className="ml-2 text-sm text-muted-foreground">
          {t("daysUntilElection")}
        </span>
      </div>
    </div>
  );
}
