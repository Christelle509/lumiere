import { createClient } from "@/lib/supabase/server";
import type { Book, BookWithRelations, Genre, Collection, Tag } from "@/lib/supabase/database.types";

// Requêtes catalogue côté serveur (Server Components / Route Handlers).
// RLS filtre déjà les livres "brouillon" pour les rôles anon/authenticated —
// ces fonctions renvoient donc uniquement ce que l'appelant a le droit de voir.

const RELATIONS_SELECT = "*, genre:genres(*), collection:collections(*), tags:book_tags(tag:tags(*))";

type RawBookWithRelations = Book & {
  genre: Genre;
  collection: Collection | null;
  tags: { tag: Tag }[];
};

function flattenTags(row: RawBookWithRelations): BookWithRelations {
  return { ...row, tags: row.tags.map((t) => t.tag) };
}

export async function getBookBySlug(slug: string): Promise<BookWithRelations | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("books")
    .select(RELATIONS_SELECT)
    .eq("slug", slug)
    .maybeSingle();

  if (!data) return null;
  return flattenTags(data as unknown as RawBookWithRelations);
}

// Livres visibles publiquement (publié + à paraître), triés pour l'affichage
// catalogue : publiés d'abord, puis les plus récents.
export async function getPublishedBooks(): Promise<BookWithRelations[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("books")
    .select(RELATIONS_SELECT)
    .order("status", { ascending: true })
    .order("published_at", { ascending: false, nullsFirst: false });

  if (!data) return [];
  return (data as unknown as RawBookWithRelations[]).map(flattenTags);
}

// Un livre a-t-il au moins un chapitre en extrait gratuit ? Sert à afficher
// (ou masquer) le bouton "Lire un extrait" sur la fiche livre sans exposer le
// contenu lui-même.
export async function bookHasPreview(bookId: string): Promise<boolean> {
  const supabase = await createClient();
  const { count } = await supabase
    .from("chapters")
    .select("id", { count: "exact", head: true })
    .eq("book_id", bookId)
    .eq("is_preview", true);

  return (count ?? 0) > 0;
}

// Statut d'accès de l'utilisateur courant à un livre : a-t-il un achat payé ?
// Renvoie false si personne n'est connecté (pas d'erreur).
export async function hasUserPurchased(bookId: string): Promise<boolean> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;

  const { data } = await supabase
    .from("purchases")
    .select("id")
    .eq("book_id", bookId)
    .eq("user_id", user.id)
    .eq("status", "paid")
    .maybeSingle();

  return Boolean(data);
}
