import { useTranslations } from "next-intl";
import { Activity, Heart } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <Activity className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold">CivicPulse Haiti</span>
          </div>

          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            {t("tagline")}
          </p>

          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            {t("madeWith")}{" "}
            <Heart className="h-3 w-3 fill-secondary text-secondary" />{" "}
            {t("forHaiti")}
          </p>
        </div>
      </div>
    </footer>
  );
}
