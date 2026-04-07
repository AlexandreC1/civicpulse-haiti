import { db } from "@/lib/db";
import { CandidateForm } from "@/components/admin/CandidateForm";

export default async function NewCandidatePage() {
  const parties = await db.party.findMany({
    select: { id: true, nameEn: true, abbreviation: true },
    orderBy: { nameEn: "asc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">New candidate</h1>
      <CandidateForm parties={parties} />
    </div>
  );
}
