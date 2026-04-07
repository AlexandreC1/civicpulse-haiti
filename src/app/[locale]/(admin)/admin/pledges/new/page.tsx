import { db } from "@/lib/db";
import { PledgeForm } from "@/components/admin/PledgeForm";

export default async function NewPledgePage() {
  const [candidates, categories] = await Promise.all([
    db.candidate.findMany({
      select: { id: true, firstName: true, lastName: true },
      orderBy: { lastName: "asc" },
    }),
    db.category.findMany({
      select: { id: true, nameEn: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">New pledge</h1>
      <PledgeForm candidates={candidates} categories={categories} />
    </div>
  );
}
