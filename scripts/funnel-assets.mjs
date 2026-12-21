import {renderInsights} from './render-insight-cards.mjs';
import {build} from 'esbuild';
import {writeFile} from 'node:fs/promises';
import sharp from 'sharp';
import {dirname, join} from 'node:path';
import {copyFile,mkdir,readFile,readdir} from 'node:fs/promises';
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
await renderInsights();

// Share dimensions with the server-rendered article and social tags without loading images at request time.
const series='/images/insight-series/';
const sizes={};
for(const file of (await readdir('public'+series)).sort()){
  if(!/\.(png|jpe?g|webp|avif)$/i.test(file))continue;
  const {width,height}=await sharp('public'+series+file).metadata();
  sizes[series+file]={width,height};
}
await writeFile('lib/insight-image-sizes.json',JSON.stringify(sizes,null,1)+'\n');

const platforms = JSON.parse(await readFile(new URL('../lib/platform-logos.json', import.meta.url), 'utf8'));
for (const [, file] of platforms.flat()) {
  const target = join(dir, 'platforms', file);
  await mkdir(dirname(target), {recursive: true});
  await copyFile(join('studio-edition/assets/osmu-original/measurement', file), target);
}

// The poster is visible on phones and while desktop video starts.
const poster = await sharp(join(dir,'columns-cover.webp')).resize({width:800,withoutEnlargement:true})
  .webp({quality:78}).toBuffer();
await writeFile('lib/hero-poster.generated.json',JSON.stringify({
  poster:'data:image/webp;base64,'+poster.toString('base64')
}));
for (const icon of ['naver-bird','pickle']) {
  await sharp('public/images/'+icon+'.png')
    .resize(64,64,{fit:'contain',background:'#00000000'})
    .webp({quality:88}).toFile('public/images/'+icon+'-64.webp');
}

// Bundle the same shell once for cacheable interior pages and inline it on home.
const css = await build({
  entryPoints:['app/shell.css'],bundle:true,minify:true,
  external:['/funnel-media/*'],outdir:dir,entryNames:'[name]-[hash]',write:false
});
const shell = css.outputFiles.find(file=>file.path.includes('/shell-')||file.path.includes('\\shell-'));
if (!shell || /<\/style/i.test(shell.text)) throw new Error('Unexpected stylesheet output');
await writeFile(shell.path,shell.contents);
await writeFile('lib/shell-styles.generated.json',JSON.stringify({
  href:'/funnel-media/'+shell.path.split(/[\\/]/).pop(),home:shell.text
}));
