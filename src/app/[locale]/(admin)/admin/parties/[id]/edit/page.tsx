import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PartyForm } from "@/components/admin/PartyForm";

export default async function EditPartyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const party = await db.party.findUnique({ where: { id } });
  if (!party) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Edit {party.nameEn}</h1>
      <PartyForm initial={party} />
    </div>
  );
}
