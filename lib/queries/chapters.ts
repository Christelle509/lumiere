import { createClient } from "@/lib/supabase/server";

// Requêtes chapitres côté serveur, en deux temps par conception :
//
// 1. `getChapterToc` appelle la fonction `get_chapter_toc` (SECURITY DEFINER,
//    voir supabase/migrations/0003_reader_extensions.sql) qui expose UNIQUEMENT
//    numéro / titre / statut aperçu — jamais `content` — pour tous les
//    chapitres d'un livre visible, verrouillés ou non. Sert à construire la
//    table des matières.
//
// 2. `getChapterContent` interroge directement la table `chapters`, protégée
//    par RLS (aperçu gratuit OU achat payé). Si le lecteur n'a pas le droit de
//    lire ce chapitre, la requête renvoie `null` — le contenu protégé n'est
//    jamais chargé côté serveur ni envoyé au client.

export type ChapterTocEntry = {
  id: string;
  chapter_number: number;
  title: string | null;
  is_preview: boolean;
};

export async function getChapterToc(bookId: string): Promise<ChapterTocEntry[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_chapter_toc", {
    p_book_id: bookId,
  });

  if (error || !data) return [];
  return data;
}

export type ChapterContent = {
  id: string;
  title: string | null;
  content: string | null;
  chapter_number: number;
  is_preview: boolean;
};

export async function getChapterContent(
  bookId: string,
  chapterNumber: number
): Promise<ChapterContent | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("chapters")
    .select("id, title, content, chapter_number, is_preview")
    .eq("book_id", bookId)
    .eq("chapter_number", chapterNumber)
    .maybeSingle();

  return data;
}
