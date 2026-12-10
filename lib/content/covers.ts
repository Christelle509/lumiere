import { existsSync } from "node:fs";
import { join } from "node:path";

// Les couvertures publiques sont centralisées dans public/covers/ avec
// des noms simples. Les dossiers manuscrits sous public/books/ ne sont pas
// publiés sur le dépôt public.
const COVER_SLUG_OVERRIDES: Record<string, string> = {
  "lakou-et-ses-secrets-volume-1-ressuscite-moi": "lakou-et-ses-secrets",
};

export function resolveCoverSlug(bookSlug: string): string {
  return COVER_SLUG_OVERRIDES[bookSlug] ?? bookSlug;
}

export function getCoverPath(slug: string): string | null {
  const coverSlug = resolveCoverSlug(slug);
  const relativePath = `covers/${coverSlug}.jpg`;
  const absolutePath = join(process.cwd(), "public", relativePath);
  return existsSync(absolutePath) ? `/${relativePath}` : null;
}
