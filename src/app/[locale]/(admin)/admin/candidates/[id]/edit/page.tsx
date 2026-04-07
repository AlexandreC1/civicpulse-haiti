import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { CandidateForm } from "@/components/admin/CandidateForm";

export default async function EditCandidatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [candidate, parties] = await Promise.all([
    db.candidate.findUnique({ where: { id } }),
    db.party.findMany({
      select: { id: true, nameEn: true, abbreviation: true },
      orderBy: { nameEn: "asc" },
    }),
  ]);

  if (!candidate) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">
        Edit {candidate.firstName} {candidate.lastName}
      </h1>
      <CandidateForm parties={parties} initial={candidate} />
    </div>
  );
}
