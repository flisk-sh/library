import { expect, test } from 'bun:test';
import { handle } from '../src/index.js';
import { resultsPage } from '../src/page.js';

const canonical = (html) => /<link rel="canonical" href="([^"]*)">/.exec(html)?.[1];
const home = async (path, headers = {}) =>
  canonical(await (await handle(new Request(`https://library.flisk.si${path}`, { headers }), {}, { fetch: async () => new Response('{}', { status: 503 }) })).text());

test('the home page names one address for each language', async () => {
  expect(await home('/')).toBe('https://library.flisk.si/');
  expect(await home('/?lang=en')).toBe('https://library.flisk.si/');
  expect(await home('/?lang=de')).toBe('https://library.flisk.si/?lang=de');
  expect(await home('/', { 'accept-language': 'de' })).toBe('https://library.flisk.si/?lang=de');
});

test('results do not take over the address of the home page', () => {
  expect(canonical(resultsPage({ q: 'a', lang: 'en', results: [], card: null }))).toBeUndefined();
});
