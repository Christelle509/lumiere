import Link from "next/link";
import { reader } from "@/lib/content/site-copy";

// Écran affiché à la place d'un chapitre protégé. Ne reçoit et n'affiche
// jamais le contenu du chapitre — seulement son titre (métadonnée publique,
// voir get_chapter_toc), pour l'orientation du lecteur.
export default function LockedChapterScreen({
  bookSlug,
  chapterTitle,
}: {
  bookSlug: string;
  chapterTitle: string | null;
}) {
  return (
    <div className="mx-auto flex min-h-[70dvh] max-w-md flex-col items-center justify-center gap-5 px-6 text-center">
      <span
        className="rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em]"
        style={{ borderColor: "var(--reader-border)", color: "var(--reader-fg-muted)" }}
      >
        {reader.locked.eyebrow}
      </span>

      {chapterTitle && (
        <p className="font-serif text-lg" style={{ color: "var(--reader-fg-muted)" }}>
          {chapterTitle}
        </p>
      )}

      <h1 className="font-serif text-2xl sm:text-3xl" style={{ color: "var(--reader-fg)" }}>
        {reader.locked.title}
      </h1>

      <p className="text-base" style={{ color: "var(--reader-fg-muted)" }}>
        {reader.locked.body}
      </p>

      <Link
        href={`/livres/${bookSlug}`}
        className="mt-2 flex min-h-12 items-center rounded-full px-8 text-sm tracking-wide text-[var(--reader-surface)] transition-opacity hover:opacity-85"
        style={{ background: "var(--reader-accent-strong)" }}
      >
        {reader.locked.cta}
      </Link>
    </div>
  );
}
