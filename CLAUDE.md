# Working on this repo

## Credentials: never ask for keys
Use the connections that are already set up (MCP connectors such as Cloudflare, Vercel, Supabase, GitHub, and the plugins). Do not ask the owner for API keys or tokens, and do not open credential forms. If a connector can't do something, say what is blocked instead of asking for a key.

## Deploying (Cloudflare)
- The site runs as the Cloudflare Worker `haras-la-alhambra` (https://haras-la-alhambra.marvinmcv.workers.dev), set up in `wrangler.jsonc`: `worker/index.js` serves `dist/` and answers Lázaro at `/api/spirit`.
- Cloudflare Workers Builds is linked to this GitHub repo: a push to the default branch (`claude/happy-thompson-o6ejn6`) builds (`npm run build`) and deploys (`npx wrangler deploy`) by itself. To change which branches deploy, update the build trigger through the Cloudflare MCP connector (`/accounts/{account_id}/builds/triggers/{trigger_uuid}`).
- Lázaro's keys (`NVIDIA_API_KEY`, optional `ANTHROPIC_API_KEY`) are Worker secrets set in the Cloudflare dashboard, never in the code.
