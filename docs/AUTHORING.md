# Slide authoring

Content files are JSON so the filesystem is the catalog. At build time, every non-underscore file in `content/patterns` and `content/problems` is discovered, parsed through the TypeScript/Zod schema, cross-linked, and emitted as a static route.

## Add a pattern

1. Copy `content/patterns/_template.json` to `content/patterns/<slug>.json`.
2. Use a unique kebab-case `slug`.
3. Add each related problem slug to `problemSlugs`.
4. Keep the question, invariant, and template reusable across the family.
5. Make every static gist node reconstructible from its array state.

The route is generated at `/patterns/<slug>`.

## Add a problem

1. Copy `content/problems/_template.json` to `content/problems/<slug>.json`.
2. Set a unique `slug` and `number`.
3. Point `patternSlug` to an existing pattern and add the problem slug to that pattern's `problemSlugs`.
4. Write an original compact restatement; do not copy source-platform descriptions or editorials.
5. Include `caveat` when the shown technique depends on mutation or narrower assumptions than a common version of the problem.
6. Fill the approach ladder with a real brute-force baseline, an improved baseline, the constraint-matched solution, derivation hints, and honest alternative tradeoffs.
7. Explain both time and space bounds; do not provide complexity labels without the amortized/storage argument.

The route is generated at `/problems/<slug>`.

## Static gist contract

- Gist node IDs must be unique within a slide.
- `activeIndices`, `placedIndices`, pointer values, and `swap` endpoints must reference the node's array.
- Each node contains a complete representative state; the UI selects start, key transition, and result nodes and summarizes omitted transitions on arrows.
- Use `note` for the one result the learner should retain from that node.
- Keep arrays short enough to remain readable on a laptop slide.

## Validation

```bash
npm run validate:content
```

Validation rejects duplicate slugs or problem numbers, broken pattern links, duplicate step IDs, invalid array references, and missing template fields. `npm run check` also runs lint, typecheck, and focused tests.
