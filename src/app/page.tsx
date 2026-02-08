import Link from "next/link";
import { createClient } from "@/src/app/lib/supabase/server/server";
import { syncUserToDatabase } from "@/src/app/lib/actions/sync-user";
import { SignOutButton } from "@/src/components/sign-out-button";
import { Button } from "@/src/components/ui/button";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  const dbUser = authUser ? await syncUserToDatabase() : null;

  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-8 p-6 md:p-10">
      <main className="flex w-full max-w-md flex-col items-center gap-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          {authUser ? "Welcome back" : "Auth + Database"}
        </h1>

        {authUser ? (
          <div className="flex w-full flex-col gap-6 rounded-lg border p-6">
            <div className="space-y-1">
              <p className="text-muted-foreground text-sm">Signed in as</p>
              <p className="font-medium">{authUser.email}</p>
            </div>
            {dbUser && (
              <div className="text-muted-foreground space-y-1 text-sm">
                <p>Stored in your database:</p>
                <p>
                  id: {dbUser.id} · email: {dbUser.email}
                  {dbUser.name ? ` · name: ${dbUser.name}` : ""}
                </p>
              </div>
            )}
            <SignOutButton />
          </div>
        ) : (
          <div className="flex w-full flex-col gap-4">
            <p className="text-muted-foreground text-center text-sm">
              Sign in or create an account. Users are synced to your Drizzle
              database.
            </p>
            <div className="flex gap-3">
              <Button asChild className="flex-1">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <Link href="/signup">Sign up</Link>
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
