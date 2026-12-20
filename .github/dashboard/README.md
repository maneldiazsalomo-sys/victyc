# Panell privat de Victyc

- Pàgina: `/victyc/p/g948xbp83bnr/` (noindex, fora del sitemap, `Disallow: /victyc/p/` a robots.txt).
- Dades: `p/g948xbp83bnr/data.enc.json`, xifrat amb AES-256-GCM. Clau derivada de la contrasenya amb PBKDF2-SHA256 (600.000 iteracions).
- Recull: `.github/workflows/panel.yml` cada 3 hores executa `collect.mjs` (Node 22, sense dependències).

## Secrets de GitHub (Settings → Secrets and variables → Actions)

| Secret | Què és |
|---|---|
| `DASH_PASSWORD` | Contrasenya del panell (mínim 12 caràcters). |
| `IG_TOKEN` | Token d'accés de llarga durada de la API d'Instagram (permís `instagram_business_manage_insights`). |
| `SECRETS_ADMIN_TOKEN` | Opcional. Token de GitHub amb permís d'escriure secrets en aquest repo, per renovar `IG_TOKEN` sol abans que caduqui (60 dies). |

Cap clau no es desa al repositori.

## Google sense claus

GitHub Actions es connecta a Google amb federació d'identitat (projecte `victyc-panell`, pool `github`, proveïdor `victyc`, limitat al repo `maneldiazsalomo-sys/victyc`) i actua com `panell-lectura@victyc-panell.iam.gserviceaccount.com`, que té permís «Restringit» a Search Console. No hi ha cap clau de Google enlloc.
