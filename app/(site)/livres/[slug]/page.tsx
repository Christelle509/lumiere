import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBookBySlug, bookHasPreview, hasUserPurchased } from "@/lib/queries/books";
import { getCoverPath, resolveCoverSlug } from "@/lib/content/covers";
import { author } from "@/lib/content/author";
import { bookPage } from "@/lib/content/site-copy";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) return {};

  return {
    title: `${book.title} — Lumière`,
    description: book.summary_short || book.subtitle || book.title,
  };
}

const statusLabel = {
  publie: "Publié",
  a_paraitre: "À paraître",
} as const;

export default async function BookPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book || book.status === "brouillon") notFound();

  const cover = getCoverPath(resolveCoverSlug(book.slug));
  const isUpcoming = book.status === "a_paraitre";

  const [hasPreview, purchased] = isUpcoming
    ? [false, false]
    : await Promise.all([bookHasPreview(book.id), hasUserPurchased(book.id)]);

  return (
    <main className="px-6 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/bibliotheque"
          className="text-sm text-charcoal/60 transition-colors hover:text-burgundy"
        >
          ← Retour à la bibliothèque
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-14">
          <div className="mx-auto w-full max-w-sm md:mx-0">
            <div className="relative aspect-[2/3] w-full overflow-hidden border border-line bg-charcoal">
              {cover ? (
                <Image
                  src={cover}
                  alt={`Couverture du livre ${book.title}`}
                  fill
                  sizes="(min-width: 768px) 380px, 90vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
                  <span className="font-serif text-4xl text-gold-soft">
                    {book.title.charAt(0)}
                  </span>
                  <span className="font-serif text-sm italic text-ivory/60">
                    Couverture à venir
                  </span>
                </div>
              )}
            </div>
          </div>

          <div>
            {book.genre?.name && (
              <p className="text-xs uppercase tracking-[0.2em] text-gold">
                {book.genre.name}
              </p>
            )}

            <h1 className="mt-3 font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
              {book.title}
            </h1>

            {book.subtitle && (
              <p className="mt-3 text-lg italic text-charcoal/60">
                {book.subtitle}
              </p>
            )}

            <p className="mt-4 text-sm text-charcoal/60">{author.name}</p>

            <span
              className={`mt-5 inline-block rounded-full px-3 py-1 text-xs tracking-wide ${
                isUpcoming ? "bg-gold text-charcoal" : "bg-charcoal text-ivory"
              }`}
            >
              {statusLabel[book.status as keyof typeof statusLabel] ?? statusLabel.publie}
            </span>

            {book.opening_quote && (
              <blockquote className="mt-6 border-l-2 border-gold pl-4 font-serif text-lg italic text-charcoal/80">
                « {book.opening_quote} »
              </blockquote>
            )}

            {book.summary_full && (
              <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-charcoal/70">
                {book.summary_full}
              </p>
            )}

            {book.tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {book.tags.map((tag) => (
                  <li
                    key={tag.id}
                    className="rounded-full border border-line px-3 py-1 text-xs text-charcoal/60"
                  >
                    {tag.name}
                  </li>
                ))}
              </ul>
            )}

            {book.collection?.name && (
              <p className="mt-6 text-xs uppercase tracking-[0.2em] text-charcoal/40">
                Collection {book.collection.name}
              </p>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-4">
              {isUpcoming ? (
                <span className="inline-block rounded-full border border-charcoal/30 px-6 py-3 text-sm tracking-wide text-charcoal/60">
                  {bookPage.comingSoonStatus}
                </span>
              ) : (
                <>
                  {(purchased || hasPreview) && (
                    <Link
                      href={`/reader/${book.slug}`}
                      className="inline-block rounded-full bg-burgundy px-6 py-3 text-sm tracking-wide text-ivory transition-opacity hover:opacity-90"
                    >
                      {purchased ? bookPage.readNowButton : bookPage.readExcerptLink}
                    </Link>
                  )}
                  <span className="inline-block rounded-full border border-burgundy/40 px-6 py-3 text-sm tracking-wide text-burgundy/70">
                    {bookPage.buyButton} — bientôt disponible
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
