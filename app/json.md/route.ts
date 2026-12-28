import {corePaths} from '@/lib/funnel-meta';
import {publicArticles} from '@/lib/insight-release';
export const dynamic='force-dynamic';
import {baseUrl} from '@/lib/seo';
export function GET(){return new Response('# 오스무스튜디오 페이지 목록\n\n'+[...corePaths,...publicArticles().map(a=>'/insights/'+a.slug)].map(p=>'- '+baseUrl+p+(p==='/'?'':'/')).join('\n'),{headers:{'Content-Type':'text/markdown; charset=utf-8'}})}
