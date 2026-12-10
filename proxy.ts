import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Rafraîchit la session Supabase sur chaque requête de page (voir
// lib/supabase/middleware.ts). Sans ce fichier, updateSession() n'est jamais
// appelé et les sessions ne se rafraîchissent pas côté serveur.
//
// "proxy" est le nouveau nom du fichier "middleware" depuis Next.js 16 (voir
// AGENTS.md — cette version du framework a des breaking changes).
export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sw\\.js|manifest\\.webmanifest|.*\\.(?:svg|png|jpg|jpeg|webp|gif|ico)$).*)",
  ],
};
