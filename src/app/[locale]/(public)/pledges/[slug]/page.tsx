import { getTranslations, getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getPledgeBySlug } from "@/lib/queries/pledges";
import { PledgeStatusBadge } from "@/components/pledges/PledgeStatusBadge";
import { PledgeTimeline } from "@/components/pledges/PledgeTimeline";
import { t as getField } from "@/lib/locale-helpers";
import { formatDate } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { ShareButtons } from "@/components/shared/ShareButtons";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Tag,
  User,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pledge = await getPledgeBySlug(slug);
  if (!pledge) return { title: "Not Found" };
  const candidateName = `${pledge.candidate.firstName} ${pledge.candidate.lastName}`;
  return {
    title: pledge.titleEn,
    description: pledge.descriptionEn || `Pledge by ${candidateName}`,
    openGraph: {
      title: pledge.titleEn,
      description: pledge.descriptionEn || `Pledge by ${candidateName}`,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: pledge.titleEn,
      description: pledge.descriptionEn || `Pledge by ${candidateName}`,
    },
  };
}

export default async function PledgeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = await getTranslations("pledge");
  const tCommon = await getTranslations("common");
  const tNav = await getTranslations("nav");

  const pledge = await getPledgeBySlug(slug);
  if (!pledge) notFound();

  const title = getField(pledge, "title", locale);
  const description = getField(pledge, "description", locale);
  const categoryName = getField(pledge.category, "name", locale);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/pledges"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {tNav("pledges")}
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            <Tag className="h-3 w-3" />
            {categoryName}
          </span>
          <PledgeStatusBadge status={pledge.status} size="md" />
        </div>

        <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
          {title}
        </h1>

        {description && (
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {t("madeOn", { date: formatDate(pledge.dateMade, locale) })}
          </span>
          {pledge.sourceUrl && (
            <a
              href={pledge.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-primary hover:underline"
            >
              <ExternalLink className="h-4 w-4" />
              {pledge.sourceLabel || tCommon("source")}
            </a>
          )}
        </div>

        <div className="mt-4">
          <ShareButtons
            title={title}
            url={`${process.env.NEXT_PUBLIC_APP_URL || ""}/${locale}/pledges/${slug}`}
          />
        </div>
      </div>

      {/* Candidate Card */}
      <Link
        href={`/candidates/${pledge.candidate.slug}`}
        className="mb-8 flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/50"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          {pledge.candidate.photoUrl ? (
            <img
              src={pledge.candidate.photoUrl}
              alt={`${pledge.candidate.firstName} ${pledge.candidate.lastName}`}
              className="h-12 w-12 rounded-full object-cover"
            />
          ) : (
            <User className="h-6 w-6 text-muted-foreground" />
          )}
        </div>
        <div>
          <p className="font-semibold">
            {pledge.candidate.firstName} {pledge.candidate.lastName}
          </p>
          {pledge.candidate.party && (
            <p className="text-sm text-muted-foreground">
              {getField(pledge.candidate.party, "name", locale)}
            </p>
          )}
        </div>
      </Link>

      {/* Timeline */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">{t("timeline")}</h2>
        <div className="rounded-xl border border-border bg-card p-5">
          <PledgeTimeline entries={pledge.statusUpdates} />
        </div>
      </section>
    </div>
  );
}
