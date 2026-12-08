// Cloudflare Worker: serves the built site from dist/ and answers Lázaro's chat at /api/spirit.
import { answer } from '../api/spirit.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/spirit') {
      if (request.method !== 'POST') {
        return Response.json({ error: 'method_not_allowed' }, { status: 405, headers: { Allow: 'POST' } });
      }
      let input;
      try { input = await request.json(); } catch { input = null; }
      const { status, body } = await answer(input, env);
      return Response.json(body, { status });
    }
    return env.ASSETS.fetch(request);
  },
};
