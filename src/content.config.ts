import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { target } from '../tools/target.mjs';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ loader: glob({ base: `./src/content/docs/${target}`, pattern: '**/[^_]*.{md,mdx,markdown}' }), schema: docsSchema() }),
};
