import { GLOSSARY_TERMS, GLOSSARY_MAP } from '../data/glossaryData';

const sortedTerms = [...GLOSSARY_TERMS]
  .map((g) => g.term)
  .sort((a, b) => b.length - a.length)
  .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

const TERM_REGEX = new RegExp(`\\b(${sortedTerms.join('|')})\\b`, 'g');

export default function GlossaryText({ text, onOpenTerm }) {
  if (!text) return null;

  const parts = [];
  let lastIndex = 0;
  let match;

  TERM_REGEX.lastIndex = 0;
  while ((match = TERM_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const matchedWord = match[0];
    const entry = GLOSSARY_MAP.get(matchedWord.toLowerCase());
    if (entry) {
      parts.push(
        <button
          key={`${match.index}-${matchedWord}`}
          type="button"
          className="glossary-inline-trigger"
          onClick={() => onOpenTerm(entry)}
          title={`¿Qué es ${entry.term}? Clic para ver explicación sencilla`}
        >
          {matchedWord}
        </button>
      );
    } else {
      parts.push(matchedWord);
    }
    lastIndex = TERM_REGEX.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}
