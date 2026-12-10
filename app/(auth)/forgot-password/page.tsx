"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { auth as authCopy } from "@/lib/content/site-copy";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const supabase = createClient();
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });

    setSubmitting(false);

    if (resetError) {
      setError(resetError.message);
      return;
    }

    setSent(true);
  }

  return (
    <div>
      <h1 className="font-serif text-2xl text-charcoal">{authCopy.forgotPassword.title}</h1>
      <p className="mt-2 text-sm text-charcoal/60">{authCopy.forgotPassword.subtitle}</p>

      {sent ? (
        <p className="mt-8 text-sm text-charcoal/70">{authCopy.forgotPassword.success}</p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm text-charcoal/80">
            {authCopy.forgotPassword.email}
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-line bg-card px-4 py-3 text-charcoal outline-none focus:border-burgundy"
            />
          </label>

          {error && <p className="text-sm text-burgundy">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 rounded-full bg-burgundy px-6 py-3 text-sm tracking-wide text-ivory transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? authCopy.forgotPassword.submitting : authCopy.forgotPassword.submit}
          </button>
        </form>
      )}

      <Link
        href="/login"
        className="mt-6 inline-block text-sm text-charcoal/60 hover:text-burgundy"
      >
        ← {authCopy.forgotPassword.backToLogin}
      </Link>
    </div>
  );
}
