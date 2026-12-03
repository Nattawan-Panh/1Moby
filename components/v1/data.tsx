"use client";

import { createContext, useContext } from "react";

/** Server pages pass real data (same shape as the v1 mock modules) into v1 client components. */
const V1DataContext = createContext<Record<string, unknown> | null>(null);

export function V1Data({ value, children }: { value: Record<string, unknown>; children: React.ReactNode }) {
  return <V1DataContext.Provider value={value}>{children}</V1DataContext.Provider>;
}

export function useV1Data<T = Record<string, any>>(): T { // eslint-disable-line @typescript-eslint/no-explicit-any
  const c = useContext(V1DataContext);
  if (!c) throw new Error("useV1Data must be used inside <V1Data>");
  return c as T;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type V1Bag = Record<string, any[]>;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type V1Any = Record<string, any>;
