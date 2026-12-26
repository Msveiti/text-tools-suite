export type SpellingVariant = 'us' | 'uk';

export type IssueKind = 'spelling' | 'grammar' | 'punctuation' | 'style';

/** One possible mistake. `start` and `end` are indexes into the checked text. */
export interface Issue {
  start: number;
  end: number;
  kind: IssueKind;
  message: string;
  /** Replacement texts, best first. An empty string means "remove this". */
  suggestions: string[];
}

export interface CheckRequest {
  id: number;
  text: string;
  variant: SpellingVariant;
}

export type CheckResponse =
  | { id: number; issues: Issue[] }
  | { id: number; error: string };
