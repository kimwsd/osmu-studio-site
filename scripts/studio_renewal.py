from copy import deepcopy
import json
from lxml import etree as E
from renewal_content import INDUSTRIES, SERVICES, STEPS


def add(parent, tag, text=None, **attrs):
    node = E.SubElement(parent, tag, attrs)
    node.text = text
    return node


def copy_text(node, value):
    # Keep the breakpoint's font-size span and line-break styling.
    run = next(iter(node.xpath('.//*[@data-osmu-edit-run] | .//span[@style][not(*)]')), None)
    attrs = dict(run.attrib) if run is not None else None
    for child in list(node):
        node.remove(child)
    node.text = None
    target = E.SubElement(node, "span", attrs) if attrs else node
    first, *lines = value.split("\n")
    target.text = first
    for line in lines:
        E.SubElement(target, "br", {"class":"framer-text"}).tail = line


def keyed(document, key, value):
    for node in document.xpath('//*[@data-text-key=$k]', k=key):
        copy_text(node, value)


def section(parent, title, anchor):
    node = add(parent, "section", id=anchor, **{"class":"rev-section", "aria-labelledby":anchor+"-title"})
    add(node, "h2", title, id=anchor+"-title")
    return node


def rows(parent, entries):
    grid = add(parent, "div", **{"class":"rev-rows"})
    for title, body in entries:
        item = add(grid, "div")
        add(item, "h3", title)
        add(item, "p", body)


def links(parent, entries):
    nav = add(parent, "div", **{"class":"rev-links"})
    for title, url in entries:
        add(nav, "a", title+" ↗", href=url)
    return nav


def metadata(document, title, description):
    document.find(".//title").text = title
    for node in document.xpath('//meta[@property="og:title" or @name="twitter:title"]'):
        node.set("content", title)
    for node in document.xpath('//meta[@name="description" or @property="og:description" or @name="twitter:description"]'):
        node.set("content", description)


def stylesheet(document):
    add(document.find("head"), "link", rel="stylesheet", href="/assets/brand/renewal.css")


def clarify_service_menu(nav):
    for key, summary in (("ax", "문의 분류와 보고서 초안을 자동으로 처리합니다"),
                         ("3eo", "검색과 AI가 우리 업체를 어떻게 소개하는지 확인합니다")):
        for link in nav.xpath('.//a[@href=$url]', url="/services/"+key+"/"):
            copy = link.find('.//span[@class="osmu-nav-copy"]')
            if copy is not None:
                copy.find("strong").text=SERVICES[key].name
                copy.find("small").text=summary


def industry_links(parent):
    links(parent, [(item.name, "/solutions/industries/"+key+"/") for key, item in INDUSTRIES.items()])


def platform_logos(main):
    section, = main.xpath('./section[@id="measurement-tools"]')
    section.clear()
    section.attrib.update({"id": "measurement-tools", "class": "brand-marquee", "aria-labelledby": "platforms-title"})
    brands = [
        ("NAVER", "marks/naver.png"), ("Google", "marks/google.png"),
        ("Google Analytics", "analytics.png"), ("Google Tag Manager", "tag-manager.svg"),
        ("Meta", "meta.svg"), ("BigQuery", "marks/bigquery.svg"),
        ("YouTube", "youtube.png"), ("Kakao", "marks/kakao.svg"),
        ("ChatGPT", "marks/chatgpt.png"), ("Gemini", "marks/gemini.svg"),
        ("Perplexity", "marks/perplexity.svg"), ("Claude", "marks/claude.svg"),
    ]
    add(section, "input", type="checkbox", id="pause-platforms", **{"class": "brand-marquee-toggle"})
    header = add(section, "div", **{"class": "brand-marquee-header"})
    add(header, "h2", "OSMU가 활용하는 플랫폼", id="platforms-title")
    control = add(header, "label", **{"for": "pause-platforms"})
    add(control, "span", "로고 움직임 일시정지", **{"class": "brand-marquee-sr"})
    viewport = add(section, "div", **{"class": "brand-marquee-window"})
    for row in (brands[:6], brands[6:]):
        track = add(viewport, "div", **{"class": "brand-marquee-track"})
        group = add(track, "ul", **{"class": "brand-marquee-group", "role": "list"})
        for name, asset in row:
            item = add(group, "li", title=name)
            add(item, "img", src="/assets/osmu-original/measurement/"+asset, alt=name)
        # Four equal groups cover the widest viewport throughout a one-group translation.
        for _ in range(3):
            duplicate = deepcopy(group)
            duplicate.set("aria-hidden", "true")
            track.append(duplicate)
    return section


FAQ = [
    ("무슨 서비스를 골라야 할지 몰라도 상담할 수 있나요?", "네. 문의 양식에서 고민과 가장 가까운 분야를 고르고, 최근에 막혔던 일 한 가지를 적어주세요. 예를 들어 ‘광고를 보고 전화는 오는데 견적 요청은 드물다’고 적어주시면 광고 문구와 견적 안내 중 어디부터 살필지 함께 정합니다."),
    ("기존 홈페이지도 개선할 수 있나요?", "현재 주소와 운영 환경에서 수정할 수 있는 범위를 확인합니다. 고객이 찾는 페이지와 기존 검색 주소를 살리면서 설명, 신청 화면, 측정 항목 순으로 개선합니다."),
    ("홈페이지가 없어도 검색 최적화가 가능한가요?", "매장 소개와 공개 채널의 이름·서비스·영업 정보부터 맞출 수 있습니다. 상세 조건을 설명하고 출처로 안내할 공식 페이지가 필요한 경우에는 함께 기획합니다."),
    ("AI 검색에서 우리 브랜드가 어떻게 보이는지 알 수 있나요?", "고객이 실제로 묻는 질문을 정해 답변 속 브랜드명, 추천 문구와 출처 링크를 기록합니다. 엔진과 확인 날짜를 함께 남기며, 다음 관측 때 달라진 부분을 비교합니다."),
    ("홈페이지 제작 비용과 기간은 어떻게 정하나요?", "페이지 수, 준비된 원고·이미지, 예약·결제 등 연동 범위에 따라 달라집니다. 필요한 자료와 승인 일정을 확인한 뒤 기획·제작·검수 일정과 별도 비용을 견적서에 적습니다."),
    ("한 가지 일만 맡기고 싶은데, 계약 전에 무엇을 확인하나요?", "모바일 견적 양식 개선이나 문의 메일 분류처럼 한 가지 일부터 의뢰할 수 있습니다. 상담 후에는 견적서에서 받을 결과물과 납기, 수정 범위, 별도 비용을 확인하고 진행 여부를 결정합니다."),
]


def home(document):
    main, = document.xpath("//main")
    hero, = main.xpath('./section[@data-framer-name="hero"]')
    copy_text(hero.find(".//h1"), "발견되는 브랜드, 선택받는 비즈니스.")
    changes = {
        "t0c666375ad74ed":"검색부터 첫 상담까지",
        "t609232e093261e":"발견되는 브랜드,\n선택받는 비즈니스.",
        "tfb09ba111b1bf1":"발견되는 브랜드,", "t684a7ea36963c2":"선택받는 비즈니스.",
        "t4f9bf74f6ec520":"고객이 우리 회사를 어떻게 찾고, 어디에서 문의를 망설이는지 살펴봅니다.",
        "t46382db5d38c36":"먼저 고칠 곳을 정하고, 필요한 페이지와 광고를 만듭니다.",
        "t55358d77b80879":"고객이 우리 회사를 어떻게 찾고,", "t1f2273c1edfe20":"어디에서 문의를 망설이는지 살펴봅니다.",
        "tf263df36467bc7":"먼저 고칠 곳을 정하고,", "t19105b5fd0418b":"필요한 페이지와 광고를 만듭니다.",
        "tacd2b07ab907e4":"검색·AI 노출", "t6912301823fa97":"반복 업무 자동화",
        "t3dd5fe0893beb7":"광고 성과", "t2c0b05627ed5b1":"광고 연결 페이지",
        "td7409e050a1490":"방문 분석", "t0871a590f805e5":"문의 측정", "tb81bd97d2e474f":"유입 경로",
        "ta3df002d3aeb4c":"프로젝트에서 받는 결과물", "tb761b0611e750a":"고객의 질문을 정리하는 일부터 실제 문의를 확인하는 일까지, 단계별로 활용할 작업물입니다.",
        "t68a6cbb9ad9de3":"상담부터 운영까지, 이렇게 진행합니다.", "method-intro":"각 단계에서 무엇을 준비하고 어떤 결과물을 확인하는지 살펴보세요.",
        "tf8c2242d12959e":"사업의 성장을 위한 실전 인사이트", "tfe8bd48471ffbc":"검색·홈페이지·광고·콘텐츠·자동화를 다룬 무료 가이드입니다. 다음 의사결정에 필요한 글을 골라보세요.",
    }
    handoffs = ["상담 요약", "범위표와 견적", "화면·콘텐츠 기획안", "중간 시안", "검수·인수인계 자료", "운영 리포트"]
    for i,(title,body) in enumerate(STEPS,1):
        changes[f"method-step-{i}-title"], changes[f"method-step-{i}-body"] = title, body
        result, = document.xpath('//*[@data-text-key=$k]/ancestor::li//*[@class="mw-result"]', k=f"method-step-{i}-title")
        result[0].tail = handoffs[i-1]
    for key, value in changes.items():
        keyed(document,key,value)
    for node in main.xpath('//*[@id="marketing-questions"]//*[text()="지금, 어떤 마케팅 고민이 있나요?"]'):
        node.text = "지금, 어떤 사업 고민이 있으신가요?"
    for key,service in SERVICES.items():
        if key=="analytics": continue
        token="search" if key=="3eo" else key
        keyed(document,"osmu-service-"+token+"-name",service.name)
        control, = document.xpath('//*[@id=$id]', id="so-select-"+token)
        control.set("aria-label",service.name)
        if key in ("3eo","ax"):
            label, = document.xpath('//label[@for=$id]//span[not(*)]', id=control.get("id"))
            label.text = "검색·AI" if key=="3eo" else "업무 자동화"
        keyed(document,"osmu-service-"+token+"-description",service.intro)
        panel, = document.xpath('//*[@data-text-key=$k]/..', k="osmu-service-"+token+"-description")
        out, = panel.xpath('.//*[@class="so-output"]')
        out.find("span").text = service.output
    actions=links(hero.xpath('./div[@data-framer-name="tit"]')[0],[("지금 겪는 문제 상담하기","/contact/"),("업종별 작업 예시 보기","/cases/")])
    actions.set("class","rev-links rev-hero-actions")
    overview=section(main,"브랜드의 성장을 만드는 세 가지 방식","growth-approach")
    rows(overview,[("발견되는 방식","고객이 검색창과 AI에 묻는 질문을 모으고, 그 답을 찾을 수 있는 페이지를 연결합니다."),("보여주는 방식","제품의 차이와 의뢰 조건을 사진·영상·문장으로 설명하고, 결정하는 화면에서 상담과 구매로 연결합니다."),("일하는 방식","문의가 들어온 뒤 예약·배정·보고까지 팀이 반복하는 일을 살펴봅니다. 자동화할 일과 사람이 검토할 일을 나눕니다.")])
    projects=section(main,"우리 업종에서는 어떻게 달라질까요?","selected-projects")
    add(projects,"p","업종별 가상 프로젝트로 작업 전후를 살펴보세요. 적용한 서비스, 받아보는 결과물, 개선 여부를 확인할 지표를 함께 정리했습니다.")
    links(projects,[("제조업 견적 문의","/cases/#sector-manufacturing"),("이커머스 구매 동선","/cases/#sector-commerce"),("지역 서비스 예약","/cases/#sector-local")])
    industries=section(main,"업종마다 성장하는 방법은 다릅니다.","industry-solutions")
    add(industries,"p","고객이 결정할 때 필요한 정보와 접수 이후의 운영 방식을 내 업종에 맞춰 살펴보세요.")
    industry_links(industries)
    research=section(main,"고객의 검색과 시장의 변화를 연구합니다.","research-atlas")
    add(research,"p","가격이 같은 두 상품을 AI는 어떻게 설명할까요? 업종별 질문과 공식 페이지를 대조한 과정을 읽고, 우리 상품 안내에 더할 정보를 찾아보세요.")
    links(research,[("상품 정보와 검색 답변 비교","/insights/skincare-refill-price-ai-report/"),("12개 업종의 구매 질문","/insights/industry-ai-search-casebook/")])
    platforms = platform_logos(main)
    after=main.xpath('./section[@id="marketing-questions"]')[0]
    # Keep the original dashboard tabs and offer a direct route for each business question.
    next_step=section(main,"지금 가장 해결하고 싶은 고민은 무엇인가요?","start-with-a-question")
    links(next_step,[("고객이 어떤 말로 검색하는지 궁금해요","/services/journey/"),("방문은 많은데 문의가 적어요","/services/website/"),
                     ("검색이나 AI에서 우리 업체 정보가 틀려요","/services/3eo/"),("어떤 광고에 더 써야 할지 모르겠어요","/services/performance/"),
                     ("제품의 차이를 사진과 글로 보여주고 싶어요","/services/content/"),("문의 분류와 보고서 작성에 시간이 많이 들어요","/services/ax/"),
                     ("광고에 찍힌 문의 수와 실제 접수 건수가 달라요","/services/analytics/")])
    hero.addnext(next_step)
    for item in [overview,industries,projects]:
        after.addnext(item); after=item
    reasons=section(main,"왜 오스무스튜디오인가요?","why-osmu")
    rows(reasons,[("첫 검색과 첫 상담을 함께 봅니다","검색창에 남긴 질문을 서비스 페이지와 상담 양식에 연결합니다. 어떤 정보를 찾다가 문의했는지 팀이 뒤이어 확인할 수 있습니다."),
                  ("디자인과 운영을 같이 설계합니다","고객이 누르는 예약 버튼부터 담당자가 받는 접수 화면까지 따라가며 이관 과정의 빈틈을 찾습니다."),
                  ("접수 기록으로 다음 투자를 정합니다","캠페인의 클릭 수와 실제 접수·구매를 대조해, 소재를 바꿀지 신청 절차를 손볼지 판단합니다."),
                  ("반복되는 일은 줄이고 예외를 남깁니다","자동 처리한 건과 담당자가 검토할 건을 구분하고, 어떤 조건에서 업무를 다시 사람에게 넘길지 정합니다.")])
    main.xpath('./section[@id="studio-method"]')[0].addprevious(reasons)
    insights=main.xpath('./section[@id="insights"]')[0]
    insights.addprevious(research); insights.addprevious(platforms)
    faq=section(main,"상담 전에 많이 묻는 질문","consultation-faq")
    for question,answer in FAQ:
        detail=add(faq,"details");add(detail,"summary",question);add(detail,"p",answer)
    final=section(main,"우리 팀은 어디부터 손보면 좋을까요?","growth-contact")
    add(final,"p","최근 놓친 문의나 매주 반복하는 일 한 가지를 들려주세요. 상담에서 먼저 할 일을 좁히고, 받을 결과물과 비용을 확인한 뒤 진행 여부를 결정할 수 있습니다.")
    links(final,[("우리 상황으로 상담하기","/contact/"),("견적에 포함되는 항목 보기","/pricing/")])
    metadata(document,"오스무스튜디오 | 발견되는 브랜드, 선택받는 비즈니스","검색에서 발견되는 순간부터 상담·예약·구매까지. 오스무스튜디오는 홈페이지, 콘텐츠, 광고, 데이터 분석과 업무 자동화를 연결합니다.")
    stylesheet(document)


def service_detail(document,key):
    service=SERVICES[key]
    hero, = document.xpath('//*[contains(concat(" ",@class," ")," stage-copy ")]')
    hero.find("h1").text=service.name
    scope_link=hero.find("a")
    if scope_link is None:
        scope_link=add(hero,"a")
    scope_link.set("href","#project-scope")
    scope_link.text="받을 결과물과 견적 기준 보기 ↓"
    for p in document.xpath('//*[contains(concat(" ",@class," ")," stage-intro ")]'):
        copy_text(p,service.intro)
    metadata(document,service.name+" | 오스무스튜디오",service.intro)
    main=document.find(".//main")
    examples = {
        "journey":"예를 들어 장비 구매자는 처음에는 ‘소량 생산 방법’을 찾다가 견적을 받을 때는 ‘최소 주문 수량’을 묻습니다. 두 질문을 나누면 어떤 글로 고객을 만나고 제품 페이지에는 어떤 조건을 적을지 정할 수 있습니다.",
        "website":"견적 문의가 필요한 제조사라면 구매 담당자가 가공 가능한 소재와 최소 수량을 본 자리에서 도면을 첨부할 수 있게 합니다. 완성 전에 휴대폰으로 직접 신청해 보고, 그 문의가 어느 담당자에게 도착하는지 함께 확인합니다.",
        "content":"같은 가방의 두 크기 중 무엇을 살지 망설이는 고객에게는 실측표와 수납 비교 사진이 도움이 됩니다. 상담에서 자주 나오는 질문을 받아 어떤 장면을 찍고 어떤 설명을 붙일지 먼저 합의합니다.",
        "3eo":"가령 방문 설치가 유료인데 AI가 ‘무료 설치’라고 소개한다면, 해당 답변과 연결된 페이지를 함께 확인합니다. 비교표에는 고객의 질문, 실제 답변, 공식 설치 조건을 나란히 적습니다. 담당자는 어느 안내 문구부터 바꿔야 할지 볼 수 있습니다.",
        "performance":"예를 들어 클릭당 비용은 낮아도 견적 문의가 한 건도 없는 광고가 있을 수 있습니다. 같은 기간에 다른 광고로 들어온 문의와 비교해 문구를 바꿀지, 신청 화면을 고칠지, 예산을 옮길지 제안합니다.",
        "ax":"예를 들어 학원에 수강 문의와 환불 요청이 같은 메일함으로 들어온다고 해볼까요. 수강 문의는 담당자에게 보내고 환불 요청은 승인 목록에 남기도록 설정합니다. 팀은 어떤 건을 직접 판단해야 하는지 한 화면에서 확인할 수 있습니다.",
        "analytics":"한 고객이 신청 버튼을 세 번 눌러도 접수 장부에는 한 건만 남을 수 있습니다. 버튼을 누른 횟수와 신청이 완료된 건수를 따로 집계하고, 실제 장부와 맞춰 다음 주에도 같은 기준으로 비교할 수 있게 합니다.",
    }
    brief, = main.xpath('./*[@id="service-brief"]')
    brief.find("p").text=examples[key]
    sec=section(main,"무엇을 어디까지 맡길지, 계약 전에 확인하세요.","project-scope")
    rows(sec,[("완료 후 받는 것",service.output),("견적에서 정할 범위",service.scope),
              ("상담에 도움이 되는 자료",service.prepare),("우리 팀이 확인할 점",service.handoff)])
    links(sec,[("비용 산정 기준 보기","/pricing/"),("업종별 가상 사례 보기","/cases/#sector-"+service.example),("이 업무 상담하기","/contact/?service="+key)])
    brief.addnext(sec)
    stylesheet(document)


def solution_directory(document):
    area=section(document.find(".//main"),"내 업종에 맞는 솔루션 찾기","industries")
    add(area,"p","매장이라면 예약 후 첫 방문까지, 제조사라면 제품 검색부터 도면을 첨부한 견적 문의까지 살펴봅니다. 내 업종을 골라 어떤 화면이나 자료를 맡길 수 있는지 확인하세요.")
    industry_links(area)
    stylesheet(document)


SOLUTIONS = {
    "brand-check": ("고객이 우리 업체를 물었을 때 가격이나 서비스가 잘못 소개되나요? 검색 결과와 AI 답변을 공식 안내와 대조해, 어느 페이지의 어떤 설명을 고칠지 정리합니다.", "professional-care","wedding"),
    "query-map": ("고객은 제품명을 알기 전 어떤 말로 검색할까요? 첫 질문부터 비교·견적까지 실제 검색어를 묶어, 다음에 발행할 콘텐츠와 연결할 페이지를 정합니다.", "industrial","dining"),
    "inquiry-path": ("서비스를 읽은 고객이 어느 화면에서 문의를 멈추나요? 모바일에서 직접 신청하며 가격 조건, 버튼 위치, 양식 오류를 확인하고 화면별 수정안을 전달합니다.", "hospitality","beauty"),
    "ad-leads": ("광고 클릭이 늘어난 날 영업팀의 문의도 늘었을까요? 같은 기간의 광고비와 실제 접수를 대조하고, 상담으로 이어진 캠페인에 다음 예산을 배정할 근거를 만듭니다.", "ecommerce","fashion"),
    "inquiry-ai": ("문의가 여러 채널로 들어와 답장이 늦어지나요? 관심 분야에 따라 담당 팀을 제안하고 자료가 부족하거나 판단이 어려운 문의는 검토 목록에 모읍니다.", "fitness","industrial"),
}


def solution_detail(document,key):
    intro,*industries=SOLUTIONS[key]
    document.xpath('//div[@class="sp-intro"]/h1/following-sibling::p[1]')[0].text=intro
    metadata(document,document.find(".//title").text,intro)
    inquiry_labels = {
        "brand-check":"우리 브랜드 점검 상담하기", "query-map":"고객 질문 조사 상담하기",
        "inquiry-path":"우리 사이트 문의 화면 상담하기", "ad-leads":"광고와 실제 문의 비교 상담하기",
        "inquiry-ai":"문의 분류 자동화 상담하기",
    }
    for link in document.xpath('//main//a[@href="/contact/"]'):
        link.text=inquiry_labels[key]+" ↗"
    dashboard, = document.xpath('//*[@id="dashboard"]')
    result, = document.xpath('//*[@id="result-example"]')
    dashboard.addprevious(result)
    sec=section(document.find(".//main"),"우리 업종에서는 어디에 활용할까요?","industry-applications")
    rows(sec,[(INDUSTRIES[k].name,INDUSTRIES[k].journey) for k in industries])
    links(sec,[(INDUSTRIES[k].name+" 의뢰 예시","/solutions/industries/"+k+"/") for k in industries])
    stylesheet(document)


def publish_industries(dest,origin,read,save):
    template=read(dest/"solutions/index.html")
    routes=set()
    for key,item in INDUSTRIES.items():
        route=f"/solutions/industries/{key}/"
        doc=deepcopy(template)
        for script in doc.xpath('//script[@src="/assets/osmu-original/solutions/map.js"]'):
            script.drop_tree()
        main=doc.find(".//main")
        for child in list(main):main.remove(child)
        header=add(main,"div",**{"class":"sm-head"})
        add(header,"h1",item.name+" 솔루션");add(header,"p",item.question)
        scope=section(main,"고객이 선택하는 순간부터 살펴봅니다.","customer-path")
        rows(scope,[("고객이 찾는 정보",item.journey),("접수 후 운영",item.operation),("받아보는 결과물",item.result)])
        detail=section(main,item.faq,"industry-question");add(detail,"p",item.answer)
        links(detail,[("관련 서비스","/services/"+item.service+"/"),("유사 업무의 가상 사례","/cases/#sector-"+item.case),("업종 상담하기","/contact/?service="+item.service)])
        stylesheet(doc)
        title=item.name+" 마케팅·운영 솔루션 | 오스무스튜디오"
        metadata(doc,title,item.journey)
        url=origin+route
        doc.xpath('//link[@rel="canonical"]')[0].set("href",url)
        for m in doc.xpath('//meta[@property="og:url"]'):m.set("content",url)
        script=doc.xpath('//script[@type="application/ld+json"]')[0]
        graph=json.loads(script.text)
        graph["@graph"][0]={"@type":"WebPage","@id":url+"#webpage","url":url,"name":title,"description":item.journey,"inLanguage":"ko-KR","isPartOf":{"@id":origin+"/#website"}}
        script.text=json.dumps(graph,ensure_ascii=False)
        directory=dest/route.strip("/");directory.mkdir(parents=True,exist_ok=True)
        save(directory/"index.html",doc);routes.add(route)
    return routes
