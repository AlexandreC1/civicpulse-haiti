import type { PledgeStatus } from "@prisma/client";

export const STATUS_CONFIG: Record<
  PledgeStatus,
  { label: string; bg: string; text: string; chartColor: string }
> = {
  NOT_YET_RATED: {
    label: "Not Yet Rated",
    bg: "bg-gray-100",
    text: "text-gray-700",
    chartColor: "#9ca3af",
  },
  IN_PROGRESS: {
    label: "In Progress",
    bg: "bg-blue-100",
    text: "text-blue-700",
    chartColor: "#3b82f6",
  },
  STALLED: {
    label: "Stalled",
    bg: "bg-amber-100",
    text: "text-amber-700",
    chartColor: "#f59e0b",
  },
  PARTIALLY_KEPT: {
    label: "Partially Kept",
    bg: "bg-sky-100",
    text: "text-sky-700",
    chartColor: "#0ea5e9",
  },
  KEPT: {
    label: "Kept",
    bg: "bg-emerald-100",
    text: "text-emerald-700",
    chartColor: "#10b981",
  },
  BROKEN: {
    label: "Broken",
    bg: "bg-red-100",
    text: "text-red-700",
    chartColor: "#ef4444",
  },
};

export const CATEGORY_ICONS: Record<string, string> = {
  economy: "trending-up",
  security: "shield",
  health: "heart-pulse",
  education: "graduation-cap",
  infrastructure: "building-2",
  justice: "scale",
  governance: "landmark",
  environment: "leaf",
};

export const ELECTION_DATES = {
  firstRound: new Date("2026-08-30"),
  secondRound: new Date("2026-12-06"),
  inauguration: new Date("2027-02-07"),
} as const;

export const LOCALES = ["ht", "fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ht";
