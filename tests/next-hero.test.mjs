import test from 'node:test';
import assert from 'node:assert/strict';
import {page, read, request, styles} from './helpers/next-site.mjs';

test('the hero separates the headline and industry introduction and exposes the audit and service links', async () => {
  const home = await page('/');
  assert.equal(home.querySelectorAll('section.os-intro').length, 1);
  const hero = home.querySelector('.os-intro');
  assert.equal(hero.querySelectorAll('video,audio,.hero-slider').length, 0);
  const logo = hero.querySelector('img.os-wordmark');
  assert.equal(logo.getAttribute('src'), '/logo.svg');
  assert.equal(logo.getAttribute('alt'), 'OSMU STUDIO');
  assert.match(await read('/logo.svg'), /viewBox="0 0 241\.98 32\.88"/);
  assert.equal(hero.querySelector('.os-disciplines'),null);
  assert.match(hero.querySelector('.os-signature h1').text, /^검색과 AI 답변에서\s*문의까지 이어지도록$/);
  const intro = hero.querySelector('.os-signature > p');
  assert.match(intro.text, /^병의원·법률·B2B·B2C 전문 마케팅 대행사\s*홈페이지를 고치고 예약·문의를 추적합니다\.$/);
  assert.equal(intro.querySelector('strong').text,'예약·문의');
  assert.ok(hero.querySelector('.orbit-actions > .page-audit input[name=url][required]'));
  assert.equal(hero.querySelector('.orbit-actions details, .orbit-actions [autofocus]'),null);
  assert.ok(hero.querySelector('.orbit-actions a[href="/contact/"]'));
  assert.equal(hero.querySelector('.pa-entry button[type=submit]').text,'무료 점검');
  assert.ok(hero.querySelector('.orbit-foot a[href="#vision"]'));
  const audiences = hero.querySelectorAll('.os-audiences li');
  assert.deepEqual(audiences.map(item=>item.querySelector('strong').text),['병의원','법률','B2C','B2B']);
  assert.deepEqual(audiences.map(item=>item.querySelector('a').getAttribute('href')),['/solutions/clinic/','/solutions/legal/','/solutions/b2c/','/solutions/b2b/']);
  for(const item of audiences){
    assert.ok(item.querySelector('svg[aria-hidden=true]'));
    assert.equal(item.querySelector('span').text,'마케팅');
  }
  const network = hero.querySelector('.os-network[aria-hidden=true]');
  assert.equal(network.querySelectorAll('.orbit-track').length,5);
  assert.deepEqual(hero.querySelectorAll('.signal-note b').map(el=>el.text),['SEO','AEO','GEO']);
  for(const name of ['Google Analytics','BigQuery','Google Tag Manager','Threads','네이버 블로그']){
    assert.ok(network.querySelector(`img[data-platform="${name}"]`));
  }
  const tiles = network.querySelectorAll('[data-platform]');
  assert.equal(new Set(tiles.map(tile=>tile.getAttribute('data-platform'))).size,15);
  for(const image of hero.querySelectorAll('img[data-platform]')){
    assert.match(image.getAttribute('src'),/^\/funnel-media\/platforms\/.+\.(svg|png)$/);
    assert.equal((await request(image.getAttribute('src'))).status,200);
  }
  assert.equal(network.querySelectorAll('.orbit-flare').length,5);
  assert.equal(network.querySelectorAll('.os-tile').length,15);
  assert.ok(hero.querySelector('button.os-skip-film[aria-label="그래픽 일시정지"]'));
  assert.ok(hero.querySelector('a.os-scroll[href="#industry-examples"]'));
  assert.ok(home.querySelector('#vision canvas[aria-hidden=true]'));
});

test('the platform tiles and orbit highlights are enhanced only with scripting and motion enabled',async()=>{
  const doc = await page('/');
  const css = await styles(doc);
  const guard = css.match(/@media screen and \(prefers-reduced-motion:no-preference\) and \(scripting:enabled\)\{[^@]+/);
  assert.ok(guard);
  assert.match(css,/\.os-intro-controls \.os-skip-film\{display:none/);
  assert.match(guard[0],/\.os-intro \.os-skip-film\{display:flex/);
  for(const name of ['os-spin','os-float','os-audit-glow']) assert.ok(guard[0].includes('animation:'+name));
  assert.match(guard[0],/\.os-intro\[data-paused\] \.os-network \*\{animation-play-state:paused/);
  assert.match(css,/\.os-home \.os-intro\{[^}]*safe-area-inset-bottom/);
  assert.match(css,/\.orbit-place\{[^}]*left:var\(--mx\)/);
  assert.match(css,/\.os-intro-controls\{[^}]*bottom:calc\(16px \+ env\(safe-area-inset-bottom\)\)/);
});

function boxes(buffer, start = 0, end = buffer.length) {
  const result = [];
  for (let offset = start; offset + 8 <= end;) {
    let size = buffer.readUInt32BE(offset);
    let header = 8;
    if (size === 1) { size = Number(buffer.readBigUInt64BE(offset + 8)); header = 16; }
    if (size === 0) size = end - offset;
    assert.ok(size >= header && offset + size <= end, 'Valid MP4 box boundaries');
    result.push({ type: buffer.toString('ascii', offset + 4, offset + 8), start: offset + header, end: offset + size, offset });
    offset += size;
  }
  return result;
}

test('opt-in studio film ships silent fast-start media and a WebP poster', async () => {
  const home = await page('/');
  const video = home.querySelector('#studio video');
  assert.ok(video.hasAttribute('muted'));
  assert.equal(video.hasAttribute('autoplay'),false);
  assert.equal(video.getAttribute('preload'),'none');
  assert.ok(home.querySelector('#studio button.os-film'));
  const src = video.getAttribute('src');
  assert.equal(src,'/funnel-media/columns-1080.mp4');
  const response = await request(src);
  const width = 1080, height = 1080;
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /video\/mp4/);
  const buffer = Buffer.from(await response.arrayBuffer());
  const top = boxes(buffer);
  const moov = top.find(box => box.type === 'moov');
  const mdat = top.find(box => box.type === 'mdat');
  assert.ok(moov && mdat && moov.offset < mdat.offset, 'Metadata comes before video data for fast playback');
  const tracks = boxes(buffer, moov.start, moov.end).filter(box => box.type === 'trak');
  assert.equal(tracks.length, 1, 'Only the video track is shipped; audio cannot be enabled');
  const track = boxes(buffer, tracks[0].start, tracks[0].end);
  const tkhd = track.find(box => box.type === 'tkhd');
  assert.equal(buffer.readUInt32BE(tkhd.end - 8) / 65536, width);
  assert.equal(buffer.readUInt32BE(tkhd.end - 4) / 65536, height);
  const mdia = track.find(box => box.type === 'mdia');
  const media = boxes(buffer, mdia.start, mdia.end);
  const handler = media.find(box => box.type === 'hdlr');
  assert.equal(buffer.toString('ascii', handler.start + 8, handler.start + 12), 'vide');
  // Movie duration includes the edit list that trims encoder preroll.
  // Raw media duration can include an extra decoded B-frame.
  const mvhd = boxes(buffer, moov.start, moov.end).find(box => box.type === 'mvhd');
  const version = buffer[mvhd.start];
  const scaleOffset = mvhd.start + (version === 1 ? 20 : 12);
  const timescale = buffer.readUInt32BE(scaleOffset);
  const duration = version === 1 ? Number(buffer.readBigUInt64BE(scaleOffset + 4)) : buffer.readUInt32BE(scaleOffset + 4);
  assert.ok(Math.abs(duration / timescale - 10.417) < .05);
  const poster = video.getAttribute('poster');
  assert.match(poster,/^data:image\/webp;base64,/);
  assert.equal(Buffer.from(poster.split(',')[1], 'base64').toString('ascii',8,12),'WEBP');
});
