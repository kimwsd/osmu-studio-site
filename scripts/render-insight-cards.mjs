import {build} from 'esbuild';
import {mkdir, readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import sharp from 'sharp';
import {selectArt} from './insight-art.mjs';

// Use the font reader already shipped with the locked Next.js version. Exporting
// glyph outlines avoids machine-specific Hangul fallback on Windows and Linux CI.
const openFont = createRequire(import.meta.url)('next/dist/compiled/@next/font/dist/fontkit').default;
const loadFont=async id=>openFont(await readFile('studio-edition/assets/reference/'+id+'.woff2'));
const bold=await loadFont('8a33703438cbbc199c');
const regular=await loadFont('2a58ae976e250f4b43');
const heavy=await loadFont('b42f1777f88ef4f385');
const navy='#063865';
const tracking=-.034;
const width=(text,size,font=bold)=>size*(font.layout(text).advanceWidth/font.unitsPerEm+tracking*Math.max(0,Array.from(text).length-1));

export function headline(title){
 if(!title.trim())throw Error('Empty insight title');
 const clean=Array.from(title.normalize('NFC')).filter(ch=>bold.hasGlyphForCodePoint(ch.codePointAt(0))||/\s/.test(ch)).join('').replace(/\s+/g,' ').trim()||'OSMU STUDIO';
 const chars=Array.from(clean);
 for(const size of [54,50,46,42,38]){
  let lines=[],line='';
  for(const char of chars.slice(0,150)){
   if(width(line+char,size)>622){
    const cut=line.lastIndexOf(' ');
    if(cut>line.length*.53){
     lines.push(line.slice(0,cut));
     line=line.slice(cut+1);
    }else{
     lines.push(line);
     line='';
    }
    if(lines.length===3)break;
   }
   line=(line+char).trimStart();
  }
  if(lines.length<3){
   const result=[...lines,line].filter(Boolean);
   // Avoid a single trailing word or punctuation mark on the last line.
   const last=result.length-1;
   if(last>0&&width(result[last],size)<220){
    const words=result[last-1].split(' ');
    const joined=words.at(-1)+' '+result[last];
    if(words.length>1&&width(joined,size)<622){
     result[last-1]=words.slice(0,-1).join(' ');
     result[last]=joined;
    }
   }
   return result;
  }
  if(size===38){
   const tail=Array.from(lines.pop());
   while(tail.length&&width(tail.join('')+'…',size)>622)tail.pop();
   return [...lines,tail.join('').trimEnd()+'…'];
  }
 }
}

// Each line is typeset from real glyphs, never inserted as user-provided XML.
function type(text,x,y,size,{ink=navy,font=bold,max=626,center=false}={}){
 const run=font.layout(text);
 const px=Math.min(size,max/width(text,1,font));
 const scale=px/font.unitsPerEm;
 const left=center?x-width(text,px,font)/2:x;
 let cursor=0;
 const paths=run.glyphs.map((glyph,i)=>{
  const pos=run.positions[i];
  const start=cursor+pos.xOffset;
  cursor+=pos.xAdvance+tracking*font.unitsPerEm;
  return `<path transform="translate(${start} ${pos.yOffset})" d="${glyph.path.toSVG()}"/>`;
 }).join('');
 return `<g fill="${ink}" transform="translate(${left} ${y+px*.355}) scale(${scale} ${-scale})">${paths}</g>`;
}
function label(text,x,y,ink=navy){
 return `<rect x="${x}" y="${y}" width="237" height="51" rx="25.5" fill="none" stroke="${ink}" stroke-width="1.5"/>`+
  type(text,x+118.5,y+25,28,{center:true,max:210,ink});
}
function titleBlock(lines,x,y,max,ink){
 const size=Math.min(lines.length>2?46:56,...lines.map(line=>max/width(line,1)));
 return lines.map((line,i)=>type(line,x,y+i*size*1.22,size,{max,ink})).join('');
}
function poster(art,lines,notes,topic,ink){
 const [first,second]=lines;
 if(art==='tags'){
  return type(first,55,94,34,{font:regular,ink:'#222'})+type(second,55,148,51,{font:heavy,ink:'#222'})+
   type(notes[0],368,761,26,{center:true,font:regular,ink:'#222'})+
   '<rect x="148" y="792" width="440" height="41" fill="#222"/>'+
   type(notes[1],368,812,26,{center:true,max:414,font:regular,ink:'white'});
 }
 if(art==='compare'){
  return type(topic,55,85,25)+titleBlock(lines,55,150,626,ink)+
   type('A',246,407,28,{ink:'#041d37',center:true})+type('B',490,407,28,{center:true})+
   type(notes[0],246,451,25,{ink:'#041d37',center:true,max:174})+type(notes[1],490,451,25,{center:true,max:174})+
   type(notes[2],55,654,31,{ink:'#172532',font:regular})+
   type(notes[3],55,700,31,{ink:'#172532'})+
   '<path stroke="#5483a0" d="M55 795H681"/>'+type('OSMU STUDIO    /    INSIGHTS',55,837,20);
 }
 let out=label(topic,55,161,ink);
 if(art==='clock'&&notes[0])out+=type(notes[0],368,293,126,{center:true,ink:'#ffffffa8',font:regular,max:520});
 if(art==='bell'&&notes[0]==='series'){
  return out+'<rect x="55" y="625" width="313" height="47" rx="23.5" fill="white"/>'+
   type(first,211,649,28,{center:true,ink:'#186fbd'})+type(second,55,724,56);
 }
 return out+titleBlock(lines,55,lines.length===3?650:658,626,ink);
}
const raster=(w,h,content)=>Buffer.from(`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${content}</svg>`);
const images=new Map();
async function backgrounds(art){
 if(!images.has(art)){
  const input=await readFile('assets/insight-art/'+art+'.png');
  let photo=sharp(input).resize(736,920);
  if(art==='clock')photo=photo.extract({left:0,top:0,width:736,height:878}).extend({top:42,extendWith:'copy'});
  if(art==='tags')photo=photo.composite([{input:await sharp('public/logo.svg',{density:300}).resize(118).png().toBuffer(),top:25,left:589}]);
  const portrait=await photo.png().toBuffer();
  // Landscape art has its own title area, so sharing never crops a portrait card.
  const right=await sharp(input).resize(604,755).extract({left:0,top:5,width:604,height:675}).png().toBuffer();
  const wide=await sharp(right).extract({left:0,top:0,width:14,height:675}).png().toBuffer()
   .then(edge=>sharp(edge).resize(1200,675,{fit:'fill'}).blur(22).composite([{input:right,left:596,top:0}]).png().toBuffer());
  images.set(art,{portrait,wide});
 }
 return images.get(art);
}
export async function renderCard(article,dir){
 const {slug,category,title}=article;
 if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))throw Error('Invalid insight slug');
 // This article uses its approved 16:9 series artwork instead of an auto-generated card.
 if(slug==='modu-ai-website-checklist'||slug==='cheonan-geo-agency-selection-guide'){
  const cover='public/images/insight-series/'+slug+'-cover.png';
  const crop=(left,top,width,height,scale)=>sharp(cover).extract({left,top,width,height}).resize({width:scale}).png().toBuffer();
  const portrait=await sharp({create:{width:736,height:920,channels:3,background:'#e2ddf1'}}).composite([
   {input:await crop(60,45,1080,60,656),left:40,top:36},
   {input:await crop(60,140,slug==='cheonan-geo-agency-selection-guide'?590:470,315,656),left:40,top:150},
   {input:await crop(895,352,259,265,270),left:426,top:605},
   {input:await crop(60,590,244,40,244),left:40,top:852}
  ]).webp({lossless:true}).toBuffer();
  await Promise.all([
   sharp(cover).webp({lossless:true}).toFile(dir+'/'+slug+'.wide.webp'),
   sharp(portrait).webp({lossless:true}).toFile(dir+'/'+slug+'.webp')
  ]);
  return;
 }
 const {art,lines=headline(title),notes}=selectArt(article);
 const {portrait,wide}=await backgrounds(art);
 const topic=category||'인사이트';
 const ink=art==='messages'?'#004767':navy;
 const left=label(topic,65,135,ink)+titleBlock(lines,65,lines.length>2?269:293,562,ink)+
  type('OSMU STUDIO    /    INSIGHTS',65,531,20,{ink});
 const comparison=art==='compare'?notes.slice(0,2).map((t,i)=>type(t,798+i*200,348,22,{center:true,ink:i?ink:'#041d37',max:151})).join(''):'';
 const write=(input,overlay,name)=>sharp(input).composite([{input:overlay}]).webp({quality:90,smartSubsample:true}).toFile(dir+'/'+name+'.webp');
 await Promise.all([
  write(portrait,raster(736,920,poster(art,lines,notes,topic,ink)),slug),
  write(wide,raster(1200,675,left+comparison),slug+'.wide')
 ]);
}

// Typeset the case as a reusable, high-resolution worksheet from the same
// strings as the HTML transcript. No browser screenshot or remote call in CI.
export async function renderExample(data,filename){
 const {heading,context,question,options,selected}=data;
 const ink='#282931',muted='#565b69';
 function lines(value,limit,size,font=regular){
  const rows=[''];
  for(const word of value.split(/s+/)){
   const i=rows.length-1;
   const next=(rows[i]+' '+word).trim();
   if(rows[i]&&width(next,size,font)>limit)rows.push(word);
   else rows[i]=next;
  }
  return rows;
 }
 const copy=lines(context,832,36);
 const y=284+copy.length*55;
 const height=y+options.length*201+80; // Room for the full original labels and caption.
 const cells=options.map((option,i)=>{
  const [title,...rest]=option.split('|'),active=i===selected;
  const detail=lines(rest.join('|'),716,32);
  const top=y+201*i;
  return '<rect x="80" y="'+top+'" width="840" height="181" rx="15" fill="'+(active?'#eafbe9':'#fff')+'" stroke="'+(active?'#16b845':'#dbdee1')+'" stroke-width="2"/>'+
   '<circle cx="126" cy="'+(top+90)+'" r="19" fill="white" stroke="'+(active?'#0aaf32':'#c9cdd1')+'" stroke-width="'+(active?13:3)+'"/>'+
   type(title,176,top+(detail.length===1?61:42),39,{ink,max:715})+
   detail.slice(0,2).map((s,j)=>type(s,176,top+(detail.length===1?119:98)+j*42,32,{ink:muted,font:regular,max:714})).join('');
 }).join('');
 const doc='<rect width="1000" height="'+height+'" fill="#f2faf3"/>'+
  '<rect x="38" y="38" width="924" height="'+(height-76)+'" fill="#fff" rx="28"/>'+
  type(heading,500,120,49,{ink,center:true,max:830})+
  copy.map((s,i)=>type(s,80,208+i*55,36,{ink:muted,font:regular,max:834})).join('')+
  type(question,80,y-51,37,{ink,max:838})+cells;
 await sharp(raster(1000,height,doc)).webp({quality:94,smartSubsample:true}).toFile(filename);
}

export async function renderInsights(){
 // Import the actual public list, including the CMS snapshot and editorial additions.
 const bundle=await build({stdin:{contents:"export {articles} from './lib/content';export {articleExample,exampleUrl} from './lib/editorial/insight-examples'",resolveDir:process.cwd()},write:false,bundle:true,platform:'node',format:'esm'});
 const {articles,articleExample,exampleUrl}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'));
 const dir='public/images/insight-cards';
 await mkdir(dir,{recursive:true});
 let examples=0;
 for(const article of articles){
  await renderCard(article,dir);
  const data=articleExample(article);
  if(data){await renderExample(data,'public'+exampleUrl(article.slug));examples++}
 }
 console.log('Rendered '+examples+' illustrated examples.');
 console.log('Rendered '+articles.length+' insight thumbnails and landscape covers.');
}
