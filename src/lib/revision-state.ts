"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

export type Confidence = 0 | 1 | 2 | 3;

export type RevisionState = {
  bookmarked: boolean;
  reviewed: boolean;
  confidence: Confidence;
};

const emptyState: RevisionState = {
  bookmarked: false,
  reviewed: false,
  confidence: 0,
};

export function useRevisionState(slug: string) {
  const storageKey = `quick-slides:revision:${slug}`;

  const subscribe = useCallback((onStoreChange: () => void) => {
    function handleStorage(event: StorageEvent) {
      if (event.key === storageKey) onStoreChange();
    }
    window.addEventListener("storage", handleStorage);
    window.addEventListener(storageKey, onStoreChange);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(storageKey, onStoreChange);
    };
  }, [storageKey]);

  const getSnapshot = useCallback(() => window.localStorage.getItem(storageKey) ?? "", [storageKey]);
  const rawState = useSyncExternalStore(subscribe, getSnapshot, () => "");

  const state = useMemo(() => {
    try {
      return rawState ? (JSON.parse(rawState) as RevisionState) : emptyState;
    } catch {
      return emptyState;
    }
  }, [rawState]);

  function update(patch: Partial<RevisionState>) {
    const next = { ...state, ...patch };
    window.localStorage.setItem(storageKey, JSON.stringify(next));
    window.dispatchEvent(new Event(storageKey));
  }

  return { state, update };
}
