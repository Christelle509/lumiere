import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseJsClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import type { Database } from "./database.types";

// Client Supabase pour les Server Components, Server Actions et Route
// Handlers. À appeler à chaque requête (ne pas mettre en singleton global).
//
// Usage dans un Server Component :
//   const supabase = await createClient();
//   const { data: books } = await supabase.from("books").select("*");
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Appelé depuis un Server Component : ignorable si le middleware
            // rafraîchit déjà la session (voir middleware.ts à la racine).
          }
        },
      },
    }
  );
}

// Client "admin" avec la service role key — bypass RLS. À n'utiliser QUE côté
// serveur (Route Handlers / webhooks), jamais exposé au client, par exemple
// pour confirmer un achat après un webhook de paiement.
export function createAdminClient() {
  return createSupabaseJsClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}
