"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';

interface SearchContextValue {
  query: string;
  setQuery: (value: string) => void;
  clearQuery: () => void;
}

const SearchContext = createContext<SearchContextValue | null>(null);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [queries, setQueries] = useState<Record<string, string>>({});
  const query = queries[pathname] ?? '';

  const setQuery = useCallback((value: string) => {
    setQueries((current) => ({ ...current, [pathname]: value }));
  }, [pathname]);

  const clearQuery = useCallback(() => {
    setQueries((current) => ({ ...current, [pathname]: '' }));
  }, [pathname]);

  const value = useMemo(
    () => ({ query, setQuery, clearQuery }),
    [clearQuery, query, setQuery],
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useGlobalSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useGlobalSearch must be used inside SearchProvider');
  }
  return context;
}
