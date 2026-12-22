"use client";

import { useCallback, useEffect, useState } from "react";

export interface Resource<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
  setData: (data: T) => void;
}

/**
 * Load an async resource on mount with loading/error state and a reload action.
 * `loader` receives an AbortSignal so in-flight requests are cancelled on
 * unmount or reload.
 */
export function useResource<T>(
  loader: (signal: AbortSignal) => Promise<T>,
  errorLabel: string,
  options: { enabled?: boolean } = {},
): Resource<T> {
  const enabled = options.enabled ?? true;
  const [data, setData] = useState<T | null>(null);
  // null while a request is in flight; its outcome once it settles.
  const [settled, setSettled] = useState<{ error: string | null } | null>(null);
  const [nonce, setNonce] = useState(0);

  const reload = useCallback(() => setNonce((n) => n + 1), []);

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    let active = true;

    loader(controller.signal)
      .then((result) => {
        if (!active) return;
        setData(result);
        setSettled({ error: null });
      })
      .catch((err) => {
        if (!active) return;
        setSettled({ error: err instanceof Error ? err.message : errorLabel });
      });

    return () => {
      active = false;
      controller.abort();
      setSettled(null);
    };
  }, [enabled, errorLabel, loader, nonce]);

  const loading = enabled && settled === null;
  const error = enabled ? (settled?.error ?? null) : null;
  return { data, loading, error, reload, setData };
}
