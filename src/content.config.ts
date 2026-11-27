import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One sentence: what it is. Used in the page header and meta description. */
      summary: z.string().max(170),
      /** One line for the project card: what it proves. */
      result: z.string().max(110),
      role: z.string(),
      year: z.number().int(),
      stack: z.array(z.string()).min(2),
      live: z.url(),
      repo: z.url(),
      video: z.url().optional(),
      /** 3 to 5 short lines at the top of the case study, for the reader who skims. */
      glance: z.array(z.string()).min(3).max(5),
      cover: image(),
      coverAlt: z.string().min(20),
      /** Lower comes first. */
      order: z.number().int(),
      /** Featured projects appear on the home page (the first three by order). */
      featured: z.boolean(),
    }),
});

export const collections = { projects };
