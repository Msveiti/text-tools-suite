import nlp from 'compromise';
import type { Issue } from './types';

// Common mistakes that Harper does not report. Each pattern is narrow on
// purpose: a wrong alarm on correct text is worse than a missed mistake.

const POSSESSIVE: Record<string, string> = {
  mine: 'my',
  yours: 'your',
  hers: 'her',
  ours: 'our',
  theirs: 'their',
};

// Words that can follow "this is mine" in a correct sentence.
const AFTER_POSSESSIVE = new Set([
  'now', 'today', 'tomorrow', 'tonight', 'yesterday', 'forever', 'too', 'also', 'alone', 'already',
  'and', 'or', 'but', 'because', 'if', 'when', 'while', 'since', 'as', 'to', 'for', 'from', 'by',
  'in', 'on', 'at', 'not', 'then', 'that', 'which', 'who', 'is', 'are', 'was', 'were', 'will',
]);

const isNoun = (word: string) => {
  const doc = nlp(word.toLowerCase());
  return doc.has('#Noun') && !doc.has('#Pronoun') && !doc.has('#Date');
};

const matchCase = (original: string, replacement: string) =>
  /^[A-Z]/.test(original) ? replacement[0].toUpperCase() + replacement.slice(1) : replacement;

export function findExtraIssues(text: string): Issue[] {
  const issues: Issue[] = [];
  const add = (start: number, length: number, message: string, suggestions: string[], kind: Issue['kind'] = 'grammar') =>
    issues.push({ start, end: start + length, kind, message, suggestions });

  // "This is mine student" -> "my student"
  for (const m of text.matchAll(
    /\b((?:is|are|was|were|it['’]s|that['’]s|with|love|loves|like|likes|loved|liked)[ \t]+)(mine|yours|hers|ours|theirs)[ \t]+([a-z]+)\b/gi,
  )) {
    const [, before, pronoun, next] = m;
    if (AFTER_POSSESSIVE.has(next.toLowerCase()) || !isNoun(next)) continue;
    const fix = matchCase(pronoun, POSSESSIVE[pronoun.toLowerCase()]);
    add(m.index + before.length, pronoun.length, `Use "${fix}" before a noun: "${fix} ${next}".`, [fix]);
  }

  // "Their going home" -> "They're going home"
  for (const m of text.matchAll(
    /\b(their)[ \t]+(?:going[ \t]+(?:to|home|out|back|away)|trying[ \t]+to|coming[ \t]+(?:to|home|over|back|with)|leaving[ \t]+(?:now|soon|today|tomorrow|tonight)|gonna)\b/gi,
  )) {
    const fix = matchCase(m[1], "they're");
    add(m.index, m[1].length, `Use "${fix}" (they are) here. "Their" shows that something belongs to them.`, [fix]);
  }

  // "I seen it" -> "I saw it" / "I have seen it"
  const past: Record<string, string> = { seen: 'saw', done: 'did', gone: 'went' };
  for (const m of text.matchAll(/\b(I|he|she|we|they)[ \t]+(seen|done|gone)\b/gi)) {
    // "Have I seen", "never had she gone": the helper verb comes first.
    if (/(?:\b(?:have|has|had|having)|n['’]t)[ \t]+(?:not[ \t]+)?$/i.test(text.slice(0, m.index))) continue;
    const verb = m[2].toLowerCase();
    const have = /^(?:he|she)$/i.test(m[1]) ? 'has' : 'have';
    add(m.index + m[0].length - verb.length, verb.length, `"${m[2]}" needs a helper verb here.`, [past[verb], `${have} ${verb}`]);
  }

  // "There is many problems" -> "There are many problems"
  for (const m of text.matchAll(/\b(there[ \t]+)(is|was)[ \t]+(?:many(?![ \t]+an?\b)|several|numerous|a[ \t]+few)\b/gi)) {
    const fix = m[2].toLowerCase() === 'is' ? 'are' : 'were';
    add(m.index + m[1].length, m[2].length, `Use "${fix}" with more than one thing.`, [fix]);
  }

  // "better then that" -> "better than that"
  for (const m of text.matchAll(
    /\b((?:better|worse|more|less|rather|bigger|smaller|faster|slower|easier|harder|older|younger|taller|cheaper)[ \t]+)(then)[ \t]+(?:this|that|these|those|the|an?|me|you|him|her|us|them|my|your|his|our|their|before|ever)\b/gi,
  )) {
    add(m.index + m[1].length, m[2].length, 'Use "than" to compare things. "Then" is about time.', ['than']);
  }

  // "Your welcome" -> "You're welcome", "Your the best" -> "You're the best"
  for (const m of text.matchAll(/\b(your)[ \t]+(?:the\b(?!-)|welcome(?=[ \t]*(?:[.!?,]|$|to\b)))/gim)) {
    const fix = matchCase(m[1], "you're");
    add(m.index, m[1].length, `Use "${fix}" (you are) here. "Your" shows that something belongs to you.`, [fix]);
  }

  // The last sentence has no end punctuation. Short lines (names, titles) are left alone.
  const trimmed = text.trimEnd();
  const lastLine = trimmed.slice(trimmed.lastIndexOf('\n') + 1).trim();
  const words = lastLine.split(/\s+/);
  const capitalized = words.filter((w) => /^[A-Z]/.test(w)).length;
  const lastWord = /[\p{L}\p{N}]+$/u.exec(trimmed);
  if (lastWord && words.length >= 4 && capitalized <= words.length / 2 && !/(?:https?:|www\.|@)\S*$/.test(lastLine)) {
    add(lastWord.index, lastWord[0].length, 'The last sentence has no end punctuation.', [`${lastWord[0]}.`], 'punctuation');
  }

  return issues;
}
