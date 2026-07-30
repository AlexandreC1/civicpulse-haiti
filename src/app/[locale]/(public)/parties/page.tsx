import { getTranslations, getLocale } from "next-intl/server";
import { db } from "@/lib/db";
import { t as getField } from "@/lib/locale-helpers";
import { Link } from "@/i18n/navigation";
import { Users } from "lucide-react";

export async function generateMetadata() {
  const t = await getTranslations("nav");
  return { title: t("parties") };
}

export default async function PartiesPage() {
  const locale = await getLocale();
  const t = await getTranslations("parties");
  const tCandidates = await getTranslations("candidates");

  let parties;
  try {
    parties = await db.party.findMany({
      include: {
        _count: { select: { candidates: true } },
        candidates: {
          select: {
            slug: true,
            firstName: true,
            lastName: true,
            photoUrl: true,
          },
          take: 5,
          orderBy: { lastName: "asc" },
        },
      },
      orderBy: { nameEn: "asc" },
    });
  } catch {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-muted-foreground">Database not connected yet.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">{t("title")}</h1>

      {parties.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          {t("noParties")}
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {parties.map((party) => {
            const name = getField(party, "name", locale);
            const description = getField(party, "description", locale);

            return (
              <div
                key={party.id}
                className="rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  {party.color && (
                    <div
                      className="mt-1 h-4 w-4 shrink-0 rounded-full"
                      style={{ backgroundColor: party.color }}
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-card-foreground">
                      {name}
                    </h3>
                    {party.abbreviation && (
                      <span className="text-sm text-muted-foreground">
                        {party.abbreviation}
                      </span>
                    )}
                  </div>
                </div>

                {description && (
                  <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                    {description}
                  </p>
                )}

                <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  <span>
                    {tCandidates("pledgesCount", {
                      count: party._count.candidates,
                    }).replace(
                      /pledges|pwomès|promesses/i,
                      locale === "ht"
                        ? "kandida"
                        : locale === "fr"
                          ? "candidats"
                          : "candidates"
                    )}
                  </span>
                </div>

                {party.candidates.length > 0 && (
                  <div className="mt-3 flex -space-x-2">
                    {party.candidates.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/candidates/${c.slug}`}
                        title={`${c.firstName} ${c.lastName}`}
                        className="relative h-8 w-8 rounded-full border-2 border-card bg-muted transition-transform hover:z-10 hover:scale-110"
                      >
                        {c.photoUrl ? (
                          <img
                            src={c.photoUrl}
                            alt={`${c.firstName} ${c.lastName}`}
                            className="h-full w-full rounded-full object-cover"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center rounded-full text-xs font-medium text-muted-foreground">
                            {c.firstName[0]}
                            {c.lastName[0]}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}

                {party.website && (
                  <a
                    href={party.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block text-xs text-primary hover:underline"
                  >
                    {party.website.replace(/^https?:\/\//, "")}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
