// Bio de l'auteure.
//
// Copie locale temporaire de la ligne `authors` de supabase/seed.sql, le
// temps que la fiche auteure soit branchée sur Supabase (voir
// docs/lumiere-content-guide.md). Ne pas modifier ce texte sans mettre à
// jour aussi supabase/seed.sql — c'est la même bio, à deux endroits pour
// l'instant.

export const author = {
  name: "Christelle Fabie Joseph",
  photo: "/images/author/christelle-fabie-joseph.jpg",
  bioShort:
    "Christelle Fabie Joseph est autrice, enseignante et étudiante en informatique originaire de Carrefour, Haïti. Publiée dès l'âge de 16 ans, elle écrit à la croisée de la fiction, de la foi et de la guérison intérieure.",
  bioLong: [
    "Christelle Fabie Joseph est née à Carrefour, en Haïti, un lieu où les contrastes de la vie inspirent autant de défis que de rêves. Depuis son enfance, elle est fascinée par les histoires qui mêlent secrets, mystères et émotions profondes. Son premier livre a été publié à seulement 16 ans.",
    "Professeure de sciences naturelles et d'anglais, elle guide ses élèves avec passion et bienveillance, les encourageant à explorer, comprendre et rêver. Fille d'un pasteur et d'une infirmière, elle incarne l'équilibre entre foi, science et créativité. Poétesse, étudiante en sciences informatiques, étudiante en haute couture et coach de vie chrétienne, elle aime explorer les liens invisibles entre les personnes, les trésors cachés du quotidien et la puissance des choix qui transforment les vies.",
    "À travers ses livres — qu'il s'agisse de fiction, de guérison relationnelle ou de réflexion sur les schémas familiaux haïtiens — Christelle invite ses lecteurs à affronter leurs peurs, chercher la vérité, et découvrir le pouvoir de leurs choix.",
  ],
} as const;
