import { getTranslations } from "next-intl/server";
import { getPledges } from "@/lib/queries/pledges";
import { getCandidatesForSelect } from "@/lib/queries/candidates";
import { db } from "@/lib/db";
import { PledgeCard } from "@/components/pledges/PledgeCard";
import { PledgeStatusBadge } from "@/components/pledges/PledgeStatusBadge";
import type { PledgeStatus } from "@prisma/client";
import { Link } from "@/i18n/navigation";
import { ExportButton } from "@/components/pledges/ExportButton";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

export async function generateMetadata() {
  const t = await getTranslations("pledges");
  return {
    title: t("title"),
    openGraph: {
      title: `${t("title")} | CivicPulse Haiti`,
      description: "Track every promise made by candidates in Haiti's 2026 elections.",
    },
  };
}

const ALL_STATUSES: PledgeStatus[] = [
  "NOT_YET_RATED",
  "IN_PROGRESS",
  "STALLED",
  "PARTIALLY_KEPT",
  "KEPT",
  "BROKEN",
];

export default async function PledgesPage({
  searchParams,
}: {
  searchParams: Promise<{
    candidate?: string;
    category?: string;
    status?: string;
    q?: string;
    sort?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;
  const t = await getTranslations("pledges");

  let result, categories, candidates;
  try {
    [result, categories, candidates] = await Promise.all([
      getPledges({
        candidateId: params.candidate,
        categoryId: params.category,
        status: params.status as PledgeStatus | undefined,
        search: params.q,
        sort: params.sort as "newest" | "oldest" | "updated" | undefined,
        page: params.page ? parseInt(params.page) : 1,
      }),
      db.category.findMany({ orderBy: { sortOrder: "asc" } }),
      getCandidatesForSelect(),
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
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold sm:text-3xl">{t("title")}</h1>
        <ExportButton />
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <form className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            name="q"
            defaultValue={params.q}
            placeholder={t("searchPlaceholder")}
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </form>

        {/* Status filter pills */}
        <div className="flex flex-wrap gap-1.5">
          {ALL_STATUSES.map((status) => {
            const isActive = params.status === status;
            return (
              <Link
                key={status}
                href={`/pledges?${new URLSearchParams({
                  ...params,
                  status: isActive ? "" : status,
                  page: "1",
                }).toString()}`}
                className={`transition-opacity ${isActive ? "opacity-100" : "opacity-50 hover:opacity-75"}`}
              >
                <PledgeStatusBadge status={status} />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <p className="mb-4 text-sm text-muted-foreground">
        {t("showingResults", {
          count: result.pledges.length,
          total: result.total,
        })}
      </p>

      {/* Grid */}
      {result.pledges.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          {t("noPledges")}
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {result.pledges.map((pledge) => (
            <PledgeCard key={pledge.id} pledge={pledge} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {result.totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          {result.page > 1 && (
            <Link
              href={`/pledges?${new URLSearchParams({
                ...params,
                page: String(result.page - 1),
              }).toString()}`}
              className="rounded-lg border border-border p-2 hover:bg-muted"
            >
              <ChevronLeft className="h-4 w-4" />
            </Link>
          )}
          <span className="px-3 text-sm text-muted-foreground">
            {result.page} / {result.totalPages}
          </span>
          {result.page < result.totalPages && (
            <Link
              href={`/pledges?${new URLSearchParams({
                ...params,
                page: String(result.page + 1),
              }).toString()}`}
              className="rounded-lg border border-border p-2 hover:bg-muted"
            >
              <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
