import { getTranslations } from "next-intl/server";
import { signIn } from "@/lib/auth";
import { Button } from "@/components/ui/Button";
import { Activity } from "lucide-react";

export default async function LoginPage() {
  const t = await getTranslations("auth");

  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-md items-center px-4">
      <div className="w-full rounded-xl border border-border bg-card p-8 text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary">
            <Activity className="h-6 w-6 text-primary-foreground" />
          </div>
        </div>
        <h1 className="text-2xl font-bold">{t("loginTitle")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          CivicPulse Haiti — Admin
        </p>

        <form
          className="mt-6"
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: "/admin" });
          }}
        >
          <Button type="submit" className="w-full">
            {t("loginWith", { provider: "Google" })}
          </Button>
        </form>
      </div>
    </div>
  );
}
