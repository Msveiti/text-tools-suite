// src/utils/textLogic.ts

export const STOP_WORDS = new Set(['the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i', 'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at', 'is', 'was', 'are']);

const WORD_CHAR = /[\p{L}\p{N}]/u;
const EDGE_PUNCT = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;

// Abbreviations whose trailing period does not end a sentence.
const ABBREVIATIONS = new Set([
  'mr', 'mrs', 'ms', 'dr', 'prof', 'sr', 'jr', 'st', 'mt', 'vs', 'etc', 'e.g', 'i.e', 'cf', 'al',
  'approx', 'dept', 'est', 'fig', 'inc', 'ltd', 'co', 'corp', 'no', 'vol', 'pp', 'ed', 'jan', 'feb',
  'mar', 'apr', 'jun', 'jul', 'aug', 'sep', 'sept', 'oct', 'nov', 'dec', 'u.s', 'u.k', 'a.m', 'p.m',
]);

/**
 * Split text into words the way a person (or Google Docs) would count them:
 * whitespace-separated tokens that contain at least one letter or digit.
 * Standalone dashes, bullets and emoji are not words.
 */
export const getWords = (text: string): string[] =>
  text.split(/\s+/).filter((token) => WORD_CHAR.test(token));

/** Lower-case a word and strip surrounding punctuation and possessive 's. */
export const normalizeWord = (word: string): string =>
  word
    .toLowerCase()
    .replace(EDGE_PUNCT, '')
    .replace(/['’]s$/u, '');

export const getUniqueWords = (text: string): Set<string> =>
  new Set(getWords(text).map(normalizeWord).filter(Boolean));

/** Count user-perceived characters (an emoji or accented letter counts once). */
export const countCharacters = (text: string): number => {
  const Seg = (Intl as unknown as { Segmenter?: new (l?: string, o?: { granularity: string }) => { segment: (t: string) => Iterable<unknown> } }).Segmenter;
  if (Seg) {
    let n = 0;
    for (const _ of new Seg(undefined, { granularity: 'grapheme' }).segment(text)) { void _; n++; }
    return n;
  }
  return Array.from(text).length;
};

export const countSentences = (text: string): number => {
  const tokens = text.trim().split(/\s+/).filter(Boolean);
  let count = 0;
  let inSentence = false;

  tokens.forEach((token, i) => {
    if (WORD_CHAR.test(token)) inSentence = true;
    // Ignore closing quotes/brackets after the terminal punctuation.
    const core = token.replace(/["'”’)\]]+$/u, '');
    if (!/[.!?…]$/u.test(core) || !inSentence) return;

    const isLast = i === tokens.length - 1;
    if (/[!?…]$/u.test(core) || /\.\.\.$/.test(core)) {
      count++;
      inSentence = false;
      return;
    }
    // Trailing period: skip abbreviations and initials unless it's the end.
    const bare = core.toLowerCase().replace(/^[^\p{L}\p{N}]+/u, '').replace(/\.$/, '');
    const isAbbreviation = ABBREVIATIONS.has(bare) || /^\p{L}$/u.test(bare);
    const next = tokens[i + 1];
    const nextStartsLower = next ? /^[^\p{L}\p{N}]*\p{Ll}/u.test(next) : false;
    if (isLast || (!isAbbreviation && !nextStartsLower)) {
      count++;
      inSentence = false;
    }
  });

  if (inSentence) count++;
  return count;
};

export const getStats = (text: string) => {
  const trimmed = text.trim();
  const wordCount = getWords(trimmed).length;

  // Paragraphs: blocks of non-empty lines separated by blank lines.
  let paragraphCount = 0;
  let isEmptyLine = true;
  for (const raw of trimmed.split('\n')) {
    const line = raw.trim();
    if (line.length > 0 && isEmptyLine) {
      paragraphCount++;
      isEmptyLine = false;
    } else if (line.length === 0) {
      isEmptyLine = true;
    }
  }

  return {
    words: wordCount,
    characters: countCharacters(text),
    charsNoSpaces: countCharacters(text.replace(/\s/g, '')),
    sentences: countSentences(trimmed),
    paragraphs: paragraphCount,
    readingTime: Math.ceil(wordCount / 200),
    speakingTime: Math.ceil(wordCount / 125),
  };
};

export const getKeywordDensity = (text: string) => {
  if (!text.trim()) return [];
  const words = getWords(text).map(normalizeWord).filter((w) => w.length > 2 && /\p{L}/u.test(w) && !STOP_WORDS.has(w));
  const counts: Record<string, number> = {};
  
  // Loop through words to count occurrences
  words.forEach((w) => counts[w] = (counts[w] || 0) + 1);
  
  const total = words.length;
  return Object.entries(counts)
    .map(([word, count]) => ({ 
      word, 
      count, 
      percentage: total > 0 ? parseFloat(((count / total) * 100).toFixed(1)) : 0 
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
};

export const getAIInsights = (text: string) => {
  if (text.length < 50) return "Type 50+ characters to get instant writing feedback...";
  
  const stats = getStats(text);
  const insights: string[] = [];
  
  // Rule-based writing feedback
  if (stats.words < 100) {
    insights.push("Text is brief. Consider expanding for more impact.");
  } else if (stats.words > 500) {
    insights.push("Comprehensive content detected. Good depth!");
  } else {
    insights.push("Balanced length. Suitable for most platforms.");
  }
  
  // Paragraph analysis
  if (stats.paragraphs > 1 && stats.words / stats.paragraphs > 150) {
    insights.push("Consider breaking up long paragraphs for readability.");
  } else if (stats.paragraphs === 1 && stats.words > 200) {
    insights.push("Try adding paragraph breaks to improve scannability.");
  }
  
  // Sentence length analysis
  const avgSentenceLength = stats.words / Math.max(stats.sentences, 1);
  if (avgSentenceLength > 25) {
    insights.push("Some sentences are long. Try varying sentence length.");
  } else if (avgSentenceLength < 10) {
    insights.push("Sentences are concise. Good for digital content!");
  }
  
  // Word variety analysis
  const uniqueWords = getUniqueWords(text);
  const uniqueRatio = uniqueWords.size / Math.max(stats.words, 1);
  if (uniqueRatio < 0.4) {
    insights.push("Word variety could be improved for better engagement.");
  } else if (uniqueRatio > 0.7) {
    insights.push("Excellent vocabulary diversity detected.");
  }
  
  // Return concatenated insights or default message
  return insights.length > 0 
    ? insights.join(" ") 
    : "Writing pattern recognized. Keep refining your content!";
};

export const converters = {
  upper: (t: string) => t.toUpperCase(),
  lower: (t: string) => t.toLowerCase(),
  sentence: (t: string) => t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase()),
  title: (t: string) => {
    const minor = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'from', 'in', 'into', 'of', 'on', 'or', 'the', 'to', 'with']);
    return t.toLowerCase().split(' ').map((w, i) => 
      (i === 0 || !minor.has(w)) ? w.charAt(0).toUpperCase() + w.slice(1) : w
    ).join(' ');
  },
  alternating: (t: string) => {
    let result = '';
    // Loop through characters for alternating case
    for (let i = 0; i < t.length; i++) {
      result += i % 2 === 0 ? t[i].toLowerCase() : t[i].toUpperCase();
    }
    return result;
  },
  inverse: (t: string) => {
    let result = '';
    // Loop through characters to invert case
    for (let i = 0; i < t.length; i++) {
      const char = t[i];
      result += char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase();
    }
    return result;
  }
};

export const generateLorem = (count: number, type: 'words' | 'sentences' | 'paragraphs') => {
  const baseWords = ['lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua'];
  
  const getSentence = () => {
    const len = Math.floor(Math.random() * 6) + 8; // 8-13 words per sentence
    const sentenceWords: string[] = [];
    // Loop to build sentence
    for (let i = 0; i < len; i++) {
      sentenceWords.push(baseWords[Math.floor(Math.random() * baseWords.length)]);
    }
    const sentence = sentenceWords.join(' ');
    return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
  };

  if (type === 'words') {
    const words: string[] = [];
    // Loop to generate words
    for (let i = 0; i < count; i++) {
      words.push(baseWords[Math.floor(Math.random() * baseWords.length)]);
    }
    return words.join(' ');
  }
  
  if (type === 'sentences') {
    const sentences: string[] = [];
    // Loop to generate sentences
    for (let i = 0; i < count; i++) {
      sentences.push(getSentence());
    }
    return sentences.join(' ');
  }

  // Paragraphs
  const paragraphs: string[] = [];
  // Loop to generate paragraphs
  for (let p = 0; p < count; p++) {
    const paraSentenceCount = Math.floor(Math.random() * 3) + 4; // 4-6 sentences per paragraph
    const paragraphSentences: string[] = [];
    // Loop to build paragraph sentences
    for (let s = 0; s < paraSentenceCount; s++) {
      paragraphSentences.push(getSentence());
    }
    paragraphs.push(paragraphSentences.join(' '));
  }
  return paragraphs.join('\n\n');
};

export const computeDiff = (oldText: string, newText: string) => {
  const oldWords = oldText.split(/(\s+)/).filter(Boolean);
  const newWords = newText.split(/(\s+)/).filter(Boolean);
  
  // A simple but effective diff algorithm for words
  const diff: { text: string; type: 'added' | 'removed' | 'unchanged' }[] = [];
  let i = 0, j = 0;

  while (i < oldWords.length || j < newWords.length) {
    if (i < oldWords.length && j < newWords.length && oldWords[i] === newWords[j]) {
      diff.push({ text: oldWords[i], type: 'unchanged' });
      i++; j++;
    } else if (j < newWords.length && !oldWords.slice(i).includes(newWords[j])) {
      diff.push({ text: newWords[j], type: 'added' });
      j++;
    } else if (i < oldWords.length) {
      diff.push({ text: oldWords[i], type: 'removed' });
      i++;
    } else {
      diff.push({ text: newWords[j], type: 'added' });
      j++;
    }
  }
  return diff;
};