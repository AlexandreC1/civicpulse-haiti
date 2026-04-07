import { db } from "@/lib/db";
import { Link } from "@/i18n/navigation";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/Table";
import { PledgeStatusBadge } from "@/components/pledges/PledgeStatusBadge";
import { Plus, Edit, Activity } from "lucide-react";

export default async function AdminPledgesPage() {
  const pledges = await db.pledge.findMany({
    include: {
      candidate: { select: { firstName: true, lastName: true } },
      category: { select: { nameEn: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Pledges</h1>
        <Link
          href="/admin/pledges/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-3.5 w-3.5" />
          New pledge
        </Link>
      </div>

      <Table>
        <Thead>
          <Tr>
            <Th>Title</Th>
            <Th>Candidate</Th>
            <Th>Category</Th>
            <Th>Status</Th>
            <Th></Th>
          </Tr>
        </Thead>
        <Tbody>
          {pledges.map((p) => (
            <Tr key={p.id}>
              <Td className="font-medium max-w-md truncate">{p.titleEn}</Td>
              <Td className="text-muted-foreground">
                {p.candidate.firstName} {p.candidate.lastName}
              </Td>
              <Td className="text-muted-foreground">{p.category.nameEn}</Td>
              <Td>
                <PledgeStatusBadge status={p.status} />
              </Td>
              <Td className="text-right whitespace-nowrap">
                <Link
                  href={`/admin/pledges/${p.id}/status`}
                  className="mr-3 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                >
                  <Activity className="h-3.5 w-3.5" />
                  Status
                </Link>
                <Link
                  href={`/admin/pledges/${p.id}/edit`}
                  className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                >
                  <Edit className="h-3.5 w-3.5" />
                  Edit
                </Link>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </div>
  );
}
