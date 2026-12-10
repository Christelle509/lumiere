"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleSignOut() {
    setPending(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={pending}
      className="rounded-full border border-charcoal/30 px-6 py-3 text-sm tracking-wide text-charcoal transition-colors hover:border-burgundy hover:text-burgundy disabled:opacity-60"
    >
      {pending ? "Déconnexion..." : "Se déconnecter"}
    </button>
  );
}
