"use client";

import Link from "next/link";
import { reader } from "@/lib/content/site-copy";
import type { ChapterTocEntry } from "@/lib/queries/chapters";

export default function TableOfContents({
  open,
  bookSlug,
  bookTitle,
  currentChapterNumber,
  toc,
  onClose,
}: {
  open: boolean;
  bookSlug: string;
  bookTitle: string;
  currentChapterNumber: number;
  toc: ChapterTocEntry[];
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Fermer la table des matières"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/30"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={reader.tableOfContents}
        className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-2xl border-t px-5 pb-8 pt-5 shadow-2xl sm:inset-y-0 sm:right-0 sm:left-auto sm:w-96 sm:max-h-none sm:rounded-none sm:border-t-0 sm:border-l"
        style={{
          background: "var(--reader-surface)",
          borderColor: "var(--reader-border)",
          color: "var(--reader-fg)",
        }}
      >
        <div className="mb-1 flex items-center justify-between">
          <p className="font-serif text-lg">{reader.tableOfContents}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-9 w-9 items-center justify-center rounded-full text-lg"
            style={{ color: "var(--reader-fg-muted)" }}
          >
            ×
          </button>
        </div>
        <p className="mb-5 truncate text-sm" style={{ color: "var(--reader-fg-muted)" }} title={bookTitle}>
          {bookTitle}
        </p>

        <ol className="flex flex-col">
          {toc.map((chapter) => {
            const isCurrent = chapter.chapter_number === currentChapterNumber;
            return (
              <li key={chapter.id} className="border-b" style={{ borderColor: "var(--reader-border)" }}>
                <Link
                  href={`/reader/${bookSlug}/${chapter.chapter_number}`}
                  onClick={onClose}
                  className="flex min-h-14 items-center justify-between gap-3 py-3 text-left"
                  aria-current={isCurrent ? "page" : undefined}
                >
                  <span className="flex flex-col">
                    <span
                      className="text-xs tracking-wide"
                      style={{ color: "var(--reader-fg-muted)" }}
                    >
                      Chapitre {chapter.chapter_number}
                    </span>
                    <span
                      className="font-serif text-base"
                      style={{
                        color: isCurrent ? "var(--reader-accent-strong)" : "var(--reader-fg)",
                      }}
                    >
                      {chapter.title ?? reader.chapterFallbackTitle(chapter.chapter_number)}
                    </span>
                  </span>

                  <span
                    className="shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-xs tracking-wide"
                    style={
                      chapter.is_preview
                        ? {
                            borderColor: "var(--reader-accent)",
                            color: "var(--reader-accent-strong)",
                          }
                        : {
                            borderColor: "var(--reader-border)",
                            color: "var(--reader-fg-muted)",
                          }
                    }
                  >
                    {chapter.is_preview ? reader.toc.preview : reader.toc.locked}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
