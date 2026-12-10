import Link from "next/link";
import { reader } from "@/lib/content/site-copy";

export default function ChapterNav({
  bookSlug,
  previousChapterNumber,
  nextChapterNumber,
  isLastChapter,
}: {
  bookSlug: string;
  previousChapterNumber: number | null;
  nextChapterNumber: number | null;
  isLastChapter: boolean;
}) {
  return (
    <nav
      aria-label="Navigation entre chapitres"
      className="mx-auto flex max-w-2xl flex-col gap-4 border-t px-5 py-10 sm:px-6"
      style={{ borderColor: "var(--reader-border)" }}
    >
      <div className="flex items-center justify-between gap-4">
        {previousChapterNumber ? (
          <Link
            href={`/reader/${bookSlug}/${previousChapterNumber}`}
            className="flex min-h-11 items-center rounded-full border px-5 text-sm tracking-wide transition-opacity hover:opacity-70"
            style={{ borderColor: "var(--reader-border)", color: "var(--reader-fg)" }}
          >
            ← {reader.previousChapter}
          </Link>
        ) : (
          <span />
        )}

        {nextChapterNumber ? (
          <Link
            href={`/reader/${bookSlug}/${nextChapterNumber}`}
            className="flex min-h-11 items-center rounded-full px-5 text-sm tracking-wide text-[var(--reader-surface)] transition-opacity hover:opacity-85"
            style={{ background: "var(--reader-accent-strong)" }}
          >
            {reader.nextChapter} →
          </Link>
        ) : (
          <span />
        )}
      </div>

      {isLastChapter && (
        <p className="text-center text-sm italic" style={{ color: "var(--reader-fg-muted)" }}>
          {reader.bookFinished}
        </p>
      )}
    </nav>
  );
}
