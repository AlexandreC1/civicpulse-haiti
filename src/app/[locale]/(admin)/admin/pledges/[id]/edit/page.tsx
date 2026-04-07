import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PledgeForm } from "@/components/admin/PledgeForm";

export default async function EditPledgePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [pledge, candidates, categories] = await Promise.all([
    db.pledge.findUnique({ where: { id } }),
    db.candidate.findMany({
      select: { id: true, firstName: true, lastName: true },
      orderBy: { lastName: "asc" },
    }),
    db.category.findMany({
      select: { id: true, nameEn: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  if (!pledge) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Edit pledge</h1>
      <PledgeForm candidates={candidates} categories={categories} initial={pledge} />
    </div>
  );
}
