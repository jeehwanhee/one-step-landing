# 한걸음, 랜딩 페이지

`https://onestep.jeehwanhee.com` — 한걸음,(One Step) 안드로이드 앱 소개용 정적 사이트 (Astro).

## 수정하는 곳

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 문구·링크·SEO 제목/설명·도움 기관 연락처 | `src/data/site.js` |
| 이용약관·개인정보처리방침 (버전별) | `src/content/legal/terms/`, `src/content/legal/privacy/` |
| 계정 삭제 방법 | `src/pages/account-deletion.astro` |
| 색·여백·글꼴 | `src/styles/global.css` (맨 위 토큰) |
| 섹션 순서 | `src/pages/index.astro` |
| 공원 동물 대사 상호작용 | `public/js/park.js` |
| 이미지 | `public/img/` |

## 약관·방침 버전 관리

- 파일 하나가 한 버전이에요: `src/content/legal/<terms|privacy>/<시행일>.md`
- `/terms`, `/privacy`는 시행일이 가장 늦은 버전을 보여주고, 이전 버전은 `/terms/2026-04-22`처럼 열려요.
  각 페이지 맨 아래 시행일 버튼으로 버전을 오갈 수 있어요. (이전 버전 페이지는 검색에 노출되지 않음)
- **새 버전 공개하기:** `next.md`(초안, `draft: true`라 사이트에 안 나옴)를 시행일 이름(예: `2026-12-20.md`)으로 바꾸고,
  `effective`에 같은 날짜를 넣고, `draft` 줄과 위쪽 `#` 주석을 지우고, 본문 마지막 시행일 문장을 고친 뒤 push.
- 앱이 여는 주소: 가입 화면 → `/terms`, `/privacy` / 설정 → `/legal` / Play Console 계정 삭제 URL → `/account-deletion`

## 로컬 실행

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # dist/ 생성
npm run preview   # 빌드 결과 확인
```

## TODO (확인 필요)

- [ ] **도움 기관 연락처** (정신건강위기상담전화 1577-0199 반영 완료, 나머지 확인 필요): `src/data/site.js`의 `HELP.contacts`에 공식 출처로 확인한 기관명·번호를 넣고 `verified: true`로 바꾸기. (그 전에는 화면에 표시되지 않음)
- [ ] 개인정보처리방침의 운영자 표기(`jeepark`)와 사이트 운영 주체(`청포도스튜디오`)를 맞출지 결정

## 배포 (Vercel)

1. GitHub에 push (`jeehwanhee/one-step-landing`)
2. Vercel → Add New → Project → 이 저장소 Import
   - Framework Preset: **Astro** (자동 감지), Build Command `npm run build`, Output `dist`
3. Deploy

## 서브도메인 연결: onestep.jeehwanhee.com

1. Vercel 프로젝트 → Settings → Domains → `onestep.jeehwanhee.com` 추가
2. jeehwanhee.com의 DNS 관리 화면(도메인을 산 곳, 또는 Cloudflare 등)에서 레코드 추가

   | Type | Name(Host) | Value |
   |---|---|---|
   | CNAME | `onestep` | Vercel 화면에 표시되는 값 (예: `cname.vercel-dns.com` 또는 프로젝트별 `xxxx.vercel-dns-xxx.com`) |

   - Vercel이 화면에 보여주는 값을 그대로 쓰세요.
   - Cloudflare를 쓴다면 프록시(주황 구름)를 끄고 **DNS only**로 두는 걸 권장해요.
   - 루트 도메인(jeehwanhee.com)이 이미 다른 곳에 연결돼 있어도 서브도메인 CNAME은 따로 추가하면 돼요.
3. 몇 분~최대 수 시간 뒤 Vercel 화면에 Valid Configuration이 뜨면 HTTPS 인증서가 자동 발급돼요.

## 배포 후 할 일

- Google Search Console에 `https://onestep.jeehwanhee.com` 등록 → `sitemap.xml` 제출
- 네이버 서치어드바이저에 사이트 등록 → 사이트맵 제출 (한국어 검색 노출)
- 카카오톡 공유 미리보기 갱신: [카카오 개발자 공유 디버거](https://developers.kakao.com/tool/debugger/sharing)에서 캐시 초기화
- 구조화 데이터 확인: [리치 결과 테스트](https://search.google.com/test/rich-results)
