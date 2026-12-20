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
| Studio and apps | `/` | `/en/` |
| Globepedia introduction | `/apps/globepedia/` | `/en/apps/globepedia/` |
| Globepedia privacy policy | `/apps/globepedia/privacy/` | `/en/apps/globepedia/privacy/` |
| App privacy index | `/privacy/` | `/en/privacy/` |

Studio and app copy is maintained in `app/site-copy.ts`. Published apps and
their routes are registered in `app/links.ts`. Maintain both language variants
when adding a page, and keep the marketing copy aligned with released features.

## Globepedia privacy policy

Keep the current policy at the stable URL above. Before revising it, save the
previously published text as a dated snapshot under `app/_policies/`, add the
dated page and register it in `globepedia-revisions.ts`. In that same file, set
the new effective date. Publish a summary of the changes and links to the
archived policies from the current policy in both languages.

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

Until the app introduction is approved, Balpoom is excluded from `APPS`,
the home page, privacy directory, and sitemap. Legal pages use noindex
metadata and still load directly for the app and store reviewers.
On approval, add the introduction and registration, include the policy
paths in the sitemap, and remove the temporary noindex metadata.

## Unpublished apps

Keep unpublished app drafts outside this public repository. Publish legal resources separately when approved. Keep introduction routes
out of `app/` and metadata out of `APPS` until app publication is approved.
Hiding only the home-page link does not prevent direct URL access.

At launch, restore the approved introduction page, set the release label and
real store URLs, and register the app in `APPS`. Check that advertised features
are available before publishing. App screenshots remain managed in the stores.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes to GitHub Pages.

Note: GitHub Pages must stay on `build_type: workflow`. If it reverts to
`legacy`, Jekyll will render this README as the homepage.
