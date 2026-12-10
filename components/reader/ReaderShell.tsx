"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { ChapterTocEntry } from "@/lib/queries/chapters";
import {
  defaultReaderPreferences,
  READER_PREFERENCES_SYNC_SCRIPT,
  readStoredPreferences,
  writeStoredPreferences,
  type ReaderPreferences,
} from "@/lib/reader/preferences";
import ReaderTopBar from "./ReaderTopBar";
import ReadingSettingsPanel from "./ReadingSettingsPanel";
import TableOfContents from "./TableOfContents";

type Panel = "none" | "settings" | "toc";

export default function ReaderShell({
  bookSlug,
  bookTitle,
  chapterNumber,
  toc,
  children,
}: {
  bookSlug: string;
  bookTitle: string;
  chapterNumber: number;
  toc: ChapterTocEntry[];
  children: ReactNode;
}) {
  // Lazy initializer : lit la même source que le script anti-flash inline,
  // donc l'hydratation retombe sur la valeur déjà appliquée au DOM.
  const [preferences, setPreferencesState] = useState<ReaderPreferences>(() =>
    typeof window === "undefined" ? defaultReaderPreferences : readStoredPreferences()
  );
  const [panel, setPanel] = useState<Panel>("none");

  function updatePreferences(patch: Partial<ReaderPreferences>) {
    setPreferencesState((prev) => {
      const next = { ...prev, ...patch };
      writeStoredPreferences(next);
      return next;
    });
  }

  return (
    <div
      id="lumiere-reader-root"
      data-reader-theme={preferences.theme}
      data-reader-font={preferences.font}
      data-reader-size={preferences.size}
      data-reader-leading={preferences.leading}
      suppressHydrationWarning
      className="flex min-h-dvh flex-col"
    >
      <script
        // Empêche le flash d'un thème par défaut avant hydratation.
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: READER_PREFERENCES_SYNC_SCRIPT }}
      />

      <ReaderTopBar
        bookSlug={bookSlug}
        bookTitle={bookTitle}
        onOpenSettings={() => setPanel((p) => (p === "settings" ? "none" : "settings"))}
        onOpenToc={() => setPanel((p) => (p === "toc" ? "none" : "toc"))}
        activePanel={panel}
      />

      <div className="flex-1">{children}</div>

      <ReadingSettingsPanel
        open={panel === "settings"}
        preferences={preferences}
        onChange={updatePreferences}
        onClose={() => setPanel("none")}
      />

      <TableOfContents
        open={panel === "toc"}
        bookSlug={bookSlug}
        bookTitle={bookTitle}
        currentChapterNumber={chapterNumber}
        toc={toc}
        onClose={() => setPanel("none")}
      />
    </div>
  );
}
