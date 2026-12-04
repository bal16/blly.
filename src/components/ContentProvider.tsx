import { createContext, type ReactNode, useContext } from 'react';

import { type PortfolioContent, staticContent } from '#/lib/content';

const ContentContext = createContext<PortfolioContent>(staticContent);

export function ContentProvider({
  value,
  children,
}: {
  value: PortfolioContent;
  children: ReactNode;
}) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent(): PortfolioContent {
  return useContext(ContentContext);
}
