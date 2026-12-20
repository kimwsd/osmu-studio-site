import sharp from 'sharp';
import {dirname, join} from 'node:path';
import {copyFile,mkdir,readFile} from 'node:fs/promises';
const dir='public/funnel-media';
await mkdir(dir,{recursive:true});
for(const file of ['columns-1080.mp4','columns-cover.webp'])await copyFile('studio-edition/assets/osmu-original/studio/toolkit/'+file,dir+'/'+file);
for(const file of ['Paperlogy-4Regular.woff2','Paperlogy-7Bold.woff2','OFL.txt'])await copyFile('studio-edition/assets/brand/paperlogy/'+file,dir+'/'+file);
for(const [folder, files] of [
  ['services/sculptures',['search','website','journey','content','performance','analytics','ax','consulting','onpage']],
  ['solutions',['brand-check','query-map','inquiry-path','ad-leads','inquiry-ai'].map(id=>id+'-hero')],
]){
  const target=join(dir,'archive',folder);
  await mkdir(target,{recursive:true});
  for(const file of files)await copyFile(join('studio-edition/assets/osmu-original',folder,file+'.webp'),join(target,file+'.webp'));
}
const platforms = JSON.parse(await readFile(new URL('../lib/platform-logos.json', import.meta.url), 'utf8'));
for (const [, file] of platforms.flat()) {
  const target = join(dir, 'platforms', file);
  await mkdir(dirname(target), {recursive: true});
  await copyFile(join('studio-edition/assets/osmu-original/measurement', file), target);
}

await sharp('public/images/pickle.png').resize(96,96,{fit:'contain',background:'#00000000'}).webp({quality:88}).toFile('public/images/pickle-96.webp');
