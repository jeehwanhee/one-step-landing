import { getCollection, type CollectionEntry } from 'astro:content';

export type LegalDocId = 'terms' | 'privacy';
export type LegalEntry = CollectionEntry<'legal'>;

export const LEGAL_DOCS: Record<LegalDocId, { title: string; description: string }> = {
  terms: { title: '이용약관', description: '한걸음, 앱의 이용약관입니다.' },
  privacy: { title: '개인정보 처리방침', description: '한걸음, 앱의 개인정보 처리방침입니다.' },
};

/** 공개된(초안이 아닌) 버전을 최신 시행일부터 돌려준다. */
export async function getPublishedVersions(doc: LegalDocId): Promise<LegalEntry[]> {
  const entries = await getCollection(
    'legal',
    (e) => e.id.startsWith(`${doc}/`) && !e.data.draft,
  );
  return entries.sort((a, b) => b.data.effective.localeCompare(a.data.effective));
}

/** '2026-05-06' → '2026.05.06' */
export function formatDate(effective: string): string {
  return effective.replaceAll('-', '.');
}
