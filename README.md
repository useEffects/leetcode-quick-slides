# LeetCode Quick Slides

Single-screen, visual revision sheets for algorithm patterns and their problem variants. The collection currently covers Cyclic Sort and Array Counting.

GitHub Pages target: [https://useeffects.github.io/leetcode-quick-slides/](https://useeffects.github.io/leetcode-quick-slides/)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000/patterns/cyclic-sort](http://localhost:3000/patterns/cyclic-sort).

Local development stays at the domain root. GitHub Actions builds the same app with the
`/leetcode-quick-slides` base path and deploys the static `out/` directory to GitHub Pages
on pushes to `main` or the active release branch.

Pages must first be enabled with **GitHub Actions** as the source. Private-repository
deployment requires a GitHub plan that supports private Pages, or the repository must be
made public.

## Quality checks

```bash
npm run check
npm run build
```

Content is checked in under `content/patterns` and `content/problems`. See [docs/AUTHORING.md](docs/AUTHORING.md) to add a slide.
