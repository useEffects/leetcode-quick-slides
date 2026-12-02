import {
  patternSchema,
  problemSchema,
  type ContentIndex,
  type PatternContent,
  type ProblemContent,
  type GistNode,
} from "./schema";

function assertUnique(values: Array<string | number>, label: string) {
  const duplicates = values.filter((value, index) => values.indexOf(value) !== index);
  if (duplicates.length > 0) {
    throw new Error(`Duplicate ${label}: ${[...new Set(duplicates)].join(", ")}`);
  }
}

function validateNodeReferences(owner: string, step: GistNode) {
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
  const parsedPatterns = rawPatterns.map((entry) => patternSchema.parse(entry));
  const parsedProblems = rawProblems.map((entry) => problemSchema.parse(entry));

  assertUnique([...parsedPatterns, ...parsedProblems].map((entry) => entry.slug), "slug");
  assertUnique(
    [...parsedPatterns, ...parsedProblems].map((entry) => entry.sequenceOrder),
    "learning sequence order",
  );
  assertUnique(parsedPatterns.map((entry) => entry.playlistOrder), "pattern playlist order");
  assertUnique(parsedProblems.map((entry) => entry.number), "problem number");
  assertUnique(
    parsedProblems
      .filter((entry) => entry.source?.order !== undefined)
      .map((entry) => entry.source!.order!),
    "source problem order",
  );

  for (const entry of [...parsedPatterns, ...parsedProblems]) {
    if (entry.catalogRole === "canonical" && entry.source === null) {
      throw new Error(`${entry.slug} is canonical but has no source metadata`);
    }
    if (entry.catalogRole === "extension" && entry.source !== null) {
      throw new Error(`${entry.slug} is an extension but claims source metadata`);
    }
  }

  const patternBySlug = new Map<string, PatternContent>(
    parsedPatterns.map((pattern) => [pattern.slug, pattern]),
  );
  const problemBySlug = new Map<string, ProblemContent>(
    parsedProblems.map((problem) => [problem.slug, problem]),
  );

  for (const problem of parsedProblems) {
    if (!patternBySlug.has(problem.patternSlug)) {
      throw new Error(`${problem.slug} references missing pattern ${problem.patternSlug}`);
    }
  }

  for (const pattern of parsedPatterns) {
    assertUnique(pattern.problemSlugs, `${pattern.slug} problem reference`);
    const patternProblems = parsedProblems
      .filter((problem) => problem.patternSlug === pattern.slug)
      .sort((left, right) => left.playlistOrder - right.playlistOrder);
    assertUnique(
      patternProblems.map((problem) => problem.playlistOrder),
      `${pattern.slug} problem playlist order`,
    );
    const orderedSlugs = patternProblems.map((problem) => problem.slug);
    if (JSON.stringify(pattern.problemSlugs) !== JSON.stringify(orderedSlugs)) {
      throw new Error(
        `${pattern.slug} problemSlugs must follow problem playlistOrder: ${orderedSlugs.join(", ")}`,
      );
    }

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

  for (const entry of [...parsedPatterns, ...parsedProblems]) {
    assertUnique(
      entry.gist.nodes.map((node) => node.id),
      `${entry.slug} gist node id`,
    );
    entry.gist.nodes.forEach((node) => validateNodeReferences(entry.slug, node));
    if (entry.gist.layout === "timeline") {
      for (const node of entry.gist.nodes) {
        if (node.pointers.i === undefined || Object.keys(node.variables).length === 0) {
          throw new Error(
            `${entry.slug}/${node.id} timeline nodes require pointer i and variables`,
          );
        }
      }
    }
  }

  const patterns = [...parsedPatterns].sort(
    (left, right) => left.playlistOrder - right.playlistOrder,
  );
  const patternOrder = new Map(
    patterns.map((pattern) => [pattern.slug, pattern.playlistOrder]),
  );
  const problems = [...parsedProblems].sort(
    (left, right) =>
      (patternOrder.get(left.patternSlug) ?? 0) -
        (patternOrder.get(right.patternSlug) ?? 0) ||
      left.playlistOrder - right.playlistOrder,
  );
  const learningSequence = [...parsedPatterns, ...parsedProblems].sort(
    (left, right) => left.sequenceOrder - right.sequenceOrder,
  );

  return { patterns, problems, learningSequence, patternBySlug, problemBySlug };
}
