import {renderCard,renderExample} from './render-insight-cards.mjs';
import {build} from 'esbuild';
import {gunzipSync} from 'node:zlib';
import {readFile, writeFile, mkdir} from 'node:fs/promises';
const input=process.env.OSMU_INSIGHT_RELEASE;
const articles=input?JSON.parse(gunzipSync(Buffer.from(input,'base64')).toString('utf8')):[];
const output={};
// Keep scheduled illustrations in the same server-only image store as their covers.
const bundle=articles.length?await build({stdin:{contents:"export {articleExample} from './lib/editorial/insight-examples'",resolveDir:process.cwd()},write:false,bundle:true,platform:'node',format:'esm'}):null;
const articleExample=bundle?(await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))).articleExample:null;
const dir='.backups/release-cards';
await mkdir(dir,{recursive:true});
for(const article of articles){
 await renderCard(article,dir);
 const example=articleExample(article);
 if(example){
  const name=article.slug+'.example.webp';
  await renderExample(example,dir+'/'+name);
  output[name]=(await readFile(dir+'/'+name)).toString('base64');
 }
 for(const [src,suffix] of [['.wide',''],['','.portrait']]){
  const name=article.slug+suffix+'.webp';
  output[name]=(await readFile(dir+'/'+article.slug+src+'.webp')).toString('base64');
 }
}
await writeFile('lib/release-art.generated.json',JSON.stringify(output));

