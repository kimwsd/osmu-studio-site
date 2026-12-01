"""Render the Work collection and its linked data from the same illustrative scenarios."""
import json
from html import escape
from pathlib import Path

from lxml import html

SCENARIOS = Path(__file__).with_name("work-scenarios.json")
HOURLY_WON = 30000
# Service routes match the public service directory.
SERVICES = {
    "journey": ("고객 검색 여정 최적화", "검색 질문과 상담까지의 이동 경로", "b2b-saas"),
    "website": ("홈페이지 제작", "고객이 비교하고 신청할 수 있는 화면", "manufacturing"),
    "content": ("콘텐츠 제작", "제품 가이드·서비스 소개·FAQ 원고", "it-tech"),
    "3eo": ("3EO (AEO · GEO · SEO)", "검색 결과·AI 답변과 공식 출처의 대조표", "new-business"),
    "performance": ("퍼포먼스 마케팅", "소재·랜딩 실험과 다음 광고 예산안", "growth"),
    "analytics": ("데이터 분석·측정", "유입·실제 접수를 대조하는 대시보드", "growth"),
    "ax": ("AX 구축", "반복 업무 자동화와 담당자 검토 흐름", "commerce"),
}
SOLUTION_NAMES = {
    "query-map": "고객 질문 여정 설계",
    "brand-check": "검색·AI 브랜드 점검",
    "inquiry-ai": "AI 문의 분류 자동화",
    "inquiry-path": "홈페이지 문의 경로 점검",
    "ad-leads": "광고·유효 문의 분석",
}


def duration(minutes):
    hours, rest = divmod(minutes, 60)
    return " ".join(part for part in (
        f"{hours}시간" if hours else "", f"{rest}분" if rest else "") if part) or "0분"


def money(won):
    return f"{won / 10000:,.2f}".rstrip("0").rstrip(".") + "만 원"


def render_work(document, graph, origin):
    items = json.loads(SCENARIOS.read_text("utf8"))
    intro, = document.xpath('//header[@class="work-hero"]/p')
    intro.text = "우리와 비슷한 업종을 골라 보세요. 각 사례는 가상 예시입니다. 처음에 어떤 문제가 있었는지, 어떤 작업물을 받는지, 개선 여부를 무엇으로 확인할지 순서대로 살펴볼 수 있습니다."
    shelf, = document.xpath('//*[@id="project-sector-index"]')
    index, = document.xpath('//*[@id="work-selection"]')
    catalog, = document.xpath('//*[@id="work-services"]')
    for name, deliverable, example in SERVICES.values():
        catalog.append(html.fromstring(
            f'<a href="#sector-{example}"><strong>{name}</strong><span>{deliverable}</span></a>'))
    entries = []
    for position, item in enumerate(items, 1):
        slug = item["slug"]
        anchor = "sector-" + slug
        sector, title, kpi = [escape(item[key]) for key in ("sector", "title", "kpi")]
        volume, before, after = [item[key] for key in ("volume", "minutes_before", "minutes_after")]
        saved = (before - after) * volume
        gross = saved * HOURLY_WON // 60
        fee = item["tooling_manwon"] * 10000
        monthly = gross - fee
        units, unit = item["scale_count"], escape(item["scale_unit"])
        outputs = "".join(
            f'<li><a href="/services/{key}/">{SERVICES[key][0]} ↗</a><span>{escape(output)}</span></li>'
            for key, output in item["services"].items()
        )
        link = html.fromstring(f'<a href="#{anchor}">{sector}</a>')
        index.append(link)
        steps = "".join(f"<li>{escape(step.strip())}</li>" for step in item["workflow"].split("→"))
        solution = item["solution"]
        detail = html.fromstring(f"""
<details class="work-case" id="{anchor}" name="work-industry">
  <summary><span class="work-sector">{sector}</span><strong>{title}</strong><span class="work-toggle" aria-hidden="true"></span></summary>
  <div class="work-sheet">
    <h3>적용 서비스와 납품물</h3><ul class="work-deliverables">{outputs}</ul>
    <h4>적용 후 달라지는 일</h4><p class="work-outcome">{escape(item["outcome"])}</p>
    <div class="work-compare">
      <div><strong>개선 전</strong><p>{escape(item["before"])}</p></div>
      <div><strong>개선 후</strong><p>{escape(item["after"])}</p></div>
    </div>
    <h4>AX 적용과 담당자 검토</h4><ol class="work-steps">{steps}</ol>
    <div class="work-metrics">
      <div><h4>{kpi}</h4>
        <p class="work-value"><span>{item["baseline"]}건</span><i aria-label="에서">→</i>{item["target"]}건</p>
        <p>{escape(item["definition"])}을 비교합니다. 동일 물량을 가정한 전후 예시입니다.</p>
      </div>
      <div><h4>건당 담당자 작업시간</h4>
        <div class="work-bars"><div><span>개선 전</span><i></i><b>{before}분</b></div>
        <div><span>개선 후</span><i style="width:{after / before:.2%}"></i><b>{after}분</b></div></div>
        <p>검토 시간 포함 · 월 {volume}건 처리 가정</p>
      </div>
    </div>
    <div class="work-economics"><h4>AX로 확보하는 시간의 가치</h4>
      <div class="work-impact">
        <div><span>{unit} 1곳 · 12개월 가정</span><strong>{money(monthly * 12)}</strong>
          <small>월 {volume:,}건 · 월 {duration(saved)} 확보</small></div>
        <div><span>{unit} {units}곳 합산 · 12개월 가정</span><strong>{money(monthly * 12 * units)}</strong>
          <small>월 {volume * units:,}건 · 월 {duration(saved * units)} 확보</small></div>
      </div>
      <p class="work-basis">월 {volume}건 × 건당 {before-after}분 × 시간당 {HOURLY_WON:,}원 ÷ 60 = {money(gross)}.
      월 도구비 {money(fee)}를 빼면 한 곳당 월 {money(monthly)}입니다. 확대 예시는 각 {unit}의 업무량과 도구비가 같고 12개월간 유지된다는 가정입니다.
      금액은 다른 업무에 쓸 수 있는 시간의 추정 가치이며 실제 지출 절감액과 다를 수 있습니다. 초기 구축·교육비는 별도입니다.</p>
    </div>
    <div class="work-related"><a href="/solutions/{solution}/">{SOLUTION_NAMES[solution]} ↗</a><a href="#{anchor}" aria-label="{sector} 사례 바로가기 주소">사례 고유 링크 #</a></div>
  </div>
</details>""")
        if position == 1:
            detail.set("open", "")
        shelf.append(detail)
        entries.append({"@type": "ListItem", "position": position, "item": {
            "@type": "WebPageElement", "@id": origin + "/cases/#" + anchor,
            "url": origin + "/cases/#" + anchor, "name": f'{item["sector"]} · {item["title"]}',
            "description": "가상 프로젝트. " + item["outcome"] + " 제공 자료: " + " / ".join(
                SERVICES[key][0] + " · " + value for key, value in item["services"].items()),
            "inLanguage": "ko-KR"}})
    page = graph["@graph"][0]
    page["mainEntity"] = {"@type": "ItemList", "name": "서비스별 산출물과 업종별 가상 프로젝트",
                          "numberOfItems": len(entries), "itemListElement": entries}
