# TokriQ household edition

[Open the household pilot](https://jadon0509.github.io/TokriQ/live/) · [Primary origin](https://tokriq-live.gardengnat32.chatgpt.site) · [Original pitch demo](https://jadon0509.github.io/TokriQ/)

## What to try

- Select **Digital Twin**. Log packs in Edit inventory, add an expiry date, then check supply, at-risk value and the proposed refill. The chart uses the packs you log. It cannot observe actual consumption.
- Search for **Healthy breakfast under ₹200**. Price limits apply to each pack. The default ranking combines product names, food categories, Hindi aliases, saved products and delivered orders. For local vector ranking, enable Semantic search. MiniLM runs in the browser after a model download. Its scores indicate text similarity. Check labels before making dietary decisions.
- In **Ask TokriQ**, try “breakfast” followed by “under 100”. Confirm the resulting list before checkout. For voice input select English or Hindi. Browser recognition can use a device speech service.
- **Trust & performance** reports API delays and failures measured on the current page, security signals and the latest active-day snapshot. **Account → Security** includes role-specific devices, an authenticator option and recovery. Sign-in signals are indicators for review.
- **Model operations** shows a weekly seasonal baseline after four days with deliveries, including one at least fifteen days old. Each estimate weights the last four matching weekdays at 65% and the daily average at 35%. Month-end projection uses committed spend and average delivered spend over 28 days. No projection appears until two deliveries are available.

## Deployment boundaries

GitHub Pages serves the React client at /TokriQ/live/. The public pilot API uses a Cloudflare worker and D1 with revision checks and polling. Invitations are role-specific bearer credentials. Do not publish invitation URLs or enter real addresses, payment data or sensitive photos. Each origin remembers its own invitation. Pages is for the educational pilot only. The server below is a separate deployment with separate data. This repository includes no live database or credentials.

```mermaid
flowchart TD
  C[Household browser] -->|Pilot| W[Worker]
  W --> D[(D1)]
  C -->|Independent deployment| N[Node API]
  N --> P[(PostgreSQL)]
  N --> R[(Redis)]
  R -->|Change event| N
  N -->|WebSocket invalidation| C
  N -->|Optional daily encrypted export| B[(Object storage)]
```

## Independent server

The complete frontend, decision modules, source assets, migrations, tests and locked dependencies are in [household-source.tar.gz](household-source.tar.gz). The editable twin.mjs, pulse.jsx and embeddings.mjs at the root override their archived copies at build time. Server entry points and deployment files are at the repository root. The original FastAPI pitch demo is separate.

To run locally with Docker Compose, set distinct random values in a secure environment. Save these keys securely before storing data. Never commit the values. The application does not expose the database or cache ports on the host.

```sh
export VAULT_KEY="$(openssl rand -hex 32)"
export DB_PASSWORD="$(openssl rand -hex 24)"
export METRICS_TOKEN="$(openssl rand -hex 32)"
docker compose up --build -d
curl -f http://127.0.0.1:8080/health
```

Open [the store](http://127.0.0.1:8080/) or [Swagger](http://127.0.0.1:8080/docs). Preserve the original vault key and database password across restarts. For a public deployment use a dedicated HTTPS origin and a reverse proxy supporting WebSocket upgrades. Set APP_ORIGIN to the complete origin without a trailing slash. Set TRUST_PROXY=1 only when a trusted proxy overwrites the forwarded client address. The single-container alternative uses Household.Dockerfile, DATABASE_URL, REDIS_URL, VAULT_KEY and APP_ORIGIN. Use private authenticated connections and TLS for remote services.

The optional GOOGLE_CLIENT_ID must be a Google web client authorized for that exact origin. The server verifies the ID token, audience, verified email and single-use nonce, then links a hashed Google subject to a customer room. This identity is an additional way to reopen a room. Role-based invitations and authenticator checks still apply. No Google client secret is used. See [Google ID token verification](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token).

## Recovery and monitoring

- Room state uses AES-GCM with a fresh IV and the room ID as associated data. Earlier pilot records are upgraded on authenticated access. Redis holds short-lived encrypted data keyed by authoritative revision. WebSockets send invalidation messages only, and clients re-read with their role credentials.
- The first activity of a UTC day writes one of seven rotating database snapshots. These snapshots share the database failure domain. The independent server also checks due orders each minute while running. The hosted pilot evaluates schedules at the next authenticated sync.
- For offsite exports configure S3_BUCKET, AWS_REGION, a separate BACKUP_KEY, optional S3_ENDPOINT and a workload identity or narrowly scoped AWS credentials. Configure retention at the destination. This small pilot exports the full dataset in memory, so larger deployments need streaming backups. Offsite exports are disabled until configured.
- To restore, initialize a fresh empty database with the independent server and stop it. Download the encrypted object privately. In the built application directory set RESTORE_DATABASE_URL to that empty database, use the original BACKUP_KEY and VAULT_KEY, then run `node restore.mjs path/to/snapshot.enc.gz`. Use a fresh Redis instance for the recovered deployment. Restore rejects non-empty destinations. Check the test environment before switching traffic.
- GET /health checks PostgreSQL and Redis. GET /metrics requires an Authorization bearer token matching METRICS_TOKEN. It returns process counters for errors, rejected requests, elapsed time, cache hits, sockets and backups. Counters reset on restart.

## Build and test

Use Node 24. Extract the source archive into an empty directory, then copy bundle-household.mjs, platform.mjs, snapshot.mjs, restore.mjs and verify-platform.mjs alongside package.json. Run npm ci, node bundle-household.mjs and the check*.mjs files. Integrations require disposable local PostgreSQL and Redis services. See the household workflow for the test environment. Use only synthetic data in CI.

Changes to main rebuild the Pages client. The integration workflow runs dependency checks and database tests and builds the independent Docker image. To trigger your own server after these checks, set the repository Actions secret TOKRIQ_DEPLOY_HOOK to a private HTTPS deployment hook that builds this repository using Household.Dockerfile. No external host is contacted when the secret is unset.
