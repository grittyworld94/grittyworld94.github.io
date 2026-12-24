# grittyworld94.github.io

Official website for **grittyworld** (그릿한세상).

Live: https://grittyworld94.github.io/

## Stack

- Next.js 16 (App Router, `output: 'export'` — fully static)
- MDX for app privacy policies
- Plain CSS (`app/globals.css`), no UI framework

## Development

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # static output -> out/
```

## Korean and English pages

Korean is the default. English pages use the `/en/` prefix, and the language
links in the header open the equivalent page in the other language.

| Page | Korean | English |
| --- | --- | --- |
| Studio and featured works | `/` | `/en/` |
| Published apps and games | `/works/` | `/en/works/` |
| Globepedia introduction | `/apps/globepedia/` | `/en/apps/globepedia/` |
| Globepedia privacy policy | `/apps/globepedia/privacy/` | `/en/apps/globepedia/privacy/` |
| Upcoming account-services policy | `/apps/globepedia/privacy/account-services/` | `/en/apps/globepedia/privacy/account-services/` |
| Globepedia terms | `/apps/globepedia/terms/` | `/en/apps/globepedia/terms/` |
| Globepedia account deletion request | `/apps/globepedia/account-deletion/` | `/en/apps/globepedia/account-deletion/` |
| App privacy index | `/privacy/` | `/en/privacy/` |

Studio and work copy is maintained in `app/site-copy.ts`. The `WORKS`
catalog in `app/links.ts` contains only publicly approved apps and games.
Its order determines the first three featured works on the home page; the
all-works page groups entries by app or game and omits empty categories.
Each entry defines its introduction and policy route, icon, localized preview
art, platforms and available store links. Use the phone screenshot layout
for mobile previews or a single cover image for other works. Add Korean and
English copy, actual public artwork, an introduction and policy route before
registering a new work. The shared catalog also feeds the privacy index and
sitemap. The layout supports future games and different store destinations.
Keep the marketing copy aligned with released features.

## Globepedia privacy policy

Keep the current policy at the stable URL above. Before revising it, save the
previously published text as a dated snapshot under `app/_policies/`, add the
dated page and register it in `globepedia-revisions.ts`. In that same file, set
the new effective date. Publish a summary of the changes and links to the
archived policies from the current policy in both languages.

The account-services policy is available as an advance notice before the
account feature release. While `CURRENT_GLOBEPEDIA_POLICY_DATE` is null,
the December 5, 2026 policy remains in force at the stable privacy URL.
The notice, terms and deletion-request pages are available in both languages.
Set the agreed effective date only when the app account release and its
related disclosures are ready.

The August 13, 2026 archive preserves the Korean text published on Notion.
The app repository mentions an April 26, 2026 policy, but the published text
of that version has not been verified.

Once the pages are live, point the app and store metadata directly to the
Globepedia policy. The privacy index only lists links to app policies. Keep the
existing Notion URL accessible for users on older app versions and add a link
from it to the new policy.

## Balpoom legal documents

The three legal resources are available by direct URL before the app
introduction is published.

| Page | Korean | English navigation |
| --- | --- | --- |
| Privacy policy | `/apps/balpoom/privacy/` | `/en/apps/balpoom/privacy/` |
| Terms of service | `/apps/balpoom/terms/` | `/en/apps/balpoom/terms/` |
| Account deletion | `/apps/balpoom/account-deletion/` | `/en/apps/balpoom/account-deletion/` |

The Korean original is shown in both site locales since Balpoom targets
South Korea. Maintain the policy text in `app/_policies/balpoom-*-ko.mdx`
and the publication/effective dates in `balpoom-revisions.ts`. Confirm
the actual effective date at submission, synchronize `Legal.termsVersion`
and the app repository's policy copies, and keep all three stable URLs.
Before any later revision, preserve the previous effective text as dated
MDX files and accessible dated routes following the Globepedia archive
pattern. The existing Notion links remain available for older test builds.

Until the app introduction is approved, Balpoom is excluded from `WORKS`,
the home page, privacy directory, and sitemap. Legal pages use noindex
metadata and still load directly for the app and store reviewers.
On approval, add the introduction and registration, include the policy
paths in the sitemap, and remove the temporary noindex metadata.

## Unpublished apps

Keep unpublished app drafts outside this public repository. Publish legal resources separately when approved. Keep introduction routes
out of `app/` and metadata out of `WORKS` until app publication is approved.
Hiding only the home-page link does not prevent direct URL access.

At launch, restore the approved introduction page, set the release label and
real store URLs, and register the app in `WORKS`. Check that advertised features
are available before publishing. App screenshots remain managed in the stores.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes to GitHub Pages.

Note: GitHub Pages must stay on `build_type: workflow`. If it reverts to
`legacy`, Jekyll will render this README as the homepage.

### 글로브피디아 소개와 검색 유입

- 한국어 `/apps/globepedia/`, 영어 `/en/apps/globepedia/`에서 공개 버전의 기능을 소개한다. `world-map`, `geography-quiz`, `constellations`, `history` 하위 페이지가 있으며 검색용 본문은 정적 HTML로 내보낸다.
- 한·영 문구와 페이지 메타데이터는 `app/globepedia-discovery.ts`, 화면은 `app/_components/globepedia-discovery-view.tsx`, 스타일은 `app/globepedia.css`에서 관리한다. 스토어 주소는 `app/links.ts`, Play 유입 캠페인은 다운로드 버튼에서 주제·언어별로 생성한다.
- `public/globepedia/`는 기존 공개 앱의 실제 스크린샷을 압축한 WebP와 해당 화면으로 제작한 공유 이미지다. 글로브피디아 앱 저장소의 2.8.0·2.12.0 촬영본, 2.13.0 탐험팩 검증 및 홍보 촬영본을 이용했다. 새 앱 기능은 해당 기능이 공개된 뒤 소개에 반영한다.
- 새로운 주제를 추가할 때 양쪽 언어 본문, 고유 제목·설명·공유 이미지, 언어 링크와 사이트맵을 함께 검토한다. 공개 내용을 실제 수정했다면 사이트맵의 `lastModified`도 갱신한다. 검색·AI 검색 노출은 Search Console의 실제 색인과 검색 실적을 기준으로 확인한다. [검색 유입 검증과 배포 후 확인](docs/search-discovery.md)을 참고한다.

## Studio design

See [DESIGN.md](DESIGN.md) for the studio’s visual and content conventions.

The home and works pages use the light studio palette; Globepedia introduction
and topic pages use its dark product theme. The legal pages use the same shared
header, footer and light reading layout. The Wanted Sans WOFF2 heading font is a
subset of the SIL OFL-licensed font already used in Globepedia. Its license is
included in `public/fonts/OFL.txt`; the font stack falls back for characters
outside the subset.
