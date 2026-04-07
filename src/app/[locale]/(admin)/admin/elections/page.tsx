import { db } from "@/lib/db";
import { Link } from "@/i18n/navigation";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Edit } from "lucide-react";

export default async function AdminElectionsPage() {
  const elections = await db.election.findMany({
    orderBy: { firstRound: "desc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Elections</h1>

      <Table>
        <Thead>
          <Tr>
            <Th>Name</Th>
            <Th>Type</Th>
            <Th>First round</Th>
            <Th>Status</Th>
            <Th></Th>
          </Tr>
        </Thead>
        <Tbody>
          {elections.map((e) => (
            <Tr key={e.id}>
              <Td className="font-medium">{e.nameEn}</Td>
              <Td className="text-muted-foreground">{e.type}</Td>
              <Td className="tabular-nums">
                {new Date(e.firstRound).toLocaleDateString("en-US")}
              </Td>
              <Td>
                {e.isCurrent ? (
                  <Badge variant="success">Current</Badge>
                ) : (
                  <Badge variant="secondary">Archived</Badge>
                )}
              </Td>
              <Td className="text-right">
                <Link
                  href={`/admin/elections/${e.id}/edit`}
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
