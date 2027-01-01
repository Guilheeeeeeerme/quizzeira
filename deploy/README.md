# Quizzeira — production deployment

The live public surface is the static Concurseria guest at `https://concurseria.gflab.dev`.

| Path | Role |
| --- | --- |
| `apps/guest` | Static demo: fixture, no API, no login |
| Operator SSH | Copy `apps/guest/dist` to `/opt/concurseria-guest/releases/<sha>` on the Hostinger VPS |
| Caddy | `file_server` behind `concurseria.gflab.dev` |
| `.github/workflows/deploy.yml` | Dispatch-only refusal of the retired Dokploy path |
| `.github/workflows/pages.yml` | Dispatch-only guest build; refuses Pages and the edge Worker |

`compose.prod.yml`, Dockerfiles, and `migrate.sh` describe the retired API/worker stack. Do not use them to publish the guest. Do not call a Dokploy webhook. Do not poll `api.concurseria.ferredemo.dev`. Do not recreate `quizzeira-web`.

## Guest rollback

Repoint `/opt/concurseria-guest/current` to the previous release directory. If the hostname must come down, remove only the `concurseria.gflab.dev` Caddy block and the Hostinger A record. Leave the other live `gflab.dev` hosts untouched.
