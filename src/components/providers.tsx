"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="mocha"
      enableSystem={false}
      themes={["mocha", "latte"]}
      storageKey="quick-slides-theme-v3"
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
