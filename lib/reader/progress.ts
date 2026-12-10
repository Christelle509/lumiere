import { createClient } from "@/lib/supabase/client";

// Position de lecture.
//
// - Lecteur non authentifié : localStorage uniquement (une entrée par livre).
// - Lecteur authentifié : synchronisée avec la table Supabase
//   `reading_progress` (RLS : chacun ne peut lire/écrire que sa propre ligne).
//
// Ce module tourne uniquement côté client (composants "use client").

export type LocalReadingProgress = {
  chapterNumber: number;
  chapterId: string | null;
  percent: number;
  updatedAt: string;
};

function storageKey(bookId: string) {
  return `lumiere:reader:progress:${bookId}`;
}

export function readLocalProgress(bookId: string): LocalReadingProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(storageKey(bookId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LocalReadingProgress>;
    if (typeof parsed.chapterNumber !== "number") return null;
    return {
      chapterNumber: parsed.chapterNumber,
      chapterId: parsed.chapterId ?? null,
      percent: typeof parsed.percent === "number" ? parsed.percent : 0,
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function writeLocalProgress(bookId: string, progress: LocalReadingProgress) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(bookId), JSON.stringify(progress));
  } catch {
    // Quota / navigation privée — on abandonne silencieusement.
  }
}

export async function getCurrentUserId(): Promise<string | null> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user?.id ?? null;
}

export async function fetchRemoteProgress(userId: string, bookId: string) {
  const supabase = createClient();
  const { data } = await supabase
    .from("reading_progress")
    .select("current_chapter, chapter_id, percent, updated_at")
    .eq("user_id", userId)
    .eq("book_id", bookId)
    .maybeSingle();

  return data;
}

export async function upsertRemoteProgress(params: {
  userId: string;
  bookId: string;
  chapterId: string | null;
  currentChapter: number;
  totalChapters: number;
  percent: number;
}) {
  const supabase = createClient();
  await supabase.from("reading_progress").upsert(
    {
      user_id: params.userId,
      book_id: params.bookId,
      chapter_id: params.chapterId,
      current_chapter: params.currentChapter,
      total_chapters: params.totalChapters,
      percent: params.percent,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,book_id" }
  );
}
