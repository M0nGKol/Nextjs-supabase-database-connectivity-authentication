"use server";

import { createClient } from "@/src/app/lib/supabase/server/server";
import { redirect } from "next/navigation";

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
