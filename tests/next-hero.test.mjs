import test from 'node:test';
import assert from 'node:assert/strict';
import {page, read, request, styles} from './helpers/next-site.mjs';

test('one hero shows the official wordmark without a service label, Pause and the vision link', async () => {
  const home = await page('/');
  assert.equal(home.querySelectorAll('section.os-intro').length, 1);
  const hero = home.querySelector('.os-intro');
  assert.equal(hero.querySelectorAll('video,audio,.hero-slider').length, 0);
  const logo = hero.querySelector('img.os-wordmark');
  assert.equal(logo.getAttribute('src'), '/logo.svg');
  assert.equal(logo.getAttribute('alt'), 'OSMU STUDIO');
  assert.match(await read('/logo.svg'), /viewBox="0 0 241\.98 32\.88"/);
  assert.equal(hero.querySelector('.os-disciplines'),null);
  assert.match(hero.querySelector('.os-signature p').text, /검색과 AI 답변에서/);
  const lens = hero.querySelector('.os-lens[aria-hidden=true] svg');
  assert.equal(lens.getAttribute('viewBox'), '0 0 900 900');
  for(const paint of ['fill','stroke']){
    const id = lens.getAttribute(paint).match(/^url\(#([\w-]+)\)$/)[1];
    assert.ok(lens.querySelector('defs #'+id+' stop'));
  }
  const slices = lens.querySelectorAll('g');
  const transforms = slices.map(slice=>slice.getAttribute('transform'));
  assert.equal(slices.length,168);
  assert.equal(new Set(transforms).size,slices.length);
  for(const slice of slices){
    assert.ok(slice.querySelector('ellipse'));
    assert.match(slice.getAttribute('transform'), /^matrix\(-?[\d.]+( -?[\d.]+){5}\)$/);
  }
  assert.ok(hero.querySelector('button.os-skip-film[aria-label="그래픽 일시정지"]'));
  assert.ok(hero.querySelector('a.os-scroll[href="#vision"]'));
  assert.ok(home.querySelector('#vision canvas[aria-hidden=true]'));
});

test('the static O and wordmark are enhanced only with scripting and motion enabled',async()=>{
  const doc = await page('/');
  const css = await styles(doc);
  const guard = css.match(/@media screen and \(prefers-reduced-motion:no-preference\) and \(scripting:enabled\)\{[^@]+/);
  assert.ok(guard);
  assert.match(css,/\.os-intro-controls \.os-skip-film\{display:none/);
  assert.match(guard[0],/\.os-intro \.os-skip-film\{display:flex/);
  assert.match(guard[0],/\.os-lens ellipse\{animation:os-turn 3s [^}]+ backwards, ?os-loop 9s linear 3s infinite\}/);
  assert.match(guard[0],/\.os-wordmark\{animation:os-imprint [^}]+ backwards\}/);
  assert.match(guard[0],/\.os-intro\[data-paused\] \.os-lens ellipse\{animation-play-state:paused/);
  assert.match(css,/\.os-home \.os-intro\{[^}]*safe-area-inset-bottom[^}]*grid-template-columns:46% 54%/);
  assert.match(css,/\.os-home \.os-intro\{grid-template-columns:100%;grid-template-rows:auto minmax\(0,1fr\)/);
  assert.match(css,/\.os-intro-controls\{bottom:calc\(16px \+ env\(safe-area-inset-bottom\)\)/);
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
