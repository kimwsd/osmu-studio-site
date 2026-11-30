"""Prepare interactive home panels and service decision notes for the public export."""
from hashlib import sha256
from pathlib import Path
from lxml import etree, html


def publish_home_panels(document, dest):
    # This page defaults network connections to 'none'. Its tab files are same-origin.
    policy, = document.xpath('//meta[@http-equiv="Content-Security-Policy"]')
    policy.set("content", policy.get("content").rstrip("; ") + "; connect-src 'self'")
    folder = dest / "assets" / "marketing-panels"
    folder.mkdir(exist_ok=True)
    for template in document.xpath('//template[@data-part-template]'):
        panel, = list(template)
        content = etree.tostring(panel, encoding="utf-8", method="html", with_tail=False)
        name = template.get("data-part-template") + "-" + sha256(content).hexdigest()[:12] + ".txt"
        (folder / name).write_bytes(content)
        template.remove(panel)
        template.set("data-panel-url", "/assets/marketing-panels/" + name)


# Each answer identifies the input, the decision, and what the client can check.
DECISIONS = {
    "website": ("개편할 때 기존 주소를 어떻게 처리하나요?",
                "기존 주소와 대응할 새 페이지를 먼저 짝짓습니다. 같은 목적의 페이지는 주소를 유지하고, 주소가 바뀌면 대응 페이지로 영구 이동을 설정합니다. 공개 후에는 응답 상태와 대표 URL을 다시 확인합니다.",
                "/insights/website-renewal-url-checklist/", "주소 이전 검수표"),
    "performance": ("광고 클릭과 상담 실적이 다르면 어느 쪽을 보나요?",
                    "캠페인별 광고비와 같은 기간의 접수 기록을 맞춘 뒤, 중복을 제외한 유효 상담 한 건당 비용을 비교합니다. 상담 판정이 끝나지 않은 건은 보류로 남기고 예산 이동은 판정 후 결정합니다.",
                    "/solutions/ad-leads/", "유효 상담으로 비교한 광고 예시"),
    "3eo": ("AI가 브랜드를 언급하면 출처로 인용된 건가요?",
            "브랜드 이름, 답변에 붙은 공식 URL, 설명이 공식 안내와 일치하는지를 각각 기록합니다. 같은 질문에서도 세 결과가 다를 수 있어 질문 원문과 관측 시점, 모델을 함께 남깁니다.",
            "/insights/korean-ai-citation-field-study/", "한국어 질문 3개를 네 모델에서 관측한 기록"),
    "analytics": ("문의 버튼을 두 번 누르면 전환도 두 건인가요?",
                  "클릭은 시도 횟수로 기록하고, 접수는 폼이 성공 응답을 반환한 시점에 셉니다. 접수 번호로 중복을 확인하고 같은 기간의 접수대장과 대조해야 후속 상담까지 추적할 수 있습니다.",
                  "/insights/ga4-lead-not-click/", "클릭과 실제 접수의 측정 기준"),
    "journey": ("검색어를 어떤 페이지에서 답할지 어떻게 정하나요?",
                "질문에서 고객이 내려야 할 결정을 먼저 찾습니다. 제작 가능 여부는 사양 안내에, 업체 비교는 조건 비교표에, 견적 요청은 준비 자료와 문의 폼에 연결해 검색어별 담당 페이지를 정합니다.",
                "/solutions/query-map/", "검색어를 의도별로 배치한 예시"),
    "content": ("제품 옵션의 가격이 다르면 콘텐츠에 무엇을 적나요?",
                "옵션명·가격·재고·확인 시각을 상품 원장과 대조합니다. 대표 상품 가격을 모든 옵션에 적용한 것처럼 쓰지 않도록 고객이 선택한 조합의 조건을 본문에 명시합니다.",
                "/insights/product-variant-price-stock-audit/", "색상·사이즈별 상품 정보 검수"),
    "ax": ("어떤 문의는 자동 분류하고 어떤 문의는 사람이 보나요?",
           "분류에 필요한 항목이 있고 담당 팀이 한 곳이면 해당 팀에 배정합니다. 필수 정보가 비었거나 여러 팀의 판단이 필요한 문의는 검토 대기열로 보냅니다. 재배정 건수와 검토 시간을 함께 봅니다.",
           "/solutions/inquiry-ai/", "문의 분류와 예외 처리 예시"),
}


def add_service_decision(document, slug, published_routes):
    key = slug.split("/")[2]
    question, answer, url, link_text = DECISIONS[key]
    main = document.find(".//main")
    if main is None:
        # The outer Body is a horizontal row. The service sections belong
        # in its existing vertical column, alongside the service brief.
        main, = document.xpath('//*[@id="top" and @data-framer-name="Body"]/*[section[@id="service-brief"]]')
        main.tag = "main"
    if key == "3eo":
        guide = Path(__file__).with_name("three-eo-service.html").read_text("utf8")
        main.append(html.fragment_fromstring(guide))
    section = etree.SubElement(main, "section", {"class": "studio-decision", "aria-labelledby": "decision-heading"})
    etree.SubElement(section, "h2", id="decision-heading").text = question
    etree.SubElement(section, "p").text = answer
    if url in published_routes:
        etree.SubElement(section, "a", href=url).text = link_text + " ↗"
    etree.SubElement(document.find("head"), "link", rel="stylesheet", href="/assets/brand/decision.css")
