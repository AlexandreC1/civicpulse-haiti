"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  FileCheck,
  Flag,
  Vote,
  UserCog,
} from "lucide-react";

const links = [
  { href: "/admin", key: "dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/candidates", key: "manageCandidates", icon: Users },
  { href: "/admin/pledges", key: "managePledges", icon: FileCheck },
  { href: "/admin/parties", key: "manageParties", icon: Flag },
  { href: "/admin/elections", key: "manageElections", icon: Vote },
  { href: "/admin/users", key: "manageUsers", icon: UserCog },
] as const;

export function AdminSidebar() {
  const t = useTranslations("admin");
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 border-r border-border bg-card">
      <div className="border-b border-border px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Admin
        </p>
      </div>
      <nav className="p-3 space-y-1">
        {links.map((l) => {
          const active = 'exact' in l && l.exact
            ? pathname === l.href
            : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <l.icon className="h-4 w-4" />
              {t(l.key)}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
