-- Lumière — données initiales
-- Contenu transcrit du "Document de référence" (identité de marque, taxonomie,
-- fiches livres, biographie). Voir docs/lumiere-content-guide.md pour le mode
-- d'emploi et pour savoir comment ajouter un futur livre.
--
-- Idempotent : peut être rejoué sans dupliquer (upsert sur les slugs uniques).

-- ---------------------------------------------------------------------------
-- Auteure
-- ---------------------------------------------------------------------------

insert into authors (slug, name, bio_short, bio_long)
values (
  'christelle-fabie-joseph',
  'Christelle Fabie Joseph',
  $t$Christelle Fabie Joseph est autrice, enseignante et étudiante en informatique originaire de Carrefour, Haïti. Publiée dès l'âge de 16 ans, elle écrit à la croisée de la fiction, de la foi et de la guérison intérieure.$t$,
  $t$Christelle Fabie Joseph est née à Carrefour, en Haïti, un lieu où les contrastes de la vie inspirent autant de défis que de rêves. Depuis son enfance, elle est fascinée par les histoires qui mêlent secrets, mystères et émotions profondes. Son premier livre a été publié à seulement 16 ans.

Professeure de sciences naturelles et d'anglais, elle guide ses élèves avec passion et bienveillance, les encourageant à explorer, comprendre et rêver. Fille d'un pasteur et d'une infirmière, elle incarne l'équilibre entre foi, science et créativité. Poétesse, étudiante en sciences informatiques, étudiante en haute couture et coach de vie chrétienne, elle aime explorer les liens invisibles entre les personnes, les trésors cachés du quotidien et la puissance des choix qui transforment les vies.

À travers ses livres — qu'il s'agisse de fiction, de guérison relationnelle ou de réflexion sur les schémas familiaux haïtiens — Christelle invite ses lecteurs à affronter leurs peurs, chercher la vérité, et découvrir le pouvoir de leurs choix.$t$
)
on conflict (slug) do update set
  name = excluded.name,
  bio_short = excluded.bio_short,
  bio_long = excluded.bio_long;

-- ---------------------------------------------------------------------------
-- Genres
-- ---------------------------------------------------------------------------

insert into genres (slug, name, sort_order) values
  ('fiction-haitienne', 'Fiction haïtienne', 1),
  ('developpement-spirituel', 'Développement spirituel', 2),
  ('psychologie-famille', 'Psychologie & famille', 3),
  ('poesie', 'Poésie', 4),
  ('jeunesse-adolescents', 'Jeunesse & adolescents', 5)
on conflict (slug) do update set name = excluded.name, sort_order = excluded.sort_order;

-- ---------------------------------------------------------------------------
-- Étiquettes
-- ---------------------------------------------------------------------------

insert into tags (slug, name) values
  ('guerison-interieure', 'Guérison intérieure'),
  ('relations-amour', 'Relations & amour'),
  ('foi-chretienne', 'Foi chrétienne'),
  ('haiti', 'Haïti'),
  ('histoire-memoire', 'Histoire & mémoire'),
  ('famille', 'Famille'),
  ('resilience', 'Résilience'),
  ('identite', 'Identité'),
  ('roman-dystopique', 'Roman dystopique'),
  ('developpement-personnel', 'Développement personnel')
on conflict (slug) do update set name = excluded.name;

-- ---------------------------------------------------------------------------
-- Collections
-- ---------------------------------------------------------------------------

insert into collections (slug, name, description) values
  ('lakou-et-ses-secrets', 'Lakou et ses secrets', $t$Saga en plusieurs volumes (Volume I publié, volumes suivants à venir).$t$),
  ('guides-du-coeur', 'Guides du cœur', $t$Collection qui regroupe « Cher Dieu, Je Veux Un Boo » avec de futurs titres sur la guérison relationnelle.$t$),
  ('racines', 'Racines', $t$Collection qui regroupe les essais sur la famille et l'identité haïtienne, dont le livre sur le narcissisme.$t$)
on conflict (slug) do update set name = excluded.name, description = excluded.description;

-- ---------------------------------------------------------------------------
-- Livre 1 — Cher Dieu, Je Veux Un Boo
-- ---------------------------------------------------------------------------

insert into books (
  slug, title, subtitle, author_id, genre_id, collection_id,
  status, summary_short, summary_full, opening_quote, content_note
)
select
  'cher-dieu-je-veux-un-boo',
  'Cher Dieu, Je Veux Un Boo',
  'Se débarrasser des fausses identités pour attirer le vrai amour',
  (select id from authors where slug = 'christelle-fabie-joseph'),
  (select id from genres where slug = 'developpement-spirituel'),
  (select id from collections where slug = 'guides-du-coeur'),
  'publie',
  $t$Et si le vrai obstacle à l'amour n'était pas l'absence du bon partenaire, mais une blessure encore ouverte ? Un livre honnête sur l'attente, l'attachement et l'amour selon Dieu.$t$,
  $t$Nous pensons tous à l'amour plus que nous ne voulons l'admettre — même dans les cercles les plus spirituels. Cher Dieu, Je Veux Un Boo ose nommer ce désir sans honte, puis pose la question qui dérange : et si ce que nous appelons amour n'était parfois qu'une tentative de réparer une blessure ancienne ?

À travers une exploration à la fois psychologique et biblique, Christelle Fabie Joseph décortique les schémas d'attachement hérités de l'enfance, démonte le mythe culturel de l'amour comme intensité et souffrance, et revient à la source : Dieu Lui-même comme définition parfaite de l'amour. Le livre traverse le modèle originel d'Adam et Ève, interroge les « confirmations » spirituelles trop rapides, et propose un chemin concret de guérison avant la rencontre.

Le livre se termine par un parcours pratique de 7 jours pour réaligner son cœur — un outil à vivre, pas seulement à lire.$t$,
  $t$« Avant l'amour, il y a la guérison. »$t$,
  $t$Thèmes de blessures affectives, dépendance relationnelle et attachement — traités avec délicatesse, dans une perspective chrétienne.$t$
on conflict (slug) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  genre_id = excluded.genre_id,
  collection_id = excluded.collection_id,
  status = excluded.status,
  summary_short = excluded.summary_short,
  summary_full = excluded.summary_full,
  opening_quote = excluded.opening_quote,
  content_note = excluded.content_note;

insert into book_tags (book_id, tag_id)
select
  (select id from books where slug = 'cher-dieu-je-veux-un-boo'),
  t.id
from tags t
where t.slug in ('relations-amour', 'foi-chretienne', 'guerison-interieure', 'developpement-personnel')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- Livre 2 — Lakou et ses secrets — Volume I : Ressuscite-moi !
-- ---------------------------------------------------------------------------

insert into books (
  slug, title, subtitle, author_id, genre_id, collection_id, volume_number,
  status, summary_short, summary_full, opening_quote, content_note
)
select
  'lakou-et-ses-secrets-volume-1-ressuscite-moi',
  'Lakou et ses secrets — Volume I : Ressuscite-moi !',
  null,
  (select id from authors where slug = 'christelle-fabie-joseph'),
  (select id from genres where slug = 'fiction-haitienne'),
  (select id from collections where slug = 'lakou-et-ses-secrets'),
  1,
  'publie',
  $t$Dans une Haïti reconstruite après la guerre et divisée en deux mondes, une fillette devenue orpheline découvre qu'un vieil homme que tous croient fou détient les clés de son destin.$t$,
  $t$Après la guerre, Haïti s'est reconstruite en se divisant en deux mondes : le Lakou, communautaire et protégé, et le Dehors, libre mais impitoyable, gouverné par la peur sous la poigne de Dayi. Sarah, huit ans, perd sa mère faute de soins, puis se retrouve livrée à elle-même dans un bidonville du Dehors — jusqu'à sa rencontre avec Henry, un vieillard infirme que tout le monde traite de fou, mais dont les paroles cachent bien plus qu'un délire.

Ressuscite-moi ! est le premier volume de la saga Lakou et ses secrets, un roman qui mêle mystère, résistance et rédemption dans un Haïti réinventé. Entre secrets de famille, disparitions inexpliquées et quête de vérité, Sarah devra choisir entre la sécurité du silence et le courage de se lever. Un roman porté par un témoignage de foi discret mais présent, qui explore le courage, l'amour et la puissance des choix qui transforment une vie.

La série continue — restez à l'écoute pour le Volume II.$t$,
  $t$« Je t'aime. » Une phrase que les parents haïtiens ne prononcent presque jamais.$t$,
  $t$Contient des scènes de deuil, de pauvreté extrême et de violence liée à un contexte de guerre civile — traitées avec justesse narrative, adapté à un lectorat adulte et jeune adulte.$t$
on conflict (slug) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  genre_id = excluded.genre_id,
  collection_id = excluded.collection_id,
  volume_number = excluded.volume_number,
  status = excluded.status,
  summary_short = excluded.summary_short,
  summary_full = excluded.summary_full,
  opening_quote = excluded.opening_quote,
  content_note = excluded.content_note;

insert into book_tags (book_id, tag_id)
select
  (select id from books where slug = 'lakou-et-ses-secrets-volume-1-ressuscite-moi'),
  t.id
from tags t
where t.slug in ('roman-dystopique', 'haiti', 'resilience', 'identite', 'famille')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- Livre 4 — Toxicité dans les familles haïtiennes (à paraître)
-- (titre de travail précédent : « Le narcissisme chez les parents haïtiens »)
-- ---------------------------------------------------------------------------

insert into books (
  slug, title, subtitle, author_id, genre_id, collection_id,
  status, summary_short, summary_full, opening_quote, content_note
)
select
  'toxicite-dans-les-familles-haitiennes',
  'Toxicité dans les familles haïtiennes',
  'Conséquence du colonialisme sur la culture narcissique parentale haïtienne, comprendre la blessure, briser le cycle',
  (select id from authors where slug = 'christelle-fabie-joseph'),
  (select id from genres where slug = 'psychologie-famille'),
  (select id from collections where slug = 'racines'),
  'a_paraitre',
  $t$Pourquoi tant de familles haïtiennes reproduisent-elles les mêmes blessures ? Une plongée courageuse dans l'histoire pour comprendre — et enfin briser — des schémas hérités de l'esclavage et de la colonisation.$t$,
  $t$Ce livre pose une question rarement posée avec autant de franchise : et si les comportements narcissiques que l'on retrouve dans tant de familles haïtiennes n'étaient pas de simples défauts individuels, mais l'héritage direct d'un traumatisme historique ?

À travers une analyse qui remonte à l'esclavage, à la dévalorisation psychologique imposée par la colonisation française, et à l'isolement économique qui a suivi l'indépendance de 1804, Christelle Fabie Joseph retrace comment des stratégies de survie autrefois nécessaires — contrôle, silence, dureté affective — sont devenues des schémas familiaux toxiques dans le monde d'aujourd'hui.

Écrit dans un style direct et personnel qui invite le lecteur à se reconnaître, ce livre est autant un outil de guérison qu'un acte de mémoire collective.

[Résumé provisoire — à republier avec la version définitive une fois le manuscrit finalisé.]$t$,
  $t$Tu as grandi en pensant que ta valeur dépendait entièrement de ta capacité à faire briller l'image familiale devant les autres ?$t$,
  $t$Aborde des sujets sensibles — abus émotionnel, gaslighting, traumatisme intergénérationnel. Fiche à republier avec un résumé définitif une fois le manuscrit finalisé.$t$
on conflict (slug) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  genre_id = excluded.genre_id,
  collection_id = excluded.collection_id,
  status = excluded.status,
  summary_short = excluded.summary_short,
  summary_full = excluded.summary_full,
  opening_quote = excluded.opening_quote,
  content_note = excluded.content_note;

insert into book_tags (book_id, tag_id)
select
  (select id from books where slug = 'toxicite-dans-les-familles-haitiennes'),
  t.id
from tags t
where t.slug in ('famille', 'histoire-memoire', 'guerison-interieure', 'haiti', 'identite')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- Livre 4 — Tu es plus
-- ---------------------------------------------------------------------------
-- Titre, sous-titre et citation d'ouverture confirmés à partir du manuscrit
-- réel (page de titre) — remplacent les valeurs précédemment devinées depuis
-- la seule couverture.

insert into books (
  slug, title, subtitle, author_id, genre_id, collection_id,
  status, summary_short, summary_full, opening_quote, content_note
)
select
  'tu-es-plus',
  'Tu es plus',
  'Le dangereux secret sur qui tu es',
  (select id from authors where slug = 'christelle-fabie-joseph'),
  (select id from genres where slug = 'developpement-spirituel'),
  null,
  'publie',
  $t$Et si ta plus grande erreur n'était pas d'avoir échoué, mais d'avoir cru que ta valeur se mesurait à ce que le monde applaudit ? Un livre pour redécouvrir, à travers le regard de Dieu, qui tu es vraiment.$t$,
  $t$Un être humain n'est jamais un résumé. Dans Tu es plus, Christelle Fabie Joseph part de ce constat pour interroger la manière dont on mesure la valeur d'une vie — diplômes, réussite visible, image renvoyée aux autres — et propose un autre chemin : celui d'une identité reçue de Dieu plutôt que fabriquée pour le regard extérieur.

Le livre avance en cinq temps. Il commence par l'origine — ce que signifie avoir été « fait.e » à dessein — avant de proposer un véritable « manuel d'utilisation » de soi, entre étiquettes à déposer et regard de Dieu à retrouver. Il se penche ensuite sur la reconnexion avec soi-même et le choix des voix qui nous entourent, puis sur les blessures d'enfance, le rejet et les chaînes qu'ils laissent, avant de se refermer sur l'amour, les limites et le soin de soi comme actes sacrés.

Chaque chapitre entrelace confession personnelle, réflexion biblique et questions concrètes, jusqu'à un dernier parcours de dix questions pour mettre les pages en pratique — un livre à vivre autant qu'à lire.$t$,
  $t$Le livre que j'aurais souhaité lire avant même de venir au monde.$t$,
  $t$Aborde des thèmes de foi chrétienne, quête d'identité, blessures d'enfance et guérison intérieure — traités dans une perspective chrétienne, adapté à un lectorat adolescent et adulte.$t$
on conflict (slug) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  genre_id = excluded.genre_id,
  status = excluded.status,
  summary_short = excluded.summary_short,
  summary_full = excluded.summary_full,
  opening_quote = excluded.opening_quote,
  content_note = excluded.content_note;

insert into book_tags (book_id, tag_id)
select
  (select id from books where slug = 'tu-es-plus'),
  t.id
from tags t
where t.slug in ('identite', 'foi-chretienne', 'developpement-personnel')
on conflict do nothing;
