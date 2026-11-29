"""Render the Work collection and its linked data from the same illustrative scenarios."""
import json
from html import escape
from pathlib import Path

from lxml import html

SCENARIOS = Path(__file__).with_name("work-scenarios.json")
HOURLY_WON = 30000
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


def render_work(document, graph, origin):
    items = json.loads(SCENARIOS.read_text("utf8"))
    shelf, = document.xpath('//*[@id="project-sector-index"]')
    index, = document.xpath('//*[@id="work-selection"]')
    entries = []
    for position, item in enumerate(items, 1):
        slug = item["slug"]
        anchor = "sector-" + slug
        sector, title, kpi = [escape(item[key]) for key in ("sector", "title", "kpi")]
        volume, before, after = [item[key] for key in ("volume", "minutes_before", "minutes_after")]
        saved = (before - after) * volume
        gross = saved * HOURLY_WON // 60
        fee = item["tooling_manwon"] * 10000
        link = html.fromstring(f'<a href="#{anchor}">{sector}</a>')
        index.append(link)
        steps = "".join(f"<li>{escape(step.strip())}</li>" for step in item["workflow"].split("→"))
        solution = item["solution"]
        detail = html.fromstring(f"""
<details class="work-case" id="{anchor}" name="work-industry">
  <summary><span class="work-sector">{sector}</span><strong>{title}</strong><span class="work-toggle" aria-hidden="true"></span></summary>
  <div class="work-sheet">
    <h3>{sector} 업무 흐름</h3>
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
    <div class="work-impact"><div><span>월 확보 시간</span><strong>{duration(saved)}</strong></div>
    <div><span>도구비 차감 후 월 환산 가치</span><strong>{(gross-fee)/10000:g}만 원</strong></div></div>
    <p class="work-basis">월 {volume}건 × 건당 {before-after}분 절감. 시간당 {HOURLY_WON:,}원으로 환산한 {gross/10000:g}만 원에서 가상 월 도구비 {fee/10000:g}만 원을 뺐습니다. 초기 구축·교육비는 별도입니다.</p>
    <div class="work-related"><a href="/solutions/{solution}/">{SOLUTION_NAMES[solution]} ↗</a><a href="/services/ax/">AX 구축 서비스 ↗</a><a href="#{anchor}" aria-label="{sector} 사례 바로가기 주소">사례 고유 링크 #</a></div>
  </div>
</details>""")
        if position == 1:
            detail.set("open", "")
        shelf.append(detail)
        entries.append({"@type": "ListItem", "position": position, "item": {
            "@type": "WebPageElement", "@id": origin + "/cases/#" + anchor,
            "url": origin + "/cases/#" + anchor, "name": f'{item["sector"]} · {item["title"]}',
            "description": f'가상 업무 예시. {item["workflow"]}. 비교 지표는 {item["kpi"]}입니다.',
            "inLanguage": "ko-KR"}})
    page = graph["@graph"][0]
    page["mainEntity"] = {"@type": "ItemList", "name": "업종·사업 단계별 가상 AX 워크플로우",
                          "numberOfItems": len(entries), "itemListElement": entries}
