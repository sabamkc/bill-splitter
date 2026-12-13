# Bill Splitter

[![CI and deploy](https://github.com/sabamkc/bill-splitter/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/sabamkc/bill-splitter/actions/workflows/ci-cd.yml)

**Live site:** https://sabamkc.github.io/bill-splitter/

Split a bill, plus tip, across up to 50 people. Every share is exact to the cent, and the shares always add up to the total.

## Features

- Enter a bill amount, a tip percentage and the number of people.
- Clear, linked validation messages. Errors are announced to screen readers.
- Works with the keyboard and at phone width.
- Light and dark colour schemes.

## Getting started

Requirements: Node.js 24.23.0 (see `.nvmrc`) and npm 11.

```bash
nvm use
npm ci
npm run dev
```

Open http://localhost:5173/bill-splitter/.

## Scripts

| Command                 | What it does                                          |
| ----------------------- | ----------------------------------------------------- |
| `npm run dev`           | Start the development server                          |
| `npm run build`         | Typecheck and create the production bundle in `dist/` |
| `npm run preview`       | Serve the production bundle locally                   |
| `npm run typecheck`     | TypeScript type checking (strict mode)                |
| `npm run lint`          | ESLint with type-aware rules, zero warnings allowed   |
| `npm run format`        | Format all files with Prettier                        |
| `npm run format:check`  | Fail if any file is not formatted                     |
| `npm run test`          | Run the test suite once                               |
| `npm run test:watch`    | Run tests in watch mode                               |
| `npm run test:coverage` | Run tests with coverage thresholds                    |
| `npm run check`         | Everything CI runs, except the dependency audit       |

## Project structure

```text
src/
  lib/          Pure business logic (no React). money, parseAmount, splitBill
  components/   React UI and its tests
  test/         Shared test setup
docs/adr/       Architecture Decision Records
.github/        CI/CD pipeline, Dependabot, code owners, PR template
```

## Quality standards

- **Strict TypeScript** with `noUncheckedIndexedAccess` and `noImplicitOverride`.
- **Money as integers.** All amounts are cents, never floating-point dollars. See [ADR 0001](docs/adr/0001-store-money-as-integer-cents.md).
- **Coverage thresholds:** 90% for lines, functions and statements, and 85% for branches.
- **Accessibility:** axe-core checks (colour contrast excluded) run in the App and BillSplitter tests.
- **Pinned dependencies:** exact versions, a committed lockfile, and a 7-day minimum release age, which Dependabot's cooldown also enforces for automated updates. See [ADR 0003](docs/adr/0003-toolchain-and-dependency-policy.md).

## Deployment

Every pull request runs the `verify` job. A merge to `main` runs the same checks and then deploys to GitHub Pages. Hosting and the reasons for it are in [ADR 0002](docs/adr/0002-host-on-github-pages-via-actions.md).

## Security

The app has no backend and sends no data anywhere. The production build sets a strict Content Security Policy. To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow, commit style and review rules. Release history is in [CHANGELOG.md](CHANGELOG.md).

## Licence

[MIT](LICENSE)
