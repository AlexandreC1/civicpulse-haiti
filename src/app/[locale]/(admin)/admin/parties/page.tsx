import { db } from "@/lib/db";
import { Link } from "@/i18n/navigation";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/Table";
import { Plus, Edit } from "lucide-react";

export default async function AdminPartiesPage() {
  const parties = await db.party.findMany({
    include: { _count: { select: { candidates: true } } },
    orderBy: { nameEn: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Parties</h1>
        <Link
          href="/admin/parties/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-3.5 w-3.5" />
          New party
        </Link>
      </div>

      <Table>
        <Thead>
          <Tr>
            <Th>Name</Th>
            <Th>Abbr.</Th>
            <Th>Candidates</Th>
            <Th></Th>
          </Tr>
        </Thead>
        <Tbody>
          {parties.map((p) => (
            <Tr key={p.id}>
              <Td className="font-medium">
                <span className="flex items-center gap-2">
                  {p.color && (
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: p.color }}
                    />
                  )}
                  {p.nameEn}
                </span>
              </Td>
              <Td className="text-muted-foreground">{p.abbreviation ?? "—"}</Td>
              <Td className="tabular-nums">{p._count.candidates}</Td>
              <Td className="text-right">
                <Link
                  href={`/admin/parties/${p.id}/edit`}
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
