# Slide authoring

Content files are JSON so the filesystem is the catalog. At build time, every non-underscore file in `content/patterns` and `content/problems` is discovered, parsed through the TypeScript/Zod schema, cross-linked, and emitted as a static route.

## Add a pattern

1. Copy `content/patterns/_template.json` to `content/patterns/<slug>.json`.
2. Use a unique kebab-case `slug`.
3. Set a globally unique `sequenceOrder`, including pattern template pages.
4. Copy the verified Pattern 500 repository and exact pattern label into `source`.
5. Set a unique `playlistOrder` for the pattern.
6. Add each related problem slug to `problemSlugs` in ascending problem `playlistOrder`.
7. Keep the question, invariant, and template reusable across the family.
8. Make every static gist node reconstructible from its array state.

The route is generated at `/patterns/<slug>`.

## Add a problem

1. Copy `content/problems/_template.json` to `content/problems/<slug>.json`.
2. Set a unique `slug` and `number`.
3. Verify the problem's exact Pattern 500 row and pattern label before setting `source`.
   If the user supplies the actual playlist grouping, use that visible list for catalog
   membership and order; do not add unlisted extensions.
4. Set a globally unique `sequenceOrder` and the within-pattern `playlistOrder`.
5. Use `catalogRole: "extension"` with `source: null` when a useful problem is not in the canonical source; never imply that it is source-ordered.
6. Point `patternSlug` to an existing pattern and add the problem slug to that pattern's ordered `problemSlugs`.
   Use `patternSlug: null` when the source-ordered problem intentionally has no pattern
   template. Pattern-less problems render together without a heading between the
   surrounding pattern categories.
7. Write an original compact restatement; do not copy source-platform descriptions or editorials.
8. Include `caveat` when the shown technique depends on mutation or narrower assumptions than a common version of the problem.
   When authenticated history has no accepted submission, preserve the demonstrated
   style without claiming acceptance; do not expose that provenance in slide prose.
   Preserve user-supplied setup lines even if unused, and account for their actual
   memory cost in Complexity.
9. Fill the approach ladder with a real brute-force baseline, an improved baseline, the constraint-matched solution, derivation hints, and honest alternative tradeoffs.
10. Explain both time and space bounds; do not provide complexity labels without the amortized/storage argument.

The route is generated at `/problems/<slug>`.

## Static gist contract

- Gist node IDs must be unique within a slide.
- `activeIndices`, `placedIndices`, pointer values, and `swap` endpoints must reference the node's array.
- Each node contains a complete representative state; the UI selects start, key transition, and result nodes and summarizes omitted transitions on arrows.
- Use `note` for the one result the learner should retain from that node.
- Keep arrays short enough to remain readable on a laptop slide.
- Gist arrays may use short string labels for non-numeric state such as browser pages.
- Keep string labels concise; the shared renderer widens their cells to prevent overlap.
- Preserve chronological state. Never merge transitions if doing so changes when a
  variable is updated.
- Choose snapshots around the decisive invariant or common misconception. If the key
  insight is that a variable stays unchanged, that unchanged state must be a visible,
  highlighted snapshot rather than only an omitted transition.
- Write helper text as separated execution clauses. Use `[[decisive phrase]]` for the
  one highlighted insight; the shared renderer formats variables, arrows, and spacing.
- Highlight markers may contain bracketed values (`[[Answer = [1]]]`); verify the
  rendered text has no extra closing bracket.
- Prefer three `flow` snapshots and write exact omitted execution order in
  `transition`. Use `timeline` only if three snapshots cannot preserve timing.
- Keep only decision-changing snapshots. Routine iterations belong in one concise
  transition summary, not separate states or a step-by-step sentence.
- Interval merge gists must keep overlapping states in active `A`; output append occurs
  only at a gap and for the final `A` after iteration.
- Interval stabbing gists must shrink active `A` to the common intersection; never use
  Merge Intervals' union expansion when one shared point must hit the whole group.
- Optimization slides should show the repeated O(n²) work, the maintained summary that
  replaces it, and the exact boundary item newly eligible at each step.
- Stack representative states vertically and keep every gist free of horizontal
  scrolling. Use the shared hand-drawn array and arrow primitives rather than custom
  bordered boxes.
- The complete slide must fit one viewport with no page or internal scrollbars.
  Compress code typography and rebalance rows instead of adding `overflow: auto`.
- Audit blank space as well as overflow: navigation, padding, and row ratios should not
  leave a large unused band while another region is constrained.
- Keep slide chrome minimal: no generic Revision Notes heading or visible gist byline;
  top-align code and render Result as a compact cue rather than a large headline.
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

Validation rejects duplicate slugs, numbers, learning-sequence positions, source rows, or playlist orders; false canonical/extension source claims; out-of-order pattern references; broken pattern links; duplicate gist IDs; invalid array references; and missing template fields. `npm run check` also runs lint, typecheck, and focused tests.
