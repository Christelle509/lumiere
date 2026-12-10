import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBookBySlug } from "@/lib/queries/books";
import { getChapterContent, getChapterToc } from "@/lib/queries/chapters";
import ReaderShell from "@/components/reader/ReaderShell";
import ChapterContent from "@/components/reader/ChapterContent";
import ChapterNav from "@/components/reader/ChapterNav";
import LockedChapterScreen from "@/components/reader/LockedChapterScreen";
import ReadingProgressTracker from "@/components/reader/ReadingProgressTracker";
import { reader as readerCopy } from "@/lib/content/site-copy";

type Params = { bookSlug: string; chapterNumber: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { bookSlug, chapterNumber } = await params;
  const book = await getBookBySlug(bookSlug);
  if (!book) return {};

  return {
    title: `${readerCopy.chapterFallbackTitle(Number(chapterNumber))} — ${book.title} — Lumière`,
  };
}

export default async function ReaderChapterPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { bookSlug, chapterNumber: chapterNumberParam } = await params;
  const chapterNumber = Number(chapterNumberParam);

  if (!Number.isInteger(chapterNumber) || chapterNumber < 1) notFound();

  const book = await getBookBySlug(bookSlug);
  if (!book) notFound();

  const toc = await getChapterToc(book.id);
  const currentMeta = toc.find((c) => c.chapter_number === chapterNumber);
  if (!currentMeta) notFound();

  const sorted = [...toc].sort((a, b) => a.chapter_number - b.chapter_number);
  const index = sorted.findIndex((c) => c.chapter_number === chapterNumber);
  const previousChapterNumber = index > 0 ? sorted[index - 1].chapter_number : null;
  const nextChapterNumber = index < sorted.length - 1 ? sorted[index + 1].chapter_number : null;
  const isLastChapter = index === sorted.length - 1;

  const chapter = await getChapterContent(book.id, chapterNumber);

  return (
    <ReaderShell
      bookSlug={bookSlug}
      bookTitle={book.title}
      chapterNumber={chapterNumber}
      toc={toc}
    >
      {chapter?.content ? (
        <>
          <ChapterContent
            title={chapter.title ?? readerCopy.chapterFallbackTitle(chapterNumber)}
            content={chapter.content}
          />
          <ChapterNav
            bookSlug={bookSlug}
            previousChapterNumber={previousChapterNumber}
            nextChapterNumber={nextChapterNumber}
            isLastChapter={isLastChapter}
          />
          <ReadingProgressTracker
            bookId={book.id}
            chapterId={chapter.id}
            chapterNumber={chapterNumber}
            totalChapters={sorted.length}
          />
        </>
      ) : (
        <LockedChapterScreen bookSlug={bookSlug} chapterTitle={currentMeta.title} />
      )}
    </ReaderShell>
  );
}
