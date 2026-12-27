// public/openapi.json says what the API answers.
import { expect, test } from 'bun:test';
import { CALLS_A_DAY, DailyCalls } from '../src/daily.js';
import { handle } from '../src/index.js';
import { expectDescribed, undescribed } from './described.js';
import { fakeCache, fakeWikipedia } from './fakes.js';

const get = (path, { env = {}, cache = null, ...wiki } = {}) => handle(new Request(`https://library.flisk.si${path}`), env, { fetch: fakeWikipedia(wiki).fetch, cache });

test('every address is described', () => expect(undescribed(['src/index.js'], [])).toEqual([]));

test('the answers fit their descriptions', async () => {
  await expectDescribed(await get('/api/search?q=ljubljana'), '/api/search', 200);
  await expectDescribed(await get('/api/search'), '/api/search', 400);
  await expectDescribed(await get('/api/search?q=x&lang=xx'), '/api/search', 400);
  await expectDescribed(await get('/api/search?q=x', { down: true }), '/api/search', 502);
  await expectDescribed(await get('/api/summary?title=Ljubljana'), '/api/summary', 200);
  await expectDescribed(await get('/api/article?title=Ljubljana'), '/api/article', 200);
  await expectDescribed(await get('/api/article?title=Nosuch'), '/api/article', 404);
  await expectDescribed(await get('/api/article?title=Ljubljana', { down: true }), '/api/article', 502);
});

test('a used-up day refuses new answers, still gives kept ones, and leaves the pages alone', async () => {
  let kept;
  const object = new DailyCalls({ storage: { get: async () => kept, put: async (_, v) => (kept = v) } });
  const env = { DAILY: { idFromName: (n) => n, get: () => object } };
  const cache = fakeCache();
  await expectDescribed(await get('/api/search?q=ljubljana', { env, cache }), '/api/search', 200);
  expect(kept.n).toBe(1);
  kept.n = CALLS_A_DAY;
  expect((await get('/api/search?q=ljubljana', { env, cache })).status).toBe(200);
  const refused = await get('/api/article?title=Ljubljana', { env, cache });
  expect(Number(refused.headers.get('retry-after'))).toBeGreaterThan(0);
  await expectDescribed(refused, '/api/article', 429);
  expect((await get('/wiki/Ljubljana?lang=en', { env, cache })).status).toBe(200);
});
