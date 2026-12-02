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

## Static gist correctness

- A gist is an execution model, not decorative prose.
- Preserve chronological algorithm state. Every arrow and node must correspond to the
  real execution order.
- Show state immediately before and after the decisive input. Never compress several
  transitions if doing so changes when a variable updates.
- For vote/cancellation algorithms, keep candidate identity separate from vote balance.
  A decrement that makes a count zero does **not** immediately replace the candidate.
  Adoption happens only on a later iteration whose incoming count is already zero.
- Default to three representative `flow` snapshots for quick revision. Put every
  omitted state change in the connecting node's `transition` text in exact execution
  order.
- Stack snapshots vertically so the gist uses available height and never requires
  horizontal scrolling.
- Prefer hand-drawn cells and arrows for state diagrams; keep the visual roughness
  subtle enough that values and indices remain instantly readable.
- When timing matters, an arrow must explicitly say which input changes a count, which
  candidate remains unchanged, and which later input performs adoption.
- Use `gist.layout: "timeline"` with `variables.before` and `variables.after` only when
  the exact chronology cannot be expressed clearly between three snapshots.
- Keep static diagrams concise: input, decisive state changes, guards/skips, and result.

## Ordering

- Copy `playlistOrder` from the source LeetCode playlist.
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
