import {dirname, join} from 'node:path';
import {copyFile,mkdir,readFile} from 'node:fs/promises';
const dir='public/funnel-media';
await mkdir(dir,{recursive:true});
for(const file of ['columns-1080.mp4','columns-cover.webp'])await copyFile('studio-edition/assets/osmu-original/studio/toolkit/'+file,dir+'/'+file);
for(const file of ['Paperlogy-4Regular.woff2','Paperlogy-7Bold.woff2','OFL.txt'])await copyFile('studio-edition/assets/brand/paperlogy/'+file,dir+'/'+file);
const platforms = JSON.parse(await readFile(new URL('../lib/platform-logos.json', import.meta.url), 'utf8'));
for (const [, file] of platforms.flat()) {
  const target = join(dir, 'platforms', file);
  await mkdir(dirname(target), {recursive: true});
  await copyFile(join('studio-edition/assets/osmu-original/measurement', file), target);
}
