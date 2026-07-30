import { getTranslations } from "next-intl/server";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getCandidateBySlug } from "@/lib/queries/candidates";
import { PledgeCard } from "@/components/pledges/PledgeCard";
import { PledgeStatusBadge } from "@/components/pledges/PledgeStatusBadge";
import { t as getField } from "@/lib/locale-helpers";
import { STATUS_CONFIG } from "@/lib/constants";
import type { PledgeStatus } from "@prisma/client";
import {
  User,
  Globe,
  MessageCircle,
  Camera,
  ArrowLeft,
} from "lucide-react";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const candidate = await getCandidateBySlug(slug);
  if (!candidate) return { title: "Not Found" };
  const fullName = `${candidate.firstName} ${candidate.lastName}`;
  return {
    title: fullName,
    description: candidate.bioEn || `Track pledges by ${fullName}`,
    openGraph: {
      title: `${fullName} | CivicPulse Haiti`,
      description: candidate.bioEn || `Track pledges by ${fullName}`,
      ...(candidate.photoUrl && { images: [candidate.photoUrl] }),
    },
    twitter: {
      card: candidate.photoUrl ? "summary_large_image" : "summary",
      title: `${fullName} | CivicPulse Haiti`,
      description: candidate.bioEn || `Track pledges by ${fullName}`,
    },
  };
}

export default async function CandidateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = await getTranslations("candidate");
  const tNav = await getTranslations("nav");

  const candidate = await getCandidateBySlug(slug);
  if (!candidate) notFound();

  const bio = getField(candidate, "bio", locale);

  // Status counts
  const statusCounts: Record<PledgeStatus, number> = {
    NOT_YET_RATED: 0,
    IN_PROGRESS: 0,
    STALLED: 0,
    PARTIALLY_KEPT: 0,
    KEPT: 0,
    BROKEN: 0,
  };
  for (const pledge of candidate.pledges) {
    statusCounts[pledge.status]++;
  }
  const total = candidate.pledges.length;

  const socialLinks = [
    { url: candidate.twitter, icon: MessageCircle, label: "X / Twitter" },
    { url: candidate.facebook, icon: MessageCircle, label: "Facebook" },
    { url: candidate.instagram, icon: Camera, label: "Instagram" },
    { url: candidate.website, icon: Globe, label: "Website" },
  ].filter((l) => l.url);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/candidates"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {tNav("candidates")}
      </Link>

      {/* Hero */}
      <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-start">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-muted">
          {candidate.photoUrl ? (
            <img
              src={candidate.photoUrl}
              alt={`${candidate.firstName} ${candidate.lastName}`}
              className="h-24 w-24 rounded-2xl object-cover"
            />
          ) : (
            <User className="h-12 w-12 text-muted-foreground" />
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            {candidate.firstName} {candidate.lastName}
          </h1>
          {candidate.party && (
            <div className="mt-1 flex items-center gap-2">
              {candidate.party.color && (
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: candidate.party.color }}
                />
              )}
              <span className="text-muted-foreground">
                {getField(candidate.party, "name", locale)}
                {candidate.party.abbreviation &&
                  ` (${candidate.party.abbreviation})`}
              </span>
            </div>
          )}
          {bio && (
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              {bio}
            </p>
          )}
          {socialLinks.length > 0 && (
            <div className="mt-3 flex gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                  title={link.label}
                >
                  <link.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status bar */}
      {total > 0 && (
        <div className="mb-8 rounded-xl border border-border bg-card p-5">
          <h2 className="mb-3 text-sm font-semibold">{t("pledgeStats")}</h2>
          <div className="mb-3 flex h-3 overflow-hidden rounded-full bg-muted">
            {(Object.entries(statusCounts) as [PledgeStatus, number][])
              .filter(([, count]) => count > 0)
              .map(([status, count]) => (
                <div
                  key={status}
                  className="h-full"
                  style={{
                    width: `${(count / total) * 100}%`,
                    backgroundColor: STATUS_CONFIG[status].chartColor,
                  }}
                />
              ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {(Object.entries(statusCounts) as [PledgeStatus, number][])
              .filter(([, count]) => count > 0)
              .map(([status, count]) => (
                <div key={status} className="flex items-center gap-1.5">
                  <PledgeStatusBadge status={status} size="sm" />
                  <span className="text-xs text-muted-foreground">
                    {count}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Pledges */}
      <h2 className="mb-4 text-lg font-semibold">
        {t("pledges")} ({total})
      </h2>
      {total === 0 ? (
        <p className="py-8 text-center text-muted-foreground">
          No pledges tracked yet.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {candidate.pledges.map((pledge) => (
            <PledgeCard key={pledge.id} pledge={{ ...pledge, candidate }} />
          ))}
        </div>
      )}
    </div>
  );
}
