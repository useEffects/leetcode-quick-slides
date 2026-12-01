import katex from "katex";

export function MathBlock({ math }: { math: string }) {
  return (
    <div
      data-testid="formula"
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(math, {
          displayMode: true,
          throwOnError: false,
          strict: "warn",
        }),
      }}
    />
  );
}
