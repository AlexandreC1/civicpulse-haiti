"use client";

import { Download } from "lucide-react";
import { useTranslations } from "next-intl";

export function ExportButton() {
  const t = useTranslations("pledges");

  return (
    <div className="flex gap-1.5">
      <a
        href="/api/v1/export?format=csv"
        download="civicpulse-pledges.csv"
        className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
      >
        <Download className="h-3.5 w-3.5" />
        CSV
      </a>
      <a
        href="/api/v1/export?format=json"
        download="civicpulse-pledges.json"
        className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
      >
        <Download className="h-3.5 w-3.5" />
        JSON
      </a>
    </div>
  );
}
