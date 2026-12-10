"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { auth as authCopy } from "@/lib/content/site-copy";

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    setSubmitting(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    const next = searchParams.get("next") ?? "/library";
    router.push(next);
    router.refresh();
  }

  return (
    <div>
      <h1 className="font-serif text-2xl text-charcoal">{authCopy.login.title}</h1>
      <p className="mt-2 text-sm text-charcoal/60">{authCopy.login.subtitle}</p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm text-charcoal/80">
          {authCopy.login.email}
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-line bg-card px-4 py-3 text-charcoal outline-none focus:border-burgundy"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-charcoal/80">
          {authCopy.login.password}
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg border border-line bg-card px-4 py-3 text-charcoal outline-none focus:border-burgundy"
          />
        </label>

        {error && <p className="text-sm text-burgundy">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded-full bg-burgundy px-6 py-3 text-sm tracking-wide text-ivory transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {submitting ? authCopy.login.submitting : authCopy.login.submit}
        </button>
      </form>

      <div className="mt-6 flex flex-col items-center gap-3 text-sm">
        <Link href="/forgot-password" className="text-charcoal/60 hover:text-burgundy">
          {authCopy.login.forgotPassword}
        </Link>
        <p className="text-charcoal/60">
          {authCopy.login.noAccount}{" "}
          <Link href="/signup" className="text-burgundy underline-offset-4 hover:underline">
            {authCopy.login.signupLink}
          </Link>
        </p>
      </div>
    </div>
  );
}
