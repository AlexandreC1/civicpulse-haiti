import { getTranslations } from "next-intl/server";
import { getCandidates } from "@/lib/queries/candidates";
import { CandidateComparison } from "@/components/compare/CandidateComparison";

export default async function ComparePage() {
  const t = await getTranslations("compare");
  const candidates = await getCandidates();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">{t("title")}</h1>
      <CandidateComparison candidates={candidates} />
    </div>
  );
}
