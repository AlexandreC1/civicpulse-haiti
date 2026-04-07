"use client";

import { useTransition } from "react";
import { useRouter } from "@/i18n/navigation";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { updatePledgeStatus } from "@/actions/pledges";
import { STATUS_CONFIG } from "@/lib/constants";
import type { PledgeStatus } from "@prisma/client";

export function StatusUpdateForm({
  pledgeId,
  currentStatus,
}: {
  pledgeId: string;
  currentStatus: PledgeStatus;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await updatePledgeStatus(pledgeId, formData);
      if ("success" in result) router.push("/admin/pledges");
      else alert(result.error ?? "Failed");
    });
  }

  return (
    <form action={onSubmit} className="space-y-5 max-w-xl">
      <Select name="newStatus" label="New status" required defaultValue={currentStatus}>
        {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
          <option key={key} value={key}>
            {cfg.label}
          </option>
        ))}
      </Select>

      <Textarea name="notesHt" label="Notes (Kreyòl)" rows={3} />
      <Textarea name="notesFr" label="Notes (Français)" rows={3} />
      <Textarea name="notesEn" label="Notes (English)" rows={3} />

      <Input name="evidenceUrl" label="Evidence URL" type="url" />
      <Input name="evidenceLabel" label="Evidence label" />

      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Save status update"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
