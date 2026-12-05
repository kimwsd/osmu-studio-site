import {baseUrl,isPublic} from '@/lib/seo';
import {articles} from '@/lib/content';
import {corePaths} from '@/lib/funnel-meta';
export default function sitemap(){return isPublic?[...corePaths.map(p=>({url:baseUrl+p+(p==='/'?'':'/')})),...articles.map(a=>({url:baseUrl+'/insights/'+a.slug+'/',lastModified:a.modified||a.date}))]:[]}
