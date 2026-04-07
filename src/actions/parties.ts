"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const partySchema = z.object({
  nameHt: z.string().min(1),
  nameFr: z.string().min(1),
  nameEn: z.string().min(1),
  abbreviation: z.string().optional(),
  descriptionHt: z.string().optional(),
  descriptionFr: z.string().optional(),
  descriptionEn: z.string().optional(),
  logoUrl: z.string().optional(),
  color: z.string().optional(),
  website: z.string().optional(),
  founded: z.string().optional(),
});

export async function createParty(formData: FormData) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "EDITOR"].includes((session.user as { role?: string }).role ?? "")) {
    return { error: "Unauthorized" };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = partySchema.safeParse(raw);
  if (!parsed.success) return { error: "Invalid data", issues: parsed.error.flatten().fieldErrors };

  const data = parsed.data;
  const slug = slugify(data.nameEn);

  await db.party.create({
    data: {
      slug,
      nameHt: data.nameHt,
      nameFr: data.nameFr,
      nameEn: data.nameEn,
      abbreviation: data.abbreviation || null,
      descriptionHt: data.descriptionHt || null,
      descriptionFr: data.descriptionFr || null,
      descriptionEn: data.descriptionEn || null,
      logoUrl: data.logoUrl || null,
      color: data.color || null,
      website: data.website || null,
      founded: data.founded ? parseInt(data.founded) : null,
    },
  });

  revalidatePath("/parties");
  revalidatePath("/admin/parties");
  return { success: true };
}

export async function updateParty(id: string, formData: FormData) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "EDITOR"].includes((session.user as { role?: string }).role ?? "")) {
    return { error: "Unauthorized" };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = partySchema.safeParse(raw);
  if (!parsed.success) return { error: "Invalid data", issues: parsed.error.flatten().fieldErrors };

  const data = parsed.data;

  await db.party.update({
    where: { id },
    data: {
      nameHt: data.nameHt,
      nameFr: data.nameFr,
      nameEn: data.nameEn,
      abbreviation: data.abbreviation || null,
      descriptionHt: data.descriptionHt || null,
      descriptionFr: data.descriptionFr || null,
      descriptionEn: data.descriptionEn || null,
      logoUrl: data.logoUrl || null,
      color: data.color || null,
      website: data.website || null,
      founded: data.founded ? parseInt(data.founded) : null,
    },
  });

  revalidatePath("/parties");
  revalidatePath("/admin/parties");
  return { success: true };
}

export async function deleteParty(id: string) {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    return { error: "Unauthorized" };
  }

  await db.party.delete({ where: { id } });
  revalidatePath("/parties");
  revalidatePath("/admin/parties");
  return { success: true };
}
