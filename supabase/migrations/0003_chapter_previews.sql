-- Lumière — extraits gratuits (chapitres preview)
-- Ajoute is_preview aux chapitres et ouvre leur lecture au public, sans
-- authentification ni achat. Les chapitres non-preview restent réservés aux
-- acheteurs (policy existante de 0002_rls_policies.sql).

alter table chapters
  add column if not exists is_preview boolean not null default false;

comment on column chapters.is_preview is
  'true = extrait gratuit, lisible sans compte ni achat. false = protégé, nécessite un achat payé.';

drop policy if exists "chapters readable by owners of a published book" on chapters;

create policy "preview chapters are publicly readable"
  on chapters for select
  using (
    is_preview = true
    and exists (
      select 1 from books
      where books.id = chapters.book_id
        and books.status in ('publie', 'a_paraitre')
    )
  );

create policy "purchased chapters are readable by their owner"
  on chapters for select
  using (
    is_preview = false
    and exists (
      select 1 from books
      join purchases on purchases.book_id = books.id
      where books.id = chapters.book_id
        and books.status = 'publie'
        and purchases.user_id = auth.uid()
        and purchases.status = 'paid'
    )
  );
