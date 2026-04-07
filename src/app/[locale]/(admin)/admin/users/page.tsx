import { db } from "@/lib/db";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";

export default async function AdminUsersPage() {
  const users = await db.user.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Users</h1>

      <Table>
        <Thead>
          <Tr>
            <Th>Name</Th>
            <Th>Email</Th>
            <Th>Role</Th>
            <Th>Joined</Th>
          </Tr>
        </Thead>
        <Tbody>
          {users.map((u) => (
            <Tr key={u.id}>
              <Td className="font-medium">{u.name ?? "—"}</Td>
              <Td className="text-muted-foreground">{u.email}</Td>
              <Td>
                <Badge
                  variant={
                    u.role === "ADMIN"
                      ? "default"
                      : u.role === "EDITOR"
                        ? "info"
                        : "secondary"
                  }
                >
                  {u.role}
                </Badge>
              </Td>
              <Td className="text-xs text-muted-foreground tabular-nums">
                {new Date(u.createdAt).toLocaleDateString("en-US")}
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </div>
  );
}
