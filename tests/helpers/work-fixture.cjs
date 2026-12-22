// Loaded only by the local test server. Exercise the real nine bundled cases
// without depending on network access or changing production failure handling.
// TEST_LIVE_CMS=1 or TEST_BASE_URL tests against the published CMS instead.
const {url} = require('../../lib/cms-public.json');
const endpoint = new URL('/rest/v1/cms_work_publications', url);
const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, options) => {
  const target = new URL(input instanceof Request ? input.url : input);
  if (target.origin === endpoint.origin && target.pathname === endpoint.pathname) {
    const method = options?.method ?? input.method ?? 'GET';
    if (method !== 'GET') throw new Error('Unexpected CMS write');
    return Response.json([]);
  }
  return originalFetch(input, options);
};
