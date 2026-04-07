import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { StatusUpdateForm } from "@/components/admin/StatusUpdateForm";
import { PledgeStatusBadge } from "@/components/pledges/PledgeStatusBadge";

export default async function UpdateStatusPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pledge = await db.pledge.findUnique({
    where: { id },
    include: {
      candidate: { select: { firstName: true, lastName: true } },
    },
  });

  if (!pledge) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Update status</h1>
        <p className="mt-1 text-sm text-muted-foreground">{pledge.titleEn}</p>
        <p className="text-xs text-muted-foreground">
          {pledge.candidate.firstName} {pledge.candidate.lastName}
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Current:</span>
          <PledgeStatusBadge status={pledge.status} />
        </div>
      </div>
      <StatusUpdateForm pledgeId={pledge.id} currentStatus={pledge.status} />
    </div>
  );
}
