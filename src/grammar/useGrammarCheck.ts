import { useCallback, useEffect, useRef, useState } from 'react';
import type { CheckRequest, CheckResponse, Issue, SpellingVariant } from './types';

const TYPING_PAUSE_MS = 400;

interface Result {
  text: string;
  variant: SpellingVariant;
  issues: Issue[] | null; // null: the check failed
}

export type CheckStatus = 'empty' | 'loading' | 'checking' | 'done' | 'error';

/** Checks `text` in a worker. Nothing is downloaded until there is text. */
export function useGrammarCheck(text: string, variant: SpellingVariant) {
  const [result, setResult] = useState<Result | null>(null);
  const [engineReady, setEngineReady] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const worker = useRef<Worker | null>(null);
  const lastId = useRef(0);

  useEffect(() => () => {
    worker.current?.terminate();
    worker.current = null;
  }, []);

  useEffect(() => {
    const id = ++lastId.current; // makes answers to older text stale
    if (!text.trim()) return;

    const timer = setTimeout(() => {
      const fail = () => {
        worker.current?.terminate();
        worker.current = null;
        setEngineReady(false);
        setResult({ text, variant, issues: null });
      };
      try {
        worker.current ??= new Worker(new URL('./grammar.worker.ts', import.meta.url), { type: 'module' });
      } catch {
        fail();
        return;
      }
      worker.current.onerror = fail;
      worker.current.onmessage = (event: MessageEvent<CheckResponse>) => {
        const response = event.data;
        const failed = 'error' in response;
        if (!failed) setEngineReady(true);
        if (response.id !== lastId.current) return;
        setResult({ text, variant, issues: failed ? null : response.issues });
      };
      const request: CheckRequest = { id, text, variant };
      worker.current.postMessage(request);
    }, TYPING_PAUSE_MS);

    return () => clearTimeout(timer);
  }, [text, variant, attempt]);

  const retry = useCallback(() => {
    setResult(null);
    setAttempt((n) => n + 1);
  }, []);

  const current = result && result.text === text && result.variant === variant ? result : null;
  let status: CheckStatus;
  if (!text.trim()) status = 'empty';
  else if (current) status = current.issues ? 'done' : 'error';
  else status = engineReady ? 'checking' : 'loading';

  return { status, issues: current?.issues ?? [], retry };
}
