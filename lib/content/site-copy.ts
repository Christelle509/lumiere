// Micro-textes d'interface et textes de marque de Lumière.
//
// Ce fichier couvre tout ce qui N'EST PAS dans la base de données Supabase :
// identité de marque, texte d'accueil, page "À propos de Lumière", libellés
// de boutons, messages système, pied de page.
//
// Le catalogue (livres, auteure, genres, étiquettes, collections) vit dans
// Supabase — voir lib/supabase/ et docs/lumiere-content-guide.md. Ne duplique
// pas la bio de l'auteure ici : va la chercher dans la table `authors`.
//
// Source canonique de ces textes : le "Document de référence Lumière"
// (sections 1, 5 et 6).

export const brand = {
  name: "Lumière",
  headline: "Des livres qui te mettent à nu.",
  statement: "Des mots que tu aurais souhaité entendre plus tôt.",
  metaDescription: "Des mots que tu aurais souhaité entendre plus tôt.",
} as const;

export const home = {
  heroTitle: brand.headline,
  heroSubtitle: brand.statement,
  heroIntro:
    "Lumière est une maison littéraire indépendante qui rassemble les œuvres de Christelle Fabie Joseph — fiction, guérison intérieure, foi et réflexion sur la famille et l'identité. Un espace pour les lecteurs qui cherchent des récits qui les regardent en face autant qu'ils les accompagnent.",
  heroCtaPrimary: "Découvrir la bibliothèque",
  heroCtaSecondary: "En savoir plus",
  sections: {
    ourBooks: "Nos livres",
    comingSoon: "À venir",
    continueReading: "Continuer ma lecture",
  },
} as const;

export const aboutLumiere = {
  title: "À propos de Lumière",
  paragraphs: [
    "Lumière est né d'un besoin simple : donner un espace digne aux histoires et aux enseignements qui viennent d'Haïti et qui parlent à l'âme haïtienne, sans les diluer.",
    "Ici, la fiction n'a pas peur de nommer nos blessures collectives. Le développement personnel ne sépare jamais la guérison intérieure de la foi. Et chaque livre est écrit pour être vécu, pas seulement lu.",
    "Lumière est appelée à grandir : de nouveaux titres, de nouveaux volumes, de nouvelles voix viendront enrichir cette bibliothèque au fil du temps.",
  ],
} as const;

export const philosophy = {
  eyebrow: "Notre philosophie",
  title: "Des livres qui nous regardent en face",
  paragraphs: [
    "Il y a les livres qu'on lit, et il y a les livres qui nous lisent. Chez Lumière, nous croyons à la seconde catégorie — des récits et des réflexions qui nomment ce qu'on préfère souvent taire.",
    "Certaines vérités arrivent tard. Pas parce qu'on refusait de les entendre, mais parce que personne ne les avait encore dites avec autant de franchise. C'est ce retard que Lumière cherche à réduire.",
    "Nous ne promettons pas des réponses faciles. Nous promettons des mots honnêtes — parfois inconfortables, toujours libérateurs — sur l'amour, la foi, la famille et l'histoire qui nous a façonnés.",
  ],
} as const;

export const nav = {
  home: "Accueil",
  library: "Bibliothèque",
  explore: "Explorer",
  profile: "Profil",
  myBooks: "Mes livres",
  about: "À propos",
  login: "Se connecter",
  allGenres: "Tous les genres",
  allCollections: "Toutes les collections",
  search: "Rechercher un livre, un thème, une émotion...",
} as const;

export const bookPage = {
  buyButton: "Acheter ce livre",
  readNowButton: "Lire maintenant",
  readExcerptLink: "Lire un extrait",
  comingSoonStatus: "Bientôt disponible",
  notifyMeButton: "Me prévenir à la sortie",
} as const;

export const reader = {
  resumeReading: "Reprendre où vous étiez",
  // Utiliser avec un remplacement de gabarit, ex :
  // progress(3, 12, 25) -> "Chapitre 3 sur 12 · 25% terminé"
  progress: (chapter: number, total: number, percent: number) =>
    `Chapitre ${chapter} sur ${total} · ${percent}% terminé`,
  previousChapter: "Chapitre précédent",
  nextChapter: "Chapitre suivant",
  bookFinished: "Terminé ! Merci d'avoir lu ce livre.",
  tableOfContents: "Table des matières",
  backToBook: "Retour",
  settingsButton: "Aa",
  settingsLabel: "Réglages de lecture",
  chapterFallbackTitle: (chapterNumber: number) => `Chapitre ${chapterNumber}`,
  toc: {
    preview: "Extrait gratuit",
    locked: "Verrouillé",
  },
  locked: {
    eyebrow: "Verrouillé",
    title: "Continue la lecture",
    body: "Ce chapitre fait partie du livre complet.",
    cta: "Découvrir le livre",
  },
  settings: {
    textSize: {
      label: "Taille du texte",
      options: {
        petit: "Petit",
        normal: "Normal",
        grand: "Grand",
        "tres-grand": "Très grand",
      },
    },
    font: {
      label: "Police",
      options: {
        serif: "Serif",
        sans: "Sans-serif",
      },
    },
    leading: {
      label: "Interligne",
      options: {
        normal: "Normal",
        confortable: "Confortable",
        large: "Large",
      },
    },
    theme: {
      label: "Thème",
      options: {
        clair: "Clair",
        sepia: "Sépia",
        sombre: "Sombre",
      },
    },
  },
} as const;

export const account = {
  createAccount: "Créer mon compte Lumière",
  login: "Se connecter",
  myBooks: "Mes livres",
  myPurchases: "Mes achats",
  emptyLibrary: "Votre bibliothèque est vide pour l'instant. Découvrez nos livres.",
} as const;

export const auth = {
  login: {
    title: "Se connecter",
    subtitle: "Retrouve ta bibliothèque Lumière.",
    email: "Adresse e-mail",
    password: "Mot de passe",
    submit: "Se connecter",
    submitting: "Connexion...",
    forgotPassword: "Mot de passe oublié ?",
    noAccount: "Pas encore de compte ?",
    signupLink: "Créer un compte",
  },
  signup: {
    title: "Créer mon compte",
    subtitle: "Rejoins Lumière pour garder ta lecture où que tu sois.",
    displayName: "Nom (optionnel)",
    email: "Adresse e-mail",
    password: "Mot de passe",
    submit: "Créer mon compte",
    submitting: "Création...",
    hasAccount: "Déjà un compte ?",
    loginLink: "Se connecter",
    confirmEmail:
      "Vérifie ta boîte mail pour confirmer ton adresse, puis reviens te connecter.",
  },
  forgotPassword: {
    title: "Mot de passe oublié",
    subtitle: "Reçois un lien pour réinitialiser ton mot de passe.",
    email: "Adresse e-mail",
    submit: "Envoyer le lien",
    submitting: "Envoi...",
    success: "Si un compte existe avec cette adresse, un e-mail vient d'être envoyé.",
    backToLogin: "Retour à la connexion",
  },
  genericError: "Une erreur est survenue. Veuillez réessayer.",
} as const;

export const systemMessages = {
  // Utiliser avec un remplacement de gabarit, ex : purchaseSuccess("Ressuscite-moi !")
  purchaseSuccess: (bookTitle: string) =>
    `Merci ! ${bookTitle} est maintenant dans votre bibliothèque.`,
  paymentError: "Le paiement n'a pas abouti. Veuillez réessayer.",
  bookNotYetAvailable: "Ce livre n'est pas encore publié. Revenez bientôt !",
  loading: "Chargement de votre livre...",
} as const;

export const footer = {
  statement: brand.statement,
  links: {
    home: "Accueil",
    library: "Bibliothèque",
    about: "À propos",
    contact: "Contact",
  },
  // Utiliser avec l'année courante, ex : copyright(new Date().getFullYear())
  copyright: (year: number) =>
    `© ${year} Christelle Fabie Joseph. Tous droits réservés.`,
} as const;

export const comingSoon = {
  intro: {
    title: "À venir sur Lumière",
    body: "D'autres histoires, d'autres vérités arrivent. Le Volume II de Lakou et ses secrets, ainsi que de nouveaux titres sur la guérison, la foi et l'identité haïtienne, rejoindront bientôt cette bibliothèque.",
  },
  // Carte minimale à afficher quand un livre "à paraître" n'a pas encore de
  // couverture ou de résumé complet.
  placeholderCard: {
    title: "Titre à confirmer",
    releaseLabel: "Sortie prévue :",
    releaseFallback: "Bientôt",
    body: "Un nouveau livre de Christelle Fabie Joseph arrive sur Lumière.",
  },
} as const;
