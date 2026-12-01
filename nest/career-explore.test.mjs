import assert from 'node:assert/strict';
import test from 'node:test';
import {
  answersReady,
  careerAllowed,
  cleanMap,
  cleanPlan,
  contextText,
  extractJson,
  handleCareerExplore,
  mapSystem,
  mapUserMessage,
  planSystem,
  tidy,
} from './career-explore.js';

const ctx = {
  origin: 'https://lilbird.life',
  allowedOrigins: ['https://lilbird.life'],
  jsonResponse: (body, status) => new Response(JSON.stringify(body), { status }),
};

const ANSWERS = {
  constraints: 'Need to keep my income. About two hours a week.',
  energy: 'Helping new starters find their feet',
  strengths: 'People ask me to explain the rota system',
  matters: 'Seeing someone get confident',
  dream: '',
  avoid: 'Weekend shifts forever',
};

const MAP_JSON = {
  intro: 'You light up when someone else gets it.',
  possibilities: [
    { kind: 'same-field', title: 'Store trainer', why: 'You said "helping new starters find their feet".', whatItTakes: 'Ask to run onboarding.', realityCheck: 'Fewer roles.', test: 'Ask your manager this week.' },
    { kind: 'neighbour', title: 'Onboarding coordinator', why: 'You "explain the rota system" well.', whatItTakes: 'Some admin.', realityCheck: 'Desk work.', test: 'Search listings.' },
    { kind: 'leap', title: 'Adult education tutor', why: 'You love "seeing someone get confident" — it shows.', whatItTakes: 'A short course.', realityCheck: 'Evenings.', test: 'Sit in on a class.' },
    { kind: 'reshape', title: 'Training lead in your store', why: 'Uses what you "explain".', whatItTakes: 'A conversation.', realityCheck: 'Same place.', test: 'Pitch it.' },
    { kind: 'odd', title: 'Museum guide', why: 'You like "helping new starters".', whatItTakes: 'Volunteer.', realityCheck: 'Part time.', test: 'Visit one.' },
  ],
  question: 'What pulled you in?',
};

function request(body, token = 'member-token') {
  return new Request('https://lilbird-chat.example/career/explore', {
    method: 'POST',
    headers: token ? { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

function fakeFetch({ products = ['nest_plus'], modelText = JSON.stringify(MAP_JSON), calls = [] } = {}) {
  return async (url, init) => {
    calls.push({ url: String(url), init });
    if (String(url).endsWith('/auth/v1/user')) return new Response(JSON.stringify({ id: 'u1', user_metadata: { full_name: 'Aisha Khan' } }), { status: 200 });
    if (String(url).includes('/user_entitlements')) return new Response(JSON.stringify(products.map((p) => ({ product: p }))), { status: 200 });
    if (String(url).includes('api.anthropic.com')) return new Response(JSON.stringify({ content: [{ type: 'text', text: modelText }] }), { status: 200 });
    return new Response('{}', { status: 404 });
  };
}

test('only Nest Plus (or coaching / Intensive) can use the explorer', () => {
  assert.equal(careerAllowed([]), false);
  assert.equal(careerAllowed(['solo_course']), false);
  assert.equal(careerAllowed(['nest_plus']), true);
  assert.equal(careerAllowed(['coaching']), true);
  assert.equal(careerAllowed(['life_change_intensive']), true);
});

test('the four core answers are required, the last two are optional', () => {
  assert.equal(answersReady(ANSWERS), true);
  assert.equal(answersReady({ ...ANSWERS, matters: '' }), false);
  assert.equal(answersReady({ ...ANSWERS, dream: '', avoid: '' }), true);
});

test('prompts keep the coaching posture and the guardrails', () => {
  const m = mapSystem('Aisha');
  assert.match(m, /with Aisha/);
  assert.match(m, /possibilities to test, never verdicts/);
  assert.match(m, /No salary or pay figures/);
  assert.match(m, /No CVs/);
  assert.match(m, /"urgent": true/);
  assert.match(m, /quote at least one of their own phrases/);
  assert.match(m, /exactly five possibilities/i);
  assert.match(m, /Do not assume a country/);
  assert.match(m, /No contrast lines/);
  assert.match(m, /quiet, honest, genuinely/);
  const p = planSystem('Aisha');
  assert.match(p, /without deciding for them/);
  assert.match(p, /under two hours/);
});

test('what they learned in the Nest is labelled, capped, and private bits stay out', () => {
  const text = contextText({
    innerCompass: { headline: 'The Steady Guide', types: 'INFJ · 2', whoYouAre: 'x'.repeat(5000), coreWoundAndGift: 'SECRET' },
    canvas: { scores: { purpose: 40 }, synthesis: 'Work is low.' },
    solo: [{ tool: 'glow_map', data: { top: 'teaching' } }],
    journey: [{ title: 'Energy Inventory', summary: 'Protect football night' }],
    guide: 'I want out of retail.',
    region: { timeZone: 'America/Los_Angeles', language: 'en-US' },
  });
  assert.match(text, /Where they are .*America\/Los_Angeles, en-US/);
  assert.match(text, /Inner Compass headline: The Steady Guide/);
  assert.match(text, /a lens, not a rule/);
  assert.match(text, /Solo tool glow_map/);
  assert.match(text, /My Guide/);
  assert.doesNotMatch(text, /SECRET/);
  assert.ok(text.length <= 9000);
  const msg = mapUserMessage(ANSWERS, {}, ['Store trainer'], 'too close to retail');
  assert.match(msg, /Do not repeat them: Store trainer/);
  assert.match(msg, /too close to retail/);
});

test('model output is cleaned: kinds fixed, em dashes gone, JSON found inside prose', () => {
  const parsed = cleanMap(extractJson('Here you go:\n' + JSON.stringify(MAP_JSON) + '\nThanks'));
  assert.equal(parsed.possibilities.length, 5);
  assert.equal(parsed.possibilities[4].kind, 'wildcard');
  assert.equal(parsed.possibilities[2].why.includes('—'), false);
  assert.equal(parsed.possibilities[0].kindLabel, 'Same field, new role');
  assert.equal(cleanMap({ possibilities: [{ title: 'one', why: 'x' }] }), null);
  assert.equal(tidy('We will leverage this — now', 100), 'We will use this, now');
});

test('a plan needs a path and an experiment', () => {
  const plan = cleanPlan({
    reflection: 'You leaned into teaching.',
    paths: [{ title: 'Store trainer', strategies: [{ name: 'Talk to people', how: 'Ask a trainer.', firstMove: 'Message one.' }] }],
    experiment: { what: 'Shadow onboarding on Thursday', when: 'this week', learn: 'If you like it' },
    question: 'What would make Thursday easy?',
  });
  assert.equal(plan.paths[0].strategies[0].name, 'Talk to people');
  assert.equal(plan.experiment.when, 'this week');
  assert.equal(cleanPlan({ paths: [], experiment: { what: 'x' } }), null);
});

test('the route refuses a free Nest and serves Nest Plus', async () => {
  const noLogin = await handleCareerExplore(request({ action: 'map', answers: ANSWERS }, ''), { ANTHROPIC_API_KEY: 'k' }, { ...ctx, fetchImpl: fakeFetch() });
  assert.equal(noLogin.status, 401);

  const free = await handleCareerExplore(request({ action: 'map', answers: ANSWERS }), { ANTHROPIC_API_KEY: 'k' }, { ...ctx, fetchImpl: fakeFetch({ products: [] }) });
  assert.equal(free.status, 403);
  assert.equal((await free.json()).error, 'nest_plus_required');

  const calls = [];
  const ok = await handleCareerExplore(request({ action: 'map', answers: ANSWERS, context: { guide: 'retail is wearing me down' } }), { ANTHROPIC_API_KEY: 'k' }, { ...ctx, fetchImpl: fakeFetch({ calls }) });
  assert.equal(ok.status, 200);
  const body = await ok.json();
  assert.equal(body.possibilities.length, 5);
  const modelCall = calls.find((c) => c.url.includes('anthropic'));
  const sent = JSON.parse(modelCall.init.body);
  assert.equal(sent.model, 'claude-sonnet-4-6');
  assert.match(sent.system, /with Aisha/);
  assert.match(sent.messages[0].content, /retail is wearing me down/);

  const bad = await handleCareerExplore(request({ action: 'map', answers: ANSWERS }), { ANTHROPIC_API_KEY: 'k' }, { ...ctx, fetchImpl: fakeFetch({ modelText: 'sorry' }) });
  assert.equal(bad.status, 502);

  const incomplete = await handleCareerExplore(request({ action: 'map', answers: { energy: 'x' } }), { ANTHROPIC_API_KEY: 'k' }, { ...ctx, fetchImpl: fakeFetch() });
  assert.equal(incomplete.status, 400);
});
