from lxml import etree as E

TITLE = "OSMU의 INSIGHT"
INTRO = "실전 데이터 마케팅 노하우와 인사이트를 무료로 제공합니다."
DETAIL = "GA4에서 실제 문의를 세는 법, 캠페인별 UTM을 정하는 법, AI 답변에서 우리 사이트가 출처로 쓰였는지 확인하는 법을 담았습니다."
ASSETS = "/assets/osmu-original/collections/"

def node(parent, tag, text=None, **attrs):
    el = E.SubElement(parent, tag, attrs)
    el.text = text
    return el

def render_journal(document, articles, image_root):
    main = document.xpath("//main")[0]
    main.clear()
    main.set("class", "insight-library")
    header = node(main, "header", **{"class":"insight-intro"})
    node(header, "h1", TITLE)
    node(header, "p", INTRO)
    node(header, "p", DETAIL)
    controls = node(main, "div", id="insight-topic-index", **{"class":"insight-controls", "aria-label":"인사이트 탐색", "role":"region", "hidden":""})
    topics = node(controls, "div", role="group", **{"aria-label":"주제별 글"})
    entries = sorted(articles.items(), key=lambda pair: pair[1]["date"], reverse=True)
    categories = dict.fromkeys(article["category"] for _, article in entries)
    for topic in ["전체", *categories]:
        node(topics, "button", topic, type="button", **{"data-topic":topic, "aria-pressed":str(topic=="전체").lower()})
    search = node(controls, "label", **{"class":"insight-search"})
    node(search, "input", type="search", placeholder="제목·내용 검색", **{"aria-label":"인사이트 제목·내용 검색"})
    status = node(main, "p", **{"class":"insight-status","role":"status","aria-live":"polite"})
    grid = node(main, "div", **{"class":"insight-grid"})
    # The measurement article illustrates the studio's approach in the lead position.
    lead = next((pair for pair in entries if pair[1]["slug"]=="ga4-lead-not-click"), None)
    if lead:
        entries.remove(lead)
        entries.insert(0, lead)
    for index, (url, article) in enumerate(entries):
        card = node(grid, "a", href=url, **{"class":"insight-entry","data-category":article["category"]})
        if index == 0:
            card.set("data-lead", "")
        picture = node(card, "div", **{"class":"insight-cover"})
        cover = article.get("cover") or "/assets/share/2.png"
        img = node(picture, "img", src=cover, alt="", loading="eager" if index==0 else "lazy", width="680", height="390")
        if cover.startswith("/images/editorial-") and cover.endswith(".jpg"):
            variants = [(f"{cover[:-4]}-{w}.webp", w) for w in (640,1280)]
            if all((image_root/u.lstrip("/")).is_file() for u,_ in variants):
                img.set("srcset", ", ".join(f"{u} {w}w" for u,w in variants))
                img.set("sizes","(max-width: 650px) 94vw, (max-width: 980px) 47vw, 600px" if index==0 else "(max-width: 650px) 94vw, (max-width: 980px) 47vw, 370px")
        body = node(card, "div", **{"class":"insight-body"})
        node(body, "span", article["category"], **{"class":"insight-topic"})
        node(body, "h2", article["title"])
        node(body, "p", article.get("summary", ""))
        meta = node(body,"div", **{"class":"insight-meta"})
        day = article["date"][:10]
        node(meta, "time", day.replace("-", "."), datetime=day)
        if article.get("read"):
            node(meta, "span", "읽는 시간 "+article["read"])
        node(meta, "span", "↗", **{"class":"insight-arrow","aria-hidden":"true"})
    empty = node(main, "div", **{"class":"insight-empty"})
    if entries:
        empty.set("hidden","")
        node(empty,"p","일치하는 글이 없습니다.")
        node(empty,"button","전체 글 보기",type="button")
    else:
        node(empty,"p","아직 발행된 글이 없습니다.")
    head = document.find("head")
    for old in head.xpath('./script[contains(@src,"collections/collections.js")]'):
        head.remove(old)
    for tag, attr, filename in [("link","href","insights.css"),("script","src","insights.js")]:
        path = ASSETS+filename
        if not head.xpath('./*[@'+attr+'=$path]', path=path):
            node(head,tag,**({attr:path,"rel":"stylesheet"} if tag=="link" else {attr:path,"defer":""}))
    head.find("title").text = TITLE+" | 데이터 마케팅 실무 가이드"
    for meta in head.xpath('meta[@name="description" or @property="og:description" or @name="twitter:description"]'):
        meta.set("content", INTRO+" "+DETAIL)
    for meta in head.xpath('meta[@property="og:title" or @name="twitter:title"]'):
        meta.set("content",head.find("title").text)
    return dict(entries)
