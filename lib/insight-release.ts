// Server only. The holding queue must never be serialized into a client bundle.
import {articles, type Article} from './content';

let queue: Article[] | undefined;

export function releaseQueue(): readonly Article[] {
  if (queue) return queue;
  const encoded = process.env.OSMU_INSIGHT_RELEASE;
  if (typeof window !== 'undefined' || !encoded) return [];
  const {gunzipSync} = process.getBuiltinModule('zlib');
  const parsed: Article[] = JSON.parse(gunzipSync(Buffer.from(encoded,'base64')).toString('utf8'));
  const seen = new Set(articles.map(a=>a.slug));
  if (!Array.isArray(parsed)) throw new Error('Invalid insight release queue');
  queue = parsed.filter(item=>{
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.slug) || !Number.isFinite(Date.parse(item.date))
        || !Array.isArray(item.blocks) || !item.title || !item.summary) {
      throw new Error('Invalid scheduled insight');
    }
    // When the CMS takes over a post its version wins.
    if (seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
  return queue;
}

// Evaluate time on every request, including in already warm instances.
export function publicArticles(now = Date.now()): Article[] {
  const live = releaseQueue().filter(item=>Date.parse(item.date)<=now);
  return live.length ? [...live,...articles].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)) : articles;
}

