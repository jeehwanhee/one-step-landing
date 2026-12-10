import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 이용약관·개인정보처리방침. 파일 하나 = 한 버전 (src/content/legal/<문서>/<시행일>.md)
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    effective: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, '시행일은 YYYY-MM-DD 형식'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { legal };
