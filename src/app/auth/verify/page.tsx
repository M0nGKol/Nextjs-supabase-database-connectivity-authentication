import Link from "next/link";
import { createClient } from "@/src/app/lib/supabase/server/server";
import { syncUserToDatabase } from "@/src/app/lib/actions/sync-user";
import { redirect } from "next/navigation";
import { Button } from "@/src/components/ui/button";

export default async function AuthVerifyPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  await syncUserToDatabase();

  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-8 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-lg border p-8 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-semibold tracking-tight">
            Email verified
          </h1>
          <p className="text-muted-foreground text-sm">
            Your email has been confirmed. You&apos;re all set.
          </p>
        </div>
        <Button asChild className="w-full">
          <Link href="/">Continue to home</Link>
        </Button>
      </div>
    </div>
  );
}
