import { useState } from 'react';
import type { ReactNode } from 'react';
import { SEO } from '../components/SEO';
import { Home, ShieldAlert, CheckCircle, AlertOctagon, Loader2, PenLine, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useGrammarCheck } from '../grammar/useGrammarCheck';
import type { Issue, IssueKind, SpellingVariant } from '../grammar/types';

const KIND_LABELS: Record<IssueKind, string> = {
  spelling: 'Spelling',
  grammar: 'Grammar',
  punctuation: 'Punctuation & capitals',
  style: 'Style',
};

const KIND_STYLES: Record<IssueKind, string> = {
  spelling: 'bg-rose-200 text-rose-900 border-rose-300',
  grammar: 'bg-orange-200 text-orange-900 border-orange-300',
  punctuation: 'bg-blue-200 text-blue-900 border-blue-300',
  style: 'bg-purple-200 text-purple-900 border-purple-300',
};

const suggestionText = (suggestions: string[]) =>
  suggestions.map((s) => (s.trim() ? `“${s}”` : s ? 'a single space' : 'remove it')).join(' or ');

const describe = (issue: Issue) =>
  issue.suggestions.length > 0 ? `${issue.message} Try: ${suggestionText(issue.suggestions)}` : issue.message;

/** The text with each issue marked. Overlapping issues share the first mark. */
const highlight = (text: string, issues: Issue[]) => {
  const parts: ReactNode[] = [];
  let position = 0;
  issues.forEach((issue, i) => {
    if (issue.start < position || issue.kind === 'style') return;
    parts.push(text.slice(position, issue.start));
    parts.push(
      <mark
        key={i}
        className={`font-bold px-1 rounded border cursor-help ${KIND_STYLES[issue.kind]}`}
        title={describe(issue)}
      >
        {text.slice(issue.start, issue.end)}
      </mark>,
    );
    position = issue.end;
  });
  parts.push(text.slice(position));
  return parts;
};

const GrammarChecker = () => {
  const [text, setText] = useState('');
  const [variant, setVariant] = useState<SpellingVariant>('us');
  const { status, issues, retry } = useGrammarCheck(text, variant);

  const summary = {
    empty: { icon: <PenLine className="w-8 h-8 text-slate-300" />, title: 'Ready', note: 'Add your text' },
    loading: { icon: <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />, title: 'Loading', note: 'First check only' },
    checking: { icon: <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />, title: 'Checking', note: 'One moment' },
    error: { icon: <WifiOff className="w-8 h-8 text-amber-500" />, title: 'Not checked', note: 'Loading failed' },
    done: issues.length > 0
      ? { icon: <AlertOctagon className="w-8 h-8 text-rose-500" />, title: String(issues.length), note: issues.length === 1 ? 'Thing to check' : 'Things to check' }
      : { icon: <CheckCircle className="w-8 h-8 text-emerald-500" />, title: 'None found', note: 'Still proofread' },
  }[status];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in">
      <SEO 
        title="Free Grammar Checker | No Sign Up Required" 
        description="Check your text for spelling, grammar and punctuation mistakes. Free online grammar checker that runs in your browser, with no sign up needed." 
        path="/grammar-checker" 
      />

      {/* Breadcrumb Navigation */}
      <nav className="mb-6" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-sm text-slate-500">
          <li>
            <Link to="/" className="flex items-center hover:text-indigo-600 transition-colors">
              <Home className="w-4 h-4 mr-1" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          <li className="text-slate-900 font-medium">Grammar Checker</li>
        </ol>
      </nav>

      <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Grammar Checker
          </h1>
          <p className="text-slate-500 mt-2 text-base md:text-lg">
            Find spelling, grammar and punctuation mistakes in English text.
          </p>
        </div>

        {/* Live Stats Box */}
        <div role="status" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 min-w-[220px] justify-center">
          {summary.icon}
          <div>
            <div className="text-2xl font-black text-slate-900">{summary.title}</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">{summary.note}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Area */}
        <div className="space-y-4">
          <div className="flex justify-between items-center gap-4 mx-4">
            <label htmlFor="grammar-text" className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              Your Text
            </label>
            <div className="flex items-center gap-4">
              <select
                aria-label="Spelling"
                value={variant}
                onChange={(e) => setVariant(e.target.value as SpellingVariant)}
                className="text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-lg px-2 py-1"
              >
                <option value="us">American spelling</option>
                <option value="uk">British spelling</option>
              </select>
              <button 
                onClick={() => setText('')}
                className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-600 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
          <textarea
            id="grammar-text"
            className="w-full h-[500px] p-6 md:p-8 rounded-[32px] md:rounded-[40px] bg-white border border-slate-100 shadow-sm focus:ring-4 ring-indigo-500/5 outline-none transition-all text-slate-600 text-lg leading-relaxed resize-none"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here... Or try: She don't like teh weather."
            spellCheck="false"
          />
        </div>

        {/* Highlighted Output Area */}
        <div className="space-y-4">
          <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4 flex items-center gap-2 min-h-[26px]">
            <ShieldAlert className="w-3 h-3" /> Report
          </div>
          <div className="w-full h-[500px] overflow-y-auto p-6 md:p-8 rounded-[32px] md:rounded-[40px] bg-slate-50 border border-slate-100 shadow-inner">
            {status === 'empty' && (
              <div className="flex items-center justify-center h-full text-slate-500 italic text-center">
                Possible mistakes will be highlighted here, with a suggested fix for each.
              </div>
            )}
            {(status === 'loading' || status === 'checking') && (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 text-center">
                <Loader2 className="w-10 h-10 mb-4 animate-spin text-indigo-400" />
                <p className="font-medium">{status === 'loading' ? 'Loading the checker...' : 'Checking...'}</p>
                {status === 'loading' && (
                  <p className="text-sm mt-2 max-w-xs">
                    The first check downloads about 8 MB, so your text can be checked on your own device.
                  </p>
                )}
              </div>
            )}
            {status === 'error' && (
              <div className="flex flex-col items-center justify-center h-full text-slate-600 text-center">
                <WifiOff className="w-10 h-10 mb-4 text-amber-500" />
                <p className="font-medium">The checker could not load, so your text has not been checked.</p>
                <button
                  onClick={retry}
                  className="mt-4 px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors"
                >
                  Try again
                </button>
              </div>
            )}
            {status === 'done' && issues.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <CheckCircle className="w-12 h-12 mb-4 text-emerald-500 opacity-60" />
                <p className="font-medium text-emerald-700">No mistakes found.</p>
                <p className="text-sm text-slate-500 mt-2 max-w-xs">
                  This checker can miss some mistakes, so read your text once more before you send it.
                </p>
              </div>
            )}
            {status === 'done' && issues.length > 0 && (
              <>
                <div className="text-lg leading-relaxed text-slate-700 whitespace-pre-wrap break-words">
                  {highlight(text, issues)}
                </div>
                <ul className="mt-8 space-y-3">
                  {issues.map((issue, i) => (
                    <li key={i} className="bg-white rounded-2xl border border-slate-100 p-4 text-sm text-slate-600">
                      <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded border mb-2 ${KIND_STYLES[issue.kind]}`}>
                        {KIND_LABELS[issue.kind]}
                      </span>
                      <p>{issue.message}</p>
                      {issue.suggestions.length > 0 && (
                        <p className="mt-1">
                          Try: <strong className="text-slate-900">{suggestionText(issue.suggestions)}</strong>
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="mt-6 ml-4 text-xs text-slate-500">
        Uses the open-source{' '}
        <a href="https://writewithharper.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-600">
          Harper
        </a>{' '}
        grammar engine, running in your browser.
      </p>
    </div>
  );
};

export default GrammarChecker;
