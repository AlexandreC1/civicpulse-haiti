import { getTranslations } from "next-intl/server";
import { PledgeStatusBadge } from "@/components/pledges/PledgeStatusBadge";
import type { PledgeStatus } from "@prisma/client";
import { BookOpen, Users, RefreshCw } from "lucide-react";

export async function generateMetadata() {
  const t = await getTranslations("about");
  return { title: t("title") };
}

const ALL_STATUSES: PledgeStatus[] = [
  "NOT_YET_RATED",
  "IN_PROGRESS",
  "STALLED",
  "PARTIALLY_KEPT",
  "KEPT",
  "BROKEN",
];

export default async function AboutPage() {
  const t = await getTranslations("about");

  const steps = [
    { icon: BookOpen, text: t("step1") },
    { icon: Users, text: t("step2") },
    { icon: RefreshCw, text: t("step3") },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold">{t("title")}</h1>

      {/* Who We Are */}
      <section className="mb-10">
        <h2 className="mb-3 text-xl font-semibold">{t("whoWeAre")}</h2>
        <p className="text-muted-foreground leading-relaxed">
          {t("whoWeAreText")}
        </p>
      </section>

      {/* How It Works */}
      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">{t("howItWorks")}</h2>
        <div className="space-y-4">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <step.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Step {i + 1}
                </p>
                <p className="text-card-foreground">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Methodology */}
      <section className="mb-10">
        <h2 className="mb-3 text-xl font-semibold">{t("methodology")}</h2>
        <p className="mb-4 text-muted-foreground leading-relaxed">
          {t("methodologyText")}
        </p>

        <h3 className="mb-3 text-lg font-medium">Status Definitions</h3>
        <div className="space-y-2">
          {ALL_STATUSES.map((status) => (
            <div key={status} className="flex items-center gap-3">
              <PledgeStatusBadge status={status} size="md" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
