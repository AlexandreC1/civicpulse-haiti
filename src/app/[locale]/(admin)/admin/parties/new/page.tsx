import { PartyForm } from "@/components/admin/PartyForm";

export default function NewPartyPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">New party</h1>
      <PartyForm />
    </div>
  );
}
