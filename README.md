# elninjo-github-app

## Local dev

Run the Worker locally with:

```sh
npx wrangler dev
```

Apply the initial D1 migration to the remote database once:

```sh
npx wrangler d1 migrations apply bin --remote
```

Set the admin token as a secret before using the protected post routes:

```sh
npx wrangler secret put ADMIN_TOKEN
```

## Deploy

Two Workers deploy from `main` through Cloudflare Workers Builds, each with its
own config file:

| Worker | entry | config | deploy command |
| --- | --- | --- | --- |
| Posts API | `src/index.js` | `wrangler.jsonc` | `npx wrangler deploy` |
| GitHub App | `index.js` | `wrangler.github-app.jsonc` | `npx wrangler deploy --config wrangler.github-app.jsonc` |

Apply the D1 schema to the remote database once:

```sh
npx wrangler d1 execute DB --remote --file migrations/0001_init.sql
npx wrangler d1 execute DB --remote --file migrations/0002_github_events.sql
```

Both Workers bind the same D1 database as `DB`.

The GitHub App worker keeps OAuth state and installation tokens in KV. Create the
namespace once, then uncomment the `kv_namespaces` block in
`wrangler.github-app.jsonc` with the id it prints:

```sh
npx wrangler kv namespace create ELNINJO_KV
```

Secrets are set per Worker and never committed:

```sh
npx wrangler secret put ADMIN_TOKEN
npx wrangler secret put GITHUB_APP_ID --config wrangler.github-app.jsonc
npx wrangler secret put GITHUB_PRIVATE_KEY --config wrangler.github-app.jsonc
npx wrangler secret put GITHUB_WEBHOOK_SECRET --config wrangler.github-app.jsonc
npx wrangler secret put GITHUB_CLIENT_ID --config wrangler.github-app.jsonc
npx wrangler secret put GITHUB_CLIENT_SECRET --config wrangler.github-app.jsonc
```