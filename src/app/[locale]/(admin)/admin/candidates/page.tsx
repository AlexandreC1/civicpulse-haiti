import { db } from "@/lib/db";
import { Link } from "@/i18n/navigation";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/Table";
import { Plus, Edit } from "lucide-react";

export default async function AdminCandidatesPage() {
  const candidates = await db.candidate.findMany({
    include: {
      party: { select: { abbreviation: true } },
      _count: { select: { pledges: true } },
    },
    orderBy: { lastName: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Candidates</h1>
        <Link
          href="/admin/candidates/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-3.5 w-3.5" />
          New candidate
        </Link>
      </div>

      <Table>
        <Thead>
          <Tr>
            <Th>Name</Th>
            <Th>Party</Th>
            <Th>Pledges</Th>
            <Th></Th>
          </Tr>
        </Thead>
        <Tbody>
          {candidates.map((c) => (
            <Tr key={c.id}>
              <Td className="font-medium">
                {c.firstName} {c.lastName}
              </Td>
              <Td className="text-muted-foreground">
                {c.party?.abbreviation ?? "—"}
              </Td>
              <Td className="tabular-nums">{c._count.pledges}</Td>
              <Td className="text-right">
                <Link
                  href={`/admin/candidates/${c.id}/edit`}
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
