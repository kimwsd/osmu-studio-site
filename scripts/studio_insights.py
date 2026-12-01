from collections import Counter

from lxml import etree as E

TITLE = "사업의 성장을 위한 실전 인사이트"
INTRO = "실전 데이터 마케팅 노하우와 인사이트를 무료로 제공합니다."
DETAIL = "사업을 운영한다면 업종별 사례와 고객 질문부터, 마케팅을 담당한다면 검색 노출·광고 유입·실제 접수를 확인하는 실무 가이드부터 읽어보세요."
ASSETS = "/assets/osmu-original/collections/"

def node(parent, tag, text=None, **attrs):
    el = E.SubElement(parent, tag, attrs)
    el.text = text
    return el

def render_cover(card, article, image_root, eager=False):
    picture = node(card, "div", **{"class":"insight-cover"})
    cover = article.get("cover") or "/assets/share/2.png"
    img = node(picture, "img", src=cover, alt="", loading="eager" if eager else "lazy", width="680", height="390")
    if cover.startswith("/images/editorial-") and cover.endswith(".jpg"):
        variants = [(f"{cover[:-4]}-{w}.webp", w) for w in (640,1280)]
        if all((image_root/u.lstrip("/")).is_file() for u,_ in variants):
            img.set("srcset", ", ".join(f"{u} {w}w" for u,w in variants))
            img.set("sizes","(max-width: 650px) 94vw, (max-width: 980px) 47vw, 370px")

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
    categories = Counter(article["category"] for _, article in entries)
    for topic, count in [("전체", len(entries)), *categories.items()]:
        button = node(topics, "button", topic + " ", type="button", **{"data-topic":topic, "aria-pressed":str(topic=="전체").lower()})
        node(button, "span", f"{count}편", **{"class":"insight-count"})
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
        render_cover(card, article, image_root, eager=index == 0)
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
    if entries:
        guide = node(main, "section", **{"class":"insight-reader-guide", "aria-labelledby":"reader-guide-title"})
        node(guide, "h2", "내 업무에 맞는 인사이트 찾기", id="reader-guide-title")
        for audience, picks in [
            ("사업을 운영한다면", [
                ("홈페이지를 열었는데 왜 문의가 적을까요?", "고객이 가격 조건과 의뢰 범위를 찾을 수 있는지 살피고, 신청 화면까지 직접 따라가 보세요.", "service-page-answers"),
                ("고객에게 다음에 어떤 콘텐츠를 보여줄까요?", "필터 교체, 청소 예약, 첫 회차 선택처럼 고객이 결정을 내리는 장면에서 다음 발행 주제를 찾습니다.", "search-to-content-casebook"),
                ("제조업 고객은 견적 전에 무엇을 확인할까요?", "구매 담당자가 도면·소재·납기를 묻는 순서로 제품 안내와 견적 양식을 점검합니다.", "manufacturing-rfq-search-questions")]),
            ("마케팅과 운영을 담당한다면", [
                ("AI가 브랜드를 소개할 때 어떤 URL을 쓰나요?", "브랜드 언급, 답변의 추천 문구, 공식 페이지 인용을 나눠 기록하는 방법을 읽어보세요.", "ai-citation-measurement"),
                ("문의 버튼 클릭과 실제 접수는 얼마나 다를까요?", "접수 성공 시점과 중복 판정 기준을 정한 뒤 GA4 이벤트를 영업팀의 기록과 대조합니다.", "ga4-lead-not-click"),
                ("광고 채널별 문의를 어떻게 비교할까요?", "채널·매체·캠페인 이름을 정하는 규칙부터 합의하고 같은 기간의 유입을 비교합니다.", "utm-campaign-naming")]),
        ]:
            items = [(q, body, "/insights/"+key+"/") for q,body,key in picks if "/insights/"+key+"/" in articles]
            if items:
                details = node(guide,"details")
                node(details,"summary",audience)
                for q,body,url in items:
                    link = node(details,"a",href=url)
                    node(link,"strong",q)
                    node(link,"span",body)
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

def render_home_insights(document, articles, image_root):
    section, = document.xpath('//section[@data-framer-name="insight"]')
    section.set("id", "insights")
    rail, = section.xpath('.//*[@id="home-insight-cards" or @class="framer-1mt6ofl-container"]')
    head = document.find("head")
    css = ASSETS + "home-insights.css"
    js = ASSETS + "home-insights.js"
    if not head.xpath('./link[@href=$path]', path=css):
        node(head, "link", href=css, rel="stylesheet")
    if not head.xpath('./script[@src=$path]', path=js):
        node(head, "script", src=js, defer="")
    rail.clear()
    rail.set("id", "home-insight-cards")
    viewport = node(rail, "div", id="home-insight-track", tabindex="0", role="region",
                    **{"aria-label":"인사이트 글 목록"})
    for url, article in articles.items():
        card = node(viewport, "a", href=url, **{"class":"home-insight-card"})
        render_cover(card, article, image_root)
        node(card, "h3", article["title"])
        node(card, "span", article["category"], **{"class":"home-insight-topic"})
    if not articles:
        node(viewport, "p", "아직 발행된 글이 없습니다.")
    if len(articles) > 1:
        for step, label, arrow in [("-1","이전 인사이트","←"), ("1","다음 인사이트","→")]:
            node(rail, "button", arrow, type="button", hidden="",
                 **{"aria-controls":"home-insight-track","aria-label":label,"data-step":step})
