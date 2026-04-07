"use client";

import { useTransition } from "react";
import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { createPledge, updatePledge } from "@/actions/pledges";

interface CandidateOpt {
  id: string;
  firstName: string;
  lastName: string;
}
interface CategoryOpt {
  id: string;
  nameEn: string;
}

interface PledgeInitial {
  id?: string;
  candidateId?: string;
  categoryId?: string;
  titleHt?: string;
  titleFr?: string;
  titleEn?: string;
  descriptionHt?: string | null;
  descriptionFr?: string | null;
  descriptionEn?: string | null;
  dateMade?: Date | string;
  sourceUrl?: string;
  sourceLabel?: string | null;
  isFeatured?: boolean;
}

export function PledgeForm({
  candidates,
  categories,
  initial,
}: {
  candidates: CandidateOpt[];
  categories: CategoryOpt[];
  initial?: PledgeInitial;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    startTransition(async () => {
      const result = initial?.id
        ? await updatePledge(initial.id, formData)
        : await createPledge(formData);
      if ("success" in result) router.push("/admin/pledges");
      else alert(result.error ?? "Failed");
    });
  }

  const defaultDate = initial?.dateMade
    ? new Date(initial.dateMade).toISOString().slice(0, 10)
    : "";

  return (
    <form action={onSubmit} className="space-y-5 max-w-2xl">
      <div className="grid grid-cols-2 gap-4">
        <Select name="candidateId" label="Candidate" required defaultValue={initial?.candidateId ?? ""}>
          <option value="">— Select —</option>
          {candidates.map((c) => (
            <option key={c.id} value={c.id}>
              {c.firstName} {c.lastName}
            </option>
          ))}
        </Select>
        <Select name="categoryId" label="Category" required defaultValue={initial?.categoryId ?? ""}>
          <option value="">— Select —</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nameEn}
            </option>
          ))}
        </Select>
      </div>

      <Input name="titleHt" label="Title (Kreyòl)" required defaultValue={initial?.titleHt ?? ""} />
      <Input name="titleFr" label="Title (Français)" required defaultValue={initial?.titleFr ?? ""} />
      <Input name="titleEn" label="Title (English)" required defaultValue={initial?.titleEn ?? ""} />

      <Textarea name="descriptionHt" label="Description (Kreyòl)" rows={3} defaultValue={initial?.descriptionHt ?? ""} />
      <Textarea name="descriptionFr" label="Description (Français)" rows={3} defaultValue={initial?.descriptionFr ?? ""} />
      <Textarea name="descriptionEn" label="Description (English)" rows={3} defaultValue={initial?.descriptionEn ?? ""} />

      <div className="grid grid-cols-2 gap-4">
        <Input name="dateMade" label="Date made" type="date" required defaultValue={defaultDate} />
        <Input name="sourceLabel" label="Source label" defaultValue={initial?.sourceLabel ?? ""} />
      </div>
      <Input name="sourceUrl" label="Source URL" type="url" required defaultValue={initial?.sourceUrl ?? ""} />

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="isFeatured" defaultChecked={initial?.isFeatured ?? false} />
        Featured
      </label>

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
