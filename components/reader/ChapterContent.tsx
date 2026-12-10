import { parseChapterContent } from "@/lib/reader/parse-content";

export default function ChapterContent({
  title,
  content,
}: {
  title: string | null;
  content: string;
}) {
  const blocks = parseChapterContent(content);

  return (
    <article className="mx-auto max-w-2xl px-5 pb-16 pt-8 sm:px-6 sm:pt-12">
      {title && (
        <h1 className="mb-8 font-serif text-2xl leading-snug sm:text-3xl" style={{ color: "var(--reader-fg)" }}>
          {title}
        </h1>
      )}

      <div className="reader-prose">
        {blocks.map((block, index) =>
          block.type === "image" ? (
            <figure key={index} className="my-8">
              {/* Images d'auteur, dimensions inconnues à l'avance — <img>
                  responsive plutôt que next/image (qui exigerait des
                  dimensions fixes ou un remotePattern par image). */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={block.url}
                alt={block.alt}
                loading="lazy"
                className="h-auto w-full rounded-sm"
              />
            </figure>
          ) : (
            <p key={index}>{block.text}</p>
          )
        )}
      </div>
    </article>
  );
}
