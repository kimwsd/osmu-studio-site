import {corePaths} from '@/lib/funnel-meta';
import {articles} from '@/lib/content';
import {baseUrl} from '@/lib/seo';
export function GET(){return new Response('# 오스무스튜디오 페이지 목록\n\n'+[...corePaths,...articles.map(a=>'/insights/'+a.slug)].map(p=>'- '+baseUrl+p+(p==='/'?'':'/')).join('\n'),{headers:{'Content-Type':'text/markdown; charset=utf-8'}})}
