import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStats } from '../utils/textLogic';

/** Compact word counter embedded in blog posts. */
const InlineCounter = () => {
  const [text, setText] = useState('');
  const stats = useMemo(() => getStats(text), [text]);
  const items = [
    ['Words', stats.words],
    ['Characters', stats.characters],
    ['Sentences', stats.sentences],
    ['Pages (approx.)', stats.words ? (stats.words / 500).toFixed(1) : 0],
  ] as const;

  return (
    <div className="not-prose my-10 bg-white border border-indigo-100 rounded-[32px] p-6 md:p-8 shadow-sm">
      <label htmlFor="inline-counter" className="block font-black text-slate-900 text-lg mb-1">Check your essay's word count</label>
      <p className="text-slate-500 text-sm mb-4">Paste your essay below. Nothing is uploaded.</p>
      <textarea
        id="inline-counter"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your essay here..."
        className="w-full h-40 p-4 rounded-2xl border border-slate-200 focus:ring-4 ring-indigo-500/10 outline-none text-slate-700 resize-y"
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        {items.map(([label, value]) => (
          <div key={label} className="bg-slate-50 rounded-2xl p-3 text-center">
            <div className="text-2xl font-black text-indigo-600">{value}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{label}</div>
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-500 mt-4">
        Need reading time, keyword density or paragraph counts? Open the <Link to="/" className="text-indigo-600 font-bold hover:underline">full word counter</Link>.
      </p>
    </div>
  );
};

export default InlineCounter;
