import {renderCard} from './render-insight-cards.mjs';
import {gunzipSync} from 'node:zlib';
import {readFile, writeFile, mkdir} from 'node:fs/promises';
const input=process.env.OSMU_INSIGHT_RELEASE;
const articles=input?JSON.parse(gunzipSync(Buffer.from(input,'base64')).toString('utf8')):[];
const output={};
const dir='.backups/release-cards';
await mkdir(dir,{recursive:true});
for(const article of articles){
 await renderCard(article,dir);
 for(const [src,suffix] of [['.wide',''],['','.portrait']]){
  const name=article.slug+suffix+'.webp';
  output[name]=(await readFile(dir+'/'+article.slug+src+'.webp')).toString('base64');
 }
}
await writeFile('lib/release-art.generated.json',JSON.stringify(output));

