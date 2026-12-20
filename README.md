# Sky Design System (SDS) React

Official React and React Native toolkit for the **Sky Design System (SDS)** by **Sky Genesis Enterprise**.

This package provides typed, accessible components and design foundations for building SDS-aligned web and native interfaces.

## Package

- Package: [`@skygenesisenterprise/react-sds`](https://www.npmjs.com/package/@skygenesisenterprise/react-sds)
- Repository: [skygenesisenterprise/react-sds](https://github.com/skygenesisenterprise/react-sds)
- Documentation source: [`docs/`](./docs) (inherited content; see docs README for status)

## Installation

```bash
npm install @skygenesisenterprise/react-sds
```

```bash
pnpm add @skygenesisenterprise/react-sds
```

```bash
yarn add @skygenesisenterprise/react-sds
```

## Usage

Import components from the package root or from component subpaths:

```tsx
import { Button, Alert } from "@skygenesisenterprise/react-sds";
// or
import { Button } from "@skygenesisenterprise/react-sds/Button";
```

For Next.js and native-specific entry points, see the package exports and the documentation in this repository.

## Development

```bash
pnpm install
pnpm build
pnpm test
pnpm lint
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for local development and contribution guidance.

## Project status

This repository is the rebranded React implementation of the Sky Design System. The migration preserves legacy technical compatibility where required (including `fr-*` class compatibility and upstream dependency handling) while moving active project identity to Sky Genesis Enterprise.

## Upstream attribution

This project builds on and preserves attribution for upstream work, including:

- Original upstream React implementation maintainers: [codegouvfr/react-dsfr](https://github.com/codegouvfr/react-dsfr)
- Upstream design-system package by Etalab / Direction interministérielle du numérique (DINUM): [@gouvfr/dsfr](https://github.com/GouvernementFR/dsfr)

Historical references to previous project names may remain in changelog/history where they provide legal or migration context.

## License

See [LICENSE](./LICENSE). Licensing/metadata discrepancies should be resolved by maintainers (see `publiccode.yml` note).
