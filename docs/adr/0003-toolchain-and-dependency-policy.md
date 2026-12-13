# 0003: Toolchain and dependency policy

- **Status:** Accepted
- **Date:** 2026-12-13

## Context

Choosing tool versions for an enterprise project means checking the whole toolchain, not one package at a time. Three conflicts came up when the versions were pinned:

1. `typescript-eslint@8.74` supports TypeScript below 6.1. TypeScript 7 is therefore not yet supported by the linter.
2. `eslint@9` is out of support and npm prints a deprecation warning for it.
3. `eslint-plugin-jsx-a11y@6.10.2` supports ESLint 9 at most and does not support ESLint 10.

`jsdom@31` supports Node `^22.22.2`, `^24.15.0` and `>=26`. The project pins Node 24.23.0 so that every machine and CI run uses the same patch release. An earlier local Node 24.12 failed the `jsdom` engine check, which is how the mismatch was found.

## Decision

- **Node.js 24.23.0** is pinned in `.nvmrc`. `engines` with `engine-strict` refuses installs on any older Node version.
- **Exact versions** only (`save-exact=true`). The lockfile is committed, and CI installs with `npm ci`.
- **Seven-day minimum release age.** A new version is adopted only once it is at least 7 days old. Supply-chain compromises are often detected and yanked within days.
- **TypeScript 6.0.x**, not 7.x, until `typescript-eslint` supports it.
- **ESLint 10**, the newest supported major, with `typescript-eslint` type-checked rules and `react-hooks` and `react-refresh` plugins.
- **`eslint-plugin-jsx-a11y` is not used** for now. Accessibility is tested with `axe-core` on rendered markup in the App and BillSplitter tests. ErrorBoundary has no axe test because its fallback is a single paragraph. Reinstate the plugin once it supports ESLint 10.
- **Vitest + Testing Library + axe-core** for tests, with coverage thresholds of 90% (lines, functions, statements) and 85% (branches).
- **Prettier** for formatting. Its check runs in CI.
- **Dependabot** runs weekly, with a 7-day cooldown on npm and GitHub Actions updates.
- **Dependency audit** fails on moderate or higher advisories, both locally (`.npmrc`) and in CI, so the two always agree.

## Consequences

- Upgrades are deliberate. Each major change needs a new ADR or an update to this one.
- The TypeScript and jsx-a11y choices must be revisited when the linter ecosystem catches up. Watch the `typescript-eslint` peer range and the `eslint-plugin-jsx-a11y` release notes.
- Local development needs the pinned Node version. Using `nvm use` picks it up automatically.
