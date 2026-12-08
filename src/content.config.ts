import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { z } from 'astro/zod';

export const collections = {
  docs: defineCollection({
    loader: docsLoader({
      // Preserve path casing so existing documentation URLs remain stable.
      generateId: ({ entry, data }) => {
        if (data.slug) return String(data.slug);
        const id = entry.replace(/\.[^./]+$/, '').replace(/(^|\/)index$/, '');
        return id || 'index';
      },
    }),
    schema: docsSchema({
      extend: z.object({
        authors: z.array(z.string()).optional(),
        search: z.object({ exclude: z.boolean().optional() }).optional(),
        tags: z.array(z.string()).optional(),
      }),
    }),
  }),
};
