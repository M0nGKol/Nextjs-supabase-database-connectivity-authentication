"use client";

import { signOut } from "@/src/app/lib/actions/auth";
import { Button } from "@/src/components/ui/button";

export function SignOutButton() {
  return (
    <Button variant="outline" onClick={() => signOut()}>
      Sign out
    </Button>
  );
}
