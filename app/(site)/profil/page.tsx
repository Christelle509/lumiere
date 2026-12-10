import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "@/components/account/SignOutButton";

export const metadata: Metadata = { title: "Profil — Lumière" };

export default async function ProfilPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main className="px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-sm text-center">
          <h1 className="font-serif text-3xl text-charcoal">Profil</h1>
          <p className="mt-4 text-charcoal/60">
            Connecte-toi pour accéder à ton profil et à ta bibliothèque.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/login?next=/profil"
              className="rounded-full bg-burgundy px-6 py-3 text-sm tracking-wide text-ivory transition-opacity hover:opacity-90"
            >
              Se connecter
            </Link>
            <Link
              href="/signup"
              className="rounded-full border border-charcoal/30 px-6 py-3 text-sm tracking-wide text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
            >
              Créer un compte
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", user.id)
    .maybeSingle();

  return (
    <main className="px-6 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-sm">
        <h1 className="font-serif text-3xl text-charcoal">
          {profile?.display_name ? `Bonjour, ${profile.display_name}` : "Mon profil"}
        </h1>
        <p className="mt-2 text-sm text-charcoal/60">{user.email}</p>

        <div className="mt-10 flex flex-col gap-3">
          <Link
            href="/library"
            className="rounded-full bg-burgundy px-6 py-3 text-center text-sm tracking-wide text-ivory transition-opacity hover:opacity-90"
          >
            Ma bibliothèque
          </Link>
          <SignOutButton />
        </div>
      </div>
    </main>
  );
}
