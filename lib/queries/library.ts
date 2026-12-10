import { createClient } from "@/lib/supabase/server";

// "Ma bibliothèque" — achats payés + progression de lecture de l'utilisateur
// connecté. RLS (purchases, reading_progress) garantit déjà que chacun ne
// voit que ses propres lignes ; ces requêtes échouent silencieusement à
// vide si personne n'est connecté.

export type LibraryBook = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
};

export type ContinueReadingEntry = {
  book: LibraryBook;
  currentChapter: number;
  totalChapters: number;
  percent: number;
};

type RawPurchaseRow = { book: LibraryBook | null };
type RawProgressRow = {
  current_chapter: number;
  total_chapters: number;
  percent: number;
  book: LibraryBook | null;
};

export async function getUserLibrary(): Promise<{
  purchasedBooks: LibraryBook[];
  continueReading: ContinueReadingEntry[];
} | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [{ data: purchases }, { data: progress }] = await Promise.all([
    supabase
      .from("purchases")
      .select("book:books(id, slug, title, subtitle)")
      .eq("user_id", user.id)
      .eq("status", "paid"),
    supabase
      .from("reading_progress")
      .select("current_chapter, total_chapters, percent, book:books(id, slug, title, subtitle)")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false }),
  ]);

  const purchasedBooks = ((purchases as unknown as RawPurchaseRow[]) ?? [])
    .map((row) => row.book)
    .filter((book): book is LibraryBook => book !== null);

  const continueReading = ((progress as unknown as RawProgressRow[]) ?? [])
    .filter((row): row is RawProgressRow & { book: LibraryBook } => row.book !== null)
    .map((row) => ({
      book: row.book,
      currentChapter: row.current_chapter,
      totalChapters: row.total_chapters,
      percent: Number(row.percent),
    }));

  return { purchasedBooks, continueReading };
}
