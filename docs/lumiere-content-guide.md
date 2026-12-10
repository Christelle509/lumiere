# Lumière — guide contenu & base de données

Ce document explique comment le "Document de référence Lumière" (identité de
marque, taxonomie du catalogue, fiches livres, bio, micro-textes) a été
traduit en base de données Supabase + code, et ce qu'il reste à construire.
Lis-le avant de toucher au catalogue ou à l'auth.

## 1. Ce qui existe déjà dans ce repo

```
supabase/migrations/0001_init_schema.sql   -> tables + enums
supabase/migrations/0002_rls_policies.sql  -> row-level security
supabase/seed.sql                          -> auteure, genres, tags, collections, 3 livres réels
lib/supabase/client.ts                     -> client Supabase (Client Components)
lib/supabase/server.ts                     -> client Supabase (Server Components / Route Handlers) + client admin
lib/supabase/middleware.ts + middleware.ts -> rafraîchissement de session
lib/supabase/database.types.ts             -> types TypeScript du schéma
lib/content/site-copy.ts                   -> micro-textes UI (hors catalogue)
.env.local.example                         -> variables d'environnement à copier en .env.local
```

Rien n'a encore été appliqué sur le projet Supabase distant — les fichiers
`.sql` sont prêts mais pas exécutés. Rien dans `app/` n'a été branché sur
Supabase pour l'instant : `app/page.tsx` contient toujours le contenu
placeholder (anglais, "Book Cover", etc.) généré par `create-next-app`.

## 2. Installer les dépendances

```bash
npm install @supabase/supabase-js @supabase/ssr
```

## 3. Configurer les variables d'environnement

Copie `.env.local.example` en `.env.local` et remplis les 3 valeurs depuis
**Supabase → Project Settings → API** (URL, `anon` public key, `service_role`
key). `.env.local` est déjà ignoré par git (vérifie `.gitignore`).

## 4. Appliquer le schéma et les données

Deux façons de faire, au choix :

**Option A — SQL Editor (le plus simple, sans rien installer) :**
1. Va dans Supabase → SQL Editor.
2. Colle et exécute `supabase/migrations/0001_init_schema.sql`.
3. Colle et exécute `supabase/migrations/0002_rls_policies.sql`.
4. Colle et exécute `supabase/seed.sql`.

**Option B — Supabase CLI (si tu veux versionner les migrations proprement) :**
```bash
npx supabase login
npx supabase link --project-ref <ton-project-ref>
npx supabase db push        # applique les migrations
psql "<connection-string>" -f supabase/seed.sql   # ou coller seed.sql dans le SQL Editor
```

Après ça, tu dois avoir dans Supabase : 1 auteure, 5 genres, 10 étiquettes,
3 collections, et 3 livres (2 `publie`, 1 `a_paraitre`).

## 5. Où vit chaque type de contenu

| Contenu | Emplacement | Pourquoi |
|---|---|---|
| Livres, résumés, extraits, statut, genre, étiquettes, collections | Supabase (`books`, `genres`, `tags`, `collections`, `book_tags`) | Grandit avec chaque nouveau livre, doit pouvoir être modifié sans redéploiement |
| Bio de l'auteure | Supabase (`authors.bio_short` / `bio_long`) | Idem — un jour, potentiellement plusieurs auteurs |
| Chapitres / texte des livres | Supabase (`chapters`) | Contenu du lecteur, protégé par RLS (lisible seulement par un acheteur) |
| Nom de marque, hero, page "À propos de Lumière", libellés de boutons, messages système, pied de page | `lib/content/site-copy.ts` (code) | Ne change presque jamais, pas besoin d'aller-retour base de données pour un libellé de bouton |

Le fichier `lib/content/site-copy.ts` est la traduction directe des sections 1,
5 et 6 du document de référence. Si Christelle change un micro-texte, c'est
le seul fichier à modifier.

## 6. Comment ajouter un futur livre

1. Dans Supabase, insère une ligne dans `books` (voir le gabarit section 3 du
   document de référence pour les champs à remplir : titre, sous-titre,
   genre, résumé court, résumé complet, citation d'ouverture, statut).
2. Lie les étiquettes via `book_tags` (plusieurs lignes, une par étiquette).
3. Si le livre appartient à une série/collection existante, renseigne
   `collection_id` ; sinon laisse `null`.
4. Statut `brouillon` tant que ce n'est pas prêt à être vu, `a_paraitre`
   pour apparaître dans la section "À venir" avec "Bientôt disponible",
   `publie` une fois en vente.
5. Aucune migration ni déploiement de code n'est nécessaire pour ça — c'est
   tout l'intérêt du schéma : ajouter un livre = ajouter des lignes, pas du
   code.

## 7. Prochaines étapes suggérées pour la suite du développement

Rien de ce qui suit n'est fait — c'est la feuille de route pour continuer
l'app :

1. **Requêtes catalogue** — créer `lib/queries/books.ts` avec des fonctions
   comme `getPublishedBooks()`, `getBookBySlug(slug)`,
   `getUpcomingBooks()`, en s'appuyant sur `lib/supabase/server.ts` et les
   types de `lib/supabase/database.types.ts`.
2. **Page Bibliothèque** (`app/bibliotheque/page.tsx`) — remplace la grille
   statique de `app/page.tsx` par les vrais livres, filtrable par genre /
   collection (voir `nav.allGenres` / `nav.allCollections` dans
   `site-copy.ts`).
3. **Page fiche livre** (`app/livres/[slug]/page.tsx`) — une version
   statique existe déjà, alimentée par `lib/content/books.ts` (pas encore
   Supabase). À refaire avec `getBookBySlug()` une fois le catalogue en
   base.
4. **"Me prévenir à la sortie"** — Route Handler qui insère dans
   `notify_subscriptions` (policy déjà en place, ouverte à tous en insert).
5. **Auth** — page connexion/inscription avec `lib/supabase/client.ts`
   (`supabase.auth.signUp` / `signInWithPassword`). Le trigger
   `handle_new_user` crée déjà automatiquement une ligne `profiles`.
6. **Paiement + achats** — brancher un fournisseur de paiement (ex. Stripe),
   puis dans le webhook de confirmation utiliser `createAdminClient()` pour
   insérer/mettre à jour `purchases` avec `status = 'paid'` (c'est ce qui
   déverrouille l'accès aux `chapters` via RLS).
7. ~~**Lecteur**~~ — fait, voir section 9 (`app/reader/`).
8. **"Mes livres" / "Mes achats"** (`app/compte/`) — liste `purchases` et
   `reading_progress` de l'utilisateur connecté.

## 8. Points d'attention

- `books.price_cents` est `null` pour les 3 livres seedés — le prix n'était
  pas dans le document de référence. À renseigner avant de brancher le
  paiement.
- Le résumé du livre sur le narcissisme est marqué comme provisoire dans le
  document de référence — mets à jour `summary_full` dans Supabase une fois
  le manuscrit finalisé (pas besoin de reseed, une simple `update`).
- RLS bloque toute écriture côté client sur le catalogue par défaut : les
  ajouts/modifications de livres passent par le SQL Editor, un script admin,
  ou un futur back-office utilisant `createAdminClient()`.
- Le livre « Le narcissisme chez les parents haïtiens » a été renommé
  « Toxicité dans les familles haïtiennes » (titre final, avec sous-titre).
  Le slug a changé en conséquence : `toxicite-dans-les-familles-haitiennes`.
  L'ancien titre ne doit plus apparaître nulle part dans l'app.
- **« Tu es plus »** — 4e livre, maintenant en base (`supabase/seed.sql` +
  `lib/content/books.ts`). Titre, sous-titre, citation d'ouverture, genre,
  étiquettes, statut (`publie`) et résumés viennent du manuscrit réel
  (`TuEsPlusBasePaperBack_reborn.pdf`) — le sous-titre affiché avant
  (« La dangereuse vérité sur qui tu es ») était une lecture approximative
  de la couverture ; le manuscrit donne « Le dangereux secret sur qui tu
  es », qui fait foi.

## 9. Le lecteur (`app/reader/`)

Lecteur en ligne complet, branché sur `chapters` — voir
`components/reader/`, `lib/queries/chapters.ts`, `lib/reader/`. Routes :

- `/reader/[bookSlug]/[chapterNumber]` — un chapitre (contenu, réglages de
  lecture, navigation, table des matières).
- `/reader/[bookSlug]` — redirige vers le dernier chapitre lu (Supabase si
  connecté, `localStorage` sinon), ou le premier chapitre à défaut.

**Chapitres actuellement en base** (voir `chapters` dans Supabase) : les
trois livres `publie` ont maintenant leur texte intégral — « Cher Dieu, Je
Veux Un Boo » (8 chapitres : Propos de l'auteure, Introduction, puis 5
chapitres et le parcours « 7 jours pour réaligner son cœur »), « Lakou et
ses secrets — Ressuscite-moi ! » (12 chapitres) et « Tu es plus » (8
chapitres : Introduction, Remerciements, Préface, Chapitres 1 à V). Dans les
trois cas, seul le premier chapitre est marqué `is_preview = true`
(« Extrait gratuit ») ; le reste est verrouillé tant qu'aucun système
d'achat n'existe (voir section 7, point 6). « Toxicité dans les familles
haïtiennes » (`a_paraitre`) n'a pas encore de chapitres.

### Comment ajouter un chapitre

1. Insère une ligne dans `chapters` : `book_id`, `chapter_number`
   (entier séquentiel, 1-indexé), `title`, `content`, `is_preview`.
2. `content` est du texte brut : les paragraphes sont séparés par une ligne
   vide. Pour insérer une image à un endroit précis, mets sa propre ligne au
   format `![texte alternatif](url-de-l-image)` — elle s'affichera comme une
   image responsive à cette place exacte (voir
   `lib/reader/parse-content.ts`).
3. Héberge les images de chapitre dans le bucket Supabase Storage
   `chapter-images` (créé par `0003_reader_extensions.sql`, lecture publique)
   plutôt qu'ailleurs.
4. `is_preview = true` rend le chapitre lisible sans achat (« Extrait
   gratuit ») ; sinon il est verrouillé tant que `purchases` ne contient pas
   d'achat payé pour ce livre et cet utilisateur (RLS, voir
   `0002_rls_policies.sql` + `0003_reader_extensions.sql`).
5. Aucune migration ni déploiement de code n'est nécessaire — comme pour les
   livres, ajouter un chapitre = ajouter une ligne.
