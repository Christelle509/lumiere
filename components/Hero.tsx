import { home } from "@/lib/content/site-copy";

export default function Hero() {
  return (
    <section className="border-b border-line px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="font-serif text-sm uppercase tracking-[0.3em] text-gold">
          Lumière
        </p>

        <h1 className="mt-6 font-serif text-4xl leading-tight text-charcoal sm:text-5xl md:text-6xl">
          {home.heroTitle}
        </h1>

        <p className="mt-5 font-serif text-xl italic text-charcoal/70 sm:text-2xl">
          {home.heroSubtitle}
        </p>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
          {home.heroIntro}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#nos-livres"
            className="rounded-full bg-burgundy px-8 py-3 text-sm tracking-wide text-ivory transition-colors hover:bg-charcoal"
          >
            {home.heroCtaPrimary}
          </a>
          <a
            href="#philosophie"
            className="rounded-full border border-charcoal/40 px-8 py-3 text-sm tracking-wide text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
          >
            {home.heroCtaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
