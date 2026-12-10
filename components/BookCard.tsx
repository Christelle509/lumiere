import Image from "next/image";
import Link from "next/link";
import type { BookWithRelations, BookStatus } from "@/lib/supabase/database.types";
import { getCoverPath, resolveCoverSlug } from "@/lib/content/covers";

const statusLabel: Partial<Record<BookStatus, string>> = {
  publie: "Publié",
  a_paraitre: "À paraître",
};

export default function BookCard({ book }: { book: BookWithRelations }) {
  const cover = getCoverPath(resolveCoverSlug(book.slug));
  const isUpcoming = book.status === "a_paraitre";
  const label = statusLabel[book.status];

  return (
    <Link
      href={`/livres/${book.slug}`}
      className="group flex flex-col border border-line bg-card p-6 transition-colors hover:border-burgundy/50 sm:p-7"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden border border-line bg-charcoal">
        {cover ? (
          <Image
            src={cover}
            alt={`Couverture du livre ${book.title}`}
            fill
            sizes="(min-width: 768px) 320px, 90vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="font-serif text-3xl text-gold-soft">
              {book.title.charAt(0)}
            </span>
            <span className="font-serif text-sm italic text-ivory/60">
              Couverture à venir
            </span>
          </div>
        )}

        {label && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs tracking-wide ${
              isUpcoming ? "bg-gold text-charcoal" : "bg-charcoal text-ivory"
            }`}
          >
            {label}
          </span>
        )}
      </div>

      {book.genre?.name && (
        <p className="mt-5 text-xs uppercase tracking-[0.2em] text-gold">
          {book.genre.name}
        </p>
      )}

      <h3 className={`font-serif text-xl leading-snug text-charcoal ${book.genre?.name ? "mt-2" : "mt-5"}`}>
        {book.title}
      </h3>

      {book.subtitle && (
        <p className="mt-1 text-sm italic text-charcoal/60">{book.subtitle}</p>
      )}

      {book.opening_quote && (
        <blockquote className="mt-4 border-l-2 border-gold pl-4 font-serif italic text-charcoal/80">
          « {book.opening_quote} »
        </blockquote>
      )}

      {book.summary_short && (
        <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/70">
          {book.summary_short}
        </p>
      )}

      {book.tags.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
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
        <p className="mt-5 text-xs uppercase tracking-[0.2em] text-charcoal/40">
          Collection {book.collection.name}
        </p>
      )}

      <span className="mt-5 text-sm tracking-wide text-burgundy underline-offset-4 group-hover:underline">
        Découvrir ce livre →
      </span>
    </Link>
  );
}
