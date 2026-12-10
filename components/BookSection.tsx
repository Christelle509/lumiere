import { getPublishedBooks } from "@/lib/queries/books";
import { home } from "@/lib/content/site-copy";
import BookCard from "@/components/BookCard";

export default async function BookSection() {
  const books = await getPublishedBooks();

  return (
    <section id="nos-livres" className="border-b border-line px-6 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-3xl text-charcoal sm:text-4xl">
          {home.sections.ourBooks}
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
}
