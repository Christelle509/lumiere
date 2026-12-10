import type { Metadata } from "next";
import { getPublishedBooks } from "@/lib/queries/books";
import BookCard from "@/components/BookCard";

export const metadata: Metadata = {
  title: "Explorer — Lumière",
  description: "Découvre les livres de Lumière par genre.",
};

export default async function ExplorerPage() {
  const books = await getPublishedBooks();

  const byGenre = new Map<string, typeof books>();
  for (const book of books) {
    const label = book.genre?.name ?? "Autres";
    byGenre.set(label, [...(byGenre.get(label) ?? []), book]);
  }

  return (
    <main className="px-6 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-3xl text-charcoal sm:text-4xl">Explorer</h1>
        <p className="mt-3 max-w-xl text-charcoal/60">
          Parcours le catalogue Lumière par genre.
        </p>

        {byGenre.size === 0 ? (
          <p className="mt-16 text-charcoal/60">Aucun livre disponible pour l&rsquo;instant.</p>
        ) : (
          <div className="mt-14 flex flex-col gap-16">
            {[...byGenre.entries()].map(([genre, genreBooks]) => (
              <section key={genre}>
                <h2 className="font-serif text-2xl text-charcoal">{genre}</h2>
                <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {genreBooks.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
