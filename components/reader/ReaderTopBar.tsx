"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { reader } from "@/lib/content/site-copy";

type Panel = "none" | "settings" | "toc";

export default function ReaderTopBar({
  bookSlug,
  bookTitle,
  activePanel,
  onOpenSettings,
  onOpenToc,
}: {
  bookSlug: string;
  bookTitle: string;
  activePanel: Panel;
  onOpenSettings: () => void;
  onOpenToc: () => void;
}) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    function onScroll() {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const goingDown = y > lastY.current + 4;
        const goingUp = y < lastY.current - 4;

        if (goingDown && y > 96) {
          setHidden(true);
        } else if (goingUp || y < 96) {
          setHidden(false);
        }

        lastY.current = y;
        ticking.current = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
      style={{
        background: "color-mix(in srgb, var(--reader-bg) 92%, transparent)",
        borderColor: "var(--reader-border)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-3 sm:px-6">
        <Link
          href={`/livres/${bookSlug}`}
          aria-label={`${reader.backToBook} — ${bookTitle}`}
          className="flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm tracking-wide transition-opacity hover:opacity-70"
          style={{ color: "var(--reader-fg)" }}
        >
          ← {reader.backToBook}
        </Link>

        <p
          className="flex-1 truncate text-center text-sm tracking-wide"
          style={{ color: "var(--reader-fg-muted)" }}
          title={bookTitle}
        >
          {bookTitle}
        </p>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label={reader.settingsLabel}
            aria-pressed={activePanel === "settings"}
            className="flex h-11 w-11 items-center justify-center rounded-full font-serif text-base transition-opacity hover:opacity-70"
            style={{ color: "var(--reader-fg)" }}
          >
            {reader.settingsButton}
          </button>
          <button
            type="button"
            onClick={onOpenToc}
            aria-label={reader.tableOfContents}
            aria-pressed={activePanel === "toc"}
            className="flex h-11 w-11 items-center justify-center rounded-full transition-opacity hover:opacity-70"
            style={{ color: "var(--reader-fg)" }}
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="14" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
