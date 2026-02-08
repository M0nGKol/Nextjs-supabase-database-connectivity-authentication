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

export function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const callbackUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback?next=/auth/verify`
        : undefined;
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: callbackUrl },
    });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    await syncUserToDatabase();
    router.refresh();
    router.push("/auth/verify-email");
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
            autoComplete="new-password"
            minLength={6}
          />
        </Field>
        {error && <FieldError>{error}</FieldError>}
      </FieldSet>
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Signing up…" : "Sign up"}
      </Button>
      <p className="text-muted-foreground text-center text-sm">
        Already have an account?{" "}
        <a
          href="/login"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Sign in
        </a>
      </p>
    </form>
  );
}
