# Contributing

Thanks for helping improve Bill Splitter. This guide covers how changes get from an idea to production.

## Setup

```bash
nvm use            # reads .nvmrc (Node 24.23.0)
npm ci             # installs exact versions from package-lock.json
npm run dev        # starts the app at http://localhost:5173/bill-splitter/
```

## Workflow

1. Create a branch from an up-to-date `main`: `feat/<short-name>`, `fix/<short-name>` or `chore/<short-name>`.
2. Write the test first where practical, then the code.
3. Run `npm run check` before you push. It runs the same checks as CI, except the dependency audit (`npm audit --audit-level=moderate`), which CI runs separately.
4. Open a pull request using the template. CI job `verify` must pass.
5. Squash-merge once approved and green. Merges to `main` deploy automatically.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/), for example:

- `feat: add tip percentage input`
- `fix: reject bill amounts with three decimal places`
- `chore: bump vitest to 5.x`

## Standards

- **Dependencies:** pin exact versions. Do not adopt a release until it is at least 7 days old. Update through Dependabot pull requests.
- **Types:** keep `strict` on. Do not use `any`, and do not silence lint rules without a comment that explains why.
- **Money:** use `Cents` (integers) for all amounts. Never use floating-point dollars.
- **Accessibility:** every interactive element needs a visible label, a visible focus style, and keyboard support. Errors must be linked to their field.
- **Security:** no secrets in the repository. No third-party scripts or network calls without an ADR and a CSP update.
- **Decisions:** record significant decisions as an ADR in `docs/adr/`.

## Reviews

Code owners (see `.github/CODEOWNERS`) review every change. Keep pull requests small enough to review in one sitting.
