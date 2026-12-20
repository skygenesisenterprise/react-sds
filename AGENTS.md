# Agent Guidelines

## Project

- Project: Sky Design System (SDS) React
- Package: `@skygenesisenterprise/react-sds`
- Maintainer: Sky Genesis Enterprise
- Repository: https://github.com/skygenesisenterprise/react-sds

## Build Commands

- `pnpm install` - Install dependencies
- `pnpm build` - Build the library
- `pnpm test` - Run tests
- `pnpm lint:check` - Run ESLint checks
- `pnpm format:check` - Run Prettier checks
- `pnpm storybook` - Run Storybook locally

## Code Style

- Use TypeScript with strict mode enabled.
- Import React with: `import * as React from "react"`.
- Use `@/*` path aliases where configured.
- Follow existing component patterns and naming conventions.
- Use PascalCase for components and kebab-case for file names where applicable.
- Keep changes consistent with surrounding code and DSFR/SDS compatibility constraints.

## Rebrand / Compatibility Notes

- Active identity should use SDS / Sky Genesis Enterprise / `@skygenesisenterprise/react-sds`.
- Preserve upstream legal/historical attribution when required (React DSFR, Etalab, original maintainers).
- Do not remove DSFR dependencies or rename `fr-*` classes.
- Do not invent emails/domains; prefer verified Sky Genesis Enterprise GitHub/contact references already present in the repo.
