import { Dialect, LocalLinter, SuggestionKind, createBinaryModuleFromUrl } from 'harper.js';
import type { Lint } from 'harper.js';
import { slimBinary } from 'harper.js/slimBinary';
import { findExtraIssues } from './extraRules';
import type { CheckRequest, CheckResponse, Issue, IssueKind, SpellingVariant } from './types';

// The whole check runs in this worker, on the visitor's device. The only
// network request is the download of the Harper engine from our own site.
// The text itself must never be sent anywhere: the privacy policy says so.

const DIALECT: Record<SpellingVariant, Dialect> = { us: Dialect.American, uk: Dialect.British };

// Harper rules that flag correct writing too often: this one objects to every "--".
const DISABLED_RULES = ['Dashes'];

let linterPromise: Promise<LocalLinter> | null = null;
let currentVariant: SpellingVariant | null = null;

async function createLinter() {
  // Fetched here, not by Harper, so that a failed download gives a clear error.
  const response = await fetch(slimBinary.url);
  if (!response.ok) throw new Error(`Engine download failed (${response.status})`);
  const bytes = await response.arrayBuffer();
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/wasm' }));
  try {
    const linter = new LocalLinter({ binary: createBinaryModuleFromUrl(url, 'slim') });
    await linter.setup();
    return linter;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function getLinter(variant: SpellingVariant) {
  linterPromise ??= createLinter();
  let linter: LocalLinter;
  try {
    linter = await linterPromise;
  } catch (error) {
    linterPromise = null; // let the next check try the download again
    throw error;
  }
  if (currentVariant !== variant) {
    await linter.setDialect(DIALECT[variant]);
    const config = await linter.getDefaultLintConfig();
    DISABLED_RULES.forEach((rule) => { config[rule] = false; });
    await linter.setLintConfig(config);
    currentVariant = variant;
  }
  return linter;
}

const KIND: Record<string, IssueKind> = {
  Spelling: 'spelling',
  Typo: 'spelling',
  Punctuation: 'punctuation',
  Formatting: 'punctuation',
  Capitalization: 'punctuation',
  Readability: 'style',
  Style: 'style',
  Enhancement: 'style',
  Redundancy: 'style',
};

function toIssue(lint: Lint, text: string): Issue | null {
  const { start, end } = lint.span();
  const problem = text.slice(start, end);

  if (/^(?:had\s+had|that\s+that)$/i.test(problem)) return null; // "He had had enough" is correct
  if (/^\s+$/.test(problem) && /^\.\d/.test(text.slice(end))) return null; // "is .5"

  const kind = KIND[lint.lint_kind()] ?? 'grammar';
  let message = lint.message().replace(/`/g, '"');
  if (lint.lint_kind() === 'Spelling' && /^Did you mean to spell/.test(message)) {
    message = /^[A-Z]/.test(problem)
      ? `"${problem}" is not in the dictionary. If it is a name, ignore this.`
      : `"${problem}" is not in the dictionary.`;
  }

  if (/[\p{L}\p{N})]$/u.test(message)) message += '.';

  const suggestions = lint.suggestions().slice(0, 3).map((s) => {
    const replacement = s.get_replacement_text();
    return s.kind() === SuggestionKind.InsertAfter ? problem + replacement : replacement;
  });
  return { start, end, kind, message, suggestions };
}

async function check(text: string, variant: SpellingVariant): Promise<Issue[]> {
  const linter = await getLinter(variant);
  const lints = await linter.lint(text, { language: 'plaintext' });
  const extra = findExtraIssues(text);
  const overlaps = (a: Issue, b: Issue) => a.start < b.end && b.start < a.end;
  // Where both report the same words, our message is the more specific one,
  // except for end punctuation, which must not hide a spelling mistake.
  const own = extra.filter((e) => e.kind === 'grammar');
  const harper = lints
    .map((lint) => toIssue(lint, text))
    .filter((issue): issue is Issue => issue !== null && !own.some((e) => overlaps(e, issue)));
  const rest = extra.filter((e) => e.kind !== 'grammar' && !harper.some((h) => overlaps(e, h)));
  return [...harper, ...own, ...rest].sort((a, b) => a.start - b.start || a.end - b.end);
}

self.onmessage = async (event: MessageEvent<CheckRequest>) => {
  const { id, text, variant } = event.data;
  let response: CheckResponse;
  try {
    response = { id, issues: await check(text, variant) };
  } catch (error) {
    response = { id, error: error instanceof Error ? error.message : String(error) };
  }
  self.postMessage(response);
};
