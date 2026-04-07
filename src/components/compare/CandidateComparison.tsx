"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { StatusPieChart } from "@/components/charts/StatusPieChart";
import { STATUS_CONFIG } from "@/lib/constants";
import { t as getField } from "@/lib/locale-helpers";
import type { PledgeStatus } from "@prisma/client";
import type { PledgeStatusCounts } from "@/types";
import { X, User } from "lucide-react";

interface CandidateOption {
  id: string;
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
  } | null;
  pledges: { status: PledgeStatus }[];
  _count: { pledges: number };
}

const EMPTY_COUNTS: PledgeStatusCounts = {
  NOT_YET_RATED: 0,
  IN_PROGRESS: 0,
  STALLED: 0,
  PARTIALLY_KEPT: 0,
  KEPT: 0,
  BROKEN: 0,
};

function tally(pledges: { status: PledgeStatus }[]): PledgeStatusCounts {
  const counts = { ...EMPTY_COUNTS };
  for (const p of pledges) counts[p.status]++;
  return counts;
}

export function CandidateComparison({ candidates }: { candidates: CandidateOption[] }) {
  const locale = useLocale();
  const t = useTranslations("compare");
  const [selected, setSelected] = useState<string[]>([]);

  const available = candidates.filter((c) => !selected.includes(c.id));
  const chosen = selected
    .map((id) => candidates.find((c) => c.id === id))
    .filter((c): c is CandidateOption => !!c);

  function add(id: string) {
    if (id && !selected.includes(id)) setSelected([...selected, id]);
  }

  function remove(id: string) {
    setSelected(selected.filter((s) => s !== id));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[200px]">
          <Select
            label={t("addCandidate")}
            value=""
            onChange={(e) => add(e.target.value)}
          >
            <option value="">{t("selectCandidate")}</option>
            {available.map((c) => (
              <option key={c.id} value={c.id}>
                {c.firstName} {c.lastName}
                {c.party?.abbreviation ? ` (${c.party.abbreviation})` : ""}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {chosen.length < 2 ? (
        <p className="rounded-lg border border-dashed border-border bg-muted/30 px-4 py-8 text-center text-sm text-muted-foreground">
          {t("noSelection")}
        </p>
      ) : (
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: `repeat(${Math.min(chosen.length, 4)}, minmax(0, 1fr))`,
          }}
        >
          {chosen.map((c) => {
            const counts = tally(c.pledges);
            const total = c.pledges.length;
            const rated = total - counts.NOT_YET_RATED;
            const keptRate = rated > 0 ? (counts.KEPT / rated) * 100 : 0;
            return (
              <div
                key={c.id}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="mb-3 flex items-start justify-between">
                  <Link
                    href={`/candidates/${c.slug}`}
                    className="flex items-center gap-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      {c.photoUrl ? (
                        <img
                          src={c.photoUrl}
                          alt=""
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <User className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">
                        {c.firstName} {c.lastName}
                      </p>
                      {c.party && (
                        <p className="text-xs text-muted-foreground">
                          {getField(c.party, "name", locale)}
                        </p>
                      )}
                    </div>
                  </Link>
                  <button
                    onClick={() => remove(c.id)}
                    className="rounded p-1 hover:bg-muted"
                    aria-label={t("removeCandidate")}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mb-3 rounded-lg bg-muted/30 p-3 text-center">
                  <p className="text-2xl font-bold text-emerald-600">
                    {keptRate.toFixed(0)}%
                  </p>
                  <p className="text-xs text-muted-foreground">kept rate</p>
                </div>

                <StatusPieChart counts={counts} />

                <div className="mt-3 space-y-1 text-xs">
                  {(
                    Object.entries(counts) as [PledgeStatus, number][]
                  ).map(([status, n]) => (
                    <div key={status} className="flex justify-between">
                      <span className="flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: STATUS_CONFIG[status].chartColor }}
                        />
                        {STATUS_CONFIG[status].label}
                      </span>
                      <span className="tabular-nums font-medium">{n}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
