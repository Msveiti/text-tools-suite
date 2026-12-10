import { useMemo, useState } from 'react';
import nlp from 'compromise';
import { Link } from 'react-router-dom';
import { Home, Hash, Target, Zap } from 'lucide-react';
import { SEO } from '../components/SEO';

type Mode = 'noun' | 'adjective' | 'all';

interface Category {
  key: string;
  single: string;
  label: string;
  className: string;
}

// Order matters: the first matching tag wins.
const CATEGORIES: (Category & { tags: string[] })[] = [
  { key: 'pronoun', single: 'Pronoun', label: 'Pronouns', tags: ['Pronoun'], className: 'bg-sky-100 text-sky-800' },
  { key: 'verb', single: 'Verb', label: 'Verbs', tags: ['Verb', 'Auxiliary', 'Copula', 'Modal'], className: 'bg-indigo-100 text-indigo-800' },
  { key: 'noun', single: 'Noun', label: 'Nouns', tags: ['Noun'], className: 'bg-emerald-100 text-emerald-800' },
  { key: 'preposition', single: 'Preposition', label: 'Prepositions', tags: ['Preposition'], className: 'bg-violet-100 text-violet-800' },
  { key: 'conjunction', single: 'Conjunction', label: 'Conjunctions', tags: ['Conjunction'], className: 'bg-orange-100 text-orange-800' },
  { key: 'determiner', single: 'Determiner', label: 'Determiners', tags: ['Determiner'], className: 'bg-slate-200 text-slate-700' },
  { key: 'adjective', single: 'Adjective', label: 'Adjectives', tags: ['Adjective'], className: 'bg-amber-100 text-amber-800' },
  { key: 'adverb', single: 'Adverb', label: 'Adverbs', tags: ['Adverb'], className: 'bg-rose-100 text-rose-800' },
  { key: 'interjection', single: 'Interjection', label: 'Interjections', tags: ['Expression'], className: 'bg-pink-100 text-pink-800' },
];

const COPY: Record<Mode, { title: string; seoTitle: string; description: string; h1: string; lead: string; path: string; unit: string; crumb: string; placeholder: string }> = {
  noun: {
    seoTitle: 'Noun Finder Online | Find & Highlight Nouns in Text',
    description: 'Free noun finder: paste any text to highlight and count every noun and noun phrase. Great for grammar homework, ESL practice and editing. No signup.',
    title: 'Noun Finder',
    h1: 'Noun Finder',
    lead: 'Paste any text to highlight and count every noun.',
    path: '/noun-finder',
    unit: 'Nouns',
    crumb: 'Noun Finder',
    placeholder: 'Type or paste your text here to find all nouns...',
  },
  adjective: {
    seoTitle: 'Adjective Finder | Highlight Adjectives in Any Text',
    description: 'Free adjective finder: paste any text to highlight and count every adjective. Spot vague or stacked adjectives and make your writing sharper. No signup.',
    title: 'Adjective Finder',
    h1: 'Adjective Finder',
    lead: 'Paste any text to highlight and count every adjective.',
    path: '/adjective-finder',
    unit: 'Adjectives',
    crumb: 'Adjective Finder',
    placeholder: 'Type or paste your text here to find all adjectives...',
  },
  all: {
    seoTitle: 'Parts of Speech Highlighter | Identify Words Online',
    description: 'Free parts of speech identifier: color-code nouns, verbs, adjectives, adverbs, pronouns, prepositions and conjunctions in any English text.',
    title: 'Parts of Speech Highlighter',
    h1: 'Parts of Speech Highlighter',
    lead: 'Color-code nouns, verbs, adjectives, adverbs and more in any sentence.',
    path: '/parts-of-speech',
    unit: 'Words',
    crumb: 'Parts of Speech',
    placeholder: 'Type or paste a sentence or paragraph to label every word...',
  },
};

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

interface TermJson {
  text: string;
  pre: string;
  post: string;
  tags: string[];
}

// Corrections for common words the tagger sometimes mislabels.
const OVERRIDES: Record<string, string> = {};
'about above across after against along among around at before behind below beneath beside between beyond by down during except for from in inside into near of off on onto out outside over past since through throughout to toward towards under underneath until up upon with within without'
  .split(' ')
  .forEach((w) => (OVERRIDES[w] = 'preposition'));
'my your his her its our their mine yours ours theirs'.split(' ').forEach((w) => (OVERRIDES[w] = 'pronoun'));

const categorize = (tags: string[], word = '') => {
  const forced = OVERRIDES[word.toLowerCase()];
  // Keep phrasal-verb particles ("give up") and verbs tagged as such.
  if (forced && !tags.includes('Verb') && !tags.includes('Particle')) return CATEGORIES.find((c) => c.key === forced);
  return CATEGORIES.find((c) => c.tags.some((t) => tags.includes(t)));
};

const PosFinder = ({ mode }: { mode: Mode }) => {
  const copy = COPY[mode];
  const [text, setText] = useState('');
  const [hidden, setHidden] = useState<Set<string>>(new Set());

  const result = useMemo(() => {
    const empty = { html: '', total: 0, matches: 0, unique: 0, words: 0, counts: {} as Record<string, number> };
    if (!text.trim()) return empty;
    const doc = nlp(text);
    const words = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

    const sentences = doc.json({ terms: { tags: true } }) as { terms: TermJson[] }[];
    const counts: Record<string, number> = {};
    const found: string[] = [];
    let html = '';
    let run: string[] = [];
    const flush = () => {
      if (run.length) found.push(run.join(' '));
      run = [];
    };

    sentences.forEach((s) => {
      s.terms.forEach((t) => {
        const cat = categorize(t.tags, t.text);
        const word = escapeHtml(t.text);
        const pre = escapeHtml(t.pre ?? '');
        const post = escapeHtml(t.post ?? '');

        if (mode === 'all') {
          if (cat) counts[cat.key] = (counts[cat.key] || 0) + 1;
          const show = cat && !hidden.has(cat.key);
          html += pre + (show ? `<mark class="${cat.className} font-semibold px-1 rounded" title="${cat.single}">${word}</mark>` : word) + post;
          return;
        }

        // Single-category modes: highlight each matching word, and count
        // consecutive matches ("New York", "ice cream") as one item.
        const isMatch = cat?.key === mode;
        if (isMatch) {
          run.push(t.text);
          html += `${pre}<mark class="${cat.className} font-bold px-1 rounded shadow-sm">${word}</mark>`;
          // Close the run if punctuation or a line break follows the word.
          if (/[^\s]/.test(t.post ?? '')) flush();
          html += post;
        } else {
          flush();
          html += pre + word + post;
        }
      });
      flush();
    });

    if (mode === 'all') {
      return { html, total: words, matches: words, unique: Object.keys(counts).length, words, counts };
    }
    const unique = new Set(found.map((f) => f.toLowerCase())).size;
    return { html, total: found.length, matches: found.length, unique, words, counts };
  }, [text, mode, hidden]);

  const density = result.words ? Math.round((result.matches / result.words) * 100) : 0;

  const toggle = (key: string) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in">
      <SEO title={copy.seoTitle} description={copy.description} path={copy.path} />

      <nav className="mb-6" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-sm text-slate-500">
          <li>
            <Link to="/" className="flex items-center hover:text-indigo-600 transition-colors">
              <Home className="w-4 h-4 mr-1" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          <li className="text-slate-900 font-medium">{copy.crumb}</li>
        </ol>
      </nav>

      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">{copy.h1}</h1>
          <p className="text-slate-500 mt-2 text-base md:text-lg">{copy.lead}</p>
        </div>

        <div className="grid grid-cols-3 gap-3 w-full md:w-auto">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center min-w-[100px]">
            <Hash className="w-5 h-5 text-indigo-500 mb-1" aria-hidden="true" />
            <div className="text-2xl font-black text-slate-900">{result.total}</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">{copy.unit}</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center min-w-[100px]">
            <Target className="w-5 h-5 text-emerald-500 mb-1" aria-hidden="true" />
            <div className="text-2xl font-black text-slate-900">{result.unique}</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">{mode === 'all' ? 'Types used' : 'Unique'}</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center min-w-[100px]">
            <Zap className="w-5 h-5 text-amber-500 mb-1" aria-hidden="true" />
            <div className="text-2xl font-black text-slate-900">{mode === 'all' ? result.counts.verb ?? 0 : `${density}%`}</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">{mode === 'all' ? 'Verbs' : 'Density'}</div>
          </div>
        </div>
      </div>

      {mode === 'all' && (
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Show or hide parts of speech">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => toggle(c.key)}
              aria-pressed={!hidden.has(c.key)}
              className={`px-3 py-1.5 rounded-full text-sm font-bold border transition-opacity ${c.className} ${hidden.has(c.key) ? 'opacity-40 border-transparent' : 'border-current/20'}`}
            >
              {c.label} {result.counts[c.key] ? `· ${result.counts[c.key]}` : ''}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex justify-between items-center ml-4">
            <label htmlFor="pos-input" className="text-[10px] font-black uppercase tracking-widest text-slate-500">Your text</label>
            <button
              type="button"
              onClick={() => setText('')}
              className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-700 transition-colors"
            >
              Clear
            </button>
          </div>
          <textarea
            id="pos-input"
            className="w-full h-[420px] p-6 md:p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm focus:ring-4 ring-indigo-500/5 outline-none transition-all text-slate-700 text-lg leading-relaxed resize-none"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={copy.placeholder}
            spellCheck="false"
          />
        </div>

        <div className="space-y-4">
          <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Result</div>
          <div className="w-full h-[420px] overflow-y-auto p-6 md:p-8 rounded-[32px] bg-slate-50 border border-slate-100 shadow-inner" aria-live="polite">
            {!text ? (
              <div className="flex items-center justify-center h-full text-slate-500 italic">Highlighted words will appear here...</div>
            ) : (
              <div className="text-lg leading-loose text-slate-700 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: result.html }} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const NounFinder = () => <PosFinder mode="noun" />;
export const AdjectiveFinder = () => <PosFinder mode="adjective" />;
export const PartsOfSpeech = () => <PosFinder mode="all" />;

export default PosFinder;
