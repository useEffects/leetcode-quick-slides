---
name: leetcode-lesson-generator
description: Create validated checked-in pattern and problem revision slides for Quick Slides.
---

# LeetCode lesson generator

Create content under `content/patterns` and `content/problems` by copying the underscore
templates. Run `npm run validate:content` before considering the lesson complete.

## Code

- Prefer the user's accepted LeetCode submission when one exists.
- Preserve its signature, variable names, branch order, control flow, and return shape.
- Add concise teaching comments without replacing the user's implementation.
- Preserve intentionally supplied setup lines even when later logic does not consume
  them. Explain their real space cost rather than silently deleting them.
- If authenticated history contains no accepted submission, use the user's demonstrated
  style with only explicitly requested correctness fixes. Never label that code as an
  accepted submission, and never expose submission provenance as visible slide prose.

## Static gist correctness

- A gist is an execution model, not decorative prose.
- Preserve chronological algorithm state. Every arrow and node must correspond to the
  real execution order.
- Show state immediately before and after the decisive input. Never compress several
  transitions if doing so changes when a variable updates.
- Before choosing snapshots, identify the single counterintuitive invariant or likely
  interview misunderstanding. Make that exact state one of the visible snapshots;
  do not spend the middle snapshot on a later result while hiding the main intuition
  inside a long arrow.
- When a variable intentionally remains unchanged, show and highlight it explicitly
  with the triggering input and reason, for example: candidate stays `2` after reading
  `1` because the vote balance is still positive.
- Highlight the decisive phrase on the arrow or state note. Decoration must direct the
  eye to the algorithmic insight, not merely mark active cells.
- Format helper text as short execution clauses, not a grey sentence. Use visible
  spacing between clauses, monospace variable names, emphasized arrows/operators, and
  one highlighted decisive phrase. Each transition must name the input, changed state,
  unchanged state, and reason when those facts matter.
- Keep `[[...]]` highlight markers balanced around the complete value, including nested
  array brackets such as `[[Answer = [1]]]`; visually verify that no marker bracket
  leaks into the rendered slide.
- For vote/cancellation algorithms, keep candidate identity separate from vote balance.
  A decrement that makes a count zero does **not** immediately replace the candidate.
  Adoption happens only on a later iteration whose incoming count is already zero.
- Default to three representative `flow` snapshots for quick revision. Put every
  omitted state change in the connecting node's `transition` text in exact execution
  order.
- Show only decision-changing states. Do not narrate routine iterations or list every
  refill, increment, swap, or vote; compress them into one short arrow unless their
  timing is the key invariant being taught.
- For interval merging, overlap must update only the active interval. Never show an
  intermediate overlap appended to output; append only on a disjoint boundary and once
  more after the loop.
- For interval stabbing/grouping, distinguish intersection from union: one arrow needs
  a point shared by every active interval, so overlap shrinks A with max(starts) and
  min(ends). Increment only when the shared intersection is empty.
- For an O(n²) to O(n) optimization lesson, visualize the repeated inner-loop question,
  identify the single maintained summary that answers it, and show exactly which one new
  state becomes eligible as the outer boundary advances.
- Stack snapshots vertically so the gist uses available height and never requires
  horizontal scrolling.
- A slide must fit the viewport without document, panel, code, or diagram scrollbars.
  Never use `overflow: auto` as a fallback; adapt the grid ratio, code density, wrapping,
  and snapshot spacing instead.
- Use the available screen deliberately. Avoid fixed row heights or oversized padding
  that leave large empty bands while another section is cramped. Keep navigation
  compact and give the space to the gist, code, and revision notes.
- Avoid redundant chrome: do not render a generic Revision Notes title or a descriptive
  byline under the problem heading when the visual states already explain it. Top-align
  code, and keep the final Result cue smaller than the algorithm states.
- Prefer hand-drawn cells and arrows for state diagrams; keep the visual roughness
  subtle enough that values and indices remain instantly readable.
- When timing matters, an arrow must explicitly say which input changes a count, which
  candidate remains unchanged, and which later input performs adoption.
- Use `gist.layout: "timeline"` with `variables.before` and `variables.after` only when
  the exact chronology cannot be expressed clearly between three snapshots.
- Keep static diagrams concise: input, decisive state changes, guards/skips, and result.
- Use short string labels in array cells when the algorithm state is non-numeric (for
  example browser pages), rather than replacing meaningful state with arbitrary numbers.
- Size string cells to their labels. Interval/page text must remain inside its own
  hand-drawn cell without colliding with adjacent state.

## Ordering

- Verify the exact problem order and pattern label against the canonical source before
  assigning taxonomy. Never infer that similarly named array techniques belong to the
  same pattern.
- When the user supplies the actual playlist entries or grouping, that visible playlist
  is the display source of truth. Include only those problems, preserve that order, and
  do not add category summaries, extension labels, or extra questions not shown there.
- For Pattern 500 content, use
  `tiationg-kho/leetcode-pattern-500` as the source of truth. Preserve its row order
  and exact pattern wording in `source`, then assign a unique `sequenceOrder` that also
  includes pattern template pages.
- Keep canonical source entries before locally useful extensions. Mark extensions
  explicitly and never present them as source-order problems.
- Do not invent a pattern template for a standalone source entry. If the user asks for
  only the problem slide, use `patternSlug: null` and keep it in `sequenceOrder`.
  Render consecutive pattern-less problems as one unlabelled problem block between the
  surrounding categories; never add a "Standalone" heading or description.
- Keep each pattern's `problemSlugs` in ascending `playlistOrder`.
- Never rely on file names, problem numbers, difficulty, or titles for display order.

## Explanations

- This product is for revision and quick glance, not first-time study material.
- Every visible sentence must explain the current algorithm or problem. Never expose
  authoring rationale, prior user feedback, slide-design decisions, content-count
  decisions, or phrases such as "these snapshots are enough" in rendered content.
- Optimize every rendered slide for a five-second scan. Include only facts needed to
  reconstruct the solution.
- Default visible limits: three approach one-liners, two recognition signals, two
  alternative tradeoffs, one concise time/space proof, and two interview twists.
- Prefer equations, state transitions, arrows, and short fragments over prose.
- Delete duplicated explanations rather than rephrasing them in another section.
- Explain recognition signals, brute force, improved baseline, optimal approach,
  alternatives, time/space proof, and common interviewer twists.
- Use the exact personalized variable names from code in Notes and Complexity text.
- Keep the slide readable in seconds; avoid paragraphs and duplicate wording.
