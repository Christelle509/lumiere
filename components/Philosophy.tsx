import { philosophy } from "@/lib/content/site-copy";

export default function Philosophy() {
  return (
    <section id="philosophie" className="border-b border-line px-6 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">
          {philosophy.eyebrow}
        </p>
        <h2 className="mt-4 font-serif text-3xl text-charcoal sm:text-4xl">
          {philosophy.title}
        </h2>

        <div className="mt-8 space-y-5 text-left">
          {philosophy.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="text-base leading-relaxed text-charcoal/70 sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
