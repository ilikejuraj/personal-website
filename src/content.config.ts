import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

const yearMonth = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "Use YYYY or YYYY-MM");

const timelineItem = z.object({
  start: yearMonth,
  end: yearMonth.optional(),
  location: z.string(),
  highlights: z.array(z.string()).default([]),
});

export type TimelineEntry = z.infer<typeof timelineItem>;

const education = defineCollection({
  loader: file("src/data/education.yaml"),
  schema: timelineItem.extend({
    institution: z.string(),
    degree: z.string(),
    description: z.string(),
  }),
});

const experience = defineCollection({
  loader: file("src/data/experience.yaml"),
  schema: timelineItem.extend({
    company: z.string(),
    role: z.string(),
  }),
});

const projectBase = z.object({
  title: z.string(),
  kind: z.enum(["personal", "university", "work", "opensource"]),
  description: z.string(),
  stack: z.array(z.string()).min(1),
  repoUrl: z.url().optional(),
  prodUrl: z.url().optional(),
  featured: z.boolean().default(false),
  date: yearMonth,
});

const projects = defineCollection({
  loader: file("src/data/projects.yaml"),
  schema: z.discriminatedUnion("team", [
    projectBase.extend({ team: z.literal("solo") }),
    projectBase.extend({ team: z.literal("team"), contribution: z.string() }),
  ]),
});

export const collections = { education, experience, projects };
