"use client";

import { useEffect, useRef } from "react";
import {
  getCurrentUserId,
  upsertRemoteProgress,
  writeLocalProgress,
} from "@/lib/reader/progress";

// Composant invisible : suit la progression de scroll dans le chapitre et la
// persiste (Supabase pour un lecteur connecté, localStorage sinon). Ne rend
// aucun contenu de chapitre — uniquement de la logique côté client.
export default function ReadingProgressTracker({
  bookId,
  chapterId,
  chapterNumber,
  totalChapters,
}: {
  bookId: string;
  chapterId: string;
  chapterNumber: number;
  totalChapters: number;
}) {
  const percentRef = useRef(0);
  const userIdRef = useRef<string | null | undefined>(undefined);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;
    getCurrentUserId().then((id) => {
      if (!cancelled) userIdRef.current = id;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    function persist(percent: number) {
      const userId = userIdRef.current;

      if (userId) {
        upsertRemoteProgress({
          userId,
          bookId,
          chapterId,
          currentChapter: chapterNumber,
          totalChapters,
          percent,
        });
      } else {
        writeLocalProgress(bookId, {
          chapterNumber,
          chapterId,
          percent,
          updatedAt: new Date().toISOString(),
        });
      }
    }

    function computePercent() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return 100;
      return Math.min(100, Math.max(0, Math.round((doc.scrollTop / scrollable) * 100)));
    }

    function schedulePersist() {
      const percent = computePercent();
      percentRef.current = percent;
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => persist(percent), 1200);
    }

    function flush() {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      persist(percentRef.current);
    }

    function onVisibilityChange() {
      if (document.visibilityState === "hidden") flush();
    }

    window.addEventListener("scroll", schedulePersist, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", flush);

    // Position initiale (ex. chapitre déjà lu en partie).
    schedulePersist();

    return () => {
      window.removeEventListener("scroll", schedulePersist);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [bookId, chapterId, chapterNumber, totalChapters]);

  return null;
}
