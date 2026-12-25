import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";
import { parse } from "yaml";

const withPositionIds = (prefix: string) => (text: string) =>
  (parse(text) ?? []).map((item: object, index: number) => ({ id: `${prefix}${index + 1}`, ...item }));

const yearMonth = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "Use YYYY or YYYY-MM");

const timelineItem = z.object({
  start: yearMonth,
  end: yearMonth.optional(),
  location: z.string(),
  highlights: z.array(z.string()).default([]),
});

export type TimelineEntry = z.infer<typeof timelineItem>;

const education = defineCollection({
  loader: file("src/data/education.yaml", { parser: withPositionIds("edu-") }),
  schema: timelineItem.extend({
    institution: z.string(),
    degree: z.string(),
    description: z.string(),
  }),
});

const experience = defineCollection({
  loader: file("src/data/experience.yaml", { parser: withPositionIds("exp-") }),
  schema: timelineItem.extend({
    company: z.string(),
    role: z.string(),
  }),
});

const projectBase = z.object({
  title: z.string(),
  kind: z.enum(["personal", "university", "work", "contribution"]),
  description: z.string(),
  stack: z.array(z.string()).min(1),
  repoUrl: z.url().optional(),
  prodUrl: z.url().optional(),
  featured: z.boolean().default(false),
  date: yearMonth,
});

const projects = defineCollection({
  loader: file("src/data/projects.yaml", { parser: withPositionIds("prj-") }),
  schema: z.discriminatedUnion("team", [
    projectBase.extend({ team: z.literal("solo") }),
    projectBase.extend({ team: z.literal("team"), contribution: z.string() }),
  ]),
});

export const collections = { education, experience, projects };
