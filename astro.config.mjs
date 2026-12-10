// @ts-check
import { defineConfig } from 'astro/config';
import { SITE } from './src/data/site.js';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: SITE.url,
  output: 'static',
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
  // privacy/index.html 형태로 내보내 /privacy 주소로 서빙 (애널리틱스 경로도 깔끔하게 기록됨)
  build: { format: 'directory' },
  trailingSlash: 'never',
  // 개인정보처리방침 원문 그대로: 따옴표를 둥근 따옴표로 바꾸지 않음
  markdown: { smartypants: false },
});
