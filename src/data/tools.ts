// Single source of truth for every tool: navigation, footer, related links
// and the sitemap all read from here. Paths carry the trailing slash that
// GitHub Pages serves, so internal links never cost a 301 redirect.

export type ToolCategory = 'count' | 'grammar' | 'style' | 'utility';

export interface ToolInfo {
  slug: string;
  name: string;
  path: string;
  category: ToolCategory;
  blurb: string;
}

export const TOOLS: ToolInfo[] = [
  { slug: 'word-counter', name: 'Word Counter', path: '/', category: 'count', blurb: 'Count words, sentences, paragraphs and reading time.' },
  { slug: 'character-counter', name: 'Character Counter', path: '/character-counter/', category: 'count', blurb: 'Count characters with and without spaces against platform limits.' },
  { slug: 'word-frequency', name: 'Word Frequency', path: '/word-frequency/', category: 'count', blurb: 'Find your most repeated words and lexical density.' },
  { slug: 'verb-finder', name: 'Verb Finder', path: '/verb-finder/', category: 'grammar', blurb: 'Highlight and count every verb in your text.' },
  { slug: 'noun-finder', name: 'Noun Finder', path: '/noun-finder/', category: 'grammar', blurb: 'Highlight and count every noun in your text.' },
  { slug: 'adjective-finder', name: 'Adjective Finder', path: '/adjective-finder/', category: 'grammar', blurb: 'Highlight and count every adjective in your text.' },
  { slug: 'parts-of-speech', name: 'Parts of Speech Highlighter', path: '/parts-of-speech/', category: 'grammar', blurb: 'Color-code nouns, verbs, adjectives, adverbs and more.' },
  { slug: 'grammar-checker', name: 'Grammar Checker', path: '/grammar-checker/', category: 'grammar', blurb: 'Catch common grammar and spelling mistakes.' },
  { slug: 'passive-voice', name: 'Passive Voice Checker', path: '/passive-voice/', category: 'style', blurb: 'Find passive sentences and rewrite them actively.' },
  { slug: 'adverb-spotter', name: 'Adverb & Filler Spotter', path: '/adverb-spotter/', category: 'style', blurb: 'Spot adverbs and filler words that weaken writing.' },
  { slug: 'sentence-length', name: 'Sentence Length Analyzer', path: '/sentence-length/', category: 'style', blurb: 'See long and short sentences at a glance.' },
  { slug: 'readability-scorer', name: 'Readability Scorer', path: '/readability-scorer/', category: 'style', blurb: 'Flesch reading ease and grade level.' },
  { slug: 'tone-analyzer', name: 'Tone Analyzer', path: '/tone-analyzer/', category: 'style', blurb: 'Check whether your text reads positive, neutral or negative.' },
  { slug: 'case-converter', name: 'Case Converter', path: '/case-converter/', category: 'utility', blurb: 'Switch text to upper, lower, title or sentence case.' },
  { slug: 'text-diff', name: 'Text Diff Checker', path: '/text-diff/', category: 'utility', blurb: 'Compare two texts and see what changed.' },
  { slug: 'lorem-ipsum', name: 'Lorem Ipsum Generator', path: '/lorem-ipsum/', category: 'utility', blurb: 'Generate placeholder text in one click.' },
];

export const CATEGORY_LABELS: Record<ToolCategory, string> = {
  count: 'Counters',
  grammar: 'Grammar',
  style: 'Style & Clarity',
  utility: 'Utilities',
};

export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug);
