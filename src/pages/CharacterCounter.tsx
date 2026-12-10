import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { SEO } from '../components/SEO';
import { StatCard, SocialCard } from '../components/Cards';
import { countCharacters, getStats } from '../utils/textLogic';

const LIMITS = [
  { platform: 'X (Twitter) post', limit: 280, icon: '🐦' },
  { platform: 'Instagram caption', limit: 2200, icon: '📸' },
  { platform: 'LinkedIn post', limit: 3000, icon: '💼' },
  { platform: 'TikTok caption', limit: 4000, icon: '🎵' },
  { platform: 'YouTube title', limit: 100, icon: '▶️' },
  { platform: 'Meta description', limit: 160, icon: '🔍' },
  { platform: 'Title tag', limit: 60, icon: '🏷️' },
  { platform: 'SMS message', limit: 160, icon: '💬' },
];

const CharacterCounter = () => {
  const [text, setText] = useState('');
  const stats = useMemo(() => getStats(text), [text]);
  const letters = useMemo(() => countCharacters(text.replace(/[^\p{L}]/gu, '')), [text]);
  const lines = text ? text.split('\n').length : 0;

  return (
    <div className="max-w-7xl mx-auto px-6 animate-in">
      <SEO
        title="Character Counter | Count Characters With & Without Spaces"
        description="Free character counter: count characters with and without spaces, letters, words and lines, and check X, Instagram, LinkedIn, SMS and meta description limits."
        path="/character-counter"
      />

      <nav className="mb-6" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-sm text-slate-500">
          <li>
            <Link to="/" className="flex items-center hover:text-indigo-600 transition-colors">
              <Home className="w-4 h-4 mr-1" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          <li className="text-slate-900 font-medium">Character Counter</li>
        </ol>
      </nav>

      <div className="mb-8">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-1">Character Counter</h1>
        <p className="text-slate-500 text-base font-medium">Count characters with and without spaces, and check every platform limit at once.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <StatCard label="Characters" value={stats.characters} colorClass="text-indigo-600" />
        <StatCard label="No spaces" value={stats.charsNoSpaces} colorClass="text-indigo-600" />
        <StatCard label="Letters" value={letters} colorClass="text-indigo-600" />
        <StatCard label="Words" value={stats.words} colorClass="text-emerald-600" />
        <StatCard label="Sentences" value={stats.sentences} colorClass="text-emerald-600" />
        <StatCard label="Lines" value={lines} colorClass="text-emerald-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex justify-between items-center px-2">
            <label htmlFor="cc-input" className="text-[10px] font-black uppercase tracking-widest text-slate-500">Your text</label>
            <button type="button" onClick={() => setText('')} className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-700">Clear</button>
          </div>
          <textarea
            id="cc-input"
            className="w-full h-[460px] p-6 md:p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm focus:ring-4 ring-indigo-500/5 outline-none text-slate-700 text-lg leading-relaxed resize-none"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text to count characters..."
          />
        </div>
        <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-[32px] border border-slate-100 shadow-sm">
          <h2 className="text-lg font-black mb-6 text-slate-900">Platform limits</h2>
          {LIMITS.map((l) => (
            <SocialCard key={l.platform} platform={l.platform} limit={l.limit} current={stats.characters} icon={l.icon} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CharacterCounter;
