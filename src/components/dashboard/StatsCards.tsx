import { useTranslations } from "next-intl";
import type { DashboardStats } from "@/types";
import {
  FileCheck,
  Users,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";

export function StatsCards({ stats }: { stats: DashboardStats }) {
  const t = useTranslations("home");

  const cards = [
    {
      label: t("totalPledges"),
      value: stats.totalPledges,
      icon: FileCheck,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: t("candidatesTracked"),
      value: stats.totalCandidates,
      icon: Users,
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
    {
      label: t("keptRate"),
      value: `${stats.keptRate.toFixed(0)}%`,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: t("brokenRate"),
      value: `${stats.brokenRate.toFixed(0)}%`,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-border bg-card p-4 sm:p-5"
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.bg}`}
            >
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums text-card-foreground">
                {card.value}
              </p>
              <p className="text-xs text-muted-foreground">{card.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
