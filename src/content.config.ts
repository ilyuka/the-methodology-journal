import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { images, type ImageKey } from './data/images';
import { categoryIds } from './data/site';

const formats = [
  'Method Profile', 'Historical Perspective', 'Teaching Practice',
  'Research Note', 'Comparative Analysis', 'Contemporary Perspectives',
] as const;
const date = z.union([z.date(), z.iso.date().transform(value => new Date(value))]).nullable();

const approaches = defineCollection({
  loader: glob({ base: './src/content/approaches', pattern: '*.md' }),
  schema: z.object({
    title: z.string().trim().min(1),
    shortTitle: z.string().optional(),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    category: z.enum(categoryIds),
    type: z.enum(formats),
    excerpt: z.string().trim().min(1),
    author: z.string().trim().min(1).nullable(),
    publishedAt: date,
    updatedAt: date,
    readingTime: z.number().int().positive().nullable(),
    featuredImage: z.enum(Object.keys(images) as [ImageKey, ...ImageKey[]]).nullable(),
    material: z.object({
      label: z.string(),
      first: z.string(),
      second: z.string(),
      prompt: z.string(),
    }).optional(),
    featured: z.boolean(),
    related: z.array(z.string()).default([]),
    status: z.enum(['draft', 'forthcoming', 'sample', 'published']),
  }).refine(data => data.status !== 'published' ||
    Boolean(data.author && data.publishedAt && data.readingTime),
    'Published articles require an author, publication date and reading time.')
    .refine(data => !data.updatedAt || (data.publishedAt && data.updatedAt >= data.publishedAt),
      'An update requires a publication date on or before the update.'),
});

export const collections = { approaches };
