import { getTranslations } from "next-intl/server";
import { getCandidates } from "@/lib/queries/candidates";
import { CandidateCard } from "@/components/candidates/CandidateCard";
import { db } from "@/lib/db";
import { Search } from "lucide-react";

export async function generateMetadata() {
  const t = await getTranslations("candidates");
  return {
    title: t("title"),
    openGraph: {
      title: `${t("title")} | CivicPulse Haiti`,
      description: "Browse candidates running in Haiti's 2026 elections and track their promises.",
    },
  };
}

export default async function CandidatesPage({
  searchParams,
}: {
  searchParams: Promise<{ party?: string; q?: string }>;
}) {
  const params = await searchParams;
  const t = await getTranslations("candidates");

  let candidates, parties;
  try {
    [candidates, parties] = await Promise.all([
      getCandidates({
        partyId: params.party,
        search: params.q,
      }),
      db.party.findMany({ orderBy: { nameEn: "asc" } }),
    ]);
  } catch {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-muted-foreground">Database not connected yet.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">
        {t("title")}
      </h1>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <form className="relative flex-1" action="/candidates" method="get">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            name="q"
            defaultValue={params.q}
            placeholder={t("searchPlaceholder")}
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </form>
      </div>

      {/* Grid */}
      {candidates.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          {t("noCandidates")}
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {candidates.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))}
        </div>
      )}
    </div>
  );
}
