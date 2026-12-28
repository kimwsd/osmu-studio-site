"""Assemble the public artifact from an explicit page list and the current CMS export."""
from copy import deepcopy
from hashlib import sha256
import json
import re
from pathlib import Path
from shutil import copyfile, copytree
from urllib.parse import urlsplit, urljoin, unquote
from lxml import etree, html
from studio_work import render_work
from studio_evidence import publish_home_panels, add_service_decision
from studio_calculators import publish_calculators
from studio_insights import render_home_insights, render_journal
from studio_renewal import home as render_home_renewal, service_detail, solution_directory, solution_detail, publish_industries, clarify_service_menu
from studio_discovery import section_outline, enrich_graph, page_record, publish_directory

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out"
DEST = ROOT / "pages-dist"
EDITION = ROOT / "studio-edition"
ORIGIN = "https://www.osmu-studio.com"
policy = json.loads((ROOT/"lib/studio-release.json").read_text("utf8"))
cms = json.loads((ROOT/"lib/cms-snapshot.json").read_text("utf8"))
legacy = json.loads((ROOT/"lib/legacy-routes.json").read_text("utf8"))
# Pages are served with browser caching. Give every navigation revision its own URL.
navigation_urls = {}
for name in ("menu.css", "menu.js"):
    asset = EDITION / "assets/osmu-original/navigation" / name
    url = "/" + asset.relative_to(EDITION).as_posix()
    digest = sha256(asset.read_bytes()).hexdigest()[:16]
    navigation_urls[url] = f"{url}?v={digest}"

ui_url = "/assets/reference-ui.js"
navigation_urls[ui_url] = ui_url + "?v=" + sha256((EDITION / ui_url[1:]).read_bytes()).hexdigest()[:16]
brand = json.loads((ROOT / "lib/brand-identity.json").read_text("utf8"))
official_channels = json.loads((ROOT / "lib/official-channels.json").read_text("utf8"))

def doc(path):
    return html.fromstring(path.read_bytes(),parser=html.HTMLParser(encoding="utf-8"))
def save(path, root):
    for element in root.xpath('//link[contains(@href,"/navigation/menu.")] | //script[contains(@src,"/navigation/menu.") or @src="/assets/reference-ui.js"]'):
        attr = "href" if element.tag == "link" else "src"
        url = urlsplit(element.get(attr)).path
        if url in navigation_urls:
            element.set(attr, navigation_urls[url])
    path.write_bytes(b"<!doctype html>\n"+etree.tostring(root,encoding="utf-8",method="html"))
def put(relative):
    path=DEST/relative
    path.parent.mkdir(parents=True,exist_ok=True)
    copyfile(OUT/relative,path)
def route(p,base):
    s=p.relative_to(base).parent.as_posix().strip(".")
    return "/"+(s+"/" if s else "")
def page_path(url):
    return DEST/url.strip("/")/"index.html"

# CI builds into an empty folder. Never retain a stale HTML file on a rerun.
if DEST.exists():raise SystemExit("Use an empty pages-dist for each release.")
copytree(EDITION,DEST)
screens={route(p,EDITION) for p in EDITION.rglob("index.html")}
assert len(screens)==17 and "/" in screens
screens.update(publish_calculators(DEST, ORIGIN, doc, save))
screens.update(publish_industries(DEST, ORIGIN, doc, save))
articles={"/insights/"+a["slug"]+"/":a for a in cms["articles"]}
for slug in articles:
    if not re.fullmatch(r"/insights/[a-z0-9-]+/",slug):raise ValueError(slug)
utilities=set(policy["utilities"])
current=screens | {"/about/"} | set(articles)
helpers=utilities | {"/about/"} | set(articles)
routes=screens|helpers
# A route from a previous release can only be published if explicitly retained.
retained_articles = {u for u in policy["previous"] if re.fullmatch(r"/insights/[a-z0-9-]+/", u)}
withdrawn = set(policy["previous"]) - utilities - set(policy["reusedPaths"]) - retained_articles
withdrawn.update(legacy["retired"])
withdrawn.update(url for url, target in legacy["aliases"].items() if target != "/admin/")
if routes & withdrawn:
    raise ValueError(f"Retired public routes reintroduced: {sorted(routes & withdrawn)}")
for folder in ["_next","images","admin","editor"]:
    copytree(OUT/folder,DEST/folder,dirs_exist_ok=True)
for item in OUT.iterdir():
    if item.is_file() and (item.name in {".nojekyll","admin.html","CNAME","cms-release.json","robots.txt"} or item.suffix in {".png",".ico",".svg"} or re.fullmatch(r"osmu-[a-f0-9]+\.txt",item.name)):
        put(item.name)
for p in (OUT/"resources").glob("*.json"):put(p.relative_to(OUT))
for slug in helpers:
    for f in (OUT/slug.strip("/")).iterdir():
        if f.is_file():put(f.relative_to(OUT))
    if not page_path(slug).exists():raise ValueError("Missing operational page: "+slug)

# Use the same server-rendered footer as hydrated article and utility pages.
shared_page = doc(OUT/"contact/index.html")
public_nav = shared_page.xpath('//*[@id="osmu-sitebar" or @id="osmu-navigation"]')
assert len(public_nav) == 2
footer, = shared_page.xpath('//footer[@id="studio-footer"]')
put("studio-footer.css")

def attach_public_footer(page):
    for old in page.xpath('//footer[@data-framer-name="footer" or @class="sd-footer" or @class="sm-foot"]'):
        old.drop_tree()
    # Some imported screens wrapped the three responsive footer variants in divs.
    for old in page.xpath('//*[contains(concat(" ",@class," "), " framer-7eBGQ ")]'):
        parent = old.getparent()
        old.drop_tree()
        while parent.tag == "div" and len(parent) == 0 and "data-framer-root" not in parent.attrib:
            wrapper, parent = parent, parent.getparent()
            parent.remove(wrapper)
    page.find("body").append(deepcopy(footer))
    etree.SubElement(page.find("head"),"link",rel="stylesheet",href="/studio-footer.css")

# Only deploy published posts. A future unpublish also removes saved preview cards.
index_file=page_path("/insights/")
journal=doc(index_file)
articles=render_journal(journal, articles, DEST)
save(index_file,journal)
fallbacks={"/services/":"/#studio-method","/process/":"/#studio-method","/resources/":"/tools/","/faq/":"/contact/","/services/consulting/":"/services/journey/"}
for s in legacy["aliases"]:
    if "admin" not in legacy["aliases"][s]:fallbacks[s]=legacy["aliases"][s]
for s in policy["previous"]:
    if s not in routes and s.startswith("/solutions/"):fallbacks[s]="/solutions/"
    if s.startswith("/insights/category/"):fallbacks[s]="/insights/"
for slug in routes:
    path=page_path(slug);d=doc(path)
    if slug == "/":
        render_home_insights(d, articles, DEST)
        render_home_renewal(d)
        motion_css = "/assets/brand/home-motion.css"
        motion_js = "/assets/brand/scroll-motion.js"
        for asset, element, attr in [
            (motion_css, etree.SubElement(d.find("head"), "link", rel="stylesheet"), "href"),
            (motion_js, d.xpath('//script[@src=$src]', src=motion_js)[0], "src"),
        ]:
            digest = sha256((EDITION / asset[1:]).read_bytes()).hexdigest()[:12]
            element.set(attr, f"{asset}?v={digest}")
    if slug in screens:
        for template in public_nav:
            old, = d.xpath('//*[@id=$name]', name=template.get("id"))
            nav = deepcopy(template)
            if slug == "/" or slug.startswith("/services/"):
                clarify_service_menu(nav)
            for link in nav.xpath('.//a[@href=$url]', url=slug):
                link.set("aria-current", "page")
            old.getparent().replace(old, nav)
    for a in d.xpath('//a[@href]'):
        u=urlsplit(urljoin(ORIGIN+slug,a.get("href")))
        if u.netloc!=urlsplit(ORIGIN).netloc:continue
        if u.path in fallbacks:a.set("href",fallbacks[u.path])
        if u.path.startswith("/insights/") and u.path.endswith("/") and u.path not in routes and u.path not in fallbacks:
            a.drop_tree()
        elif slug in screens and u.path=="/contact/" and slug.startswith("/services/"):
            a.set("href","/contact/?service="+slug.split("/")[2])
    if slug in screens:
        attach_public_footer(d)
        sc=d.xpath('//script[@type="application/ld+json"]')[0]
        graph=json.loads(sc.text)
        if slug == "/cases/":
            render_work(d, graph, ORIGIN)
        li=graph["@graph"][0].get("mainEntity",{})
        if slug=="/insights/":
            graph["@graph"][0]["description"]=d.xpath('string(//meta[@name="description"]/@content)')
            li["itemListElement"]=[{"@type":"ListItem","position":i,"name":a["title"],"url":ORIGIN+k} for i,(k,a) in enumerate(articles.items(),1)]
        if slug == "/":
            publish_home_panels(d, DEST)
        if slug.startswith("/services/"):
            add_service_decision(d, slug, current)
            service_detail(d, slug.split("/")[2])
        if slug == "/solutions/":
            solution_directory(d)
        elif slug.startswith("/solutions/") and not slug.startswith("/solutions/industries/"):
            solution_detail(d, slug.split("/")[2])
        if slug == "/" or slug.startswith(("/services/","/solutions/")):
            graph["@graph"][0].update(name=d.find(".//title").text, description=d.xpath('string(//meta[@name="description"]/@content)'))
        for entity in graph["@graph"]:
            if entity.get("@type") in ("Organization", "WebSite"):
                entity.update(brand)
            if entity.get("@type") == "Organization":
                entity["sameAs"] = list(official_channels.values())
        section_outline(d,slug)
        enrich_graph(d,graph,slug,ORIGIN)
        sc.text=json.dumps(graph,ensure_ascii=False).replace("<","\\u003c")
    else:
        etree.SubElement(d.find("head"),"script",src="/assets/brand/scroll-motion.js",defer="defer")
        nav_base="/assets/osmu-original/navigation/"
        for css in ["/assets/brand/typography.css",nav_base+"menu.css","/assets/brand/spacing.css"]:
            etree.SubElement(d.find("head"),"link",rel="stylesheet",href=css)
        etree.SubElement(d.find("head"),"script",src=nav_base+"menu.js",defer="defer")
        # Next Link should leave its router when opening one of the static screens.
        etree.SubElement(d.find("head"),"script",src="/edition-links.js",defer="defer")
    save(path,d)

(DEST/"edition-links.js").write_text("""const studioRoutes = """+json.dumps(fallbacks)+""";
function normalizeStudioLink(link){
  const u=new URL(link.href,location.href);
  if(u.origin!==location.origin)return;
  const mapped=studioRoutes[u.pathname];
  if(mapped)link.href=mapped+u.search;
}
document.addEventListener('click',event=>{
 const link=event.target.closest?.('a[href]');
 if(!link)return;
 normalizeStudioLink(link);
 const u=new URL(link.href);
 if(event.defaultPrevented||event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==='_blank'||link.hasAttribute('download')||u.origin!==location.origin||u.pathname===location.pathname)return;
 event.preventDefault();location.assign(u.href);
},true);
""",encoding="utf8")
(DEST/"404.html").write_text('<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>페이지를 찾을 수 없습니다 | OSMU STUDIO</title></head><body><main><h1>페이지를 찾을 수 없습니다</h1><p>주소가 변경되었거나 공개가 종료된 페이지입니다.</p><a href="/">OSMU STUDIO 홈</a> · <a href="/solutions/">솔루션 보기</a></main></body></html>',encoding="utf8")
p404=DEST/"404.html"
# The real HTTP 404 also offers the public navigation.
missing=doc(p404)
home=doc(page_path("/"))
for node in home.xpath('//*[@id="osmu-sitebar" or @id="osmu-navigation"]'):
    for link in node.xpath('.//*[@aria-current]'):link.attrib.pop("aria-current")
    if node.get("id")=="osmu-sitebar":missing.find("body").insert(0,node)
    else:missing.find("body").append(node)
for css in ["/assets/brand/typography.css","/assets/osmu-original/navigation/menu.css"]:
    etree.SubElement(missing.find("head"),"link",rel="stylesheet",href=css)
etree.SubElement(missing.find("head"),"script",src="/assets/osmu-original/navigation/menu.js",defer="defer")
attach_public_footer(missing)
save(p404,missing)
xml=etree.Element("urlset",xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
records=[]
for slug in sorted(current):
    etree.SubElement(etree.SubElement(xml,"url"),"loc").text=ORIGIN+slug
    records.append(page_record(doc(page_path(slug)),ORIGIN+slug))
(DEST/"sitemap.xml").write_bytes(etree.tostring(xml,encoding="utf-8",xml_declaration=True))
publish_directory(DEST,records)

for slug in withdrawn:
    target = DEST / slug.lstrip("/")
    if target.exists():
        # A retired section can still contain current child pages or data files.
        if target.is_file() or (target / "index.html").exists():
            raise ValueError(f"Retired URL still exists: {slug}")

allowed=routes|{"/admin/","/editor/"}
for page in DEST.rglob("*.html"):
    if page.name in {"404.html","admin.html"}:continue
    if page.name!="index.html" or route(page,DEST) not in allowed: raise ValueError(f"Unexpected HTML {page}")
for slug in routes:
    d=doc(page_path(slug)); robots=d.xpath('string(//meta[@name="robots"]/@content)')
    if len(d.xpath('//footer[@id="studio-footer"]')) != 1 or d.xpath('//*[contains(concat(" ",@class," ")," cta-section ")]'):
        raise ValueError(("public footer",slug))
    if ("noindex" not in robots)!=(slug in current):raise ValueError((slug,robots))
    if not d.xpath('//link[@rel="canonical" and @href=$u]',u=ORIGIN+slug):raise ValueError(("canonical",slug))
    for raw in d.xpath('//a/@href|//img/@src|//script/@src|//link/@href|//source/@src|//video/@poster'):
        u=urlsplit(urljoin(ORIGIN+slug,raw))
        if u.netloc!=urlsplit(ORIGIN).netloc or u.scheme not in ("http","https"):continue
        target=DEST/unquote(u.path).lstrip("/")
        if u.path=="/edition-consent.js":continue  # built in the following CI step
        if not target.is_file() and not (target/"index.html").is_file():raise ValueError((slug,raw,u.path))
if (DEST/"admin/index.html").read_bytes()!=(OUT/"admin/index.html").read_bytes():raise ValueError("Admin changed")
print(f"Verified {len(current)} indexable pages, {len(routes-current)} operational noindex pages, and unchanged admin export")
