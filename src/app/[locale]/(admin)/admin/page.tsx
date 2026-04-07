import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import { getDashboardStats, getRecentUpdates } from "@/lib/queries/stats";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { RecentUpdates } from "@/components/dashboard/RecentUpdates";
import { Link } from "@/i18n/navigation";
import { Plus } from "lucide-react";

export default async function AdminDashboardPage() {
  const t = await getTranslations("admin");

  const [stats, updates, partyCount] = await Promise.all([
    getDashboardStats(),
    getRecentUpdates(8),
    db.party.count(),
  ]);

  const quickActions = [
    { href: "/admin/candidates/new", label: t("addCandidate") },
    { href: "/admin/pledges/new", label: t("addPledge") },
    { href: "/admin/parties/new", label: t("addParty") },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("dashboard")}</h1>
        <div className="flex gap-2">
          {quickActions.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="h-3.5 w-3.5" />
              {a.label}
            </Link>
          ))}
        </div>
      </div>

      <StatsCards stats={stats} />

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentUpdates updates={updates} />
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-4 text-sm font-semibold">Snapshot</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Total candidates</dt>
              <dd className="font-medium tabular-nums">{stats.totalCandidates}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Total pledges</dt>
              <dd className="font-medium tabular-nums">{stats.totalPledges}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Parties</dt>
              <dd className="font-medium tabular-nums">{partyCount}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Kept rate</dt>
              <dd className="font-medium tabular-nums text-emerald-600">
                {stats.keptRate.toFixed(0)}%
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Broken rate</dt>
              <dd className="font-medium tabular-nums text-red-600">
                {stats.brokenRate.toFixed(0)}%
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
