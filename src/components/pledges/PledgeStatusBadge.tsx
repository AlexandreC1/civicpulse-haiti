import { useTranslations } from "next-intl";
import type { PledgeStatus } from "@prisma/client";
import { STATUS_CONFIG } from "@/lib/constants";

export function PledgeStatusBadge({
  status,
  size = "sm",
}: {
  status: PledgeStatus;
  size?: "sm" | "md" | "lg";
}) {
  const t = useTranslations("status");
  const config = STATUS_CONFIG[status];

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
    lg: "px-3 py-1.5 text-base font-medium",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${config.bg} ${config.text} ${sizeClasses[size]}`}
    >
      {t(status)}
    </span>
  );
}
