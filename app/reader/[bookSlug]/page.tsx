"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { getCurrentUserId, fetchRemoteProgress, readLocalProgress } from "@/lib/reader/progress";
import { systemMessages } from "@/lib/content/site-copy";

// Point d'entrée "Reprendre la lecture" : détermine le dernier chapitre lu
// (Supabase si connecté, localStorage sinon) et redirige vers
// /reader/[bookSlug]/[chapterNumber]. Composant client car la position de
// lecture anonyme ne vit que dans le localStorage du navigateur.
export default function ReaderResumeEntry({
  params,
}: {
  params: Promise<{ bookSlug: string }>;
}) {
  const { bookSlug } = use(params);
  const router = useRouter();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function resolve() {
      const supabase = createClient();

      const { data: book } = await supabase
        .from("books")
        .select("id")
        .eq("slug", bookSlug)
        .maybeSingle();

      if (!book) {
        if (!cancelled) setFailed(true);
        return;
      }

      const { data: toc } = await supabase.rpc("get_chapter_toc", { p_book_id: book.id });
      const sorted = [...(toc ?? [])].sort((a, b) => a.chapter_number - b.chapter_number);

      if (sorted.length === 0) {
        if (!cancelled) setFailed(true);
        return;
      }

      const validNumbers = new Set(sorted.map((c) => c.chapter_number));
      let targetChapter = sorted[0].chapter_number;

      const userId = await getCurrentUserId();
      if (userId) {
        const remote = await fetchRemoteProgress(userId, book.id);
        if (remote && validNumbers.has(remote.current_chapter)) {
          targetChapter = remote.current_chapter;
        }
      } else {
        const local = readLocalProgress(book.id);
        if (local && validNumbers.has(local.chapterNumber)) {
          targetChapter = local.chapterNumber;
        }
      }

      if (!cancelled) router.replace(`/reader/${bookSlug}/${targetChapter}`);
    }

    resolve();

    return () => {
      cancelled = true;
    };
  }, [bookSlug, router]);

  useEffect(() => {
    if (failed) router.replace(`/livres/${bookSlug}`);
  }, [failed, bookSlug, router]);

  if (failed) return null;

  return (
    <div className="flex min-h-dvh items-center justify-center bg-ivory">
      <p className="font-serif text-lg italic text-charcoal/60">{systemMessages.loading}</p>
    </div>
  );
}
