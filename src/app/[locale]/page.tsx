import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDashboardStats, getRecentUpdates } from "@/lib/queries/stats";
import { getFeaturedPledges } from "@/lib/queries/pledges";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { ElectionCountdown } from "@/components/dashboard/ElectionCountdown";
import { RecentUpdates } from "@/components/dashboard/RecentUpdates";
import { PledgeCard } from "@/components/pledges/PledgeCard";
import { Activity, ArrowRight } from "lucide-react";

export default async function HomePage() {
  const t = await getTranslations("home");

  let stats, featured, recentUpdates;
  try {
    [stats, featured, recentUpdates] = await Promise.all([
      getDashboardStats(),
      getFeaturedPledges(),
      getRecentUpdates(),
    ]);
  } catch {
    // DB not connected yet — show static landing
    return <LandingFallback />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="mb-10 text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
            <Activity className="h-8 w-8 text-primary-foreground" />
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {t("heroTitle")}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
          {t("heroSubtitle")}
        </p>
        <div className="mt-6 flex justify-center">
          <ElectionCountdown />
        </div>
      </section>

      {/* Stats */}
      <section className="mb-10">
        <StatsCards stats={stats} />
      </section>

      {/* Featured Pledges */}
      {featured.length > 0 && (
        <section className="mb-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">{t("featuredPledges")}</h2>
            <Link
              href="/pledges"
              className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              {t("explorePledges")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((pledge) => (
              <PledgeCard key={pledge.id} pledge={pledge} />
            ))}
          </div>
        </section>
      )}

      {/* Bottom row */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Recent Updates */}
        <RecentUpdates updates={recentUpdates} />

        {/* CTA */}
        <section className="flex flex-col items-center justify-center rounded-xl border border-border bg-muted/30 p-8 text-center">
          <h2 className="mb-2 text-lg font-semibold">
            {t("compareCandidates")}
          </h2>
          <Link
            href="/compare"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("compareCandidates")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}

function LandingFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center">
      <div className="mb-6 flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
          <Activity className="h-9 w-9 text-primary-foreground" />
        </div>
      </div>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        CivicPulse Haiti
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
        Track candidate promises and demand accountability for Haiti&apos;s 2026
        elections. Coming soon.
      </p>
      <div className="mt-8 flex items-center justify-center gap-3 rounded-xl border border-secondary/20 bg-secondary/5 px-6 py-4 mx-auto w-fit">
        <span className="text-3xl font-bold tabular-nums text-secondary">
          {Math.max(
            0,
            Math.ceil(
              (new Date("2026-08-30").getTime() - new Date().getTime()) /
                (1000 * 60 * 60 * 24)
            )
          )}
        </span>
        <span className="text-muted-foreground">days until election</span>
      </div>
    </div>
  );
}
