"use client"

import { QueryProiver } from "./QueryProvider";

export function AppProvider({ children }: { children: React.ReactNode }) {
  return <QueryProiver>{children}</QueryProiver>;
}
