// Fiches livres Lumière.
//
// Copie locale temporaire des lignes `books` / `book_tags` de
// supabase/seed.sql, le temps que le catalogue soit branché sur Supabase
// (voir docs/lumiere-content-guide.md, section 7 "Requêtes catalogue").
// Quand `lib/queries/books.ts` existera, ce fichier pourra être retiré et
// remplacé par des appels à la base — la forme du type `Book` reste la même.
//
// Les champs autres que slug/coverSlug/title sont optionnels : certains
// livres (ex. « Tu es plus ») n'ont pour l'instant qu'un titre, un sous-titre
// et une couverture confirmés par la propriétaire du projet. Ne jamais
// inventer une catégorie, un résumé ou un statut manquant — les composants
// doivent savoir afficher une fiche incomplète proprement plutôt que de
// fabriquer du contenu.

export type BookStatus = "publie" | "a_paraitre";

export type Book = {
  slug: string;
  // Nom du dossier attendu sous /public/books/<coverSlug>/cover.webp.
  // Différent de `slug` quand celui-ci porte des détails (ex. le numéro de
  // volume) que le dossier de couverture n'a pas besoin de porter.
  coverSlug: string;
  title: string;
  subtitle?: string;
  category?: string;
  tags?: string[];
  collection?: string;
  status?: BookStatus;
  openingQuote?: string;
  description?: string;
};

export const books: Book[] = [
  {
    slug: "tu-es-plus",
    coverSlug: "tu-es-plus",
    title: "Tu es plus",
    // Titre, sous-titre et citation confirmés à partir du manuscrit réel
    // (page de titre) — remplacent les valeurs précédemment devinées depuis
    // la seule couverture. Voir supabase/seed.sql pour la fiche complète.
    subtitle: "Le dangereux secret sur qui tu es",
    category: "Développement spirituel",
    tags: ["Identité", "Foi chrétienne", "Développement personnel"],
    status: "publie",
    openingQuote: "Le livre que j'aurais souhaité lire avant même de venir au monde.",
    description:
      "Et si ta plus grande erreur n'était pas d'avoir échoué, mais d'avoir cru que ta valeur se mesurait à ce que le monde applaudit ? Un livre pour redécouvrir, à travers le regard de Dieu, qui tu es vraiment.",
  },
  {
    slug: "cher-dieu-je-veux-un-boo",
    coverSlug: "cher-dieu-je-veux-un-boo",
    title: "Cher Dieu, Je Veux Un Boo",
    subtitle: "Se débarrasser des fausses identités pour attirer le vrai amour",
    category: "Développement spirituel",
    tags: [
      "Relations & amour",
      "Foi chrétienne",
      "Guérison intérieure",
      "Développement personnel",
    ],
    collection: "Guides du cœur",
    status: "publie",
    openingQuote: "Avant l'amour, il y a la guérison.",
    description:
      "Et si le vrai obstacle à l'amour n'était pas l'absence du bon partenaire, mais une blessure encore ouverte ? Un livre honnête sur l'attente, l'attachement et l'amour selon Dieu.",
  },
  {
    slug: "lakou-et-ses-secrets-volume-1-ressuscite-moi",
    coverSlug: "lakou-et-ses-secrets",
    title: "Lakou et ses secrets — Volume I : Ressuscite-moi !",
    category: "Fiction haïtienne",
    tags: ["Roman dystopique", "Haïti", "Résilience", "Identité", "Famille"],
    collection: "Lakou et ses secrets",
    status: "publie",
    openingQuote:
      "Je t'aime. Une phrase que les parents haïtiens ne prononcent presque jamais.",
    description:
      "Dans une Haïti reconstruite après la guerre et divisée en deux mondes, une fillette devenue orpheline découvre qu'un vieil homme que tous croient fou détient les clés de son destin.",
  },
  {
    slug: "toxicite-dans-les-familles-haitiennes",
    coverSlug: "toxicite-dans-les-familles-haitiennes",
    // Titre final. « Le narcissisme chez les parents haïtiens » était un
    // titre de travail antérieur — ne doit plus apparaître dans l'app.
    title: "Toxicité dans les familles haïtiennes",
    subtitle:
      "Conséquence du colonialisme sur la culture narcissique parentale haïtienne, comprendre la blessure, briser le cycle",
    category: "Psychologie & famille",
    tags: ["Famille", "Histoire & mémoire", "Guérison intérieure", "Haïti", "Identité"],
    collection: "Racines",
    status: "a_paraitre",
    openingQuote:
      "Tu as grandi en pensant que ta valeur dépendait entièrement de ta capacité à faire briller l'image familiale devant les autres ?",
    description:
      "Pourquoi tant de familles haïtiennes reproduisent-elles les mêmes blessures ? Une plongée courageuse dans l'histoire pour comprendre — et enfin briser — des schémas hérités de l'esclavage et de la colonisation.",
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}
