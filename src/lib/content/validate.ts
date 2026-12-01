import {
  patternSchema,
  problemSchema,
  type ContentIndex,
  type PatternContent,
  type ProblemContent,
  type WalkthroughStep,
} from "./schema";

function assertUnique(values: Array<string | number>, label: string) {
  const duplicates = values.filter((value, index) => values.indexOf(value) !== index);
  if (duplicates.length > 0) {
    throw new Error(`Duplicate ${label}: ${[...new Set(duplicates)].join(", ")}`);
  }
}

function validateStepReferences(owner: string, step: WalkthroughStep) {
  const lastIndex = step.array.length - 1;
  const indices = [
    ...step.activeIndices,
    ...step.placedIndices,
    ...Object.values(step.pointers),
    ...(step.swap ?? []),
  ];

  for (const index of indices) {
    if (index < 0 || index > lastIndex) {
      throw new Error(
        `${owner}/${step.id} references index ${index}, but its array ends at ${lastIndex}`,
      );
    }
  }
}

export function validateContentSet(
  rawPatterns: unknown[],
  rawProblems: unknown[],
): ContentIndex {
  const patterns = rawPatterns.map((entry) => patternSchema.parse(entry));
  const problems = rawProblems.map((entry) => problemSchema.parse(entry));

  assertUnique([...patterns, ...problems].map((entry) => entry.slug), "slug");
  assertUnique(problems.map((entry) => entry.number), "problem number");

  const patternBySlug = new Map<string, PatternContent>(
    patterns.map((pattern) => [pattern.slug, pattern]),
  );
  const problemBySlug = new Map<string, ProblemContent>(
    problems.map((problem) => [problem.slug, problem]),
  );

  for (const problem of problems) {
    if (!patternBySlug.has(problem.patternSlug)) {
      throw new Error(`${problem.slug} references missing pattern ${problem.patternSlug}`);
    }
  }

  for (const pattern of patterns) {
    assertUnique(pattern.problemSlugs, `${pattern.slug} problem reference`);

    for (const problemSlug of pattern.problemSlugs) {
      const problem = problemBySlug.get(problemSlug);
      if (!problem) {
        throw new Error(`${pattern.slug} references missing problem ${problemSlug}`);
      }
      if (problem.patternSlug !== pattern.slug) {
        throw new Error(`${problemSlug} does not point back to ${pattern.slug}`);
      }
    }
  }

  for (const entry of [...patterns, ...problems]) {
    assertUnique(
      entry.walkthrough.steps.map((step) => step.id),
      `${entry.slug} walkthrough step id`,
    );
    entry.walkthrough.steps.forEach((step) => validateStepReferences(entry.slug, step));
  }

  return { patterns, problems, patternBySlug, problemBySlug };
}
