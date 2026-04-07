"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const candidateSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  photoUrl: z.string().url().optional().or(z.literal("")),
  bioHt: z.string().optional(),
  bioFr: z.string().optional(),
  bioEn: z.string().optional(),
  partyId: z.string().optional().or(z.literal("")),
  birthDate: z.string().optional().or(z.literal("")),
  birthPlace: z.string().optional(),
  twitter: z.string().optional(),
  facebook: z.string().optional(),
  instagram: z.string().optional(),
  website: z.string().optional(),
});

export async function createCandidate(formData: FormData) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "EDITOR"].includes((session.user as { role?: string }).role ?? "")) {
    return { error: "Unauthorized" };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = candidateSchema.safeParse(raw);
  if (!parsed.success) return { error: "Invalid data", issues: parsed.error.flatten().fieldErrors };

  const data = parsed.data;
  const slug = slugify(`${data.firstName}-${data.lastName}`);

  const candidate = await db.candidate.create({
    data: {
      slug,
      firstName: data.firstName,
      lastName: data.lastName,
      photoUrl: data.photoUrl || null,
      bioHt: data.bioHt || null,
      bioFr: data.bioFr || null,
      bioEn: data.bioEn || null,
      partyId: data.partyId || null,
      birthDate: data.birthDate ? new Date(data.birthDate) : null,
      birthPlace: data.birthPlace || null,
      twitter: data.twitter || null,
      facebook: data.facebook || null,
      instagram: data.instagram || null,
      website: data.website || null,
    },
  });

  revalidatePath("/candidates");
  revalidatePath("/admin/candidates");
  return { success: true, slug: candidate.slug };
}

export async function updateCandidate(id: string, formData: FormData) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "EDITOR"].includes((session.user as { role?: string }).role ?? "")) {
    return { error: "Unauthorized" };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = candidateSchema.safeParse(raw);
  if (!parsed.success) return { error: "Invalid data", issues: parsed.error.flatten().fieldErrors };

  const data = parsed.data;

  await db.candidate.update({
    where: { id },
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      photoUrl: data.photoUrl || null,
      bioHt: data.bioHt || null,
      bioFr: data.bioFr || null,
      bioEn: data.bioEn || null,
      partyId: data.partyId || null,
      birthDate: data.birthDate ? new Date(data.birthDate) : null,
      birthPlace: data.birthPlace || null,
      twitter: data.twitter || null,
      facebook: data.facebook || null,
      instagram: data.instagram || null,
      website: data.website || null,
    },
  });

  revalidatePath("/candidates");
  revalidatePath("/admin/candidates");
  return { success: true };
}

export async function deleteCandidate(id: string) {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    return { error: "Unauthorized" };
  }

  await db.candidate.delete({ where: { id } });
  revalidatePath("/candidates");
  revalidatePath("/admin/candidates");
  return { success: true };
}
