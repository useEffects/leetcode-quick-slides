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
- Use `gist.layout: "timeline"` with `variables.before` and `variables.after` whenever
  update timing matters. Use `flow` only when representative transformations can be
  omitted without changing algorithm semantics.
- Keep static diagrams concise: input, decisive state changes, guards/skips, and result.

## Ordering

- Copy `playlistOrder` from the source LeetCode playlist.
- Keep each pattern's `problemSlugs` in ascending `playlistOrder`.
- Never rely on file names, problem numbers, difficulty, or titles for display order.

## Explanations

- Explain recognition signals, brute force, improved baseline, optimal approach,
  alternatives, time/space proof, and common interviewer twists.
- Use the exact personalized variable names from code in Notes and Complexity text.
- Keep the slide readable in seconds; avoid paragraphs and duplicate wording.
