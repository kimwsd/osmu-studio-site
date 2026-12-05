import {readFile} from 'node:fs/promises';
const host = 'www.osmu-studio.com';
const key = 'osmu-a1e343ced69d4ac3b2c1a413ff09aa28';
const origin = `https://${host}`;
const sitemap = await fetch(`${origin}/sitemap.xml?release=${process.env.GITHUB_SHA || Date.now()}`, { signal: AbortSignal.timeout(20000) });
if (!sitemap.ok) throw new Error(`Sitemap request failed: ${sitemap.status}`);
const xml = await sitemap.text();
const sitemapUrls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
if (sitemapUrls.some(url => new URL(url).origin !== origin)) throw new Error('Sitemap contains a URL outside the canonical origin');
const {retired,aliases}=JSON.parse(await readFile(new URL('../lib/legacy-routes.json',import.meta.url),'utf8'));
const {previous}=JSON.parse(await readFile(new URL('../lib/studio-release.json',import.meta.url),'utf8'));
if (!sitemapUrls.includes(origin+'/solutions/query-map/')) throw new Error('The new sitemap is not visible yet');
const oldPublicAliases = Object.keys(aliases).filter(url => aliases[url] !== '/admin/');
const additionalUrls = process.argv.includes('--sitemap-only') ? [] : [...retired,...previous,...oldPublicAliases].map(route=>origin+route);
const urlList = [...new Set([...sitemapUrls,...additionalUrls])];
if (!urlList.length) throw new Error('No URLs found in sitemap');
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList }),
  signal: AbortSignal.timeout(20000),
});
if (!response.ok) throw new Error(`IndexNow submission failed: ${response.status} ${await response.text()}`);
console.log(`IndexNow HTTP ${response.status}: ${urlList.length} URLs submitted for ${host}.`);
