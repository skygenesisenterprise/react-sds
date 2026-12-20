# SDS React Documentation Source

This directory contains the documentation site source for `@skygenesisenterprise/react-sds`.

## Status of inherited content

Most content under `docs/content/` is inherited Notploy / SGE Console documentation (approximately 570 files) and is unrelated to the React library. It remains here temporarily as inherited technical content and **must be replaced with SDS React documentation**.

Do not treat existing topic pages as authoritative for SDS React. Active metadata (site name, navigation, package identity, repository links, sitemap/robots/llms routes) has been updated to SDS React / Sky Genesis Enterprise; topic pages are pending replacement.

## Development

```bash
pnpm --filter @skygenesisenterprise/react-sds-docs dev
# or from this directory
pnpm dev
```

## Build

```bash
pnpm --filter @skygenesisenterprise/react-sds-docs build
# or from this directory
pnpm build
```

## Documentation generation

The existing Fumadocs setup and generation scripts remain. They currently reference inherited API/CLI topics and should be repointed to SDS React content as part of the documentation replacement work.
