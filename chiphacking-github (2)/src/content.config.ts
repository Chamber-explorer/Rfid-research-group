import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const core = z.object({
  title: z.string(), description: z.string(), category: z.string(),
  order: z.number().int(), status: z.enum(['draft','published'])
});
const source = (name:string) => glob({pattern:'**/*.md', base:'./src/content/'+name});
export const collections = {
  articles: defineCollection({ loader: source('articles'), schema: core.extend({art:z.string()}) }),
  guides: defineCollection({ loader: source('guides'), schema: core }),
  tools: defineCollection({ loader: source('tools'), schema: core })
};
