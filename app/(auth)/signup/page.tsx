"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { auth as authCopy } from "@/lib/content/site-copy";

export default function SignupPage() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const supabase = createClient();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: displayName ? { display_name: displayName } : undefined },
    });

    setSubmitting(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    // Si la confirmation par e-mail est activée sur le projet Supabase,
    // signUp() ne renvoie pas de session immédiate.
    if (!data.session) {
      setNeedsConfirmation(true);
      return;
    }

    router.push("/library");
    router.refresh();
  }

  if (needsConfirmation) {
    return (
      <div>
        <h1 className="font-serif text-2xl text-charcoal">{authCopy.signup.title}</h1>
        <p className="mt-4 text-sm text-charcoal/70">{authCopy.signup.confirmEmail}</p>
        <Link
          href="/login"
          className="mt-6 inline-block text-sm text-burgundy underline-offset-4 hover:underline"
        >
          {authCopy.signup.loginLink}
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-serif text-2xl text-charcoal">{authCopy.signup.title}</h1>
      <p className="mt-2 text-sm text-charcoal/60">{authCopy.signup.subtitle}</p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm text-charcoal/80">
          {authCopy.signup.displayName}
          <input
            type="text"
            autoComplete="name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="rounded-lg border border-line bg-card px-4 py-3 text-charcoal outline-none focus:border-burgundy"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-charcoal/80">
          {authCopy.signup.email}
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
          {authCopy.signup.password}
          <input
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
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
          {submitting ? authCopy.signup.submitting : authCopy.signup.submit}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-charcoal/60">
        {authCopy.signup.hasAccount}{" "}
        <Link href="/login" className="text-burgundy underline-offset-4 hover:underline">
          {authCopy.signup.loginLink}
        </Link>
      </p>
    </div>
  );
}
