# 0002: Host on GitHub Pages, deployed by GitHub Actions

- **Status:** Accepted
- **Date:** 2026-12-13

## Context

The app is a static single-page site with no backend, no database and no user accounts. It needs free hosting that is auditable and needs no new third-party account or secrets.

## Decision

- Host on **GitHub Pages**, using the **GitHub Actions** source (not a branch).
- Deploy **only from `main`**, and only after the `verify` job passes (`.github/workflows/ci-cd.yml`).
- Pin every third-party action to a full commit SHA, with the version in a trailing comment.
- Use least-privilege `permissions` per job. The deploy job uses OIDC (`id-token`) and needs no stored secrets.
- Set a **production Content Security Policy** through a `<meta>` tag. The Vite plugin in `vite.config.ts` injects it at build time, and it is absent in development.

## Consequences

- No custom response headers. GitHub Pages cannot set `frame-ancestors`, `X-Frame-Options` or HSTS. The CSP and the absence of third-party code reduce the risk.
- Pages on a free plan needs a **public** repository.
- If the app later needs a backend, server-side headers or private hosting, this decision should be revisited with a new ADR.
