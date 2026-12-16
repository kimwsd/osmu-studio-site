#!/usr/bin/env python3
"""Fail-closed live insight validation. Read-only HTTP; no credentials required."""
import sys,re,json,urllib.request,urllib.parse,xml.etree.ElementTree as ET
from html.parser import HTMLParser
ORIGIN='https://www.osmu-studio.com'
class Page(HTMLParser):
 def __init__(self,html):
  super().__init__(convert_charrefs=True);self.meta={};self.links=[];self.images=[];self.schema=[];self.count={};self.ld=False;self.buf=[];self.feed(html)
 def handle_starttag(self,tag,attrs):
  a=dict(attrs);self.count[tag]=self.count.get(tag,0)+1
  if tag=='meta':self.meta[a.get('name') or a.get('property')]=a.get('content','')
  if tag=='link' and a.get('rel')=='canonical':self.canonical=a.get('href')
  if tag=='a':self.links.append(a.get('href',''))
  if tag=='img':self.images.append((a.get('src',''),a.get('alt','')))
  if tag=='script' and a.get('type')=='application/ld+json':self.ld=True;self.buf=[]
 def handle_data(self,data):
  if self.ld:self.buf.append(data)
 def handle_endtag(self,tag):
  if tag=='script' and self.ld:
   self.schema.append(json.loads(''.join(self.buf)));self.ld=False
def get(url):
 with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'OSMU-Insight-Verification/1.0'}),timeout=25) as r:
  if r.status!=200 or r.url!=url:raise ValueError(f'{url}: {r.status} redirect to {r.url}')
  return r.read(),r.headers.get_content_type()
def flatten(obj):
 if isinstance(obj,list):
  for item in obj:yield from flatten(item)
 elif isinstance(obj,dict):
  if '@type' in obj:yield obj
  if '@graph' in obj:yield from flatten(obj['@graph'])
def verify(slug, expected=None):
 if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*',slug):raise ValueError('invalid slug')
 url=ORIGIN+'/insights/'+slug+'/';html=get(url)[0].decode();p=Page(html); errors=[]
 def chk(v,msg):
  if not v:errors.append(msg)
 chk(p.count.get('h1')==1,'H1 count')
 chk(p.count.get('h2',0)>0 and p.count.get('p',0)>0,'SSR content')
 chk(getattr(p,'canonical',None)==url,'canonical')
 chk('index' in p.meta.get('robots','') and 'noindex' not in p.meta.get('robots',''),'robots')
 chk('nosnippet' not in str(p.meta),'snippet')
 chk(p.meta.get('og:url')==url,'og:url')
 for field in ('description','og:title','og:description','og:image','twitter:card'):chk(p.meta.get(field),field)
 nodes=[n for doc in p.schema for n in flatten(doc)]
 def typ(t):return [n for n in nodes if t in ([n.get('@type')] if isinstance(n.get('@type'),str) else n.get('@type',[]))]
 article=typ('Article')+typ('BlogPosting');chk(len(article)==1,'one Article or BlogPosting')
 for t in ('WebPage','BreadcrumbList','Organization'):chk(bool(typ(t)),t)
 if len(article)==1:
  a=article[0]
  for k in ('headline','description','author','publisher','image','datePublished','dateModified','mainEntityOfPage'):chk(a.get(k),k)
  entity=a.get('mainEntityOfPage',{});chk((entity.get('@id') if isinstance(entity,dict) else entity) in (url,url+'#webpage'),'mainEntityOfPage URL')
  if expected:
   chk(a.get('headline')==expected['title'],'headline exact')
   chk(str(a.get('datePublished','')).startswith(expected['date']),'publication date')
   chk(str(a.get('dateModified','')).startswith(expected.get('modified',expected['date'])),'modified date')
   if expected.get('ogImage') or expected.get('cover'):chk(urllib.parse.urljoin(ORIGIN,expected.get('ogImage') or expected['cover'])==p.meta.get('og:image'),'OG image matches')
   chk(a.get('description')==expected['summary'],'article description matches')
   chk(set(a.get('citation',[]))=={x['url'] for x in expected['sources']},'citations match sources')
   chk(a.get('author',{}).get('name')==expected['author'],'author matches')
  chk(a.get('@id')==url+'#article','article id')
  chk(a.get('publisher',{}).get('@id')==ORIGIN+'/#organization','publisher id')
  chk(any(n.get('@id')==url+'#webpage' and n.get('mainEntity',{}).get('@id')==a.get('@id') for n in typ('WebPage')),'linked webpage')
  chk(any(n.get('@id')==ORIGIN+'/#organization' for n in typ('Organization')),'linked publisher')
  if expected:
   chk(p.count.get('table',0)>=sum(x['type']=='table' for x in expected['blocks']),'visible tables')
   for x in expected['blocks']:
    if x['type']=='image':chk(any(x['url'] in src and alt==x['alt'] for src,alt in p.images),'visible diagram and alt')
 index=Page(get(ORIGIN+'/insights/')[0].decode());chk('/insights/'+slug+'/' in index.links or url in index.links,'public listing')
 if expected:
  category={'AEO · GEO':'aeo-geo','SEO':'seo','웹사이트':'website','콘텐츠':'content','퍼포먼스':'performance','데이터 분석':'analytics'}.get(expected['category'])
  if category:
   listing=Page(get(ORIGIN+'/insights/category/'+category+'/')[0].decode());chk('/insights/'+slug+'/' in listing.links or url in listing.links,'category listing')
 xml=ET.fromstring(get(ORIGIN+'/sitemap.xml')[0]);chk(url in [n.text for n in xml.iter() if n.tag.endswith('}loc') or n.tag=='loc'],'sitemap')
 assets=[p.meta.get('og:image')]
 if expected:assets += [urllib.parse.urljoin(ORIGIN,x['url']) for x in expected['blocks'] if x['type']=='image']
 for asset in set(filter(None,assets)):
  chk(asset.startswith(ORIGIN+'/'),'same origin asset')
  if asset.startswith(ORIGIN+'/'):chk(get(asset)[1].startswith('image/'),'image HTTP/type '+asset)
 return {'url':url,'schemaTypes':[n['@type'] for n in nodes],'h1':p.count.get('h1',0),'tables':p.count.get('table',0),'errors':errors}
if __name__=='__main__':
 try:
  expected=json.load(open(sys.argv[2])) if len(sys.argv)>2 else None
  result=verify(sys.argv[1],expected);print(json.dumps(result,ensure_ascii=False,indent=2));sys.exit(bool(result['errors']))
 except Exception as e:print(json.dumps({'error':str(e)},ensure_ascii=False));sys.exit(1)
