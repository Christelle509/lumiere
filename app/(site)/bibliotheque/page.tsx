import type { Metadata } from "next";
import { getPublishedBooks } from "@/lib/queries/books";
import BookCard from "@/components/BookCard";
import { nav } from "@/lib/content/site-copy";

export const metadata: Metadata = {
  title: "Bibliothèque — Lumière",
  description: "Tous les livres de Lumière, publiés et à paraître.",
};

export default async function BibliothequePage() {
  const books = await getPublishedBooks();

  return (
    <main className="px-6 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-3xl text-charcoal sm:text-4xl">{nav.library}</h1>
        <p className="mt-3 max-w-xl text-charcoal/60">
          L&rsquo;ensemble du catalogue Lumière — fiction, guérison intérieure, foi et
          réflexion sur la famille et l&rsquo;identité.
        </p>

        {books.length === 0 ? (
          <p className="mt-16 text-charcoal/60">Aucun livre disponible pour l&rsquo;instant.</p>
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
