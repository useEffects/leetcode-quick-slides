import "server-only";

import { codeToTokensWithThemes } from "shiki";

export type HighlightedToken = {
  content: string;
  light: {
    color?: string;
    fontStyle?: number;
  };
  dark: {
    color?: string;
    fontStyle?: number;
  };
};

export type HighlightedLine = HighlightedToken[];

export async function highlightCode(code: string): Promise<HighlightedLine[]> {
  "use cache";

  const lines = await codeToTokensWithThemes(code, {
    lang: "python",
    themes: {
      light: "catppuccin-latte",
      dark: "catppuccin-mocha",
    },
  });

  return lines.map((line) =>
    line.map((token) => ({
      content: token.content,
      light: token.variants.light,
      dark: token.variants.dark,
    })),
  );
}
