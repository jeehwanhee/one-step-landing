// @ts-check
import { defineConfig } from 'astro/config';
import { SITE } from './src/data/site.js';

export default defineConfig({
  site: SITE.url,
  // privacy.html 형태로 내보내고, vercel.json의 cleanUrls로 /privacy 주소를 씁니다.
  build: { format: 'file' },
  trailingSlash: 'never',
  // 개인정보처리방침 원문 그대로: 따옴표를 둥근 따옴표로 바꾸지 않음
  markdown: { smartypants: false },
});
