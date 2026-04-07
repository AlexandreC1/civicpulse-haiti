"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { PledgeStatus } from "@prisma/client";

const pledgeSchema = z.object({
  candidateId: z.string().min(1),
  categoryId: z.string().min(1),
  titleHt: z.string().min(1),
  titleFr: z.string().min(1),
  titleEn: z.string().min(1),
  descriptionHt: z.string().optional(),
  descriptionFr: z.string().optional(),
  descriptionEn: z.string().optional(),
  dateMade: z.string().min(1),
  sourceUrl: z.string().url(),
  sourceLabel: z.string().optional(),
  isFeatured: z.string().optional(),
});

export async function createPledge(formData: FormData) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "EDITOR"].includes((session.user as { role?: string }).role ?? "")) {
    return { error: "Unauthorized" };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = pledgeSchema.safeParse(raw);
  if (!parsed.success) return { error: "Invalid data", issues: parsed.error.flatten().fieldErrors };

  const data = parsed.data;
  const slug = slugify(data.titleEn);

  const pledge = await db.pledge.create({
    data: {
      slug,
      candidateId: data.candidateId,
      categoryId: data.categoryId,
      titleHt: data.titleHt,
      titleFr: data.titleFr,
      titleEn: data.titleEn,
      descriptionHt: data.descriptionHt || null,
      descriptionFr: data.descriptionFr || null,
      descriptionEn: data.descriptionEn || null,
      dateMade: new Date(data.dateMade),
      sourceUrl: data.sourceUrl,
      sourceLabel: data.sourceLabel || null,
      isFeatured: data.isFeatured === "on",
    },
  });

  revalidatePath("/pledges");
  revalidatePath("/admin/pledges");
  return { success: true, slug: pledge.slug };
}

export async function updatePledge(id: string, formData: FormData) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "EDITOR"].includes((session.user as { role?: string }).role ?? "")) {
    return { error: "Unauthorized" };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = pledgeSchema.safeParse(raw);
  if (!parsed.success) return { error: "Invalid data", issues: parsed.error.flatten().fieldErrors };

  const data = parsed.data;

  await db.pledge.update({
    where: { id },
    data: {
      candidateId: data.candidateId,
      categoryId: data.categoryId,
      titleHt: data.titleHt,
      titleFr: data.titleFr,
      titleEn: data.titleEn,
      descriptionHt: data.descriptionHt || null,
      descriptionFr: data.descriptionFr || null,
      descriptionEn: data.descriptionEn || null,
      dateMade: new Date(data.dateMade),
      sourceUrl: data.sourceUrl,
      sourceLabel: data.sourceLabel || null,
      isFeatured: data.isFeatured === "on",
    },
  });

  revalidatePath("/pledges");
  revalidatePath("/admin/pledges");
  return { success: true };
}

export async function deletePledge(id: string) {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    return { error: "Unauthorized" };
  }

  await db.pledge.delete({ where: { id } });
  revalidatePath("/pledges");
  revalidatePath("/admin/pledges");
  return { success: true };
}

const statusUpdateSchema = z.object({
  newStatus: z.string().min(1),
  notesHt: z.string().optional(),
  notesFr: z.string().optional(),
  notesEn: z.string().optional(),
  evidenceUrl: z.string().url().optional().or(z.literal("")),
  evidenceLabel: z.string().optional(),
});

export async function updatePledgeStatus(pledgeId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "EDITOR"].includes((session.user as { role?: string }).role ?? "")) {
    return { error: "Unauthorized" };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = statusUpdateSchema.safeParse(raw);
  if (!parsed.success) return { error: "Invalid data", issues: parsed.error.flatten().fieldErrors };

  const data = parsed.data;
  const pledge = await db.pledge.findUnique({ where: { id: pledgeId }, select: { status: true } });
  if (!pledge) return { error: "Pledge not found" };

  await db.$transaction([
    db.statusUpdate.create({
      data: {
        pledgeId,
        oldStatus: pledge.status,
        newStatus: data.newStatus as PledgeStatus,
        notesHt: data.notesHt || null,
        notesFr: data.notesFr || null,
        notesEn: data.notesEn || null,
        evidenceUrl: data.evidenceUrl || null,
        evidenceLabel: data.evidenceLabel || null,
        updatedById: session.user!.id!,
      },
    }),
    db.pledge.update({
      where: { id: pledgeId },
      data: { status: data.newStatus as PledgeStatus },
    }),
  ]);

  revalidatePath("/pledges");
  revalidatePath("/admin/pledges");
  revalidatePath(`/`);
  return { success: true };
}
