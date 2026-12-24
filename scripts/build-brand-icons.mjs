import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// The approved mark has its own clear space. Keep the same proportions on every device.
const publicDir = new URL('../public/', import.meta.url);
const source = await fs.readFile(new URL('../assets/brand/favicon-source.png',import.meta.url));
const alpha = await sharp(source).resize(192,192,{fit:'contain',background:'#00000000'}).extractChannel(3).raw().toBuffer();
const mark = await sharp({create:{width:192,height:192,channels:3,background:"#3359e8"}})
  .joinChannel(alpha,{raw:{width:192,height:192,channels:1}}).png().toBuffer();
const icon = (radius) => Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="192" height="192" viewBox="0 0 192 192">'+
  '<rect width="192" height="192" rx="'+radius+'" fill="white"/>'+
  '<image width="192" height="192" xlink:href="data:image/png;base64,'+mark.toString('base64')+'"/></svg>'
);
// A light tile keeps the blue symbol visible on dark tabs.
const svg=icon(38);
for(const name of ['favicon-logo.svg','favicon.svg']){
  await fs.writeFile(new URL(name, publicDir),svg);
}
const sizes = [16, 32, 48, 192];
const images = await Promise.all(sizes.map(size=>sharp(svg).resize(size,size).png().toBuffer()));
for(const [index,size] of sizes.entries()){
  await fs.writeFile(new URL('favicon-logo-'+size+'.png',publicDir), images[index]);
}
const directory = Buffer.alloc(6 + 16 * images.length);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(images.length, 4);
let offset = directory.length;
images.forEach((image, i) => {
  const entry = 6 + 16 * i;
  directory[entry] = sizes[i];
  directory[entry + 1] = sizes[i];
  directory.writeUInt16LE(1, entry + 4);
  directory.writeUInt16LE(32, entry + 6);
  directory.writeUInt32LE(image.length, entry + 8);
  directory.writeUInt32LE(offset, entry + 12);
  offset += image.length;
});
await fs.writeFile(new URL('favicon.ico', publicDir), Buffer.concat([directory, ...images]));
await sharp(icon(0)).resize(180,180).flatten({background:'#ffffff'}).png()
  .toFile(fileURLToPath(new URL('apple-touch-icon.png', publicDir)));
console.log('Generated cobalt SVG, PNG and ICO favicons and Apple touch icon.');
