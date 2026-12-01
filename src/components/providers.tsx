"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="mocha"
      enableSystem
      themes={["mocha", "latte"]}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
