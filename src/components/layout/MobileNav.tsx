"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Menu, X, Activity } from "lucide-react";

const navLinks = [
  { href: "/", key: "home" },
  { href: "/candidates", key: "candidates" },
  { href: "/pledges", key: "pledges" },
  { href: "/compare", key: "compare" },
  { href: "/about", key: "about" },
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
        aria-label="Toggle menu"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="fixed inset-0 top-16 z-50 bg-background">
          <nav className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
