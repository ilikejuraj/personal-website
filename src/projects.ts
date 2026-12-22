import { getCollection } from "astro:content";

export const getProjectsNewestFirst = async () =>
  (await getCollection("projects")).sort((a, b) => b.data.date.localeCompare(a.data.date));
