# Version 2.0 preview

Issue #75. Branch: `codex/v2.0-tests`, based on the preserved next UI.
Public entry: https://skipthetrip.info/teste2_0/ .

The EasyPanel Compose service `personal_projects/skip-the-trip-v2` uses
`compose.v2-test.yml` from this branch, with a dedicated `V2_POSTGRES_PASSWORD`
and the exact deployed commit as `APP_REVISION`. Enable **Create .env file**
in the Compose environment editor so Docker Compose can interpolate them. There is no automatic deploy:
pushes update the branch; a reviewed revision is deployed explicitly.

Configure a domain route with host `skipthetrip.info`, path `/teste2_0`, destination
Compose service `web`, HTTP port 80, destination path `/`. Nginx removes the
preview prefix internally because EasyPanel forwards it unchanged. Vite's base
and BrowserRouter keep navigation, lazy chunks, icons and API requests under
`/teste2_0/`. The root web image returns 404 for this reserved prefix when a
request reaches it directly. Keep the two EasyPanel routes separate.

The web image pins its upstream to the unique Compose service `skip-the-trip-v2-api`.
Do not use the generic `server` name here: web also joins EasyPanel's shared
network, where the current beta has the same generic service alias.

The preview has its own PostgreSQL volume and database, no published database
or API ports, a distinct anonymous identity cookie, and browser preferences
namespaced by base path. Analytics and remote telemetry exporters are unset.
Daily retention removes records older than 30 days. Public test data can be
read by anyone with the URL; this is a separate testing environment, not an
access-controlled private beta.

Demo voting is enabled by default on the isolated preview. Visitors can vote
remotely through the mobile experience, and the app explains that location
verification is disabled. Browser identity, cooldowns and idempotency still
apply. The preview's reports remain in its own database. Set
`V2_DEMO_VOTING=false` and rebuild both the web and API services to test HH5
location verification. Browser simulations do not establish physical-device
GPS behavior.

Verify a deployed SHA:

```sh
APP_REVISION=<full-sha> VERIFY_BASE_URL=https://skipthetrip.info/teste2_0 node scripts/verify-release.mjs
```

Before and after each preview deployment, run the verifier for the root with its
independently approved release SHA and `VERIFY_BASE_URL=https://skipthetrip.info`.
To release the application at the root, use the approved `main` revision and
the [root deployment procedure](../easypanel.md). Deploy each environment with
its own Compose file and provider configuration.
Rollback a preview by setting its source ref and `APP_REVISION` to the previous
preview SHA, then deploying only `skip-the-trip-v2`. The root beta is independent.

## Temporary owner test location

The test location is used when proximity verification is enabled.

Issue #76 adds private provider variables `V2_LOCATION_LATITUDE` and
`V2_LOCATION_LONGITUDE` (decimal degrees). With no override, the preview uses
the default HH5 center. Overrides apply only to the preview API. The radius
remains 500 m, maximum accepted accuracy remains 100 m, and cooldown remains
unchanged. Keep precise owner-supplied test coordinates in the private provider
environment; do not commit them. Remove these two provider variables and
redeploy the preview to restore its default HH5 center before wider testing.
