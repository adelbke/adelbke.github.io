// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

import type { CardData } from "./components/HomeCard.astro";
import type { SkillCategory } from "./components/SkillsTable.astro";

export const SITE_TITLE = "~/adel";
export const SITE_DESCRIPTION = "Welcome to my website!";
export const Cards: CardData[] = [
  {
    title: "/research",
    href: "/research",
    hook: "PhD, postdoc and publications",
  },
  {
    title: "/work",
    href: "/work",
    hook: "Development & Software Engineering",
  },
  {
    title: "/projects",
    href: "/projects",
    hook: "Things I build on my own",
  },
];

export const Skills: SkillCategory[] = [
  {
    category: "web",
    skills: ["TypeScript", "Vue / Nuxt", "Laravel", "GraphQL"],
  },
  {
    category: "backend",
    skills: ["Python", "Django", "databases"],
  },
  {
    category: "infra",
    skills: ["Docker", "NGINX"],
  },
  {
    category: "research",
    skills: ["bioinformatics", "scientific writing"],
  },
];
