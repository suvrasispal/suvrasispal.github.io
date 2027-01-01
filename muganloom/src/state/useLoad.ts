import { useCallback, useEffect, useState } from 'react';
import { ApiError, messageOf } from '../api/index.ts';

/** Loads data for a screen. Keeps the last result on show while the next one loads. */
export function useLoad<T>(load: () => Promise<T>, key: string) {
  const [state, setState] = useState<{ key?: string; data?: T; error?: string; missing?: boolean }>({});
  const [tries, setTries] = useState(0);
  useEffect(() => {
    let current = true;
    load().then(
      (data) => current && setState({ key, data }),
      (error) => current && setState({ key, error: messageOf(error), missing: error instanceof ApiError && error.status === 404 }),
    );
    return () => {
      current = false;
    };
    // `key` stands for everything `load` depends on.
  }, [key, tries]);
  return { ...state, loading: state.key !== key, retry: useCallback(() => setTries((n) => n + 1), []) };
}
