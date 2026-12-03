"use client";

import { createContext, useContext } from "react";

const HeadingTag = createContext<"h1" | "h2">("h2");

/**
 * Wrap the first section of a page in <PageLead> so its heading becomes the
 * page's <h1>; every other section heading stays an <h2>.
 */
export function PageLead({ children }: { children: React.ReactNode }) {
  return <HeadingTag.Provider value="h1">{children}</HeadingTag.Provider>;
}

export const useHeadingTag = () => useContext(HeadingTag);
