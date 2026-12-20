import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Transform string to Date object
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.optional(image()),
    }),
});

const experience = defineCollection({
  // One Markdown file per job in `src/content/experience/`; the body is the description.
  loader: glob({ base: "./src/content/experience", pattern: "**/*.md" }),
  schema: z.object({
    // Kept as a string so ranges like "2019–2020" work; sorted lexicographically, newest first.
    year: z.string(),
    // Optional tie-breaker for entries with the same year (lower comes first).
    order: z.number().optional(),
    role: z.string(),
    where: z.string(),
    stack: z.array(z.string()).default([]),
  }),
});

const education = defineCollection({
  // One Markdown file per degree in `src/content/education/`; the body is the description.
  loader: glob({ base: "./src/content/education", pattern: "**/*.md" }),
  schema: z.object({
    // Kept as a string so ranges like "2019–2020" work; sorted lexicographically, newest first.
    year: z.string(),
    // Optional tie-breaker for entries with the same year (lower comes first).
    order: z.number().optional(),
    role: z.string(),
    where: z.string(),
    stack: z.array(z.string()).default([]),
  }),
});

const zenodo = defineCollection({
  loader: file("./src/content/zenodo/data.json", {
    parser: (text) => {
      try {
        const data = JSON.parse(text);
        return data?.hits?.hits ?? [];
      } catch (error) {
        console.error(`Bailed out of loading Zenodo data due to errors`);
        return [];
      }
    },
  }),
  schema: z.object({
    created: z.string(),
    doi: z.string(),
    doi_url: z.string(),
    title: z.string(),
    metadata: z.object({
      title: z.string().optional(),
      publication_date: z.string(),
      creators: z
        .array(
          z.object({
            name: z.string(),
            affiliation: z.string().nullish(),
            orcid: z.string().nullish(),
          }),
        )
        .default([]),
      keywords: z.array(z.string()).default([]),
      resource_type: z.object({
        title: z.string(),
        type: z.string(),
        // Only some types (publication, image) have a subtype.
        subtype: z.string().optional(),
      }),
    }),
    links: z.object({
      self: z.string(),
      self_html: z.string(),
      doi: z.string(),
    }),
  }),
});

const projects = defineCollection({
  // One Markdown file per project in `src/content/projects/`; the body is the description.
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    name: z.string(),
    // Section the project appears in on /projects; add values here for new sections.
    kind: z.enum(["platform", "package"]),
    // Free text ("2023 – now", "2024"); sorted lexicographically, newest first.
    year: z.string(),
    // Optional tie-breaker for entries with the same year (lower comes first).
    order: z.number().optional(),
    // Where the title links: the live site, or the npm page for packages.
    href: z.url(),
    // e.g. "Lead developer"; falls back to the link's hostname.
    role: z.string().optional(),
    // Extra links shown next to the role, e.g. GitHub.
    links: z
      .array(z.object({ label: z.string(), href: z.url() }))
      .default([]),
    stack: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, experience, education, zenodo, projects };
