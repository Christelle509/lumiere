import Image from "next/image";
import { author } from "@/lib/content/author";

export default function AboutAuthor() {
  return (
    <section
      id="a-propos"
      className="border-b border-line-dark bg-charcoal px-6 py-20 text-ivory sm:px-8 sm:py-28"
    >
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)] md:gap-16">
        <div className="mx-auto w-full max-w-xs md:mx-0">
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-line-dark">
            <Image
              src={author.photo}
              alt={`Portrait de ${author.name}`}
              fill
              sizes="(min-width: 768px) 320px, 80vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div>
          <h2 className="font-serif text-3xl sm:text-4xl">
            À propos de l&rsquo;auteure
          </h2>
          <p className="mt-3 font-serif text-xl italic text-burgundy-soft">
            {author.name}
          </p>
          <p className="mt-6 text-sm leading-relaxed text-ivory/70">
            {author.bioShort}
          </p>

          <div className="mt-6 space-y-5">
            {author.bioLong.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-ivory/80">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
