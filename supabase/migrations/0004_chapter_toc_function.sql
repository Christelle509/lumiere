-- Lumière — fonction de table des matières + bucket images de chapitre
--
-- Ces deux objets sont déjà présents sur le projet Supabase distant (créés
-- directement via le SQL Editor à un moment non documenté) et sont utilisés
-- par lib/queries/chapters.ts (get_chapter_toc) et docs/lumiere-content-guide.md
-- (bucket chapter-images), mais n'existaient dans AUCUNE migration versionnée
-- de ce repo. Ce fichier comble cet écart pour que le schéma soit reproductible
-- depuis zéro (nouvel environnement, staging, etc.). Idempotent : sans danger
-- à rejouer sur le projet existant.

-- ---------------------------------------------------------------------------
-- get_chapter_toc : table des matières d'un livre, SANS jamais exposer
-- `content`. SECURITY DEFINER pour pouvoir lister aussi les chapitres
-- verrouillés (numéro/titre/is_preview) à des lecteurs qui n'ont pas accès à
-- leur contenu — la protection du texte reste entièrement portée par les
-- policies RLS de `chapters` (0002/0003), jamais par cette fonction.
-- ---------------------------------------------------------------------------

create or replace function public.get_chapter_toc(p_book_id uuid)
returns table (
  id uuid,
  chapter_number int,
  title text,
  is_preview boolean
)
language sql
security definer
set search_path = public
stable
as $$
  select c.id, c.chapter_number, c.title, c.is_preview
  from chapters c
  join books b on b.id = c.book_id
  where c.book_id = p_book_id
    and b.status in ('publie', 'a_paraitre')
  order by c.chapter_number;
$$;

comment on function public.get_chapter_toc is
  'Table des matières publique d''un livre (numéro/titre/is_preview uniquement, jamais content). SECURITY DEFINER pour lister aussi les chapitres verrouillés.';

grant execute on function public.get_chapter_toc(uuid) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Bucket de stockage pour les images insérées dans le texte des chapitres
-- (voir lib/reader/parse-content.ts et docs/lumiere-content-guide.md §9).
-- Lecture publique (images d'extraits et de livres achetés, jamais de texte).
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('chapter-images', 'chapter-images', true)
on conflict (id) do nothing;

drop policy if exists "chapter images are publicly readable" on storage.objects;
create policy "chapter images are publicly readable"
  on storage.objects for select
  using (bucket_id = 'chapter-images');
