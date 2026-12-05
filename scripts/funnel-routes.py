"""Classify every known path in the previous Pages artifact and route registries."""
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
legacy = json.loads((root / "lib/legacy-routes.json").read_text("utf8"))
release = json.loads((root / "lib/studio-release.json").read_text("utf8"))
cms = json.loads((root / "lib/cms-snapshot.json").read_text("utf8"))
keep = {"/", "/contact", "/tools", "/tools/utm-builder", "/tools/roas", "/services", "/cases", "/insights", "/pricing", "/privacy", "/terms", "/admin"}
keep.update("/insights/" + a["slug"] for a in cms["articles"])
known = set(legacy["aliases"]) | set(legacy["retired"])
for group in release.values():
    known.update(group)
for folder in ("studio-edition", "pages-dist"):
    for page in (root / folder).rglob("index.html"):
        known.add("/" + page.parent.relative_to(root / folder).as_posix().strip("."))
known.update("/solutions/industries/" + name for name in "beauty dining ecommerce fashion fitness hospitality industrial professional-care wedding".split())
known.update("/tools/" + name for name in ("ad-budget","ad-metrics","break-even-roas"))
known.update("/" + p.name for p in root.glob("*.html"))
edition = json.loads((root / "lib/edition-index.json").read_text("utf8"))
keep.update(edition)
keep.update({"/faq", "/resources", "/tools/checklist", "/tools/plan-finder", "/tools/share-preview"})
keep.update(p.rstrip("/") for p in release["previous"] if p.startswith("/insights/category/"))
keep.update({"/solutions", "/work", "/process", "/services/consulting", "/services/onpage"})
keep.update(p.rstrip("/") for p in release["previous"] if p.startswith("/solutions/"))
keep.discard("/cases")
aliases = {
    "/studio": "/about/", "/studio.html": "/about/", "/cases": "/work/", "/work.html": "/work/", "/about.html": "/about/", "/process.html": "/process/",
    "/services/seo": "/services/3eo/", "/services/aeo-geo": "/services/3eo/",
    "/services/web": "/services/website/", "/services/web-digital": "/services/website/",
    "/service-web-digital.html": "/services/website/",
}
for prefix, pairs in {
    "services": {"ai-search-visibility":"3eo","page-optimization":"onpage","search-journey":"journey","website-conversion":"website","content-production":"content","campaign-performance":"performance","workflow-automation":"ax"},
    "solutions": {"saas-demo":"b2b-saas","consultation-fit":"professional","product-purchase":"commerce"}
}.items():
    for source,target in pairs.items():
        aliases[f"/{prefix}/{source}"] = f"/{prefix}/{target}/"
known.update(aliases)
redirect = {}
gone = set()
for path in sorted({p.rstrip("/") or "/" for p in known} - keep):
    if path in aliases: dest = aliases[path]
    elif path in ("/index.html","/home.html","/about","/about.html","/studio","/studio.html"): dest = "/"
    elif path in ("/work","/work.html","/solutions","/process","/process.html") or path.startswith("/solutions/"): dest = "/cases/"
    elif path in ("/admin.html","/editor"): dest = "/admin/"
    elif path in ("/service.html","/services.html","/services/consulting","/service-web-digital.html"): dest = "/services/"
    elif path in ("/tools/checklist",): dest = "/tools/audit/"
    elif path in ("/resources","/tools/plan-finder"): dest = "/tools/"
    elif path in ("/contact.html","/privacy.html","/terms.html"): dest = path.replace(".html","/")
    elif path in ("/faq",): dest = "/#faq"
    elif path.startswith("/insights/category/"): dest = "/insights/"
    elif path.startswith("/services/") and path.split("/")[-1] in ("journey","website","3eo","performance","ax","analytics","content","seo","aeo-geo","web-digital"):
        key = path.split("/")[-1]
        dest = "/services/#" + {"analytics":"ax","seo":"3eo","aeo-geo":"3eo","web-digital":"website"}.get(key,key)
    else:
        gone.add(path)
        continue
    redirect[path] = dest
(root/"lib/funnel-routes.json").write_text(json.dumps({"redirect":redirect,"gone":sorted(gone)},indent=2)+"\n","utf8")
