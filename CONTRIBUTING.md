# Contributing to SDS React (`@skygenesisenterprise/react-sds`)

Thank you for considering contributing to the official React implementation of the **Sky Design System (SDS)** by **Sky Genesis Enterprise**.

Before opening a pull request:

- Read [MIGRATION.md](./MIGRATION.md) for the current migration/rebrand state.
- Read [GOVERNANCE.md](./Governance.md) and follow the project's community expectations.
- Check [open issues](https://github.com/skygenesisenterprise/react-sds/issues) and comment on the one you plan to work on.

## Development setup

Requirements: Node.js 18+ and pnpm (see `packageManager` in `package.json`).

```bash
git clone https://github.com/skygenesisenterprise/react-sds.git
cd react-sds
pnpm install
```

Useful commands:

| Command             | Purpose                                          |
| ------------------- | ------------------------------------------------ |
| `pnpm build`        | Build generated assets/types and compile `dist/` |
| `pnpm storybook`    | Run Storybook locally                            |
| `pnpm test`         | Run unit/runtime tests (Vitest)                  |
| `pnpm lint:check`   | Run ESLint checks                                |
| `pnpm format:check` | Run Prettier checks                              |
| `pnpm format`       | Format the codebase                              |

> Storybook and integration demo apps consume `dist/`. Run `pnpm build` (or a watch build) when changing `src/`.

## Project layout

| Path                                            | Content                                                                                 |
| ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| `src/<Component>.tsx`                           | Component modules (subpath imports like `@skygenesisenterprise/react-sds/Button`)       |
| `src/sds/`                                      | SDS foundations and design token contracts                                              |
| `src/fr/`                                       | Legacy DSFR token helpers / CSS-derived types (kept for compatibility during migration) |
| `src/next-app-router/`, `src/next-pagesdir.tsx` | Next.js integration helpers                                                             |
| `src/native/`                                   | React Native / Expo foundation                                                          |
| `src/bin/`                                      | CLI tools (`react-sds`, asset helpers)                                                  |
| `stories/`                                      | Storybook stories                                                                       |
| `test/runtime/`                                 | Runtime/unit tests                                                                      |
| `test/integration/`                             | Integration demo apps (CRA, Vite, Next.js)                                              |

## Contribution guidelines

- **Discuss before large changes.** Open or comment on an issue first.
- **Keep PRs focused.** One logical change per PR.
- **Preserve compatibility.** Do not remove DSFR dependencies or rename `fr-*` classes unless a documented migration step requires it.
- **Use the link abstraction** (`getLink()`) for components that render links.
- **Support controlled and uncontrolled patterns** where relevant.
- **No hard-coded user-facing strings** in components; use the i18n mechanism.
- **Accessibility is required** (keyboard, focus, ARIA, labels; WCAG 2.2 AA target).
- **Use tokens/foundations** instead of hard-coded visual values when possible.
- **Add/update tests** for behavior changes (`pnpm test`).

## Component conventions

- One component per module in `src/`.
- Export both named and default exports where the existing pattern does.
- Re-export generic components from `src/index.ts` unless they require optional peer dependencies.
- Keep Storybook stories up to date for public component changes.

## Local linking

```bash
pnpm build
node scripts/link-in-external-project.js /absolute/path/to/your-project
# keep compiler watch running while editing:
npx tsc -w -p src
```

## Reporting issues

- Bugs / feature requests: [GitHub issues](https://github.com/skygenesisenterprise/react-sds/issues)
- Security vulnerabilities: **do not** open a public issue. See [SECURITY.md](./SECURITY.md).

## Upstream attribution

This repository contains SDS rebrand work and also preserves upstream legal/historical attribution (including React DSFR and Etalab/DSFR origins) where applicable. Do not remove attribution notices required by upstream licenses.
