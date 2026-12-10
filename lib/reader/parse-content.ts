// Transforme le texte brut d'un chapitre en blocs ordonnés (paragraphe /
// image). Les blocs sont séparés par une ligne vide ; une ligne qui contient
// uniquement une syntaxe `![alt](url)` devient une image insérée à sa place
// naturelle dans le texte. Volontairement simple (pas de dépendance markdown)
// puisque le contenu est écrit à la main dans Supabase.

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "image"; url: string; alt: string };

const IMAGE_LINE = /^!\[([^\]]*)\]\((\S+)\)$/;

export function parseChapterContent(content: string): ContentBlock[] {
  return content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter((block) => block.length > 0)
    .map((block) => {
      const match = block.match(IMAGE_LINE);
      if (match) {
        return { type: "image", alt: match[1], url: match[2] } satisfies ContentBlock;
      }
      return { type: "paragraph", text: block } satisfies ContentBlock;
    });
}
