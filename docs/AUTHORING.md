# Slide authoring

Content files are JSON so the filesystem is the catalog. At build time, every non-underscore file in `content/patterns` and `content/problems` is discovered, parsed through the TypeScript/Zod schema, cross-linked, and emitted as a static route.

## Add a pattern

1. Copy `content/patterns/_template.json` to `content/patterns/<slug>.json`.
2. Use a unique kebab-case `slug`.
3. Set a unique `playlistOrder` for the pattern.
4. Add each related problem slug to `problemSlugs` in ascending problem `playlistOrder`.
5. Keep the question, invariant, and template reusable across the family.
6. Make every static gist node reconstructible from its array state.

The route is generated at `/patterns/<slug>`.

## Add a problem

1. Copy `content/problems/_template.json` to `content/problems/<slug>.json`.
2. Set a unique `slug` and `number`.
3. Set `playlistOrder` to the problem's stored order within its source playlist.
4. Point `patternSlug` to an existing pattern and add the problem slug to that pattern's ordered `problemSlugs`.
5. Write an original compact restatement; do not copy source-platform descriptions or editorials.
6. Include `caveat` when the shown technique depends on mutation or narrower assumptions than a common version of the problem.
7. Fill the approach ladder with a real brute-force baseline, an improved baseline, the constraint-matched solution, derivation hints, and honest alternative tradeoffs.
8. Explain both time and space bounds; do not provide complexity labels without the amortized/storage argument.

The route is generated at `/problems/<slug>`.

## Static gist contract

- Gist node IDs must be unique within a slide.
- `activeIndices`, `placedIndices`, pointer values, and `swap` endpoints must reference the node's array.
- Each node contains a complete representative state; the UI selects start, key transition, and result nodes and summarizes omitted transitions on arrows.
- Use `note` for the one result the learner should retain from that node.
- Keep arrays short enough to remain readable on a laptop slide.
- Preserve chronological state. Never merge transitions if doing so changes when a
  variable is updated.
- Choose snapshots around the decisive invariant or common misconception. If the key
  insight is that a variable stays unchanged, that unchanged state must be a visible,
  highlighted snapshot rather than only an omitted transition.
- Prefer three `flow` snapshots and write exact omitted execution order in
  `transition`. Use `timeline` only if three snapshots cannot preserve timing.
- Stack representative states vertically and keep every gist free of horizontal
  scrolling. Use the shared hand-drawn array and arrow primitives rather than custom
  bordered boxes.
- For vote algorithms, a count reaching zero does not change the candidate immediately;
  candidate adoption occurs only when the next iteration starts with an empty slot.

## Revision density

- Slides are for five-second revision, not first-time study.
- Render only problem-specific teaching cues. Authoring rationale, layout commentary,
  previous feedback, and explanations of why a certain number of snapshots was chosen
  belong in this guide, never in slide captions or notes.
- Keep visible notes to three approach lines, two signals, two tradeoffs, a concise
  complexity proof, and two interview questions.
- Prefer state arrows and short fragments. Remove duplicated prose.

## Validation

```bash
npm run validate:content
```

Validation rejects duplicate slugs, numbers, or playlist orders, out-of-order pattern references, broken pattern links, duplicate gist IDs, invalid array references, and missing template fields. `npm run check` also runs lint, typecheck, and focused tests.
