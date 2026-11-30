# Cursor deploy note: Career Crossroads explorer (30 Nov 2026)

The page side is live on GitHub Pages. Career Crossroads (Nest Plus) now calls a new route on the **`lilbird-chat`** worker. Until this is deployed, members who reach the possibilities step see "lil' bird could not reach the possibilities just now" and keep their answers.

## 1. Copy files beside the `lilbird-chat` worker source

- `nest/career-explore.js` (new)
- `nest/nest-guide.js` (updated: the Guide hands career questions to Career Crossroads and can offer it in its first reply; it still never lists careers itself)

Keep imports as plain relative paths (no `?v=`).

## 2. Add the route

Next to the existing `/guide` route, using the same context object you already pass to `handleNestGuide`:

```js
import { handleCareerExplore } from './career-explore.js';

if (url.pathname === '/career/explore' && request.method === 'POST') {
  return handleCareerExplore(request, env, { origin, allowedOrigins, corsHeaders, jsonResponse });
}
```

It does its own sign-in and Nest Plus check (same products as the Guide: `nest_plus`, `coaching`, `life_change_intensive`), uses `env.ANTHROPIC_API_KEY`, and the existing `CHAT_RATE_LIMITER` with key `career:<user id>`. The OPTIONS preflight must allow `Authorization` and `Content-Type` (it already does for `/guide`).

Model: `claude-sonnet-4-6` (same as Journey reflect), up to 2,200 output tokens. One run of the tool is two calls, three or four if someone asks for a different set.

## 3. Redeploy `lilbird-chat`

## 4. Check

Signed in as a Nest Plus member: My Journey → Career Crossroads → answer the four questions → "Show me possibilities". Expect five cards in about 20 to 40 seconds. React to one or two, answer the question, "Build my next steps". Expect strategies and an experiment with a date. Save, and it appears in My Journey with "Leaning in" and the experiment as the next step.

In My Guide, send "What careers might suit me? I'm stuck." Expect a short reply offering the Career Crossroads card in the first answer, with no list of careers.

## Still open from 6 Nov

Section 3b of `docs/CURSOR-DEPLOY-2026-11-06-career-path.md` (the tightened Solo paragraph in `worker-solo`). If it is already done, nothing to do.
