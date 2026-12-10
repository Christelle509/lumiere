// Types générés à la main à partir de supabase/migrations/0001_init_schema.sql.
// Une fois le projet lié à la Supabase CLI, tu peux régénérer une version plus
// précise avec :
//   npx supabase gen types typescript --project-id <ton-project-id> > lib/supabase/database.types.ts

export type BookStatus = "publie" | "a_paraitre" | "brouillon";
export type PurchaseStatus = "pending" | "paid" | "failed" | "refunded";

export interface Database {
  public: {
    Views: Record<string, never>;
    Tables: {
      authors: {
        Row: {
          id: string;
          slug: string;
          name: string;
          bio_short: string;
          bio_long: string;
          photo_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["authors"]["Row"]> & {
          slug: string;
          name: string;
          bio_short: string;
          bio_long: string;
        };
        Update: Partial<Database["public"]["Tables"]["authors"]["Row"]>;
        Relationships: [];
      };
      genres: {
        Row: {
          id: string;
          slug: string;
          name: string;
          sort_order: number;
        };
        Insert: Partial<Database["public"]["Tables"]["genres"]["Row"]> & {
          slug: string;
          name: string;
        };
        Update: Partial<Database["public"]["Tables"]["genres"]["Row"]>;
        Relationships: [];
      };
      tags: {
        Row: {
          id: string;
          slug: string;
          name: string;
        };
        Insert: Partial<Database["public"]["Tables"]["tags"]["Row"]> & {
          slug: string;
          name: string;
        };
        Update: Partial<Database["public"]["Tables"]["tags"]["Row"]>;
        Relationships: [];
      };
      collections: {
        Row: {
          id: string;
          slug: string;
          name: string;
          description: string | null;
        };
        Insert: Partial<Database["public"]["Tables"]["collections"]["Row"]> & {
          slug: string;
          name: string;
        };
        Update: Partial<Database["public"]["Tables"]["collections"]["Row"]>;
        Relationships: [];
      };
      books: {
        Row: {
          id: string;
          slug: string;
          title: string;
          subtitle: string | null;
          author_id: string;
          genre_id: string;
          collection_id: string | null;
          volume_number: number | null;
          status: BookStatus;
          summary_short: string;
          summary_full: string;
          opening_quote: string | null;
          content_note: string | null;
          cover_url: string | null;
          price_cents: number | null;
          currency: string;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["books"]["Row"]> & {
          slug: string;
          title: string;
          author_id: string;
          genre_id: string;
          summary_short: string;
          summary_full: string;
        };
        Update: Partial<Database["public"]["Tables"]["books"]["Row"]>;
        Relationships: [];
      };
      book_tags: {
        Row: { book_id: string; tag_id: string };
        Insert: { book_id: string; tag_id: string };
        Update: Partial<{ book_id: string; tag_id: string }>;
        Relationships: [];
      };
      chapters: {
        Row: {
          id: string;
          book_id: string;
          chapter_number: number;
          title: string | null;
          content: string | null;
          is_preview: boolean;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["chapters"]["Row"]> & {
          book_id: string;
          chapter_number: number;
        };
        Update: Partial<Database["public"]["Tables"]["chapters"]["Row"]>;
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          display_name: string | null;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]> & {
          id: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
        Relationships: [];
      };
      purchases: {
        Row: {
          id: string;
          user_id: string;
          book_id: string;
          status: PurchaseStatus;
          amount_cents: number;
          currency: string;
          payment_reference: string | null;
          purchased_at: string | null;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["purchases"]["Row"]> & {
          user_id: string;
          book_id: string;
          amount_cents: number;
        };
        Update: Partial<Database["public"]["Tables"]["purchases"]["Row"]>;
        Relationships: [];
      };
      reading_progress: {
        Row: {
          id: string;
          user_id: string;
          book_id: string;
          chapter_id: string | null;
          current_chapter: number;
          total_chapters: number;
          percent: number;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["reading_progress"]["Row"]> & {
          user_id: string;
          book_id: string;
        };
        Update: Partial<Database["public"]["Tables"]["reading_progress"]["Row"]>;
        Relationships: [];
      };
      notify_subscriptions: {
        Row: {
          id: string;
          book_id: string;
          email: string;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["notify_subscriptions"]["Row"]> & {
          book_id: string;
          email: string;
        };
        Update: Partial<Database["public"]["Tables"]["notify_subscriptions"]["Row"]>;
        Relationships: [];
      };
    };
    Functions: {
      get_chapter_toc: {
        Args: { p_book_id: string };
        Returns: {
          id: string;
          chapter_number: number;
          title: string | null;
          is_preview: boolean;
        }[];
      };
    };
  };
}

// Types "à plat", pratiques pour les composants
export type Author = Database["public"]["Tables"]["authors"]["Row"];
export type Genre = Database["public"]["Tables"]["genres"]["Row"];
export type Tag = Database["public"]["Tables"]["tags"]["Row"];
export type Collection = Database["public"]["Tables"]["collections"]["Row"];
export type Book = Database["public"]["Tables"]["books"]["Row"];
export type Chapter = Database["public"]["Tables"]["chapters"]["Row"];
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Purchase = Database["public"]["Tables"]["purchases"]["Row"];
export type ReadingProgress = Database["public"]["Tables"]["reading_progress"]["Row"];

// Livre avec ses relations chargées (genre, tags, collection) — pratique pour
// les pages catalogue / fiche livre.
export type BookWithRelations = Book & {
  genre: Genre;
  collection: Collection | null;
  tags: Tag[];
};
