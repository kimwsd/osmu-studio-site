"""Publish OSMU editorial collections alongside the CMS article archive."""
from copy import deepcopy
import json

from studio_insights import node

GLOSSARY = "/insights/glossary/"
MARKETING = "/insights/marketing/"
COLUMN = MARKETING + "roas-and-margin/"
CORNERS = [
    (GLOSSARY, "마케팅 용어사전", "광고·분석 보고서에서 만나는 용어를 정의와 계산 예시로 찾아보세요."),
    (MARKETING, "마케팅 인사이트", "예산, 문의, 검색 노출을 두고 실무에서 내리는 판단을 살펴보세요."),
]
ADS = "https://support.google.com/google-ads/answer/"
TERMS = [
    ("roas", "ROAS · 광고비 대비 전환 가치", "광고에 귀속된 전환 가치를 광고비로 나눈 비율입니다. 구매 금액을 전환 가치로 쓰면 광고비 1원당 얼마의 매출이 잡혔는지 알 수 있습니다.",
     "광고비 40만 원에 구매 전환 가치가 160만 원이면 ROAS는 400%입니다. 상품 원가와 반품을 반영한 이익은 별도로 계산합니다.", ADS+"6268637?hl=ko", COLUMN),
    ("ctr", "CTR · 클릭률", "광고가 노출된 횟수 가운데 클릭으로 이어진 비율입니다. 클릭수를 노출수로 나누고 100을 곱합니다.",
     "노출 8,000회에서 120번 클릭했다면 CTR은 1.5%입니다. 소재를 비교할 때는 같은 지면과 고객군에서 집계했는지 먼저 봅니다.", ADS+"2615875?hl=ko", None),
    ("cvr", "CVR · 전환율", "Google Ads에서는 전환수를 같은 기간에 전환 추적이 가능한 광고 상호작용 수로 나눕니다. 보고서마다 무엇을 전환으로 집계했는지 확인해야 합니다.",
     "광고 클릭 200회에서 상담 접수 8건을 기록했다면 클릭 기준 접수율은 4%입니다. 버튼을 누른 횟수까지 접수에 포함하면 같은 숫자로 비교하기 어렵습니다.", ADS+"2684489?hl=ko", "/insights/ga4-lead-not-click/"),
    ("utm", "UTM · 캠페인 식별 매개변수", "링크 주소에 유입 출처, 매체, 캠페인 이름을 적어 방문 경로를 구분하는 방식입니다.",
     "뉴스레터의 봄 행사 링크에는 utm_source=newsletter, utm_medium=email, utm_campaign=spring을 붙일 수 있습니다. 발송 때마다 표기를 바꾸면 같은 채널이 여러 행으로 나뉩니다.", "https://support.google.com/analytics/answer/10917952?hl=ko", "/insights/utm-campaign-naming/"),
    ("canonical", "캐노니컬 · 대표 URL", "내용이 같거나 매우 비슷한 페이지가 여러 주소로 열릴 때 검색엔진에 선호하는 대표 주소를 알려주는 신호입니다.",
     "뉴스레터 태그가 붙은 상품 페이지와 기본 상품 페이지의 내용이 같다면 기본 주소를 대표 URL로 지정할 수 있습니다. 실제 선택 결과는 검색엔진의 URL 검사에서 확인합니다.", "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=ko", "/insights/website-renewal-url-checklist/"),
]


def corner_links(parent, active=""):
    nav = node(parent, "nav", **{"class":"editorial-corners", "aria-label":"인사이트 코너"})
    for url, title, desc in CORNERS:
        card = node(nav, "a", href=url)
        if active == url:
            card.set("aria-current", "page")
        node(card, "strong", title)
        node(card, "span", desc)
    return nav


def publish_corners(journal, articles, origin, page_path, save):
    pages = {}
    for url, title, desc in [*CORNERS, (COLUMN, "ROAS가 더 높은 광고에 예산을 옮겨도 될까요?", "같은 광고비를 쓴 두 상품의 매출과 변동비를 대조해 다음 예산을 판단하는 가상 사례입니다.")]:
        d = deepcopy(journal)
        main, = d.xpath("//main")
        main.clear()
        main.set("class", "insight-library editorial-page")
        node(main, "a", "← 인사이트 전체", href="/insights/")
        header = node(main, "header", **{"class":"insight-intro"})
        node(header, "h1", title)
        node(header, "p", desc)
        canonical = origin + url
        if url == GLOSSARY:
            corner_links(main, url)
            jump = node(main, "nav", **{"class":"term-jump","aria-label":"용어 바로가기"})
            terms = []
            for key, name, definition, example, source, related in TERMS:
                node(jump, "a", name.split(" · ")[0], href="#"+key)
                section = node(main, "section", id=key, **{"class":"editorial-entry"})
                node(section, "h2", name)
                node(section, "p", definition)
                node(section, "p", "가상 예시 · "+example)
                node(section, "a", name.split(" · ")[0]+" 공식 문서 ↗", href=source)
                if related == COLUMN or related in articles:
                    node(section, "a", "관련 인사이트 읽기 →", href=related)
                terms.append({"@type":"DefinedTerm","@id":canonical+"#"+key,"name":name,"description":definition,"inDefinedTermSet":canonical})
            glossary_posts = [(path,a) for path,a in articles.items() if a["category"] == "마케팅 용어사전"]
            if glossary_posts:
                section = node(main,"section",**{"class":"editorial-entry"})
                node(section,"h2","용어 해설 더 읽기")
                links = node(section,"ul")
                for path,article in glossary_posts:
                    node(node(links,"li"),"a",article["title"],href=path)
            entity = {"@type":"DefinedTermSet","url":canonical,"name":title,"hasDefinedTerm":terms}
        elif url == MARKETING:
            corner_links(main, url)
            feature = node(main, "section", **{"class":"editorial-entry"})
            node(feature, "h2", "이번 마케팅 질문")
            node(feature, "a", "ROAS가 더 높은 광고에 예산을 옮겨도 될까요? →", href=COLUMN)
            node(feature, "p", "같은 40만 원을 쓴 두 캠페인을 놓고 광고 수익률과 실제 남는 금액을 계산합니다.")
            groups = {}
            for path, article in sorted(articles.items(), key=lambda item:item[1]["date"], reverse=True):
                if article["category"] != "마케팅 용어사전":
                    groups.setdefault(article["category"], []).append((path, article))
            listing = [(COLUMN, "ROAS가 더 높은 광고에 예산을 옮겨도 될까요?")]
            for topic, items in groups.items():
                section = node(main, "section", **{"class":"editorial-entry"})
                node(section, "h2", topic)
                links = node(section,"ul")
                for path, article in items:
                    node(node(links,"li"),"a",article["title"],href=path)
                    listing.append((path, article["title"]))
            entity = {"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i,"name":name,"url":origin+path} for i,(path,name) in enumerate(listing,1)]}
        else:
            node(header, "p", "오스무스튜디오 편집팀 · 2026.11.30")
            for heading, body in [
                ("먼저 볼 숫자는 상품 한 건에서 남는 금액입니다", "광고비를 옮기기 전에 같은 기간의 순매출과 변동비를 나란히 놓습니다. 광고 플랫폼에 구매 금액을 전환 가치로 보내는 쇼핑몰이라면 ROAS만으로는 원가가 다른 두 상품의 예산 우선순위를 정하기 어렵습니다."),
                ("가상 예시 · 광고비는 같고 마진은 다른 두 상품", "두 캠페인에 각각 40만 원을 썼다고 가정합니다. A의 귀속 매출은 160만 원, B는 120만 원입니다. 매출 기준 ROAS는 A가 400%, B가 300%입니다. 반품이 없고 매출에서 상품 원가·배송비·결제 수수료를 뺀 비율이 각각 20%, 45%라면 계산이 달라집니다."),
                ("광고비 차감 후 A는 −8만 원, B는 14만 원입니다", "A는 160만 원 × 20% − 40만 원으로 8만 원의 손실입니다. B는 120만 원 × 45% − 40만 원으로 14만 원이 남습니다. 이 금액은 고정비를 차감하기 전의 기여이익입니다. 같은 가정에서 손익분기 ROAS는 A가 500%, B가 약 222%입니다."),
                ("다음 집행에서 확인할 것", "먼저 주문 ID 기준으로 취소·환불을 반영하고, 광고 전환의 집계 기간을 맞춥니다. B의 추가 예산을 소액으로 시험하고 늘어난 비용과 추가 주문에서 남은 금액을 비교합니다. 기존 평균 ROAS만으로 추가 집행분의 수익을 예측하기는 어렵습니다.")
            ]:
                section = node(main,"section",**{"class":"editorial-entry"})
                node(section,"h2",heading)
                node(section,"p",body)
            node(section,"a","Google Ads · 타겟 ROAS와 전환 가치 ↗",href=TERMS[0][4])
            node(section,"a","용어사전에서 ROAS 보기 →",href=GLOSSARY+"#roas")
            node(section,"a","마케팅 인사이트 전체 →",href=MARKETING)
            entity = {"@type":"BlogPosting","headline":title,"description":desc,"datePublished":"2026-11-30","author":{"@type":"Organization","name":"오스무스튜디오 편집팀","url":origin+"/about/"},"mainEntityOfPage":canonical,"citation":[TERMS[0][4]]}
        head = d.find("head")
        for library_script in head.xpath('script[contains(@src,"/collections/insights.js")]'):
            head.remove(library_script)
        head.find("title").text = title+" | 오스무스튜디오"
        head.xpath('link[@rel="canonical"]')[0].set("href",canonical)
        for meta in head.xpath("meta"):
            field = meta.get("name") or meta.get("property")
            if field in {"og:title","twitter:title","og:image:alt","twitter:image:alt"}:
                meta.set("content",title)
            elif field in {"description","og:description","twitter:description"}:
                meta.set("content",desc)
            elif field == "og:url":
                meta.set("content",canonical)
            elif field == "og:type" and url == COLUMN:
                meta.set("content","article")
        script, = head.xpath('script[@type="application/ld+json"]')
        graph = json.loads(script.text)
        page = graph["@graph"][0]
        page.update({"@type":"WebPage" if url==COLUMN else "CollectionPage","@id":canonical+"#webpage","url":canonical,"name":title,"description":desc,"mainEntity":entity})
        page["primaryImageOfPage"]["caption"] = title
        script.text = json.dumps(graph,ensure_ascii=False).replace("<","\\u003c")
        path = page_path(url)
        if path.exists():
            raise ValueError("Editorial URL already in use: "+url)
        path.parent.mkdir(parents=True,exist_ok=True)
        save(path,d)
        pages[url] = title
    return set(pages)
