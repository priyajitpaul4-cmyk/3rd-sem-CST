/* Service-worker cache isolation/fallback smoke tests using Node's built-in VM APIs. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const appBase = 'https://example.test/3rd-sem-CST/';
const data = new Map([
  ['polycst-root-v1', new Map()],
  ['polycst-root-v2', new Map()],
  ['polycst-v1', new Map()],
  ['sibling-app-cache-v4', new Map()],
  ['other-origin-cache', new Map()]
]);
const caches = {
  async keys() { return Array.from(data.keys()); },
  async open(key) {
    if (!data.has(key)) data.set(key, new Map());
    const cache = data.get(key);
    return {
      async put(request, response) { cache.set(typeof request === 'string' ? request : request.url, response); },
      async match(request) { return cache.get(typeof request === 'string' ? request : request.url); }
    };
  },
  async delete(key) { return data.delete(key); }
};
const handlers = {};
let skipWaiting = false;
let claimed = false;
const self = {
  location: new URL(appBase + 'sw.js'),
  registration: { scope: appBase },
  clients: { async claim() { claimed = true; } },
  addEventListener(name, handler) { handlers[name] = handler; },
  async skipWaiting() { skipWaiting = true; }
};
let fetchBehavior = async () => new Response('asset', { status: 200 });
const context = { self, caches, fetch: (...args) => fetchBehavior(...args), URL, Request, Response, Promise, console };
vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname, '..', 'sw.js'), 'utf8'), context);

(async () => {
  let pending;
  handlers.activate({ waitUntil(p) { pending = p; } });
  await pending;
  assert.equal(claimed, true, 'active worker claims its own clients');
  assert.equal(data.has('polycst-root-v1'), false, 'old namespaced cache owned by this app is removed');
  assert.equal(data.has('polycst-root-v2'), false, 'the previous active app cache is retired after the v3 upgrade');
  assert.equal(data.has('polycst-v1'), false, 'exact previous PolyCST cache version is migrated safely');
  assert.equal(data.has('sibling-app-cache-v4'), true, 'sibling app cache is never deleted');
  assert.equal(data.has('other-origin-cache'), true, 'unrelated origin cache name is never deleted');

  handlers.message({ data: { type: 'SKIP_WAITING' } });
  await Promise.resolve();
  assert.equal(skipWaiting, true, 'update notification can activate the waiting version');

  let installPromise;
  handlers.install({ waitUntil(p) { installPromise = p; } });
  await installPromise;
  assert.ok(data.get('polycst-root-v3').size > 0, 'app assets are precached in a versioned owned cache');
  assert.equal(data.get('polycst-root-v3').has(appBase + 'css/nexus-upgrade.css'), true, 'offline app cache includes the Nexus UI and print stylesheet');
  assert.equal(data.get('polycst-root-v3').has(appBase + 'assets/3sn-icon.svg'), true, 'offline app cache includes the Nexus brand icon');

  let called = false;
  handlers.fetch({
    request: { url: appBase + 'polycst/js/app.js', method: 'GET', mode: 'same-origin' },
    respondWith() { called = true; }
  });
  assert.equal(called, false, 'nested /polycst/ app resources are excluded from root-worker handling');
  called = false;
  handlers.fetch({ request: { url: appBase + 'polycst', method: 'GET', mode: 'navigate' }, respondWith() { called = true; } });
  assert.equal(called, false, 'the sibling app path without a trailing slash is also excluded');

  async function responseFor(url, mode = 'cors') {
    let result;
    handlers.fetch({ request: { url, method: 'GET', mode }, respondWith(p) { result = p; } });
    return result ? await result : null;
  }
  fetchBehavior = async () => { throw new TypeError('offline'); };
  const asset = await responseFor(appBase + 'missing.js');
  assert.equal(asset.type, 'error', 'missing JavaScript does not receive homepage HTML offline');
  const page = await responseFor(appBase + 'some-hash-route', 'navigate');
  assert.equal(await page.text(), 'asset', 'offline navigation can use the app shell cached during install');

  fetchBehavior = async () => new Response('not found', { status: 404 });
  const missing = await responseFor(appBase + 'not-real.css');
  assert.equal(missing.status, 404, 'HTTP failures are returned, not cached as successful app resources');
  assert.equal(data.get('polycst-root-v3').has(appBase + 'not-real.css'), false, 'failed responses are not cached');
  console.log('PASS service worker cache isolation, nested app exclusion, update message, offline shell and asset failure handling');
})().catch(error => { console.error(error); process.exitCode = 1; });
