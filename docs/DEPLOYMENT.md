# Quizzeira — deployment

The public guest MVP is a static Concurseria site on Hostinger: DNS `concurseria.gflab.dev`, Caddy on the VPS `82.25.74.147`, files under `/opt/concurseria-guest/current`. There is no login, API, Postgres, crawler, Gemini, JEV, or edge Worker on this public surface.

The retired Dokploy / `ferredemo.dev` stack is not a deploy path. Do not restore `app.concurseria.ferredemo.dev` or `api.concurseria.ferredemo.dev`. Cloudflare Pages is not a publication target. Do not recreate `quizzeira-web`.

## What runs where

| Place | What |
| --- | --- |
| Public guest | `https://concurseria.gflab.dev` — static `apps/guest` build |
| DNS | Hostinger A `concurseria.gflab.dev` → `82.25.74.147` |
| Edge | Shared Caddyfile `/opt/decision-service/Caddyfile`, `file_server` of the guest dist |
| Operator publish | SSH copy of `apps/guest/dist` to `/opt/concurseria-guest/releases/<sha>` and symlink `current` |
| GitHub Actions | `deploy.yml` and `pages.yml` are `workflow_dispatch` only and fail closed. They do not deploy Dokploy, GHCR, Pages, or the watchdog Worker |

Publication is an operator step. A push to `main` does not put the guest on the VPS. Test workflows `pipeline-v2.yml` and `no-listing-trivia.yml` may still run; they are not deploys.

## Local guest

```bash
npm run test:guest
npm run build:guest
npm run preview -w @quizzeira/guest
```

The visitor sees Concurseria / Gourmet, three demo topics, and up to five read-only questions. The public fixture has no answer key.

## Rollback

Point the `current` symlink at the previous release SHA, or remove the Caddy site block and the `concurseria` DNS A record. Do not restore `ferredemo.dev` hosts. Do not republish Pages.

## Retired stack

`deploy/compose.prod.yml`, GHCR images, VPS Postgres schemas, and the old Dokploy webhook remain in the repository as historical source. They are not the live guest path.
