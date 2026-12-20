# Sky Genesis Enterprise — Website Template

A realistic institutional and corporate Next.js preview that consumes the local
`@skygenesisenterprise/react-sds` package through the pnpm workspace.

The template is a consumer only. Header, Footer, navigation, hero, cards,
buttons, breadcrumbs, alerts and form controls come from React SDS.

## Run from the repository root

```bash
pnpm install
pnpm dev:website
pnpm build:website
```

You can also use the package filter directly:

```bash
pnpm --filter @skygenesisenterprise/website-template dev
pnpm --filter @skygenesisenterprise/website-template build
pnpm --filter @skygenesisenterprise/website-template typecheck
```

`pnpm dev:website` builds React SDS once, starts `tsc -w -p src`, mirrors
stylesheet and asset edits into `dist/`, and starts Next.js. TypeScript changes
in the library are therefore visible in the preview without publishing. If the
watcher cannot follow a stylesheet change on your platform, run `pnpm build`
once while the preview runs.

## Styling

There is no application `globals.css`. Everything visual comes from:

- `@skygenesisenterprise/react-sds/main.css`, imported once in `app/layout.tsx`;
- React SDS layout and content components;
- DSFR grid and spacing utility classes already shipped in the package CSS.

## Routes

All routes are locale-aware (`/fr/...` and `/en/...`):

- `/` — home page
- `/products` — product catalogue
- `/solutions` — cloud, software, cybersecurity and sovereignty
- `/developers` — documentation-style page with summary and code blocks
- `/news` and `/news/[slug]` — newsroom and article pages
- `/about`, `/contact`
- `/sitemap`, `/legal/terms`, `/legal/privacy`, `/legal/accessibility`, `/legal/cookies`

## Configuration

- `lib/site-config.ts` — identity and locales
- `lib/site-structure.ts` — primary navigation, mega menu, footer columns, legal routes
- `lib/home-content.ts` — product, editorial, solution and news collections
- `messages/fr.json`, `messages/en.json` — all labels and editorial content

## Integration notes

- `@skygenesisenterprise/react-sds` is declared as `workspace:*` and marked
  `private` in the template.
- `components/common/SdsProvider.tsx` wraps the SDS Next.js provider and links
  it to next/link through `SdsLink`.
- `components/common/SdsClient.tsx` is a client boundary that re-exports library
  components that use hooks but do not yet declare `"use client"`. It contains
  no replacements.
- The header and footer wrappers only translate configuration into props. Each
  page keeps its content in server components; only the chrome, locale switcher
  and contact form are client components.

## Known limitations

- The contact form is local-only and sends no data.
- No full accessibility audit has been run on the template.
- Some React SDS legacy components still need an application client boundary in
  Next.js App Router.
