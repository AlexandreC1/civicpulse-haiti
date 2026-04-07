"use client";

import { useTransition } from "react";
import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { createParty, updateParty } from "@/actions/parties";

interface PartyInitial {
  id?: string;
  nameHt?: string;
  nameFr?: string;
  nameEn?: string;
  abbreviation?: string | null;
  descriptionHt?: string | null;
  descriptionFr?: string | null;
  descriptionEn?: string | null;
  logoUrl?: string | null;
  color?: string | null;
  website?: string | null;
  founded?: number | null;
}

export function PartyForm({ initial }: { initial?: PartyInitial }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    startTransition(async () => {
      const result = initial?.id
        ? await updateParty(initial.id, formData)
        : await createParty(formData);
      if ("success" in result) router.push("/admin/parties");
      else alert(result.error ?? "Failed");
    });
  }

  return (
    <form action={onSubmit} className="space-y-5 max-w-2xl">
      <Input name="nameHt" label="Name (Kreyòl)" required defaultValue={initial?.nameHt ?? ""} />
      <Input name="nameFr" label="Name (Français)" required defaultValue={initial?.nameFr ?? ""} />
      <Input name="nameEn" label="Name (English)" required defaultValue={initial?.nameEn ?? ""} />

      <div className="grid grid-cols-2 gap-4">
        <Input name="abbreviation" label="Abbreviation" defaultValue={initial?.abbreviation ?? ""} />
        <Input name="founded" label="Founded year" type="number" defaultValue={initial?.founded ?? ""} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input name="color" label="Color (hex)" type="color" defaultValue={initial?.color ?? "#1e3a5f"} />
        <Input name="website" label="Website" defaultValue={initial?.website ?? ""} />
      </div>

      <Input name="logoUrl" label="Logo URL" defaultValue={initial?.logoUrl ?? ""} />

      <Textarea name="descriptionHt" label="Description (Kreyòl)" rows={3} defaultValue={initial?.descriptionHt ?? ""} />
      <Textarea name="descriptionFr" label="Description (Français)" rows={3} defaultValue={initial?.descriptionFr ?? ""} />
      <Textarea name="descriptionEn" label="Description (English)" rows={3} defaultValue={initial?.descriptionEn ?? ""} />

      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : initial?.id ? "Update" : "Create"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
