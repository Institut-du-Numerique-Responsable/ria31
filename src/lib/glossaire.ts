/** Écritures rencontrées dans les critères, en plus du terme du glossaire. */
const VARIANTES: Record<string, string[]> = { 'IA Act': ['AI Act'], 'Open source': ['open-source', 'opensource'], 'Shadow IA': ['Shadow AI'], 'IA Ref': [], 'Green Claim': ['Green Claims'] };

/** Termes du glossaire présents dans un texte. Un sigle doit être en majuscules. */
export function termesPresents<T extends { text: string }>(texte: string, termes: T[]): T[] {
  return termes.filter(({ text }) =>
    [...text.split('/'), ...(VARIANTES[text] ?? [])].map((m) => m.trim()).some((mot) => {
      const sigle = /^[A-Z]+$/.test(mot);
      return new RegExp(`(?<![\\p{L}\\d])${mot}${sigle ? 's?' : ''}(?![\\p{L}\\d])`, sigle ? 'u' : 'iu').test(texte);
    }),
  );
}
