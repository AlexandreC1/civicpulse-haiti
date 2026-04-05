"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { Globe } from "lucide-react";

const localeLabels: Record<string, string> = {
  ht: "Kreyòl",
  fr: "Français",
  en: "English",
};

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    router.replace(pathname, { locale: e.target.value });
  }

  return (
    <div className="relative flex items-center">
      <Globe className="absolute left-2 h-4 w-4 text-muted-foreground pointer-events-none" />
      <select
        value={locale}
        onChange={handleChange}
        className="appearance-none rounded-md border border-border bg-background py-1.5 pl-8 pr-6 text-sm font-medium text-foreground transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
      >
        {Object.entries(localeLabels).map(([code, label]) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
