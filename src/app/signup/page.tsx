import { redirect } from "next/navigation";
import { createClient } from "@/src/app/lib/supabase/server/server";
import { SignupForm } from "@/src/components/signup-form";

export default async function SignupPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect("/");

  return (
    <div className="flex min-h-screen items-center justify-center">
      <SignupForm />
    </div>
  );
}
