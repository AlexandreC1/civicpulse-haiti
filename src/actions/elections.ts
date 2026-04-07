"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ElectionType } from "@prisma/client";

const electionSchema = z.object({
  nameHt: z.string().min(1),
  nameFr: z.string().min(1),
  nameEn: z.string().min(1),
  type: z.string().min(1),
  firstRound: z.string().min(1),
  secondRound: z.string().optional().or(z.literal("")),
  inauguration: z.string().optional().or(z.literal("")),
  isCurrent: z.string().optional(),
});

export async function createElection(formData: FormData) {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    return { error: "Unauthorized" };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = electionSchema.safeParse(raw);
  if (!parsed.success) return { error: "Invalid data", issues: parsed.error.flatten().fieldErrors };

  const data = parsed.data;
  const slug = slugify(data.nameEn);

  if (data.isCurrent === "on") {
    await db.election.updateMany({ data: { isCurrent: false } });
  }

  await db.election.create({
    data: {
      slug,
      nameHt: data.nameHt,
      nameFr: data.nameFr,
      nameEn: data.nameEn,
      type: data.type as ElectionType,
      firstRound: new Date(data.firstRound),
      secondRound: data.secondRound ? new Date(data.secondRound) : null,
      inauguration: data.inauguration ? new Date(data.inauguration) : null,
      isCurrent: data.isCurrent === "on",
    },
  });

  revalidatePath("/admin/elections");
  return { success: true };
}

export async function updateElection(id: string, formData: FormData) {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    return { error: "Unauthorized" };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = electionSchema.safeParse(raw);
  if (!parsed.success) return { error: "Invalid data", issues: parsed.error.flatten().fieldErrors };

  const data = parsed.data;

  if (data.isCurrent === "on") {
    await db.election.updateMany({ where: { id: { not: id } }, data: { isCurrent: false } });
  }

  await db.election.update({
    where: { id },
    data: {
      nameHt: data.nameHt,
      nameFr: data.nameFr,
      nameEn: data.nameEn,
      type: data.type as ElectionType,
      firstRound: new Date(data.firstRound),
      secondRound: data.secondRound ? new Date(data.secondRound) : null,
      inauguration: data.inauguration ? new Date(data.inauguration) : null,
      isCurrent: data.isCurrent === "on",
    },
  });

  revalidatePath("/admin/elections");
  return { success: true };
}
