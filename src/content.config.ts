import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { INDUSTRIES, SERVICE_IDS } from './data/taxonomy';

/** Case studies: one Markdown file per engagement in src/content/work */
const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number().default(100),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      client: z.object({
        /** Only shown when set. Add a real client name only with their written permission. */
        name: z.string().optional(),
        descriptor: z.string(),
        industry: z.enum(INDUSTRIES),
        region: z.string(),
        location: z.string(),
        size: z.string().optional(),
      }),
      services: z.array(z.enum(SERVICE_IDS)).min(1),
      platform: z.string(),
      duration: z.string().optional(),
      team: z.string().optional(),
      cover: image(),
      coverAlt: z.string(),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).max(3).default([]),
      flow: z.array(z.object({ label: z.string(), detail: z.string().optional() })).default([]),
      stack: z.array(z.string()).default([]),
    }),
});

/** People: section renders on How we work once at least one non-draft entry exists */
const team = defineCollection({
  loader: glob({ base: './src/content/team', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      order: z.number().default(100),
      draft: z.boolean().default(false),
      photo: image().optional(),
      location: z.string().optional(),
      linkedin: z.string().optional(),
    }),
});

/** Client quotes: section renders on Home and Work once at least one non-draft entry exists */
const testimonials = defineCollection({
  loader: glob({ base: './src/content/testimonials', pattern: '**/*.md' }),
  schema: z.object({
    quote: z.string(),
    author: z.string(),
    role: z.string(),
    company: z.string().optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

/** Privacy policy, terms...: a page is generated (and linked in the footer) only when draft is false */
const legal = defineCollection({
  loader: glob({ base: './src/content/legal', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { work, team, testimonials, legal };
