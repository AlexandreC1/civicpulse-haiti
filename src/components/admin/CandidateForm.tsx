"use client";

import { useTransition } from "react";
import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { createCandidate, updateCandidate } from "@/actions/candidates";

interface PartyOpt {
  id: string;
  nameEn: string;
  abbreviation: string | null;
}

interface CandidateInitial {
  id?: string;
  firstName?: string;
  lastName?: string;
  photoUrl?: string | null;
  bioHt?: string | null;
  bioFr?: string | null;
  bioEn?: string | null;
  partyId?: string | null;
  birthDate?: Date | null;
  birthPlace?: string | null;
  twitter?: string | null;
  facebook?: string | null;
  instagram?: string | null;
  website?: string | null;
}

export function CandidateForm({
  parties,
  initial,
}: {
  parties: PartyOpt[];
  initial?: CandidateInitial;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    startTransition(async () => {
      const result = initial?.id
        ? await updateCandidate(initial.id, formData)
        : await createCandidate(formData);
      if ("success" in result) router.push("/admin/candidates");
      else alert(result.error ?? "Failed");
    });
  }

  return (
    <form action={onSubmit} className="space-y-5 max-w-2xl">
      <div className="grid grid-cols-2 gap-4">
        <Input name="firstName" label="First name" required defaultValue={initial?.firstName ?? ""} />
        <Input name="lastName" label="Last name" required defaultValue={initial?.lastName ?? ""} />
      </div>

      <Input name="photoUrl" label="Photo URL" type="url" defaultValue={initial?.photoUrl ?? ""} />

      <Select name="partyId" label="Party" defaultValue={initial?.partyId ?? ""}>
        <option value="">— No party —</option>
        {parties.map((p) => (
          <option key={p.id} value={p.id}>
            {p.nameEn} {p.abbreviation ? `(${p.abbreviation})` : ""}
          </option>
        ))}
      </Select>

      <div className="grid grid-cols-2 gap-4">
        <Input
          name="birthDate"
          label="Birth date"
          type="date"
          defaultValue={
            initial?.birthDate
              ? new Date(initial.birthDate).toISOString().slice(0, 10)
              : ""
          }
        />
        <Input name="birthPlace" label="Birth place" defaultValue={initial?.birthPlace ?? ""} />
      </div>

      <Textarea name="bioHt" label="Bio (Kreyòl)" rows={3} defaultValue={initial?.bioHt ?? ""} />
      <Textarea name="bioFr" label="Bio (Français)" rows={3} defaultValue={initial?.bioFr ?? ""} />
      <Textarea name="bioEn" label="Bio (English)" rows={3} defaultValue={initial?.bioEn ?? ""} />

      <div className="grid grid-cols-2 gap-4">
        <Input name="twitter" label="Twitter" defaultValue={initial?.twitter ?? ""} />
        <Input name="facebook" label="Facebook" defaultValue={initial?.facebook ?? ""} />
        <Input name="instagram" label="Instagram" defaultValue={initial?.instagram ?? ""} />
        <Input name="website" label="Website" defaultValue={initial?.website ?? ""} />
      </div>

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
