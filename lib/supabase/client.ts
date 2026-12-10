"use client";

// Client Supabase pour les Client Components ("use client").
// Utilise @supabase/ssr pour gérer les cookies de session correctement avec
// l'App Router de Next.js.
//
// npm install @supabase/supabase-js @supabase/ssr

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./database.types";

export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
