-- Lumière — politiques RLS (row-level security)
-- Principe : le catalogue (genres, tags, collections, auteurs, livres publiés,
-- chapitres de livres publiés) est public en lecture. Tout le reste est
-- strictement scoppé à l'utilisateur propriétaire, ou réservé au service role
-- (back-office / webhooks de paiement).

-- ---------------------------------------------------------------------------
-- Catalogue : lecture publique
-- ---------------------------------------------------------------------------

alter table authors enable row level security;
alter table genres enable row level security;
alter table tags enable row level security;
alter table collections enable row level security;
alter table books enable row level security;
alter table book_tags enable row level security;
alter table chapters enable row level security;

create policy "authors are publicly readable"
  on authors for select
  using (true);

create policy "genres are publicly readable"
  on genres for select
  using (true);

create policy "tags are publicly readable"
  on tags for select
  using (true);

create policy "collections are publicly readable"
  on collections for select
  using (true);

-- Les livres "brouillon" ne sont jamais exposés au public ; "publie" et
-- "a_paraitre" sont visibles (la fiche "à paraître" affiche "Bientôt disponible").
create policy "published or upcoming books are publicly readable"
  on books for select
  using (status in ('publie', 'a_paraitre'));

create policy "book_tags follow book visibility"
  on book_tags for select
  using (
    exists (
      select 1 from books
      where books.id = book_tags.book_id
        and books.status in ('publie', 'a_paraitre')
    )
  );

-- Le contenu des chapitres ne doit être lisible que pour des livres publiés
-- ET par un lecteur authentifié qui a acheté le livre (voir plus bas).
create policy "chapters readable by owners of a published book"
  on chapters for select
  using (
    exists (
      select 1 from books
      join purchases on purchases.book_id = books.id
      where books.id = chapters.book_id
        and books.status = 'publie'
        and purchases.user_id = auth.uid()
        and purchases.status = 'paid'
    )
  );

-- Toute écriture sur le catalogue passe par le service role (back-office
-- Claude Code / script d'admin), jamais par le client. Aucune policy insert
-- / update / delete n'est créée ici : par défaut, RLS bloque tout sauf le
-- service role (qui bypass RLS).

-- ---------------------------------------------------------------------------
-- Profils
-- ---------------------------------------------------------------------------

alter table profiles enable row level security;

create policy "users can view their own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "users can update their own profile"
  on profiles for update
  using (auth.uid() = id);

-- ---------------------------------------------------------------------------
-- Achats
-- ---------------------------------------------------------------------------

alter table purchases enable row level security;

create policy "users can view their own purchases"
  on purchases for select
  using (auth.uid() = user_id);

-- Les inserts/updates de purchases se font côté serveur (service role) après
-- confirmation du paiement — pas de policy insert/update côté client.

-- ---------------------------------------------------------------------------
-- Progression de lecture
-- ---------------------------------------------------------------------------

alter table reading_progress enable row level security;

create policy "users can view their own reading progress"
  on reading_progress for select
  using (auth.uid() = user_id);

create policy "users can insert their own reading progress"
  on reading_progress for insert
  with check (auth.uid() = user_id);

create policy "users can update their own reading progress"
  on reading_progress for update
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Notifications "Me prévenir à la sortie"
-- ---------------------------------------------------------------------------

alter table notify_subscriptions enable row level security;

-- N'importe qui (même non connecté) peut s'inscrire à une notification.
create policy "anyone can subscribe to a notification"
  on notify_subscriptions for insert
  with check (true);

-- Personne ne peut lire la liste des emails depuis le client — réservé au
-- service role.
