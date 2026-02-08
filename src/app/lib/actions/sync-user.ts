"use server";

import { createClient } from "@/src/app/lib/supabase/server/server";
import { db } from "@/src/app/lib/db";
import { usersTable } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export async function syncUserToDatabase() {
  const supabase = await createClient();
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) return null;

  try {
    const existing = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.authUserId, authUser.id))
      .limit(1);

    if (existing.length > 0) return existing[0];

    await db.insert(usersTable).values({
      authUserId: authUser.id,
      email: authUser.email ?? "",
      name: authUser.user_metadata?.full_name ?? null,
      age: null,
    });

    const [inserted] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.authUserId, authUser.id))
      .limit(1);

    return inserted ?? null;
  } catch {
    return null;
  }
}