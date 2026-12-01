"""Normalize the public edition's responsive headings and publish its discovery files."""
import json
from urllib.parse import urlsplit
from lxml import etree


def text(node):
    parts = node.xpath(".//text() | .//br")
    return " ".join("".join(piece if isinstance(piece, str) else " " for piece in parts).split())


def section_outline(document, slug):
    # Custom editorial pages already have semantic headings. The imported responsive
    # layouts use heading tags for line breaks, repeated variants and styling.
    if slug == "/":
        sections = document.xpath('//*[@id="main-top"]/section')
    else:
        sections = document.xpath('//*[@data-framer-name="Body"]/*[1]/*')
    split_titles = {
        "02": "OSMU는 실제 질문을 모아 검색 결과와 AI 답변을 함께 읽습니다.",
        "04": "점검 결과를 모았다면 다음은 개선할 순서를 정할 차례입니다.",
        "05": "진단 근거와 수정할 페이지를 한 문서에 담습니다.",
    }
    for section in sections:
        visual = section.xpath('.//*[self::h2 or self::h3 or self::h4 or self::h5 or self::h6][contains(concat(" ",@class," ")," framer-text ")]')
        titles = [n for n in visual if n.tag == "h2"]
        name = section.get("data-framer-name")
        section_title = text(titles[0]) if titles and name and name != "hero" else ""
        if slug == "/services/3eo/" and name in split_titles:
            section_title = split_titles[name]
        for node in visual:
            if node.tag in ("h2", "h3"):
                node.set("data-heading-motion", node.tag)
            node.tag = "p"
        if section_title:
            # A single accessible heading for all breakpoints. The visual lines retain
            # their existing typography, wrapping, animations and editable text keys.
            heading = etree.Element("h2", style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;margin:0")
            heading.text = section_title
            section.insert(0, heading)
    if slug == "/insights/":
        for node in document.xpath('//h2[@class="oc-feature-title"]'):
            node.tag = "p"


def enrich_graph(document, graph, slug, origin):
    nodes = graph["@graph"]
    page = nodes[0]
    canonical = origin + slug
    h1 = text(document.xpath("//h1")[0])
    page["headline"] = h1
    if slug == "/":
        org = next(n for n in nodes if n["@type"] == "Organization")
        offers = []
        for panel in document.xpath('//*[@class="so-panel"]'):
            url = origin + panel.find("a").get("href")
            offers.append({"@type": "Offer", "itemOffered": {"@type": "Service",
                           "@id": url+"#service", "url": url, "name": text(panel.find("h3")),
                           "description": text(panel.find("p")), "provider": {"@id": org["@id"]}}})
        org["hasOfferCatalog"]["itemListElement"] = offers
        page["mainEntity"] = {"@id": org["@id"]}
    else:
        if slug.startswith("/services/"):
            for node in nodes:
                if node["@type"] == "Service":
                    node.update(name=h1, description=page["description"])
        items = [("홈", origin + "/")]
        if slug.startswith("/solutions/") and slug != "/solutions/":
            items.append(("솔루션", origin + "/solutions/"))
        if slug.startswith("/tools/") and slug != "/tools/":
            items.append(("무료 마케팅 도구", origin + "/tools/"))
        items.append((h1, canonical))
        breadcrumb_id = canonical + "#breadcrumb"
        page["breadcrumb"] = {"@id": breadcrumb_id}
        nodes.append({"@type": "BreadcrumbList", "@id": breadcrumb_id,
                      "itemListElement": [{"@type": "ListItem", "position": i, "name": name, "item": url}
                                          for i, (name, url) in enumerate(items, 1)]})
    for figure in document.xpath('//*[@id="service-figure"]//figure[.//h2]')[:1]:
        part = {"@type":"WebPageElement", "@id":canonical+"#service-figure", "name":text(figure.xpath(".//h2")[0])}
        if slug == "/services/journey/":
            part["description"] = text(figure.xpath("./figcaption/p[last()]")[0])
        page["hasPart"] = part
    questions = []
    for section in document.xpath('//main/section[@aria-labelledby="decision-heading" or @id="three-eo-guide"]'):
        heading = section.find("h2")
        questions.append({"@type": "Question", "@id": canonical + "#" + heading.get("id"),
                          "name": text(heading),
                          "acceptedAnswer": {"@type": "Answer", "text": text(section.find("p"))}})
    if questions:
        figures = [page["hasPart"]] if "hasPart" in page else []
        page["hasPart"] = figures + questions


def publish_directory(dest, pages):
    lines = ["# 오스무스튜디오 (OSMU STUDIO)", "",
             "> 고객 검색 여정, 홈페이지·콘텐츠 제작, SEO·AEO·GEO, 퍼포먼스 마케팅, 업무 자동화와 데이터 측정을 다루는 스튜디오입니다.", ""]
    groups = {"회사와 작업 사례": [], "서비스": [], "솔루션": [], "인사이트와 자체 관측": [], "무료 도구": []}
    labels = {"services": "서비스", "solutions": "솔루션", "insights": "인사이트와 자체 관측", "tools": "무료 도구"}
    for page in pages:
        prefix = urlsplit(page["url"]).path.strip("/").split("/")[0]
        group = groups[labels.get(prefix, "회사와 작업 사례")]
        group.append(f"- [{page['h1']}]({page['url']}): {page['description']}")
    for label, entries in groups.items():
        lines.extend(["## " + label, "", *entries, ""])
    lines.append("[공개 페이지 목록 (JSON · Markdown)](/json.md)")
    (dest/"llms.txt").write_text("\n".join(lines)+"\n", "utf8")
    catalog = {"name":"OSMU STUDIO", "language":"ko-KR", "pages":pages}
    (dest/"json.md").write_text("# OSMU STUDIO 공개 페이지 목록\n\n```json\n"
                               +json.dumps(catalog, ensure_ascii=False, indent=2)+"\n```\n", "utf8")


def page_record(document, url):
    def one(xpath):
        values = document.xpath(xpath)
        if len(values) != 1 or not values[0].strip():
            raise ValueError(f"{url}: expected one value for {xpath}")
        return values[0].strip()
    name = one("//title/text()")
    description = one('//meta[@name="description"]/@content')
    if one('//link[@rel="canonical"]/@href') != url or one('//meta[@property="og:url"]/@content') != url:
        raise ValueError(f"Canonical mismatch: {url}")
    # Editorial articles share their headline, while the HTML title includes the publisher.
    social_title = one('//meta[@property="og:title"]/@content')
    if social_title != one('//meta[@name="twitter:title"]/@content'):
        raise ValueError(f"Social title mismatch: {url}")
    for key, expected in (("og:description",description), ("twitter:description",description)):
        if one('//meta[@name="'+key+'" or @property="'+key+'"]/@content') != expected:
            raise ValueError(f"Metadata mismatch: {url} {key}")
    images = [one('//meta[@name="twitter:image"]/@content'),one('//meta[@property="og:image"]/@content')]
    if images[0] != images[1] or not images[0].startswith("https://"):
        raise ValueError(f"Social image mismatch: {url}")
    headings = document.xpath('//h1|//h2|//h3|//h4|//h5|//h6')
    levels = [int(n.tag[1]) for n in headings]
    if levels.count(1) != 1 or levels[0] != 1 or 2 not in levels or any(b>a+1 for a,b in zip(levels,levels[1:])):
        raise ValueError(f"Invalid heading outline: {url} {levels}")
    return {"url":url, "title":name, "description":description, "h1":text(headings[0]),
            "sections":[text(n) for n in headings if n.tag=="h2"]}
