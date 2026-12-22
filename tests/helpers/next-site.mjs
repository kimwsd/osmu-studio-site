import assert from 'node:assert/strict';
import {after, before} from 'node:test';
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import {existsSync} from 'node:fs';
import {parse} from 'node-html-parser';

const require = createRequire(import.meta.url);
let base = process.env.TEST_BASE_URL;
let server;

// Each test file owns its port. Never reuse an arbitrary service listening on 3000.
before(async () => {
  if (base) {
    const url = new URL(base);
    assert.ok(['127.0.0.1','localhost','[::1]'].includes(url.hostname), 'Use a local TEST_BASE_URL');
    base = url.origin;
    return;
  }
  assert.ok(existsSync('.next/BUILD_ID'), 'Build the public Next site before running the HTTP suite (npm run build)');
  const args = process.env.TEST_LIVE_CMS === '1' ? [] : ['--require', require.resolve('./work-fixture.cjs')];
  server = spawn(process.execPath, [...args, require.resolve('next/dist/bin/next'), 'start', '-H', '127.0.0.1', '-p', '0'], {
    env: {...process.env, SITE_PUBLIC:'true', NEXT_PUBLIC_SITE_URL:'https://www.osmu-studio.com', NEXT_TELEMETRY_DISABLED:'1'},
    stdio: ['ignore','pipe','inherit']
  });
  let output = '';
  for await (const chunk of server.stdout.iterator({destroyOnReturn:false})) {
    output += chunk;
    const origin = output.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
    if (origin && output.includes('Ready')) {
      base = origin;
      server.stdout.resume();
      return;
    }
  }
  assert.fail('Next.js failed to start: '+output);
}, {timeout:30000});

after(() => { server?.kill(); });

export const request = (path, options = {}) => {
  const url = new URL(path, base);
  assert.equal(url.origin, base);
  return fetch(url, {signal:AbortSignal.timeout(15000), ...options, redirect:'manual'});
};

export async function read(path) {
  const res = await request(path);
  assert.equal(res.status, 200, path);
  return res.text();
}

export async function page(path) {
  return parse(await read(path));
}

export async function styles(doc) {
  const urls = doc.querySelectorAll('link[rel=stylesheet]').map(link => link.getAttribute('href'));
  assert.ok(urls.length > 0);
  return (await Promise.all(urls.map(read))).join('\n');
}
