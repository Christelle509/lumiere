-- Lumière — schéma initial
-- Bibliothèque numérique de Christelle Fabie Joseph
-- Généré à partir du "Document de référence" (identité, taxonomie du catalogue, fiches livres)

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

create type book_status as enum ('publie', 'a_paraitre', 'brouillon');

create type purchase_status as enum ('pending', 'paid', 'failed', 'refunded');

-- ---------------------------------------------------------------------------
-- Auteurs
-- ---------------------------------------------------------------------------
-- Un seul auteur aujourd'hui (Christelle Fabie Joseph) mais la table reste
-- générique pour accueillir d'éventuelles voix invitées plus tard.

create table if not exists authors (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  bio_short text not null,
  bio_long text not null,
  photo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table authors is 'Auteurs de la plateforme Lumière. Texte canonique = bio_long (voir section 4 du document de référence).';

-- ---------------------------------------------------------------------------
-- Genres (catégorie unique par livre)
-- ---------------------------------------------------------------------------

create table if not exists genres (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  sort_order int not null default 0
);

comment on table genres is 'Genres principaux — un seul genre par livre. Voir section 2 du document de référence.';

-- ---------------------------------------------------------------------------
-- Étiquettes (plusieurs possibles par livre)
-- ---------------------------------------------------------------------------

create table if not exists tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null
);

comment on table tags is 'Étiquettes transversales — plusieurs possibles par livre.';

-- ---------------------------------------------------------------------------
-- Collections (regroupements type "série")
-- ---------------------------------------------------------------------------

create table if not exists collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text
);

comment on table collections is 'Regroupements type "série" (ex. Lakou et ses secrets). 0 ou 1 collection par livre.';

-- ---------------------------------------------------------------------------
-- Livres
-- ---------------------------------------------------------------------------

create table if not exists books (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text,
  author_id uuid not null references authors(id) on delete restrict,
  genre_id uuid not null references genres(id) on delete restrict,
  collection_id uuid references collections(id) on delete set null,
  volume_number int,
  status book_status not null default 'brouillon',

  summary_short text not null,
  summary_full text not null,
  opening_quote text,
  content_note text,

  cover_url text,
  price_cents int,
  currency text not null default 'USD',

  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table books is 'Fiches livres. Structure = Titre / Sous-titre / Genre / Étiquettes / Résumés / Extrait / Statut (section 3 du document de référence).';
comment on column books.status is 'publie = visible et achetable ; a_paraitre = visible avec "Bientôt disponible" ; brouillon = invisible au public.';

create index if not exists books_genre_idx on books (genre_id);
create index if not exists books_collection_idx on books (collection_id);
create index if not exists books_status_idx on books (status);

-- ---------------------------------------------------------------------------
-- Livres <-> Étiquettes (plusieurs-à-plusieurs)
-- ---------------------------------------------------------------------------

create table if not exists book_tags (
  book_id uuid not null references books(id) on delete cascade,
  tag_id uuid not null references tags(id) on delete cascade,
  primary key (book_id, tag_id)
);

-- ---------------------------------------------------------------------------
-- Chapitres (pour le lecteur intégré)
-- ---------------------------------------------------------------------------

create table if not exists chapters (
  id uuid primary key default gen_random_uuid(),
  book_id uuid not null references books(id) on delete cascade,
  chapter_number int not null,
  title text,
  content text,
  created_at timestamptz not null default now(),
  unique (book_id, chapter_number)
);

comment on table chapters is 'Contenu du lecteur. "content" peut être du markdown/texte brut, ou remplacé par content_url si le texte est servi en dehors de la base.';

-- ---------------------------------------------------------------------------
-- Profils utilisateurs (extension de auth.users)
-- ---------------------------------------------------------------------------

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

-- Crée automatiquement un profil à l'inscription
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', null));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Achats ("Mes achats" / bibliothèque personnelle)
-- ---------------------------------------------------------------------------

create table if not exists purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  book_id uuid not null references books(id) on delete restrict,
  status purchase_status not null default 'pending',
  amount_cents int not null,
  currency text not null default 'USD',
  payment_reference text,
  purchased_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, book_id)
);

create index if not exists purchases_user_idx on purchases (user_id);

-- ---------------------------------------------------------------------------
-- Progression de lecture
-- ---------------------------------------------------------------------------

create table if not exists reading_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  book_id uuid not null references books(id) on delete cascade,
  current_chapter int not null default 1,
  total_chapters int not null default 1,
  percent numeric(5,2) not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, book_id)
);

-- ---------------------------------------------------------------------------
-- Notifications "Me prévenir à la sortie" (livres à paraître)
-- ---------------------------------------------------------------------------

create table if not exists notify_subscriptions (
  id uuid primary key default gen_random_uuid(),
  book_id uuid not null references books(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now(),
  unique (book_id, email)
);

-- ---------------------------------------------------------------------------
-- updated_at automatique
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_updated_at on books;
create trigger set_updated_at before update on books
  for each row execute procedure public.set_updated_at();

drop trigger if exists set_updated_at on authors;
create trigger set_updated_at before update on authors
  for each row execute procedure public.set_updated_at();
