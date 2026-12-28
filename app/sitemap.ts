import {searchIntents} from '@/lib/search-intents';
import {identityRevisionDate,identityRevisionPaths} from '@/lib/page-updates';
import {searchRevision} from '@/lib/search-offers';
import {snippetRevision} from '@/lib/search-snippets';
import type {MetadataRoute} from 'next';
import {workGuideDate,workGuides} from '@/lib/work-guides';
import {studyDate,studyFor} from '@/lib/solution-studies';
import {baseUrl,isPublic} from '@/lib/seo';
import {articles} from '@/lib/content';
import {corePaths} from '@/lib/funnel-meta';
import config from '@/lib/cms-public.json';

// Generate XML at build time. Refresh CMS-only work URLs in the background.
// corePaths already includes all built-in work examples via publishedMeta.
export const dynamic = 'force-static';
export const revalidate = 1800;

async function addPublishedWork(paths:Set<string>) {
  if (!config.ready) return;
  const signal = AbortSignal.timeout(5000);
  const url = new URL('/rest/v1/cms_work_publications',config.url);
  url.search = 'select=slug&order=slug.asc&limit=100';
  for (let offset=0; ; offset+=100) {
    url.searchParams.set('offset',String(offset));
    const res = await fetch(url,{headers:{apikey:config.publishableKey},signal,next:{revalidate:1800}});
    if (!res.ok) throw new Error('Work listing HTTP '+res.status);
    const rows:{slug:string}[] = await res.json();
    if (!Array.isArray(rows)) throw new Error('Invalid work listing');
    for (const {slug} of rows) {
      if (typeof slug==='string' && slug.length<=100 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
        paths.add('/work/'+slug);
      }
    }
    if (rows.length<100) return;
  }
}

export default async function sitemap():Promise<MetadataRoute.Sitemap> {
  if (!isPublic) return [];
  const paths = new Set(corePaths);
  try {
    await addPublishedWork(paths);
  } catch (error) {
    console.warn('Sitemap: serving built-in pages and articles without full CMS listing',error instanceof Error ? error.name : 'unknown');
  }
  const entries = new Map<string,MetadataRoute.Sitemap[number]>();
  // Content revisions only. Never substitute build time for an editorial change.
  const revised = new Set(["/resources","/services","/insights/category/aeo-geo","/insights/category/analytics","/insights/category/content","/services/journey","/services/consulting","/services/performance","/solutions/industries/fashion","/tools/roas","/services/content","/services/analytics","/solutions/brand-check","/process","/tools/break-even-roas","/tools/audit","/tools/checklist","/tools/utm-builder","/tools/share-preview","/services/3eo","/insights","/insights/category/seo","/insights/category/website","/insights/category/performance"]);
  for (const path of paths) {
    const url = baseUrl+path+(path==='/'?'':'/');
    const workUpdate=path==='/work'||(path.startsWith('/work/')&&Object.hasOwn(workGuides,path.slice(6)));
    entries.set(url,searchRevision.has(path)?{url,lastModified:'2026-12-20'}:workUpdate?{url,lastModified:workGuideDate}:studyFor(path)||path==='/solutions'?{url,lastModified:studyDate}:revised.has(path)?{url,lastModified:'2026-12-18'}:{url});
  }
  for (const article of articles) {
    const url = baseUrl+'/insights/'+article.slug+'/';
    const date = article.modified || article.date;
    entries.set(url,Number.isFinite(Date.parse(date)) ? {url,lastModified:new Date(date)} : {url});
  }
  for (const path of snippetRevision) {
    const entry = entries.get(baseUrl + path + (path === '/' ? '' : '/'));
    if (entry && (!entry.lastModified || new Date(entry.lastModified).getTime() < Date.parse('2026-12-20'))) {
      entry.lastModified = '2026-12-20';
    }
  }
  for(const path of Object.keys(searchIntents)){
    const entry=entries.get(baseUrl+(path==='/'?'/':path+'/'));
    if(entry&&(!entry.lastModified||new Date(entry.lastModified).getTime()<Date.parse('2026-12-21')))entry.lastModified='2026-12-21';
  }
  // Record genuine changes to the company identity and related navigation only.
  for(const path of identityRevisionPaths){
    const entry=entries.get(baseUrl+(path==='/'?'/':path+'/'));
    if(entry&&(!entry.lastModified||new Date(entry.lastModified).getTime()<Date.parse(identityRevisionDate)))entry.lastModified=identityRevisionDate;
  }
  // Home navigation and contextual guides published on 24 December.
  for (const path of ['/', '/services/3eo/', '/services/performance/', '/tools/checklist/', '/tools/share-preview/', '/tools/utm-builder/', '/solutions/growth/']) {
    const entry = entries.get(baseUrl + path);
    if (entry && (!entry.lastModified || new Date(entry.lastModified).getTime() < Date.parse('2026-12-24'))) entry.lastModified = '2026-12-24';
  }
  const home = entries.get(baseUrl+'/');
  if(home && (!home.lastModified || new Date(home.lastModified).getTime()<Date.parse('2026-12-25'))) home.lastModified='2026-12-25';
  for(const slug of ['local','new-business','growth','manufacturing','it-tech','social-impact']){
    const entry=entries.get(baseUrl+'/solutions/'+slug+'/');
    if(entry&&(!entry.lastModified||new Date(entry.lastModified).getTime()<Date.parse('2026-12-25')))entry.lastModified='2026-12-25';
  }
  for(const path of ['/services/','/services/3eo/','/services/geo/','/pricing/','/contact/']){
    const entry=entries.get(baseUrl+path);
    if(entry&&(!entry.lastModified||new Date(entry.lastModified).getTime()<Date.parse('2026-12-25')))entry.lastModified='2026-12-25';
  }
  // Added a worked example of the cost per qualified inquiry.
  const performance=entries.get(baseUrl+'/services/performance/');
  if(performance&&(!performance.lastModified||new Date(performance.lastModified).getTime()<Date.parse('2026-12-28'))) performance.lastModified='2026-12-28';
  return Array.from(entries.values());
}
