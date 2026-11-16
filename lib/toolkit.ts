import { experiences } from "@/lib/experiences";
import { projects } from "@/lib/projects";

export const toolkit = Array.from(
  new Set([
    ...experiences.flatMap((experience) => experience.techs),
    ...projects.flatMap((project) => project.tags),
  ]),
).slice(0, 12);
