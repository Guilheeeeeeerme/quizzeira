<p align="center">
  <img src="branding/quizzeira.svg" alt="Concurseria" width="72" height="72" />
</p>

# Concurseria

**Gourmet** exam study for open public contests. Product brand for users; engineering repo and infra project key remain `quizzeira`.

Concurso-only study platform: continuous **Ingestion** of public exams → **Extraction/Generation** into a draft Question bank → **Eval** publish gate → **Sampling** into study pills. Grading via `quiz-corrector`.

## Live

| Application | URL |
| --- | --- |
| Guest demo | https://concurseria.gflab.dev |

Static guest on Hostinger. No login, API, or crawler. Retired `*.concurseria.ferredemo.dev` hosts stay offline.

## Technical docs (GitHub Pages)

**https://guilheeeeeeerme.github.io/ferredemo-docs/** — shared ecosystem docs (`/en/quizzeira/…`). Hosted in dedicated repo [`ferredemo-docs`](https://github.com/Guilheeeeeeerme/ferredemo-docs).

## AI engineering (audit-honest)

| Capability | Status |
| --- | --- |
| Three planes (Discovery / Content / Study); workers use **runLoop** (not BullMQ) | **VERIFIED** |
| Intervals 60s study/quality/corrector, 120s content-worker, 30m crawler; Eval 0.8/0.5; BANK_READY≥5; MIN_KU/TARGET 4/12; PUBLISHED_TARGET 40 | **VERIFIED** |
| Gemini + JEV direct; no question-bank seed | **VERIFIED** |
| Embeddings 768d | **VERIFIED** |
| `searchChunks` in generation / `googleSearch` | **UNUSED** |
| Full semantic RAG on gen path | **NOT FOUND** |
| `specs/001` / compose vs sample | **PARTIAL** — crawler SoT is `docs/crawler-redesign-spec.md` |

Guardrails: [`docs/guardrails.md`](docs/guardrails.md). Concepts: [`docs/ai-swe-concepts.md`](docs/ai-swe-concepts.md).

## Architecture snapshot

| Plane | Apps | Store |
| --- | --- | --- |
| Discovery | `discovery-api`, `discovery-crawler` | VPS Postgres (`quizzeira_discovery`) + R2 objects |
| Content | `content-api`, `content-worker`, `content-quality` | VPS Postgres (`quizzeira_content`) + pgvector |
| Study | `api`, `web`, `quiz-corrector` | VPS Postgres `quizzeira_study` + per-app Redis |

Brand mark: [`branding/quizzeira.svg`](branding/quizzeira.svg) — exam card + Eval check gate (filename kept for engineering continuity).

## What stays `quizzeira`

Package names (`@quizzeira/*`), GHCR images (`ghcr.io/…/quizzeira/…`), Compose project, Postgres schemas (`quizzeira_*`), scoped `INTERNAL_API_KEY_*`, and most operator docs still use the engineering name. User-facing UI, titles, and public hosts use **Concurseria**.

## Quick start

```bash
# Single .env — configure DATABASE_* for your development target.
cp .env.sample .env
# Replace the sample's tunnel placeholders before startup; Quizzeira is not on Supabase.
docker compose up --build
```

User seed only (no question-bank seed):

```bash
npm run db:seed -w @quizzeira/api
```

## Deeper docs

- Agent map: [`CLAUDE.md`](CLAUDE.md) · [`AGENTS.md`](AGENTS.md)
- Crawler SoT: [`docs/crawler-redesign-spec.md`](docs/crawler-redesign-spec.md)
- Production guest: static files on Hostinger Caddy at `https://concurseria.gflab.dev` (see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md))

## Deployment

The guest is published by the operator onto Hostinger Caddy. `deploy.yml` and `pages.yml` do not deploy Dokploy, Pages, or the edge Worker. Details: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
