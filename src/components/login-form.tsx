"use client";

import { useState } from "react";
import { createClient } from "@/src/app/lib/supabase/client/client";
import { useRouter } from "next/navigation";
import { syncUserToDatabase } from "@/src/app/lib/actions/sync-user";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
  FieldSet,
  Field,
  FieldLabel,
  FieldError,
} from "@/src/components/ui/field";

export function LoginForm({ callbackError }: { callbackError?: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();
  const displayError = error ?? callbackError ?? null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    await syncUserToDatabase();
    router.refresh();
    router.push("/");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col gap-4"
    >
      <FieldSet>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </Field>
        <Field>
          <FieldLabel>Password</FieldLabel>
          <Input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </Field>
        {displayError && <FieldError>{displayError}</FieldError>}
      </FieldSet>
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Signing in…" : "Sign in"}
      </Button>
      <p className="text-muted-foreground text-center text-sm">
        Don&apos;t have an account?{" "}
        <a
          href="/signup"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Sign up
        </a>
      </p>
    </form>
  );
}
