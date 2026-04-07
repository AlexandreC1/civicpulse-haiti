"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  baseHref: string;
  buildHref?: (page: number) => string;
}

export function Pagination({ page, totalPages, baseHref, buildHref }: PaginationProps) {
  if (totalPages <= 1) return null;

  const href = (p: number) =>
    buildHref ? buildHref(p) : `${baseHref}?page=${p}`;

  const pages: (number | "...")[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return (
    <nav className="flex items-center justify-center gap-1 py-6">
      {page > 1 && (
        <Link
          href={href(page - 1)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted"
        >
          <ChevronLeft className="h-4 w-4" />
        </Link>
      )}
      {pages.map((p, i) =>
        p === "..." ? (
          <span key={`dots-${i}`} className="px-2 text-muted-foreground">
            ...
          </span>
        ) : (
          <Link
            key={p}
            href={href(p)}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-md text-sm font-medium",
              p === page
                ? "bg-primary text-primary-foreground"
                : "border border-border hover:bg-muted"
            )}
          >
            {p}
          </Link>
        )
      )}
      {page < totalPages && (
        <Link
          href={href(page + 1)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted"
        >
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </nav>
  );
}
