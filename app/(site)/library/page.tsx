import type { Metadata } from "next";
import Link from "next/link";
import { getUserLibrary } from "@/lib/queries/library";
import { home, account } from "@/lib/content/site-copy";

export const metadata: Metadata = { title: "Ma bibliothèque — Lumière" };

export default async function LibraryPage() {
  const library = await getUserLibrary();

  if (!library) {
    return (
      <main className="px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-sm text-center">
          <h1 className="font-serif text-3xl text-charcoal">Ma bibliothèque</h1>
          <p className="mt-4 text-charcoal/60">
            Connecte-toi pour retrouver tes livres et ta progression de lecture.
          </p>
          <Link
            href="/login?next=/library"
            className="mt-8 inline-block rounded-full bg-burgundy px-6 py-3 text-sm tracking-wide text-ivory transition-opacity hover:opacity-90"
          >
            Se connecter
          </Link>
        </div>
      </main>
    );
  }

  const { purchasedBooks, continueReading } = library;
  const isEmpty = purchasedBooks.length === 0;

  return (
    <main className="px-6 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-serif text-3xl text-charcoal sm:text-4xl">Ma bibliothèque</h1>

        {isEmpty ? (
          <div className="mt-12 rounded-lg border border-line bg-card px-8 py-14 text-center">
            <p className="text-charcoal/70">{account.emptyLibrary}</p>
            <Link
              href="/bibliotheque"
              className="mt-6 inline-block rounded-full bg-burgundy px-6 py-3 text-sm tracking-wide text-ivory transition-opacity hover:opacity-90"
            >
              Découvrir les livres
            </Link>
          </div>
        ) : (
          <>
            {continueReading.length > 0 && (
              <section className="mt-12">
                <h2 className="font-serif text-xl text-charcoal">
                  {home.sections.continueReading}
                </h2>
                <div className="mt-6 flex flex-col gap-4">
                  {continueReading.map((entry) => (
                    <Link
                      key={entry.book.id}
                      href={`/reader/${entry.book.slug}/${entry.currentChapter}`}
                      className="flex items-center justify-between gap-4 rounded-lg border border-line bg-card px-6 py-5 transition-colors hover:border-burgundy/50"
                    >
                      <div>
                        <p className="font-serif text-lg text-charcoal">{entry.book.title}</p>
                        <p className="mt-1 text-sm text-charcoal/60">
                          Chapitre {entry.currentChapter} sur {entry.totalChapters} ·{" "}
                          {Math.round(entry.percent)}% terminé
                        </p>
                      </div>
                      <span className="shrink-0 text-sm text-burgundy">Continuer →</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-14">
              <h2 className="font-serif text-xl text-charcoal">{account.myBooks}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {purchasedBooks.map((book) => (
                  <Link
                    key={book.id}
                    href={`/livres/${book.slug}`}
                    className="rounded-lg border border-line bg-card px-6 py-6 transition-colors hover:border-burgundy/50"
                  >
                    <p className="font-serif text-lg text-charcoal">{book.title}</p>
                    {book.subtitle && (
                      <p className="mt-1 text-sm italic text-charcoal/60">{book.subtitle}</p>
                    )}
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
