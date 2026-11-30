"""Publish self-contained calculator pages using the public Tool header and footer."""
from copy import deepcopy
import json
from pathlib import Path
from subprocess import run

from lxml import etree, html


# Field tuples are (name, label, unit, example, minimum, maximum, step).
CALCULATORS = {
    "roas": {
        "title": "ROAS 계산기", "short": "ROAS",
        "description": "광고비와 광고 전환 매출을 입력하면 광고비 1원당 매출과 ROAS(광고수익률)를 계산합니다.",
        "fields": [("cost","광고비","원",500000,1,None,1), ("revenue","광고 전환 매출","원",2000000,0,None,1)],
        "results": ["광고수익률 (ROAS)","광고비 1원당 매출"],
        "formula": "ROAS(%) = 광고 전환 매출 ÷ 광고비 × 100",
        "example": "광고비 50만원에서 매출 200만원이 발생했다면 ROAS는 400%입니다. 광고비 1원을 써서 매출 4원을 만든 셈입니다.",
        "question": "어떤 매출을 입력하나요?",
        "answer": "광고비와 같은 기간에 해당 광고의 성과로 집계한 매출을 넣으세요. 매체를 비교할 때는 전환 인정 기간과 환불 처리 기준도 맞추세요. 이익이 남았는지는 상품 원가와 수수료를 포함한 손익분기 ROAS로 확인할 수 있습니다.",
        "source": ("Google Ads의 타겟 ROAS 안내", "6268637"),
    },
    "break-even-roas": {
        "title": "손익분기 ROAS 계산기", "short": "손익분기",
        "description": "판매가에서 상품 원가·배송비·수수료를 빼고, 주문당 감당할 수 있는 광고비와 손익분기 ROAS를 계산합니다.",
        "fields": [("price","주문당 판매가","원",50000,1,None,1), ("cost","주문당 상품 원가","원",25000,0,None,1),
                   ("shipping","판매자 부담 배송·포장비","원",3500,0,None,1), ("fee","판매·결제 수수료율","%",3,0,100,"any")],
        "results": ["손익분기 ROAS","주문당 허용 광고비","광고비 차감 전 공헌이익률"],
        "formula": "주문당 공헌이익 = 판매가 − 원가 − 배송·포장비 − (판매가 × 수수료율 ÷ 100). 손익분기 ROAS(%) = 판매가 ÷ 주문당 공헌이익 × 100",
        "example": "5만원짜리 주문에서 원가 2만 5천원, 배송·포장비 3,500원, 수수료 1,500원을 빼면 2만원이 남습니다. 이 금액을 광고비로 쓰는 지점의 ROAS는 250%입니다.",
        "question": "우리 매장의 목표 ROAS로 그대로 써도 되나요?",
        "answer": "여기서 계산한 값은 주문 한 건의 변동비를 회수하는 기준입니다. 임대료·인건비 등 고정비와 목표 이익을 충당하려면 주문당 광고비를 더 낮게 잡아야 합니다. 판매가와 원가는 같은 세금 기준으로 입력하세요.",
    },
    "ad-budget": {
        "title": "광고 예산 계산기", "short": "예산",
        "description": "목표 전환 수와 예상 클릭당 비용·전환율을 바탕으로 필요한 클릭 수, 총광고비와 하루 평균 예산을 추정합니다.",
        "fields": [("goals","목표 전환 수","건",30,1,None,1), ("cpc","예상 클릭당 비용","원",800,1,None,1),
                   ("rate","예상 클릭 전환율","%",2,0.000001,100,"any"), ("days","집행 기간","일",20,1,None,1)],
        "results": ["예상 총광고비","필요한 클릭 수","하루 평균 예산"],
        "formula": "필요한 클릭 수 = 목표 전환 수 ÷ (예상 전환율 ÷ 100), 소수점 올림. 예상 총광고비 = 필요한 클릭 수 × 예상 클릭당 비용",
        "example": "상담 30건이 목표이고 클릭 100회당 2건이 접수된다면 약 1,500클릭이 필요합니다. 클릭당 800원이면 총 120만원, 20일간 하루 평균 6만원입니다.",
        "question": "전환율에는 어떤 값을 넣어야 하나요?",
        "answer": "이전에 같은 채널·랜딩페이지에서 집계한 전환 수를 광고 클릭수로 나눈 비율을 넣으세요. 구매와 문의처럼 다른 행동을 섞으면 추정치가 달라집니다. 전환율을 낮춰 다시 계산하면 보수적인 예산도 비교할 수 있습니다.",
        "source": ("Google Ads의 평균 클릭당비용 정의", "14074"),
    },
    "ad-metrics": {
        "title": "광고 성과 지표 계산기", "short": "CTR · CPA",
        "description": "광고비·노출·클릭·전환 수로 CTR, CPC, CPM, 클릭 전환율과 CPA를 한 번에 계산합니다.",
        "fields": [("cost","광고비","원",300000,0,None,1), ("views","노출 수","회",100000,0,None,1),
                   ("clicks","클릭 수","회",1500,0,None,1), ("actions","전환 수","건",30,0,None,1)],
        "results": ["전환당 비용 (CPA)","클릭률 (CTR)","클릭당 비용 (CPC)","1,000회 노출당 비용 (CPM)","클릭 전환율 (CVR)"],
        "formula": "CPA = 광고비 ÷ 전환 수. CTR = 클릭 수 ÷ 노출 수 × 100. CPC = 광고비 ÷ 클릭 수. CPM = 광고비 ÷ 노출 수 × 1,000. 클릭 전환율 = 전환 수 ÷ 클릭 수 × 100.",
        "example": "30만원으로 10만 회 노출, 1,500클릭, 문의 30건을 얻었다면 CTR은 1.5%, CPC는 200원, CPA는 1만원입니다.",
        "question": "전환이 0건이면 CPA는 얼마인가요?",
        "answer": "전환 1건에 든 비용을 구할 수 없어 ‘산출 불가’로 표시합니다. 전환이 없어도 노출이나 클릭이 있다면 CTR·CPM·CPC는 계산할 수 있습니다.",
        "source": ("Google Ads의 클릭률 정의", "2615875"),
    },
}

ASSETS = "/assets/osmu-original/calculators/"


def tool_url(slug):
    return f"/tools/{slug}/"


def cards(skip=None):
    return '<div class="calc-links">' + ''.join(
        f'<a href="{tool_url(slug)}"><strong>{item["title"]}<span aria-hidden="true">↗</span></strong>'
        f'<p>{item["description"]}</p></a>' for slug,item in CALCULATORS.items() if slug != skip
    ) + '</div>'


def calculator_body(slug, tool, preview, scenarios):
    fields = []
    for name,label,unit,value,minimum,maximum,step in tool["fields"]:
        maximum_attr = f' max="{maximum}"' if maximum is not None else ''
        fields.append(f'<label>{label}<span class="calc-input"><input required type="number" name="{name}" '
                      f'value="{value}" min="{minimum}"{maximum_attr} step="{step}" '
                      f'aria-label="{label} ({unit})"><span>{unit}</span></span></label>')
    results = ''.join(f'<div><dt>{label}</dt><dd>{value}</dd></div>'
                      for label, value in zip(tool["results"], preview, strict=True))
    comparison = ""
    if slug == "break-even-roas":
        rows = "".join(f'<tr><th scope="row">{v["cost"]:,}원</th><td>{v["shipping"]:,}원</td>'
                       f'<td>{result[1]}</td><td>{result[0]}</td></tr>' for v, result in scenarios)
        comparison = f"""<section class="calc-guide" id="shipping-cost">
        <h2>ROAS가 300%여도 손실이 날 수 있나요?</h2>
        <p>판매가 5만원, 결제 수수료 3%인 주문에서 원가가 3만원이고 판매자가 배송비 3,500원을 부담하면 광고비로 쓸 수 있는 금액은 15,000원입니다. ROAS 300%로 주문을 얻으면 광고비가 약 16,667원이어서 주문당 약 1,667원이 부족합니다.</p>
        <table><caption>오스무스튜디오 계산 예시 · 판매가와 수수료를 고정한 여섯 조합</caption>
        <thead><tr><th scope="col">상품 원가</th><th scope="col">배송 부담</th><th scope="col">광고비 한도</th><th scope="col">손익분기 ROAS</th></tr></thead>
        <tbody>{rows}</tbody></table><p>광고비 한도는 판매가에서 원가·배송비·결제 수수료를 뺀 금액입니다. 위 계산기에 표의 원가와 배송비를 입력하면 같은 결과를 확인할 수 있습니다. 고정비·반품·세금은 제외한 가정입니다.</p></section>"""
    source = ''
    if "source" in tool:
        label, doc = tool["source"]
        source = f'<a href="https://support.google.com/google-ads/answer/{doc}?hl=ko">{label} ↗</a>'
    return f'''<main class="oc-content calc-page">
      <a class="calc-back" href="/tools/">← 무료 도구 전체 보기</a>
      <h1 class="oc-title">{tool["title"]}</h1><p class="calc-intro">{tool["description"]}</p>
      <section class="calc-board" data-calculator="{slug}">
        <form><h2>계산 조건</h2><p>예시 값을 내 캠페인 수치로 바꿔 보세요.</p>
          <div class="calc-fields">{"".join(fields)}</div><button type="reset">예시 값 복원</button></form>
        <div class="calc-readout"><h2>계산 결과</h2><div aria-live="polite" aria-atomic="true"><dl>{results}</dl><p data-status></p></div></div>
      </section><noscript>숫자를 바꿔 계산하려면 자바스크립트를 켜 주세요. 아래에서 공식과 예시를 읽을 수 있습니다.</noscript>
      <section class="calc-guide"><h2>계산 방법</h2><p class="equation">{tool["formula"]}</p><p>{tool["example"]}</p>
        <h3>{tool["question"]}</h3><p>{tool["answer"]}</p>{source}</section>
      {comparison}<section class="calc-other"><h2>함께 쓰는 무료 도구</h2>{cards(slug)}</section></main>'''


def set_metadata(page, title, description, url, kind, main_entity):
    page.find('head/title').text = title
    for el in page.xpath('//meta'):
        key = el.get('property') or el.get('name')
        if key in ('og:title','twitter:title','og:image:alt','twitter:image:alt'):
            el.set('content',title)
        elif key in ('description','og:description','twitter:description'):
            el.set('content',description)
        elif key == 'og:url':
            el.set('content',url)
    page.xpath('//link[@rel="canonical"]')[0].set('href',url)
    script = page.xpath('//script[@type="application/ld+json"]')[0]
    graph = json.loads(script.text)
    record = graph['@graph'][0]
    record.update({'@type':kind,'@id':url+'#webpage','url':url,'name':title,'description':description,'mainEntity':main_entity})
    record['primaryImageOfPage']['caption'] = title
    script.text = json.dumps(graph,ensure_ascii=False).replace('<','\\u003c')


def publish_calculators(dest, origin, doc, save):
    hub_path = dest/'tools/index.html'
    hub = doc(hub_path)
    etree.SubElement(hub.find('head'),'link',rel='stylesheet',href=ASSETS+'calculators.css')
    examples = [(slug, {field[0]: field[3] for field in tool["fields"]}) for slug, tool in CALCULATORS.items()]
    scenarios = [{"price": 50000, "fee": 3, "cost": cost, "shipping": shipping}
                 for cost in (20000, 25000, 30000) for shipping in (0, 3500)]
    # Render examples with exactly the same formulas and rounding as the interactive tools.
    jobs = examples + [("break-even-roas", values) for values in scenarios]
    output = run(["node", "--input-type=module", "-e",
                  "import {calculate} from './studio-edition/assets/osmu-original/calculators/calculators.mjs';"
                  "console.log(JSON.stringify(JSON.parse(process.argv[1]).map(([tool, input])=>calculate(tool,input))))",
                  json.dumps(jobs)], cwd=Path(__file__).resolve().parents[1], capture_output=True, check=True)
    answers = json.loads(output.stdout)
    previews = dict(zip(CALCULATORS, answers[:len(examples)], strict=True))
    comparisons = list(zip(scenarios, answers[len(examples):], strict=True))
    for slug, tool in CALCULATORS.items():
        page = deepcopy(hub)
        url = origin+tool_url(slug)
        main = page.xpath('//main')[0]
        main.getparent().set('data-calculator-page','')
        main.getparent().replace(main,html.fromstring(calculator_body(slug,tool,previews[slug],comparisons)))
        set_metadata(page, tool['title']+' · 무료 마케팅 도구 | OSMU STUDIO', tool['description'], url,'WebPage',
                     {'@type':'WebApplication','@id':url+'#calculator','name':tool['title'],'url':url,
                      'description':tool['description'],'applicationCategory':'BusinessApplication','operatingSystem':'Web',
                      'isAccessibleForFree':True,'inLanguage':'ko-KR','offers':{'@type':'Offer','price':'0','priceCurrency':'KRW'}})
        etree.SubElement(page.find('head'),'script',type='module',src=ASSETS+'calculators.mjs')
        path = dest/tool_url(slug).strip('/')/'index.html'
        path.parent.mkdir(parents=True,exist_ok=True)
        save(path,page)
    main = hub.xpath('//main')[0]
    main.insert(1,html.fromstring('<section class="calc-directory"><h2>무료 광고 계산기</h2>'+cards()+'</section>'))
    items = json.loads(hub.xpath('//script[@type="application/ld+json"]')[0].text)['@graph'][0]['mainEntity']['itemListElement']
    items = [{'@type':'ListItem','name':tool['title'],'url':origin+tool_url(slug)} for slug,tool in CALCULATORS.items()]+items
    for pos,item in enumerate(items,1):
        item['position'] = pos
    set_metadata(hub,'무료 마케팅 도구 · ROAS 계산기와 UTM 생성기 | OSMU STUDIO',
                 'ROAS·손익분기 ROAS·광고 예산·성과 지표를 계산하고, UTM 링크 생성과 사이트 점검 도구를 무료로 이용하세요.',
                 origin+'/tools/','CollectionPage',{'@type':'ItemList','itemListElement':items})
    save(hub_path,hub)
    return {tool_url(slug) for slug in CALCULATORS}
