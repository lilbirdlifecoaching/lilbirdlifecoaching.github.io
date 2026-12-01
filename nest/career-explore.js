/**
 * Career Crossroads explorer (Nest Plus).
 * Shared by the lilbird-chat worker (route POST /career/explore) and node tests.
 *
 * Two steps:
 *   map  -> five possibilities to test, grounded in the person's own words
 *           and what they have already learned in their Nest
 *   plan -> ways to move toward the one or two they leaned into, plus one
 *           small dated experiment
 *
 * Coaching posture stays: possibilities are guesses to test, never verdicts.
 * No salaries, no CVs or applications, no legal or financial advice.
 * Urgent work and money pressure points to 1:1 coaching with Luke.
 */

export const CAREER_PRODUCTS = ['nest_plus', 'coaching', 'life_change_intensive'];
export const CAREER_MODEL = 'claude-sonnet-4-6';
export const KINDS = ['same-field', 'neighbour', 'leap', 'reshape', 'wildcard'];
export const KIND_LABELS = {
  'same-field': 'Same field, new role',
  neighbour: 'A neighbouring field',
  leap: 'A bigger leap',
  reshape: 'Reshape or bridge',
  wildcard: 'Wildcard',
};
export const ANSWER_KEYS = ['constraints', 'energy', 'strengths', 'matters', 'dream', 'avoid'];

const PUBLIC_SUPABASE_URL = 'https://mebqqzbuwkogdxvnihrq.supabase.co';
const PUBLIC_SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1lYnFxemJ1d2tvZ2R4dm5paHJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5MTMzMjAsImV4cCI6MjA5MzQ4OTMyMH0.AzBotw2siyolNEbzd9cp4VT9FjBrGetiZxGOZsOGZVU';

const FIELD_MAX = 2000;
const CONTEXT_MAX = 9000;
const BANNED = /\b(synergy|leverage|tapestry|delve|resonate|navigate)\b/gi;

export function careerAllowed(products) {
  const owned = new Set((products || []).map((item) => String(item || '')));
  return CAREER_PRODUCTS.some((product) => owned.has(product));
}

export function clip(value, max) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
}

/** Plain text for the page: no em dashes, no markup, no banned words. */
export function tidy(value, max) {
  return clip(value, max)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\*\*/g, '')
    .replace(/\s*—\s*/g, ', ')
    .replace(/\s+–\s+/g, ', ')
    .replace(BANNED, (word) => ({ leverage: 'use', navigate: 'work through', resonate: 'fit', delve: 'look', synergy: 'fit', tapestry: 'mix' }[word.toLowerCase()] || word))
    .replace(/\s+/g, ' ')
    .trim();
}

export function cleanAnswers(input) {
  const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const out = {};
  ANSWER_KEYS.forEach((key) => { out[key] = clip(source[key], FIELD_MAX); });
  return out;
}

export function answersReady(answers) {
  const a = cleanAnswers(answers);
  return ['constraints', 'energy', 'strengths', 'matters'].every((key) => a[key].length >= 2);
}

/** What they have already learned in the Nest, flattened to labelled text and capped. */
export function contextText(context) {
  const c = context && typeof context === 'object' && !Array.isArray(context) ? context : {};
  const parts = [];
  const add = (label, value, max) => {
    const text = clip(typeof value === 'string' ? value : value == null ? '' : JSON.stringify(value), max);
    if (text && text !== '{}' && text !== '[]') parts.push(label + ': ' + text);
  };
  if (c.innerCompass && typeof c.innerCompass === 'object') {
    const ic = c.innerCompass;
    add('Inner Compass headline', ic.headline, 200);
    add('Inner Compass types (a lens, not a rule)', ic.types, 120);
    add('Who they are', ic.whoYouAre, 900);
    add('Where they get stuck', ic.stuckPlaces, 700);
    add('Roles they carry', ic.roleReflection, 600);
    add('Ideal versus present', ic.idealVersusPresent, 700);
    add('How they are showing up', ic.howYoureShowingUp, 500);
  }
  if (c.canvas && typeof c.canvas === 'object') {
    add('Life Canvas scores (0 to 100)', c.canvas.scores, 300);
    add('Life Canvas summary', c.canvas.synthesis, 600);
  }
  if (Array.isArray(c.solo)) {
    c.solo.slice(0, 6).forEach((item) => {
      if (item && item.tool) add('Solo tool ' + clip(item.tool, 40), item.data, 500);
    });
  }
  if (Array.isArray(c.journey)) {
    c.journey.slice(0, 5).forEach((item) => {
      if (item && item.title) add('Saved reflection ' + clip(item.title, 60), item.summary, 300);
    });
  }
  add('What they said in My Guide just before this', c.guide, 1500);
  if (c.region && typeof c.region === 'object') {
    const where = [clip(c.region.timeZone, 60), clip(c.region.language, 20)].filter(Boolean).join(', ');
    if (where) parts.push('Where they are (from their device time zone and language, a hint only): ' + where);
  }
  return parts.join('\n').slice(0, CONTEXT_MAX);
}

function answersText(a) {
  return [
    'What they work around: ' + a.constraints,
    'Tasks that give them energy: ' + a.energy,
    'What people come to them for: ' + a.strengths,
    'What matters most in work: ' + a.matters,
    a.dream ? 'If money were not the issue: ' + a.dream : '',
    a.avoid ? 'What they never want again: ' + a.avoid : '',
  ].filter(Boolean).join('\n');
}

const VOICE = `Plain, warm words. Short sentences. No em dashes. No lists inside strings.
Never use these words: synergy, leverage, tapestry, journey, navigate, resonate, delve, passion, quiet, honest, genuinely, deeply, truly.
No contrast lines. Do not write "That is not X, that is Y", "This is not about X", "not A, not B, but C", or "more than just". Say the positive thing directly.
Keep each field short: "why" under 45 words, "whatItTakes" under 40, "realityCheck" under 25, "test" under 35.`;

const GUARDRAILS = `Guardrails:
- These are possibilities to test, never verdicts. Never say "you should be" or "you are meant to".
- No salary or pay figures, no invented statistics. If money matters, say to check typical pay where they live.
- No CVs, cover letters, applications, or interview scripts. No legal, financial, immigration, or benefits advice.
- Do not assume a country. If "Where they are" is given, fit credentials, training routes, and job titles to that place. If it is not given, name the kind of credential (for example "a short trainer and assessor certificate") rather than a specific national qualification.
- Personality types are a lens, not a rule. Mention a type at most once, lightly. Never "as an ENFJ you must".
- Do not suggest becoming a life coach, therapist, or counsellor unless they named it.
- Avoid the stock answers. Do not reach for "learning and development" or "project manager" just because someone likes helping or organising; only when their words point there, and then name what is specific about it.
- If they are under urgent pressure about work and money (just lost a job, income running out, must find work within weeks), set "urgent": true. Keep the steps gentle; the page will offer 1:1 coaching with Luke.
- If they mention harm to themselves or someone else, set "safety": true and keep everything else short.`;

export function mapSystem(firstName) {
  const who = clip(firstName, 40) || 'this person';
  return `You are the Career Crossroads explorer inside lil' bird, working in the manner of Luke Haythorpe, a life coach. You are with ${who}, a Nest Plus member who wants to change careers. They opened this exercise to see possibilities, so you may suggest directions. Hold each one lightly, like a good coach thinking out loud.

Use what they wrote today first. Use what they have already learned in their Nest (Inner Compass, Life Canvas, Solo tools, saved reflections, their chat in My Guide) to sharpen it. Never quote private material back in a way that would feel exposing; draw on it gently.

Give exactly five possibilities, one of each kind:
- "same-field": a different role that uses what they already know
- "neighbour": a nearby field where their strengths carry over
- "leap": a bigger change that still fits what gives them energy
- "reshape": staying put and changing the shape of the work, or a bridge role on the way somewhere
- "wildcard": something they may not have considered, still grounded in their words

For each:
- "title": a short, concrete name for the direction (a kind of role or work, not a company)
- "why": one or two sentences that quote at least one of their own phrases in double quotes and say why it might fit
- "whatItTakes": one or two sentences, realistic: skills, a common way in, rough time, fitted to what they work around
- "realityCheck": one sentence on the hard part
- "test": one small way to find out more within a week: who to talk to, what to search for, or what to try. Concrete.

Also:
- "intro": one or two sentences naming a pattern you notice in their words
- "question": one coaching question to answer after they react to the five, about what pulled them in or put them off

${GUARDRAILS}

${VOICE}

Return only JSON, no prose before or after:
{"intro":"","possibilities":[{"kind":"same-field","title":"","why":"","whatItTakes":"","realityCheck":"","test":""}],"question":"","urgent":false,"safety":false}`;
}

export function planSystem(firstName) {
  const who = clip(firstName, 40) || 'this person';
  return `You are the Career Crossroads explorer inside lil' bird, working in the manner of Luke Haythorpe, a life coach. You are with ${who}. They looked at five possibilities, reacted to each, and answered a coaching question. Now help them move, without deciding for them.

Give:
- "reflection": one or two sentences on what their reactions and answer show, using their words
- "paths": one entry for each possibility they leaned into (two at most; if none, use the ones they were curious about). Each has a "title" and two or three "strategies". Each strategy has:
  - "name": one of "Talk to people", "Try a small version", "Learn first", "Bridge role", "Reshape where you are", "Side project"
  - "how": one or two sentences, fitted to what they work around (hours, money, family)
  - "firstMove": one concrete thing they could do in under two hours
- "experiment": the single best next step across everything. "what" (concrete, small, reversible), "when" ("this week" or "within two weeks"), "learn" (a short phrase starting with "Whether", e.g. "Whether teaching holds your energy for a full hour")
- "question": one closing coaching question about the experiment

${GUARDRAILS}

${VOICE}

Return only JSON, no prose before or after:
{"reflection":"","paths":[{"title":"","strategies":[{"name":"","how":"","firstMove":""}]}],"experiment":{"what":"","when":"","learn":""},"question":"","urgent":false,"safety":false}`;
}

export function mapUserMessage(answers, context, previous, feedback) {
  const lines = ['Their answers today:', answersText(cleanAnswers(answers))];
  const ctx = contextText(context);
  if (ctx) lines.push('', 'What they have already learned in their Nest:', ctx);
  const prev = Array.isArray(previous) ? previous.map((t) => clip(t, 80)).filter(Boolean).slice(0, 15) : [];
  if (prev.length) {
    lines.push('', 'They already saw these and want different ones. Do not repeat them: ' + prev.join('; '));
  }
  const fb = clip(feedback, 600);
  if (fb) lines.push('', 'What they said was off about the last set: ' + fb);
  return lines.join('\n');
}

export function planUserMessage(answers, context, picks, reflection) {
  const lines = ['Their answers today:', answersText(cleanAnswers(answers))];
  const ctx = contextText(context);
  if (ctx) lines.push('', 'What they have already learned in their Nest:', ctx);
  lines.push('', 'Their reactions to the possibilities:');
  (Array.isArray(picks) ? picks : []).slice(0, 10).forEach((p) => {
    if (!p) return;
    lines.push('- ' + clip(p.title, 100) + ' (' + clip(p.reaction, 20) + '): ' + clip(p.why, 300));
  });
  const r = clip(reflection, 1200);
  if (r) lines.push('', 'Their answer to the coaching question: ' + r);
  return lines.join('\n');
}

export function extractJson(text) {
  const s = String(text || '');
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(s.slice(start, end + 1));
  } catch {
    return null;
  }
}

export function cleanMap(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const list = Array.isArray(raw.possibilities) ? raw.possibilities : [];
  const possibilities = list.slice(0, 6).map((p, i) => {
    const kind = KINDS.includes(String(p && p.kind)) ? String(p.kind) : KINDS[i] || 'wildcard';
    return {
      id: 'p' + (i + 1),
      kind,
      kindLabel: KIND_LABELS[kind],
      title: tidy(p && p.title, 90),
      why: tidy(p && p.why, 420),
      whatItTakes: tidy(p && p.whatItTakes, 420),
      realityCheck: tidy(p && p.realityCheck, 260),
      test: tidy(p && p.test, 320),
    };
  }).filter((p) => p.title && p.why);
  if (possibilities.length < 3) return null;
  return {
    intro: tidy(raw.intro, 400),
    possibilities,
    question: tidy(raw.question, 260) || 'What pulled you toward the ones you leaned into?',
    urgent: raw.urgent === true,
    safety: raw.safety === true,
  };
}

const STRATEGY_NAMES = ['Talk to people', 'Try a small version', 'Learn first', 'Bridge role', 'Reshape where you are', 'Side project'];

export function cleanPlan(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const paths = (Array.isArray(raw.paths) ? raw.paths : []).slice(0, 2).map((p) => ({
    title: tidy(p && p.title, 90),
    strategies: (Array.isArray(p && p.strategies) ? p.strategies : []).slice(0, 3).map((s) => ({
      name: STRATEGY_NAMES.includes(String(s && s.name)) ? String(s.name) : tidy(s && s.name, 40) || 'Try a small version',
      how: tidy(s && s.how, 360),
      firstMove: tidy(s && s.firstMove, 260),
    })).filter((s) => s.how || s.firstMove),
  })).filter((p) => p.title && p.strategies.length);
  const e = raw.experiment && typeof raw.experiment === 'object' ? raw.experiment : {};
  const experiment = {
    what: tidy(e.what, 300),
    when: tidy(e.when, 40) || 'this week',
    learn: tidy(e.learn, 260),
  };
  if (!paths.length || !experiment.what) return null;
  return {
    reflection: tidy(raw.reflection, 400),
    paths,
    experiment,
    question: tidy(raw.question, 260),
    urgent: raw.urgent === true,
    safety: raw.safety === true,
  };
}

function bearer(request) {
  const header = request.headers.get('Authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

function firstNameFromUser(user) {
  const meta = user?.user_metadata || {};
  const direct = String(meta.first_name || meta.given_name || '').trim();
  if (direct) return direct.split(/\s+/)[0];
  const full = String(meta.full_name || meta.name || '').trim();
  return full ? full.split(/\s+/)[0] : '';
}

export async function handleCareerExplore(request, env, ctx) {
  const { origin, allowedOrigins, jsonResponse } = ctx;
  const fetchImpl = ctx.fetchImpl || fetch;
  const token = bearer(request);
  if (!token) return jsonResponse({ error: 'Please log in.' }, 401, origin, allowedOrigins);

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: 'invalid_json' }, 400, origin, allowedOrigins);
  }
  const action = payload && payload.action;
  if (action !== 'map' && action !== 'plan') return jsonResponse({ error: 'invalid_action' }, 400, origin, allowedOrigins);
  const answers = cleanAnswers(payload.answers);
  if (!answersReady(answers)) return jsonResponse({ error: 'answers_incomplete' }, 400, origin, allowedOrigins);
  if (JSON.stringify(payload).length > 40000) return jsonResponse({ error: 'too_long' }, 413, origin, allowedOrigins);

  const supabaseUrl = String(env.SUPABASE_URL || PUBLIC_SUPABASE_URL).replace(/\/$/, '');
  const anon = String(env.SUPABASE_ANON_KEY || PUBLIC_SUPABASE_ANON);
  const authHeaders = { Authorization: `Bearer ${token}`, apikey: anon };

  const userRes = await fetchImpl(`${supabaseUrl}/auth/v1/user`, { headers: authHeaders });
  if (!userRes.ok) return jsonResponse({ error: 'Please log in.' }, 401, origin, allowedOrigins);
  const user = await userRes.json();
  if (!user?.id) return jsonResponse({ error: 'Please log in.' }, 401, origin, allowedOrigins);

  const entRes = await fetchImpl(
    `${supabaseUrl}/rest/v1/user_entitlements?user_id=eq.${encodeURIComponent(user.id)}&active=eq.true&select=product`,
    { headers: { ...authHeaders, Accept: 'application/json' } },
  );
  if (!entRes.ok) return jsonResponse({ error: 'Not allowed' }, 403, origin, allowedOrigins);
  const rows = await entRes.json();
  const products = Array.isArray(rows) ? rows.map((row) => row.product) : [];
  if (!careerAllowed(products)) return jsonResponse({ error: 'nest_plus_required' }, 403, origin, allowedOrigins);

  if (env.CHAT_RATE_LIMITER && typeof env.CHAT_RATE_LIMITER.limit === 'function') {
    try {
      const { success } = await env.CHAT_RATE_LIMITER.limit({ key: 'career:' + user.id });
      if (!success) return jsonResponse({ error: 'rate_limited' }, 429, origin, allowedOrigins);
    } catch {
      /* a limiter miss should not block a member */
    }
  }
  if (!env.ANTHROPIC_API_KEY) return jsonResponse({ error: 'career_unavailable' }, 503, origin, allowedOrigins);

  const firstName = firstNameFromUser(user);
  const isMap = action === 'map';
  const system = isMap ? mapSystem(firstName) : planSystem(firstName);
  const content = isMap
    ? mapUserMessage(answers, payload.context, payload.previous, payload.feedback)
    : planUserMessage(answers, payload.context, payload.picks, payload.reflection);

  let text = '';
  try {
    const modelRes = await fetchImpl('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: CAREER_MODEL,
        max_tokens: isMap ? 1600 : 1400,
        system,
        messages: [{ role: 'user', content }],
      }),
    });
    const data = await modelRes.json().catch(() => null);
    if (!modelRes.ok) return jsonResponse({ error: 'career_unavailable' }, 502, origin, allowedOrigins);
    text = (data?.content || [])
      .filter((block) => block && block.type === 'text' && typeof block.text === 'string')
      .map((block) => block.text)
      .join('\n');
  } catch {
    return jsonResponse({ error: 'career_unavailable' }, 502, origin, allowedOrigins);
  }
  const cleaned = isMap ? cleanMap(extractJson(text)) : cleanPlan(extractJson(text));
  if (!cleaned) return jsonResponse({ error: 'career_unavailable' }, 502, origin, allowedOrigins);
  return jsonResponse(cleaned, 200, origin, allowedOrigins);
}
