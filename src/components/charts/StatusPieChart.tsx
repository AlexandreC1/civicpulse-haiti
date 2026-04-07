"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { useTranslations } from "next-intl";
import { STATUS_CONFIG } from "@/lib/constants";
import type { PledgeStatusCounts } from "@/types";
import type { PledgeStatus } from "@prisma/client";

export function StatusPieChart({ counts }: { counts: PledgeStatusCounts }) {
  const t = useTranslations("status");

  const data = (Object.entries(counts) as [PledgeStatus, number][])
    .filter(([, v]) => v > 0)
    .map(([status, value]) => ({
      name: t(status),
      value,
      color: STATUS_CONFIG[status].chartColor,
    }));

  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
        No data
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          innerRadius={40}
          paddingAngle={2}
        >
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend wrapperStyle={{ fontSize: "12px" }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
