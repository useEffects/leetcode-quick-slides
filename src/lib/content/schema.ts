import { z } from "zod";

const slugSchema = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a kebab-case slug");

const gistNodeSchema = z.object({
  id: slugSchema,
  label: z.string().min(1),
  transition: z.string().min(1).optional(),
  description: z.string().min(1),
  array: z.array(z.union([z.number().int(), z.string().min(1)])).min(1),
  activeIndices: z.array(z.number().int().nonnegative()).default([]),
  placedIndices: z.array(z.number().int().nonnegative()).default([]),
  pointers: z.record(z.string().min(1), z.number().int()).default({}),
  variables: z.record(z.string().min(1), z.string().min(1)).default({}),
  swap: z.tuple([z.number().int().nonnegative(), z.number().int().nonnegative()]).optional(),
  note: z.string().min(1).optional(),
});

const sourceSchema = z.object({
  repository: z.literal("tiationg-kho/leetcode-pattern-500"),
  url: z.string().url(),
  order: z.number().int().positive().optional(),
  pattern: z.string().min(1),
});

const slideSchema = z.object({
  sequenceOrder: z.number().int().positive(),
  catalogRole: z.enum(["canonical", "extension"]),
  source: sourceSchema.nullable(),
  question: z.string().min(1),
  target: z.array(z.string().min(1)).min(2),
  signals: z.array(z.string().min(1)).min(2),
  invariant: z.object({
    statement: z.string().min(1),
    formula: z.string().min(1),
    mapping: z.array(
      z.object({
        label: z.string().min(1),
        value: z.string().min(1),
      }),
    ).min(2),
  }),
  template: z.object({
    language: z.literal("python"),
    code: z.string().min(20),
    rules: z.array(z.string().min(1)).min(2),
  }),
  gist: z.object({
    layout: z.enum(["flow", "timeline"]).default("flow"),
    caption: z.string().min(1),
    nodes: z.array(gistNodeSchema).min(2),
  }),
  apply: z.array(z.string().min(1)).min(2),
  finalScan: z.array(z.string().min(1)).min(1),
  pitfalls: z.array(z.string().min(1)).min(2),
  approaches: z.object({
    bruteForce: z.object({
      idea: z.string().min(1),
      time: z.string().min(1),
      space: z.string().min(1),
    }),
    better: z.object({
      idea: z.string().min(1),
      time: z.string().min(1),
      space: z.string().min(1),
    }),
    optimal: z.object({
      idea: z.string().min(1),
      time: z.string().min(1),
      space: z.string().min(1),
    }),
    hints: z.array(z.string().min(1)).min(2),
    alternatives: z.array(
      z.object({
        name: z.string().min(1),
        verdict: z.string().min(1),
      }),
    ).min(2),
  }),
  interviewQuestions: z.array(
    z.object({
      question: z.string().min(1),
      answer: z.string().min(1),
    }),
  ).min(2),
  complexity: z.object({
    time: z.string().min(1),
    space: z.string().min(1),
    why: z.string().min(1),
    spaceWhy: z.string().min(1),
  }),
});

export const patternSchema = slideSchema.extend({
  kind: z.literal("pattern"),
  slug: slugSchema,
  title: z.string().min(1),
  playlistOrder: z.number().int().positive(),
  summary: z.string().min(1),
  topics: z.array(z.string().min(1)).min(1),
  problemSlugs: z.array(slugSchema).min(1),
});

export const problemSchema = slideSchema.extend({
  kind: z.literal("problem"),
  slug: slugSchema,
  title: z.string().min(1),
  number: z.number().int().positive(),
  playlistOrder: z.number().int().positive(),
  leetcodeUrl: z.string().url(),
  patternSlug: slugSchema.nullable(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  status: z.enum(["core", "variant", "advanced"]),
  topics: z.array(z.string().min(1)).min(1),
  caveat: z.string().min(1).optional(),
});

export type PatternContent = z.infer<typeof patternSchema>;
export type ProblemContent = z.infer<typeof problemSchema>;
export type SlideContent = PatternContent | ProblemContent;
export type GistNode = z.infer<typeof gistNodeSchema>;

export type ContentIndex = {
  patterns: PatternContent[];
  problems: ProblemContent[];
  learningSequence: SlideContent[];
  patternBySlug: Map<string, PatternContent>;
  problemBySlug: Map<string, ProblemContent>;
};
