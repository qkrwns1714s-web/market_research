import fs from "node:fs/promises";
import path from "node:path";

const { Presentation, PresentationFile } = await import("@oai/artifact-tool");

const W = 1920;
const H = 1080;
const FONT = "Malgun Gothic";
const deckRoot = path.resolve(process.cwd());
const name = "m3_market_pain_persona_competitor_market_only_v4";
const outputDir = path.join(deckRoot, "output");
const scratchDir = path.join(deckRoot, "scratch", name);
const previewsDir = path.join(scratchDir, "previews");
const layoutsDir = path.join(scratchDir, "layouts");

const palette = {
  paper: "#F7F6F0",
  paper2: "#EEF2EA",
  ink: "#1F2520",
  muted: "#657067",
  line: "#C6D0C4",
  faint: "#DDE4DA",
  white: "#FFFFFF",
  green: "#0B6B55",
  greenDark: "#063E36",
  greenSoft: "#DCECE4",
  blue: "#315F83",
  blueSoft: "#DCE8EF",
  amber: "#B26B2A",
  amberSoft: "#F2DFC9",
  red: "#A3453B",
  redSoft: "#EEDAD7",
  purple: "#635282",
  purpleSoft: "#E6E0EF",
};

const URLS = {
  kedi: "https://www.kedi.re.kr/khome/main/announce/selectBroadAnnounceForm.do?article_sq_no=36108&board_sq_no=3&selectTp=0",
  kostat: "https://www.kostat.go.kr/board.es?act=view&bid=245&list_no=443953&mid=a10301070100&ref_bid=&tag=",
  kostatPdf: "https://www.kostat.go.kr/boardDownload.es?bid=245&list_no=443953&seq=1",
  index: "https://www.index.go.kr/unity/potal/eNara/sub/showStblGams3.do?freq=Y&idx_cd=2697&period=N&stts_cd=269701",
  hischool: "https://www.hischool.go.kr/",
  together: "https://www.togetherschool.go.kr/",
  togetherPolicy: "https://www.korea.kr/news/policyNewsView.do?newsId=148938941",
  togetherNotice: "https://www.ice.go.kr/hakjeom/na/ntt/selectNttInfo.do?mi=10619&nttSn=3324487",
  career: "https://www.career.go.kr/",
  schoolinfo: "https://www.schoolinfo.go.kr/",
  fjord: "https://www.fjordedu.com/high-admission/consulting",
  fjordAbout: "https://www.fjordedu.com/about",
  megastudyHigh: "https://mcc.megastudy.net/consulting_high/strategy.asp",
  megastudyIndex: "https://mcc.megastudy.net/index.asp",
  megastudyAi: "https://mcc.megastudy.net/center/center_news_view.asp?code=28942&rownum=2",
  megastudyRevenue: "https://www.datatooza.com/article/20260225160652662352ef360463_80",
  megastudyTuition: "https://education.smileus.net/%ED%95%99%EC%9B%90/%EB%8C%80%EA%B5%AC/%EC%88%98%EC%84%B1%EA%B5%AC/view/%EB%A9%94%EA%B0%80%EC%8A%A4%ED%84%B0%EB%94%94%EC%9E%85%EC%8B%9C%EC%BB%A8%EC%84%A4%ED%8C%85%EC%84%BC%ED%84%B0%ED%95%99%EC%9B%90",
  core: "https://corecontact-corporation.com/",
  coreConsulting: "https://corecontact-corporation.com/consulting/consulting.php",
  coreSupport: "https://corecontact-corporation.com/support",
  skyroad: "https://www.skyroadedu.net/pricing",
  skyroadAbout: "https://www.skyroadedu.net/about",
  unigo: "https://unigo.kr/",
  unigoIntro: "https://unigo.kr/ai-intro",
  vibeon: "https://it.chosun.com/news/articleView.html?idxno=2023092116354",
  vibeonAlbamon: "https://m.albamon.com/jobs/detail-company/S8FfDN3Ue0QJ80h28BNxOQ%3D%3D",
  seteuk: "https://seteuk.kr/",
  ipsiai: "https://ipsiai.com/",
  teacherLogbook: "https://www.teacher-logbook.kr/",
  soomgo: "https://soomgo.com/",
  soomgoRevenue: "https://demoday.co.kr/bm-analysis/104",
  kmong: "https://kmong.com/",
  kmongEnterprise: "https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=03388246638959768",
  alphaSquare: "https://alphasquare.co.kr/home/financial-information?code=215200",
};

const officialSource = `URLs: ${URLS.kedi} | ${URLS.kostat}`;
const competitorSource = `URLs: ${URLS.hischool} | ${URLS.togetherPolicy} | ${URLS.fjord} | ${URLS.skyroad}`;
const aiSource = `URLs: ${URLS.skyroad} | ${URLS.seteuk} | ${URLS.vibeon}`;
const marketSizingSource = `URLs: ${URLS.kostatPdf} | ${URLS.skyroad} | ${URLS.megastudyHigh} | ${URLS.megastudyTuition}`;

const market = {
  middleStudents: 1370356,
  m3Proxy: 456785,
  participation: 70.7,
  payingPool: 322938,
  spendTotalEok: 24594,
  monthlyAll: 45.6,
  monthlyParticipant: 64.5,
  counselSpendEok: 107,
  highSchoolCounselSpendEok: 715,
  adjacentCounselSpendEok: 822,
  activeLow: 48441,
  activeHigh: 80735,
  aiLowEok: 23.7,
  aiMidLowEok: 38.3,
  aiHighEok: 104.1,
  consultLowEok: 145.3,
  consultHighEok: 484.4,
  aiSomLowEok: 7.9,
  aiSomMidEok: 25.5,
  aiSomHighEok: 62.5,
  consultSomLowEok: 9.7,
  consultSomMidEok: 29.1,
  consultSomHighEok: 58.1,
  mixedBaseEok: 54.6,
  mixedHighEok: 120.6,
};

const painPoints = [
  ["P1 입시 초보", "고교 유형과 지역 요강이 헷갈린다", "특목고랑 자사고 차이를 몰라요.", "우리 동네에서는 어떤 학교가 맞죠?", "고입정보포털, 학교알리미, 담임 상담", "공식 정보는 있지만 내 선택지로 번역하기 어렵다", "학교 유형·지역 요강을 자기 상황으로 설명할 수 있는지 확인"],
  ["P2 특목/자사 고민형", "특목·자사 준비가 늦었다고 느낀다", "이미 늦은 거 아니에요?", "원서 전에 뭘 더 할 수 있죠?", "피오르, 메가스터디, 특목고 학원", "원서·면접·자소서까지 빠른 우선순위 정리가 필요하다", "늦었다는 감각이 빠른 유료 상담으로 이어지는지 확인"],
  ["P3 부모 주도 정보 과부하형", "정보는 많은데 내 기록과 연결되지 않는다", "검색해도 제 얘기가 아니에요.", "우리 아이 기록 기준으로 봐달라.", "맘카페, 학원 설명회, 개인 컨설팅", "부모가 모은 자료를 학생 상황과 합의된 질문으로 바꾸지 못한다", "최근 본 정보가 실제 의사결정에 어떤 영향을 줬는지 묻기"],
  ["P4 진로 탐색형", "진로검사 결과가 행동으로 이어지지 않는다", "검사는 했는데 그래서 뭘 해야 하죠?", "검사 결과를 학교생활과 연결하고 싶어요.", "커리어넷, 학교 진로검사, 함께학교 상담", "진로 힌트가 과목 선택·생활기록부 행동으로 이어지지 않는다", "검사 결과를 실제 선택이나 활동 계획에 쓴 적이 있는지 확인"],
  ["P5 예비고1 학습 불안형", "고1 첫 학기가 두렵다", "고등학교 가면 갑자기 어려워져요?", "첫 중간고사가 중요하다던데요.", "예비고1 학원, 과외, CoreContact", "고교 선택보다 첫 내신 대비로 구매가 이동한다", "고입보다 고1 첫 시험 이야기에 더 반응하는지 보기"],
  ["P6 가격 민감형", "가격·신뢰·개인정보 사이에서 멈춘다", "비싼 상담은 부담돼요.", "기록을 올려도 되는지 불안해요.", "무료 포털, 저가 AI 분석, 오프라인 상담", "무료는 부족하고 고가는 부담스러우며 기록 업로드는 불안하다", "지불 후보 가격대와 업로드 회피 이유를 함께 확인"],
].map(([persona, title, student, parent, current, gap, observe]) => ({ persona, title, student, parent, current, gap, observe }));

const personas = [
  {
    id: "P1",
    name: "입시를 거의 모르는 일반고 후보",
    profile: "생활기록부를 제대로 본 적이 없고, 고등학교는 집 가까운 곳 정도로 생각한다.",
    pains: ["고교 유형/지역 요강 이해", "생기부 용어 문해력", "상담 전 질문 부재"],
    alternatives: ["담임 상담", "친구/선배 말", "고입정보포털"],
    trigger: "고등학교 배정·선택 이야기가 학교나 가정에서 처음 구체화될 때",
    questions: ["생기부를 본 적이 있는가", "고등학교 선택을 자기 문제로 느끼는가", "담임 상담 전에 무엇을 묻고 싶은가"],
  },
  {
    id: "P2",
    name: "상위권·특목/자사 고민형",
    profile: "성적이 좋거나 특정 분야 관심이 있어 특목고/자사고를 고민한다.",
    pains: ["특목·자사 우선순위", "면접/자소서 막연함", "빠른 상담 필요"],
    alternatives: ["피오르", "메가스터디", "CoreContact", "지역 특목고 학원"],
    trigger: "원서·면접·자소서 이야기가 나오는 시점",
    questions: ["이미 문의한 상담처가 있는가", "가격보다 빠른 판단을 더 원하는가", "학교별 준비 차이를 설명할 수 있는가"],
  },
  {
    id: "P3",
    name: "부모 주도 정보 과부하형",
    profile: "부모가 유튜브, 블로그, 맘카페, 설명회를 많이 본다. 학생은 아직 체감이 약하다.",
    pains: ["정보 과부하", "가족 목표 불일치", "기록-질문 연결 부족"],
    alternatives: ["맘카페", "네이버 검색", "학원 설명회", "학교 상담"],
    trigger: "부모가 주변 사례를 보고 불안해지는 순간",
    questions: ["최근 본 정보 출처가 무엇인가", "학생과 부모의 목표가 다른가", "돈을 내고 싶은 대상이 상담인지 정보인지 묻기"],
  },
  {
    id: "P4",
    name: "진로가 모호한 탐색형",
    profile: "좋아하는 과목은 있지만 진로를 말하기 어렵고 단정당하는 것을 싫어한다.",
    pains: ["진로 힌트 부족", "과목 선택 불안", "행동 계획 공백"],
    alternatives: ["커리어넷", "학교 진로검사", "함께학교 상담"],
    trigger: "고교학점제·과목 선택 이야기를 듣지만 자기 진로가 없는 순간",
    questions: ["진로검사를 실제 선택에 썼는가", "단정형 조언을 싫어하는가", "상담에서 무엇을 확인하고 싶은가"],
  },
  {
    id: "P5",
    name: "예비고1 학습 불안형",
    profile: "고등학교 내신 난이도와 첫 시험에 대한 불안이 크다.",
    pains: ["고1 첫 내신 불안", "학원/과외 선택 압박", "과목별 우선순위"],
    alternatives: ["예비고1 학원", "과외", "스터디코드", "CoreContact"],
    trigger: "겨울방학 예비고1 설명회와 학원 등록 시즌",
    questions: ["고교 선택보다 첫 시험을 더 걱정하는가", "학원 선택 기준이 무엇인가", "이미 지출 중인 과목이 무엇인가"],
  },
  {
    id: "P6",
    name: "가격 민감·무료정보 의존형",
    profile: "고가 상담은 부담스럽지만 무료 정보만으로는 불안하다.",
    pains: ["가격 저항", "상담자 신뢰 부족", "기록 업로드 불안"],
    alternatives: ["고입정보포털", "커리어넷", "유튜브", "저가 AI 분석"],
    trigger: "무료 정보가 너무 많아서 오히려 판단이 어려운 순간",
    questions: ["무료로 충분하다고 느끼는가", "어떤 가격부터 부담스러운가", "기록 업로드가 왜 꺼려지는가"],
  },
];

const publicRevenue = "공공/무료 서비스: 기업 매출 비교 대상 아님";
const undisclosedRevenue = "매출 비공개: 공개 페이지에서 재무정보 미확인";
const megaRevenue = "메가스터디교육 2025 연결 매출 8,849억 원(기업 전체, 상품별 매출 아님)";

const revenueByCompetitor = {
  "고입정보포털": publicRevenue,
  "함께학교 진로·학업 설계": publicRevenue,
  "커리어넷": publicRevenue,
  "학교알리미": publicRevenue,
  "학교 상담": "공교육 상담: 별도 상품 매출 없음",
  "피오르 고입 컨설팅": "매출 비공개; 공개 규모는 최근 5년 컨설팅 2,400+, 연간 480+",
  "CoreContact": "매출 비공개; 비상장/통신판매업 정보만 공개",
  "메가스터디 고입전략": megaRevenue,
  "메가스터디 지역 컨설팅": megaRevenue,
  "SKYROAD": "매출 비공개; 공개 규모는 누적 분석 1,800+",
  "유니고": "매출 비공개; 수시 진단 7일 59,000원 가격 공개",
  "바이브온": "기업정보 기준 매출 17.1억 원; 누적 투자유치 약 52억",
  "생기부마스터": "매출 비공개; 월 9,900원/연 89,000원 가격 공개",
  "메가스터디 AI 생기부 리포트": megaRevenue,
  "김휘창입시컨설팅/ipsiai": "매출 비공개; 월 3~5만 원 안내",
  "쌤기부": undisclosedRevenue,
  "숨고·크몽": "숨고 2024 매출 624억 원(분석 기사); 크몽 Ent. 2024 상반기 계약 100억대",
  "스터디코드·지역 학원": "개별 학원/관리형 상품 단위 매출 미공개; 공개 교습비로 가격 앵커 확인",
};

const revenueSourceByCompetitor = {
  "고입정보포털": URLS.hischool,
  "함께학교 진로·학업 설계": URLS.togetherPolicy,
  "커리어넷": URLS.career,
  "학교알리미": URLS.schoolinfo,
  "학교 상담": URLS.togetherPolicy,
  "피오르 고입 컨설팅": URLS.fjordAbout,
  "CoreContact": URLS.coreSupport,
  "메가스터디 고입전략": URLS.megastudyRevenue,
  "메가스터디 지역 컨설팅": URLS.megastudyRevenue,
  "SKYROAD": URLS.skyroad,
  "유니고": URLS.unigo,
  "바이브온": URLS.vibeonAlbamon,
  "생기부마스터": URLS.seteuk,
  "메가스터디 AI 생기부 리포트": URLS.megastudyRevenue,
  "김휘창입시컨설팅/ipsiai": URLS.ipsiai,
  "쌤기부": URLS.teacherLogbook,
  "숨고·크몽": `${URLS.soomgoRevenue} | ${URLS.kmongEnterprise}`,
  "스터디코드·지역 학원": URLS.megastudyTuition,
};

const competitors = [
  ["고입정보포털", "무료 공공 정보", "고교 유형, 학교정보, 내 위치 학교 검색, 시도별 입시정보, 자기주도학습전형 자료", "무료", "공식성, 지역별 요강, 고교 유형 탐색", "개인 생활기록부와 연결된 해석은 약하다", "고교 유형이 헷갈리는 학생·학부모", URLS.hischool],
  ["함께학교 진로·학업 설계", "무료 공공 상담", "중3·고등학생 대상 온라인 상담, e-플래너, 고교학점제 과목 선택 자료", "무료", "공공 신뢰, 현직 교사 상담, 고교학점제 맥락", "상담 전 정리 자료가 없으면 효율이 낮을 수 있다", "과목 선택과 진로·학업 설계를 고민하는 학생", `${URLS.togetherPolicy} | ${URLS.togetherNotice}`],
  ["커리어넷", "무료 진로 탐색", "직업/흥미/진로 검사, 진로상담, 직업·학과 정보", "무료", "진로 탐색의 공식 자료, 학생 접근성", "고교 선택·생활기록부·고1 전환과 직접 연결은 약하다", "진로가 모호한 탐색형 중3", URLS.career],
  ["학교알리미", "무료 학교 공시정보", "학교별 공시정보와 고교 비교 데이터 원천", "무료", "공식 학교 데이터, 고교 비교의 출발점", "데이터는 있으나 개인 상황별 해석과 선택 조언은 약하다", "학교 후보를 비교하려는 학부모", URLS.schoolinfo],
  ["학교 상담", "담임/진로교사 상담", "공식성과 신뢰가 있는 무료 상담", "무료", "가장 신뢰도가 높고 지역/학교 맥락을 안다", "상담 시간이 짧고 질문 준비가 부족한 경우가 많다", "대부분의 중3 학생과 학부모", `${URLS.togetherPolicy} | ${URLS.career}`],
  ["피오르 고입 컨설팅", "중3 고입 컨설팅", "생기부/내신/모의고사 제출, 대면상담, 분석 자료, 특목·자사·일반고 상담", "가격 비공개, 최대 1개월", "중3 직접 타깃, 고입 상담 완결성", "예약·가격·상담자 의존도가 높다", "상위권·고입 고관여 학부모", URLS.fjord],
  ["CoreContact", "예비고1·장기 관리형", "AI 입시 분석, 1:1 컨설팅, 학습관리, 예비고1 스타터/정기 관리형", "AI 플랜 무료, 관리형 별도 문의", "중3→고1 전환기 언어와 장기 관리", "관리형 성격이 강해 가벼운 탐색층에는 무거울 수 있다", "예비고1 준비 불안이 큰 가정", `${URLS.core} | ${URLS.coreConsulting}`],
  ["메가스터디 고입전략", "대형 브랜드 고입 상담", "중1~중3 대상 고교 선택, 학습 방향, 대입 로드맵 상담", "1시간 300,000원", "브랜드 신뢰와 30만 원 공개 가격 앵커", "고가 상담형이며 특목/전형 대비 중심으로 느껴질 수 있다", "특목/자사 준비 또는 고입 고관여 학부모", URLS.megastudyHigh],
  ["메가스터디 지역 컨설팅", "오프라인 지역 상담", "고입 면접, 고입 입시전략, 학생부·학종·진로 컨설팅", "공개 교습비 기준 고입 면접 30만 원, 고입 전략 45만 원", "지역 오프라인 상담의 현실 가격대를 보여준다", "지역/지점별 상품과 품질 차이가 있다", "대구·수성구 등 오프라인 고관여 학부모", URLS.megastudyTuition],
  ["SKYROAD", "AI+전문가 검수 생기부 분석", "Lite 18~20p, Standard 40~50p, Premium 50~60p, 전문가 검수", "49,000원 / 79,000원 / 129,000원, 누적 분석 1,800+", "가격·분량·검수 포지션이 명확하다", "대학 지원 조합 등 고2 이상 대입 맥락이 강하다", "생기부 PDF 분석을 빠르게 받고 싶은 학부모", URLS.skyroad],
  ["유니고", "AI 수시 지원 전략", "생기부 업로드, 교과·학종 분석, 전형 정보, 면접 연결", "공개 페이지 기준 가격 별도 재확인 필요", "생기부 업로드→전략 화면 행동을 학습시킨다", "대입 지원 중심이라 중3에게는 멀게 느껴질 수 있다", "고등학생 수시·면접 준비층", `${URLS.unigo} | ${URLS.unigoIntro}`],
  ["바이브온", "저가 AI 진로진학상담", "생기부ON, 학종ON, 교과ON, 면접ON", "기사 기준 1회권 9,900원부터, 연간 159,000원", "AI 분석 가격 하방과 학교 판매 가능성", "고입/예비고1 맥락보다 대입 진단 중심으로 보인다", "AI 분석 가격에 민감한 고객", URLS.vibeon],
  ["생기부마스터", "AI 생기부·세특 지원", "세특 검증, 탐구 설계, 보고서→세특 변환, 전공 매칭/로드맵", "무료, 프리미엄 9,900원/월 또는 89,000원/년", "상담 전 자료 구조화와 개인정보 우려 페인을 건드린다", "중3 고교 선택 직접 타깃은 아니다", "저가 반복 검토와 상담 준비를 원하는 학생·학부모", URLS.seteuk],
  ["메가스터디 AI 생기부 리포트", "대형 브랜드 AI 분석", "AI 데이터 심층 진단, 전공 역량 매칭, 활동 로드맵", "고2 생기부 분석 중심, 가격은 페이지 직접 확인 필요", "대형 브랜드도 AI 생기부 분석을 제품화하기 시작했다", "중3보다는 고등학생·대입 언어가 강하다", "고등학생 및 대입 준비 학부모", URLS.megastudyAi],
  ["김휘창입시컨설팅/ipsiai", "전문가+AI 입시 도구", "AI 12지표 종합평가, 학생부 전략, 면접 스크립트", "무료/밴드 인증 무료, 월 3~5만 원 안내, 프리미엄 별도", "소규모 전문가가 AI 구독과 고가 상담을 결합하는 패턴", "브랜드 신뢰와 검증 가능성이 고객별로 다르다", "저가 AI 진단과 전문가 상담을 함께 보는 학부모", URLS.ipsiai],
  ["쌤기부", "교사 전용 AI 업무 지원", "생기부 자동 생성, 수행평가 채점, 문제 제작 등 교사 업무 보조", "교사 대상, 가격 구체 확인 필요", "학교 내부 기록 작성 품질을 높이는 간접 경쟁", "학생·학부모 직접 구매 제품은 아니다", "교사와 학교 내부 업무시장", URLS.teacherLogbook],
  ["숨고·크몽", "전문가 마켓플레이스", "생기부 분석, 1:1 상담, 전자책, 관리형 상품", "수만 원~수십만 원", "검색 후 즉시 구매, 다양한 가격대", "품질 편차와 신뢰 편차가 크다", "빠른 상담·자료를 원하는 학부모", `${URLS.soomgo} | ${URLS.kmong}`],
  ["스터디코드·지역 학원", "예비고1 장기 관리/오프라인 설명회", "고1 출발 학습 관리, 생기부 풀관리, 학원 등록 연계", "관리형은 고가, 설명회는 무료~등록 유도", "오프라인 신뢰와 장기 LTV", "학원 등록 중심이라 학교 선택 판단은 남을 수 있다", "고1 첫 학기 불안이 큰 가정", `${URLS.megastudyTuition} | ${URLS.coreConsulting}`],
].map(([name, type, offer, price, strength, gap, users, source]) => ({
  name,
  type,
  offer,
  price,
  strength,
  gap,
  users,
  revenue: revenueByCompetitor[name] || undisclosedRevenue,
  source: `URL: ${source}`,
  revenueSource: `URL: ${revenueSourceByCompetitor[name] || source}`,
}));

const synthSlides = [
  ["무료 정보 vs 개인화 상담", [["무료 공공 정보", "공식성과 접근성은 높지만 개인 기록 연결은 약함"], ["개인화 상담", "상황 맞춤 해석 기대는 크지만 가격·품질 편차가 있음"], ["관찰 포인트", "무료에서 상담으로 넘어가는 순간의 언어를 잡아야 함"]]],
  ["대입 중심 분석 vs 중3 전환기", [["대입 AI 분석", "생기부 분석 행동과 지불은 이미 존재"], ["중3 고입 상담", "고교 선택·예비고1 수요가 실제로 존재"], ["관찰 포인트", "같은 기록이라도 중3이 묻는 질문은 다름"]]],
  ["가격대가 세 갈래로 갈라진다", [["무료", "공공 포털·학교 상담·진로검사"], ["1만~13만 원대", "저가/중가 AI 분석 및 자료형 대체재"], ["30만 원 이상", "고입 전략 상담과 장기 관리"]]],
  ["중3이 실제로 가는 곳", [["학생", "친구·선배·담임·유튜브"], ["학부모", "맘카페·설명회·학원·검색"], ["고관여", "피오르·메가스터디·지역 컨설팅"]]],
  ["조사에서 아직 부족한 것", [["실제 검색어", "중3과 학부모가 어떤 단어로 찾는지 모름"], ["지불 후보", "무료 정보 이후 어디에 돈을 쓰는지 더 봐야 함"], ["데이터 제공 장벽", "생활기록부 제출 거부감의 실제 수준이 필요"]]],
];

function solid(color) {
  return { type: "solid", color };
}

function noLine(color = palette.paper) {
  return { style: "solid", fill: color, width: 0 };
}

function rect(slide, name, left, top, width, height, fillColor, opts = {}) {
  const shape = slide.shapes.add({
    geometry: opts.geometry || "rect",
    position: { left, top, width, height, rotation: opts.rotation || 0 },
    fill: solid(fillColor),
    line: opts.line || noLine(fillColor),
  });
  shape.name = name;
  return shape;
}

function text(slide, name, value, left, top, width, height, style = {}) {
  const bg = style.bg || palette.paper;
  const shape = rect(slide, name, left, top, width, height, bg, {
    line: style.line || noLine(bg),
  });
  shape.text.style = {
    typeface: FONT,
    fontSize: style.fontSize ?? 24,
    color: style.color || palette.ink,
    bold: style.bold || false,
    italic: style.italic || false,
    alignment: style.alignment || "left",
    verticalAlignment: style.verticalAlignment || "top",
  };
  shape.text = String(value ?? "");
  return shape;
}

function rule(slide, name, left, top, width, color = palette.line, weight = 2) {
  return rect(slide, name, left, top, width, weight, color);
}

function title(slide, idx, headline, subtitle = "") {
  text(slide, `title-${idx}`, headline, 78, 52, 1740, 84, {
    fontSize: headline.length > 36 ? 34 : 42,
    bold: true,
  });
  if (subtitle) {
    text(slide, `subtitle-${idx}`, subtitle, 80, 144, 1660, 52, {
      fontSize: subtitle.length > 84 ? 16 : 19,
      color: palette.muted,
    });
  }
  rule(slide, `title-rule-${idx}`, 80, 218, 1760);
}

function footer(slide, idx, label, source = officialSource) {
  text(slide, `footer-source-${idx}`, source, 80, 1002, 1410, 54, {
    fontSize: source.length > 170 ? 6 : source.length > 110 ? 7 : 8,
    color: "#7D877E",
  });
  text(slide, `footer-label-${idx}`, label, 1500, 1022, 250, 28, {
    fontSize: 10,
    color: "#7D877E",
    alignment: "right",
  });
  text(slide, `footer-page-${idx}`, String(idx).padStart(3, "0"), 1774, 1018, 70, 34, {
    fontSize: 14,
    color: "#7D877E",
    bold: true,
    alignment: "right",
  });
}

function baseSlide(pres, idx, headline, subtitle = "") {
  const s = pres.slides.add();
  rect(s, `bg-${idx}`, 0, 0, W, H, palette.paper);
  if (headline) title(s, idx, headline, subtitle);
  return s;
}

function metric(slide, name, number, label, left, top, width, opts = {}) {
  const bg = opts.bg || palette.paper;
  text(slide, `${name}-number`, number, left, top, width, 78, {
    fontSize: opts.numberSize || 50,
    bold: true,
    color: opts.color || palette.greenDark,
    bg,
  });
  text(slide, `${name}-label`, label, left + 2, top + 84, width, 58, {
    fontSize: opts.labelSize || 16,
    color: opts.labelColor || palette.muted,
    bg,
  });
}

function bullets(slide, name, items, left, top, width, rowH = 70, opts = {}) {
  items.forEach((item, i) => {
    const y = top + i * rowH;
    rect(slide, `${name}-dot-${i}`, left, y + 12, 11, 11, opts.dot || palette.green, { geometry: "ellipse" });
    text(slide, `${name}-text-${i}`, item, left + 28, y, width - 28, rowH - 4, {
      fontSize: opts.fontSize || 22,
      color: opts.color || palette.ink,
      bold: opts.bold || false,
    });
  });
}

function openTable(slide, name, left, top, width, rowH, columns, rows, opts = {}) {
  const headerFill = opts.headerFill || palette.greenDark;
  const colWidths = columns.map((c) => Math.round(width * c.ratio));
  rect(slide, `${name}-header-bg`, left, top, width, rowH, headerFill);
  let x = left;
  columns.forEach((col, i) => {
    text(slide, `${name}-header-${i}`, col.label, x + 12, top + 10, colWidths[i] - 24, rowH - 14, {
      fontSize: opts.headerSize || 14,
      bold: true,
      color: palette.white,
      bg: headerFill,
      verticalAlignment: "mid",
    });
    x += colWidths[i];
  });
  rows.forEach((row, r) => {
    const y = top + rowH * (r + 1);
    const fill = r % 2 === 0 ? palette.paper : palette.paper2;
    rect(slide, `${name}-row-bg-${r}`, left, y, width, rowH, fill);
    rule(slide, `${name}-row-rule-${r}`, left, y, width, palette.line, 1);
    let cx = left;
    row.forEach((cell, c) => {
      text(slide, `${name}-cell-${r}-${c}`, cell, cx + 12, y + 8, colWidths[c] - 24, rowH - 12, {
        fontSize: opts.fontSize || 15,
        bold: opts.boldFirst !== false && c === 0,
        color: c === 0 ? palette.ink : palette.muted,
        bg: fill,
      });
      cx += colWidths[c];
    });
  });
  rule(slide, `${name}-bottom`, left, top + rowH * (rows.length + 1), width, palette.line, 1);
}

function sectionTag(slide, idx, label, color = palette.greenDark) {
  text(slide, `section-tag-${idx}`, label, 82, 238, 520, 32, {
    fontSize: 14,
    bold: true,
    color,
  });
}

function addBarChart(slide, name, left, top, width, height, categories, values, color, opts = {}) {
  const chart = slide.charts.add("bar", {
    title: "",
    categories,
    series: [{ name: opts.seriesName || "값", values }],
    hasLegend: false,
    barOptions: { direction: "bar", grouping: "clustered", gapWidth: opts.gapWidth || 52 },
    dataLabels: { showValue: true, position: "outEnd", textStyle: { fontSize: opts.dataLabelSize || 11, bold: true } },
    chartFill: solid(palette.paper),
    plotAreaFill: solid(palette.paper),
  });
  chart.name = name;
  chart.frame = { left, top, width, height };
  chart.titlePlacement = "none";
  chart.xAxis = {
    textStyle: { fontSize: opts.axisSize || 12 },
    majorGridlines: { fill: palette.faint, style: "solid", width: 1 },
    line: { fill: palette.line, style: "solid", width: 1 },
  };
  chart.yAxis = { textStyle: { fontSize: opts.axisSize || 12 }, line: { fill: palette.line, style: "solid", width: 1 } };
  chart.series.getItemAt(0).fill = solid(color);
  return chart;
}

function slideCover(pres, idx) {
  const s = pres.slides.add();
  rect(s, `cover-bg-${idx}`, 0, 0, W, H, palette.paper);
  rect(s, `cover-rail-${idx}`, 1270, 0, 650, H, palette.greenDark);
  rect(s, `cover-line-${idx}`, 106, 150, 4, 670, palette.green);
  text(s, `cover-kicker-${idx}`, "중3 생활기록부 시장 리서치", 136, 124, 820, 40, {
    fontSize: 20,
    bold: true,
    color: palette.greenDark,
  });
  text(s, `cover-title-${idx}`, "홍순엽 멘토님 자료", 136, 220, 1040, 280, {
    fontSize: 64,
    bold: true,
  });
  text(s, `cover-sub-${idx}`, "시장조사 · 핵심 페인 · 페르소나 · 실제 대체재/경쟁사 매핑", 140, 560, 1010, 68, {
    fontSize: 24,
    color: palette.muted,
  });
  text(s, `cover-number-${idx}`, "100+", 1360, 232, 380, 130, {
    fontSize: 88,
    bold: true,
    color: palette.white,
    bg: palette.greenDark,
  });
  text(s, `cover-number-label-${idx}`, "slides / competitor evidence with URLs", 1368, 366, 430, 54, {
    fontSize: 21,
    bold: true,
    color: palette.greenSoft,
    bg: palette.greenDark,
  });
  text(s, `cover-metric-${idx}`, "중3 paying pool\n약 32.3만 명", 1360, 560, 430, 120, {
    fontSize: 36,
    bold: true,
    color: palette.white,
    bg: palette.greenDark,
  });
  text(s, `cover-date-${idx}`, "2026-05-05", 140, 872, 300, 34, {
    fontSize: 18,
    bold: true,
    color: palette.greenDark,
  });
}

function slideThesis(pres, idx) {
  const s = baseSlide(pres, idx, "한 문장 결론", "중3 시장은 합격예측보다 고교 선택과 고1 전환 불안을 중심으로 움직인다.");
  sectionTag(s, idx, "MARKET THESIS");
  text(s, `thesis-${idx}`, "중3 생활기록부 주변의 수요는\n'합격 점수'보다 '내 상황에서 어디를 보고 누구에게 무엇을 물어볼지'에 가깝다.", 134, 330, 1460, 170, {
    fontSize: 40,
    bold: true,
    color: palette.greenDark,
  });
  metric(s, `thesis-pool-${idx}`, "32.3만 명", "2025년 중3 사교육 참여 paying pool proxy", 144, 640, 420, { color: palette.greenDark });
  metric(s, `thesis-wallet-${idx}`, "107억 원", "중3 진로·진학 학습상담 지출 하한", 620, 640, 360, { color: palette.blue });
  metric(s, `thesis-sam-${idx}`, "80~150억", "중3 직접 SAM 권장 표현", 1040, 640, 350, { color: palette.amber });
  metric(s, `thesis-tam-${idx}`, "822억+", "중3+고등 진로·진학 상담 인접 지갑", 1450, 640, 360, { color: palette.purple });
  footer(s, idx, "thesis");
}

function slideScope(pres, idx) {
  const s = baseSlide(pres, idx, "이번 버전의 범위", "아직 정해지지 않은 것은 모두 제외하고, 관찰 가능한 시장 사실만 남긴다.");
  openTable(s, `scope-${idx}`, 116, 306, 1680, 98, [
    { label: "포함", ratio: 0.50 },
    { label: "제외", ratio: 0.50 },
  ], [
    ["학생 수, 사교육 지갑, 상담 지출", "화면안, 사용 흐름"],
    ["페인 포인트와 고객 언어", "자체 가격표, 패키지명, 판매 문구"],
    ["페르소나별 현재 대체재", "가설 설명 후 반응, 샘플 결과물"],
    ["경쟁사 공개 상품과 가격대", "향후 계획, 초기 구현 범위"],
  ], { rowH: 98, fontSize: 20, headerFill: palette.greenDark });
  footer(s, idx, "scope");
}

function slideEvidence(pres, idx) {
  const s = baseSlide(pres, idx, "근거 체계", "공식 통계는 시장 모수, 공개 페이지는 대체재 행동과 가격대를 설명한다.");
  openTable(s, `evidence-${idx}`, 104, 292, 1720, 90, [
    { label: "근거", ratio: 0.28 },
    { label: "사용한 값/사실", ratio: 0.43 },
    { label: "역할", ratio: 0.29 },
  ], [
    ["KEDI 2025 교육기본통계", "중학생 1,370,356명", "중3 cohort proxy"],
    ["2025 초중고사교육비조사", "중3 참여율 70.7%, 월평균 45.6/64.5만 원", "지불 지갑 배경"],
    ["초중고사교육비조사 통계표", "중3 진로·진학 학습상담 107억 원", "공식 상담 지갑 하한"],
    ["경쟁사 공개 페이지", "가격, 대상 학년, 상담/분석 범위", "대체재 맵"],
  ], { rowH: 90, fontSize: 17, headerFill: palette.greenDark });
  footer(s, idx, "evidence");
}

function slideMarketCohort(pres, idx) {
  const s = baseSlide(pres, idx, "시장 모수", "중3은 독립 학년 통계가 제한적이므로 중학생 수를 3개 학년으로 단순 배분했다.");
  addBarChart(s, `cohort-chart-${idx}`, 130, 316, 1020, 510, ["중학생 전체", "중3 proxy", "paying pool"], [1370356, 456785, 322938], palette.green, { dataLabelSize: 13 });
  metric(s, `cohort-part-${idx}`, "70.7%", "2025년 중3 사교육 참여율", 1260, 350, 420, { color: palette.blue });
  metric(s, `cohort-pool-${idx}`, "322,938명", "456,785명 x 70.7%", 1260, 555, 440, { color: palette.greenDark });
  footer(s, idx, "market cohort");
}

function slideWallet(pres, idx) {
  const s = baseSlide(pres, idx, "사교육 지갑", "중3 가정은 이미 월 단위로 큰 교육비를 쓰고 있다.");
  metric(s, `wallet-total-${idx}`, "24,594억 원", "2025년 중3 사교육 총액", 128, 320, 510, { color: palette.greenDark, numberSize: 54 });
  metric(s, `wallet-all-${idx}`, "45.6만 원", "전체학생 월평균 사교육비", 724, 320, 430, { color: palette.blue, numberSize: 54 });
  metric(s, `wallet-part-${idx}`, "64.5만 원", "참여학생 월평균 사교육비", 1230, 320, 450, { color: palette.amber, numberSize: 54 });
  text(s, `wallet-note-${idx}`, "단, 전체 사교육 총액은 직접 시장이 아니라 배경 지갑이다. 실제 해석은 상담 지출, 경쟁사 가격대, 대체재 이동으로 좁혀야 한다.", 150, 700, 1560, 84, {
    fontSize: 28,
    bold: true,
    color: palette.greenDark,
  });
  footer(s, idx, "wallet");
}

function slideAdjacentSizing(pres, idx) {
  const s = baseSlide(pres, idx, "대체재 가격대로 본 상단 민감도", "15~25% 결제 가정은 시장의 가능 상단을 보는 보조 산식으로만 쓴다.");
  openTable(s, `adjacent-${idx}`, 110, 300, 1700, 86, [
    { label: "가격 기준", ratio: 0.26 },
    { label: "산식", ratio: 0.46 },
    { label: "범위", ratio: 0.28 },
  ], [
    ["49,000원 AI 분석", "paying pool 322,938명 x 15~25% x 49,000원", "23.7억~39.6억 원"],
    ["79,000원 AI 분석", "paying pool 322,938명 x 15~25% x 79,000원", "38.3억~63.8억 원"],
    ["129,000원 AI 분석", "paying pool 322,938명 x 15~25% x 129,000원", "62.5억~104.1억 원"],
    ["300,000원 상담", "paying pool 322,938명 x 15~25% x 300,000원", "145.3억~242.2억 원"],
    ["600,000원 상담", "paying pool 322,938명 x 15~25% x 600,000원", "290.6억~484.4억 원"],
  ], { rowH: 86, fontSize: 16, headerFill: palette.amber });
  text(s, `adjacent-note-${idx}`, "이 표는 상단 민감도다. 실제 시장규모 표현은 다음 장의 5~15% AI 리포트, 1~3% 유료 상담 결제율로 낮춰 잡는 편이 더 방어적이다.", 130, 880, 1600, 60, {
    fontSize: 22,
    bold: true,
    color: palette.greenDark,
  });
  footer(s, idx, "adjacent sizing", marketSizingSource);
}

function slideRealisticSizing(pres, idx) {
  const s = baseSlide(pres, idx, "경쟁사 가격으로 다시 본 실제 시장", "공개 가격 앵커를 결제 유형별로 나누면 중3 직접 시장은 100억 원 안팎이 가장 방어적이다.");
  openTable(s, `real-size-${idx}`, 110, 292, 1700, 78, [
    { label: "시나리오", ratio: 0.30 },
    { label: "산식", ratio: 0.48 },
    { label: "연간 시장", ratio: 0.22 },
  ], [
    ["AI 리포트 보수", "paying pool 322,938명 x 5% x 49,000원", "약 7.9억 원"],
    ["AI 리포트 기준", "paying pool 322,938명 x 10% x 79,000원", "약 25.5억 원"],
    ["AI 리포트 상방", "paying pool 322,938명 x 15% x 129,000원", "약 62.5억 원"],
    ["유료 상담 보수", "paying pool 322,938명 x 1% x 300,000원", "약 9.7억 원"],
    ["유료 상담 기준", "paying pool 322,938명 x 2% x 450,000원", "약 29.1억 원"],
    ["유료 상담 상방", "paying pool 322,938명 x 3% x 600,000원", "약 58.1억 원"],
    ["혼합 기준", "AI 10% x 79,000원 + 상담 2% x 450,000원", "약 54.6억 원"],
    ["혼합 상방", "AI 15% x 129,000원 + 상담 3% x 600,000원", "약 120.6억 원"],
  ], { rowH: 78, fontSize: 14, headerFill: palette.greenDark });
  footer(s, idx, "realistic sizing", marketSizingSource);
}

function slideMarketRangeRecommendation(pres, idx) {
  const s = baseSlide(pres, idx, "권장 시장 규모 표현", "사교육 총액이 아니라 진로·진학 상담 지갑과 경쟁사 가격 앵커로 말한다.");
  openTable(s, `range-rec-${idx}`, 116, 305, 1680, 112, [
    { label: "범위", ratio: 0.28 },
    { label: "금액", ratio: 0.20 },
    { label: "발표에서의 표현", ratio: 0.52 },
  ], [
    ["초기 유료 디지털 리포트 SOM", "8억~30억 원", "중3 paying pool의 5~10%가 49,000~79,000원 AI/자료형 리포트를 구매"],
    ["중3 직접 SAM", "80억~150억 원", "공식 중3 진로·진학 학습상담 107억 원을 중심으로 AI 리포트와 고입 상담을 합친 현실적 직접 시장"],
    ["중3+고1 전환 확장 SAM", "150억~300억 원", "중3 상담, 예비고1 학습/과목선택, 학생부 전략 일부까지 붙인 확장 시장"],
    ["고등학생 포함 인접 TAM", "822억 원+", "중3 107억 원 + 고등학생 715억 원의 공식 진로·진학 학습상담 지출"],
  ], { rowH: 112, fontSize: 16, headerFill: palette.amber });
  footer(s, idx, "market range", marketSizingSource);
}

function slideCounselWallet(pres, idx) {
  const s = baseSlide(pres, idx, "상담 지출 하한", "공식 통계의 진로·진학 학습상담 지출은 가장 보수적인 하한으로 볼 수 있다.");
  metric(s, `counsel-${idx}`, "107억 원", "2025년 중3 진로·진학 학습상담 지출", 138, 338, 580, { color: palette.greenDark, numberSize: 70 });
  metric(s, `counsel-adj-${idx}`, "822억 원+", "중3 107억 + 고등학생 715억 인접 지갑", 138, 560, 580, { color: palette.purple, numberSize: 58 });
  text(s, `counsel-copy-${idx}`, "107억 원은 중3 직접 시장의 관찰 하한이다. 822억 원은 고등학생까지 포함한 인접 지갑이므로, 중3 제품의 직접 시장으로 그대로 쓰면 과대추정이다.", 850, 328, 840, 250, {
    fontSize: 33,
    bold: true,
    color: palette.ink,
  });
  bullets(s, `counsel-bullets-${idx}`, [
    "무료 공공상담은 강력한 대체재다.",
    "고가 상담은 고관여 고객의 상방을 보여준다.",
    "저가 AI 분석은 디지털 지불 행동의 하방을 보여준다.",
  ], 250, 750, 1360, 62, { fontSize: 23 });
  footer(s, idx, "counsel wallet");
}

function slidePriceAnchors(pres, idx) {
  const s = baseSlide(pres, idx, "관찰되는 가격 앵커", "시장에는 무료, 저가 AI 분석, 중가 AI 분석, 고가 상담이 동시에 존재한다.");
  openTable(s, `anchors-${idx}`, 118, 280, 1680, 82, [
    { label: "가격대", ratio: 0.22 },
    { label: "대표 대체재", ratio: 0.36 },
    { label: "고객이 기대하는 것", ratio: 0.42 },
  ], [
    ["무료", "고입정보포털, 학교 상담, 커리어넷", "공식 정보와 기본 상담"],
    ["9,900원~", "바이브온 1회권, 생기부마스터 월 구독", "가벼운 AI 분석/자료 구조화"],
    ["49,000~129,000원", "SKYROAD AI+전문가 검수 리포트", "생기부 PDF 기반 분석 자료"],
    ["300,000원", "메가스터디 고입전략 1시간", "고관여 상담의 공개 가격 앵커"],
    ["450,000원", "지역 메가스터디 고입 입시전략 공개 교습비", "오프라인 고입 전략 상담"],
    ["600,000원+", "학생부/자소서/학종·장기관리", "고1 이후 장기관리 상방"],
  ], { rowH: 82, fontSize: 16, headerFill: palette.blue });
  footer(s, idx, "price anchors", marketSizingSource);
}

function slideWhyNow(pres, idx) {
  const s = baseSlide(pres, idx, "왜 지금 중3인가", "정책 변화와 가정의 불안이 고교 선택 전후에 모인다.");
  openTable(s, `why-${idx}`, 118, 302, 1680, 92, [
    { label: "변화", ratio: 0.28 },
    { label: "고객 질문", ratio: 0.42 },
    { label: "시장 의미", ratio: 0.30 },
  ], [
    ["고교학점제 전면 시행", "고등학교 가서 어떤 과목을 골라야 하나", "진로·과목 질문 증가"],
    ["2028 대입 개편 인식", "고1 첫 기록을 망치면 늦는가", "예비고1 불안 증가"],
    ["지역별 고입 요강", "우리 지역은 기준이 다른가", "공식 정보 탐색 증가"],
    ["공공 상담 확대", "상담은 있는데 뭘 물어봐야 하나", "상담 전 준비 공백"],
    ["AI 분석 확산", "기록 분석에 돈을 내는 사례가 보인다", "디지털 지불 학습"],
  ], { rowH: 92, fontSize: 17, headerFill: palette.greenDark });
  footer(s, idx, "why now");
}

function slideSegmentBoundary(pres, idx) {
  const s = baseSlide(pres, idx, "세그먼트 경계", "중3 생활기록부 시장은 특목고 전형만도, 대입 분석만도 아니다.");
  text(s, `segment-main-${idx}`, "중3 생활기록부 기반\n고교 선택·고1 전환 의사결정 시장", 130, 318, 900, 150, {
    fontSize: 42,
    bold: true,
    color: palette.greenDark,
  });
  openTable(s, `segment-table-${idx}`, 1120, 300, 660, 82, [
    { label: "포함", ratio: 0.50 },
    { label: "제외", ratio: 0.50 },
  ], [
    ["고교 유형 이해", "대입 합격 판정"],
    ["지역 요강 확인", "자소서 대필"],
    ["고1 전환 불안", "특정 학교 보장"],
    ["상담 전 질문 준비", "장기 올케어 가정"],
  ], { rowH: 82, fontSize: 18, headerFill: palette.greenDark });
  footer(s, idx, "segment boundary");
}

function slideBuyerUser(pres, idx) {
  const s = baseSlide(pres, idx, "결제자와 체감자가 다르다", "학생은 불안을 말로 표현하지 못하고, 학부모는 정보 과부하로 돈을 쓴다.");
  openTable(s, `buyer-${idx}`, 116, 304, 1680, 106, [
    { label: "주체", ratio: 0.18 },
    { label: "원하는 것", ratio: 0.34 },
    { label: "거부감", ratio: 0.24 },
    { label: "현재 행동", ratio: 0.24 },
  ], [
    ["학생", "쉬운 말, 당장 할 일, 부담 없는 질문", "긴 자료, 단정, 개인정보", "친구·담임·유튜브"],
    ["학부모", "신뢰, 근거, 지역/학교 맥락", "품질 편차, 과장 광고", "검색·맘카페·설명회"],
    ["상담자", "정리된 질문과 배경", "검증 안 된 주장", "학교/학원 상담"],
  ], { rowH: 106, fontSize: 18, headerFill: palette.blue });
  footer(s, idx, "buyer user");
}

function slideJourney(pres, idx) {
  const s = baseSlide(pres, idx, "문제 발생 흐름", "생활기록부를 보는 순간보다, 고교 선택·상담·예비고1 준비가 결정을 만든다.");
  const steps = [
    ["인지", "고입/고교학점제/첫 내신 이야기를 듣는다"],
    ["검색", "포털, 블로그, 유튜브, 맘카페를 본다"],
    ["비교", "학교 상담, 학원, AI 분석, 고입 상담을 비교한다"],
    ["불안", "우리 아이 상황과 맞는지 모르겠다는 말이 나온다"],
    ["지출", "상담, 학원 등록, 자료 구매 중 하나로 이동한다"],
  ];
  steps.forEach((step, i) => {
    const x = 120 + i * 344;
    rect(s, `journey-${idx}-${i}`, x, 340, 270, 250, i % 2 ? palette.paper2 : palette.greenSoft);
    text(s, `journey-title-${idx}-${i}`, step[0], x + 24, 370, 210, 40, {
      fontSize: 24,
      bold: true,
      bg: i % 2 ? palette.paper2 : palette.greenSoft,
      color: palette.greenDark,
    });
    text(s, `journey-body-${idx}-${i}`, step[1], x + 24, 442, 220, 100, {
      fontSize: 21,
      bg: i % 2 ? palette.paper2 : palette.greenSoft,
      color: palette.muted,
    });
  });
  text(s, `journey-note-${idx}`, "핵심 관찰 지점은 검색 후 바로 결제하는지, 학교 상담으로 가는지, 학원 등록으로 가는지다.", 250, 760, 1420, 64, {
    fontSize: 29,
    bold: true,
    color: palette.greenDark,
  });
  footer(s, idx, "journey");
}

function slideTimeline(pres, idx) {
  const s = baseSlide(pres, idx, "시기별 불안", "중3의 니즈는 1년 내내 같지 않다.");
  openTable(s, `timeline-${idx}`, 118, 300, 1680, 92, [
    { label: "시기", ratio: 0.18 },
    { label: "불안", ratio: 0.42 },
    { label: "주로 가는 곳", ratio: 0.40 },
  ], [
    ["3~5월", "고교 유형과 고교학점제 이해", "고입정보포털, 학교 상담"],
    ["6~8월", "특목/자사 가능성, 설명회", "피오르, 메가스터디, 지역 학원"],
    ["9~11월", "원서·상담·최종 선택", "담임 상담, 고입 컨설팅"],
    ["12~2월", "예비고1 첫 시험과 적응", "예비고1 학원, 과외, CoreContact"],
  ], { rowH: 92, fontSize: 18, headerFill: palette.greenDark });
  footer(s, idx, "timeline");
}

function slideDecisionMap(pres, idx) {
  const s = baseSlide(pres, idx, "의사결정 지도", "중3 가정은 학교 선택, 상담 선택, 학원 선택을 동시에 고민한다.");
  openTable(s, `decision-${idx}`, 116, 304, 1680, 98, [
    { label: "결정", ratio: 0.22 },
    { label: "질문", ratio: 0.44 },
    { label: "대체재", ratio: 0.34 },
  ], [
    ["학교", "일반고/특목/자사/특성화 중 어디를 봐야 하나", "고입정보포털, 학교 상담"],
    ["상담", "돈을 내고 전문가에게 봐야 하나", "피오르, 메가스터디, 숨고/크몽"],
    ["학습", "고1 전에 어떤 과목을 준비해야 하나", "학원, 과외, 스터디코드"],
    ["진로", "검사 결과와 학교생활을 어떻게 연결하나", "커리어넷, 함께학교"],
  ], { rowH: 98, fontSize: 18, headerFill: palette.blue });
  footer(s, idx, "decision map");
}

function slidePublicLandscape(pres, idx) {
  const s = baseSlide(pres, idx, "공공 대체재는 강하다", "무료 공식 정보와 상담이 이미 있으므로, 시장성 판단은 공공 대체재 이후의 공백을 봐야 한다.");
  openTable(s, `public-${idx}`, 116, 286, 1680, 88, [
    { label: "대체재", ratio: 0.24 },
    { label: "강점", ratio: 0.36 },
    { label: "남는 공백", ratio: 0.40 },
  ], [
    ["고입정보포털", "학교정보, 지역 요강, 전형자료", "개인 기록과 직접 연결되지 않음"],
    ["학교알리미", "학교별 공시정보와 비교 데이터", "데이터 해석과 개인화 선택 조언은 약함"],
    ["커리어넷", "진로검사와 상담", "고교 선택·생활기록부 맥락은 약함"],
    ["함께학교", "공공 상담과 e-플래너", "상담 전 질문 준비는 사용자 몫"],
    ["학교 상담", "신뢰와 지역 맥락", "시간이 짧고 준비 수준 차이가 큼"],
  ], { rowH: 88, fontSize: 17, headerFill: palette.greenDark });
  footer(s, idx, "public landscape", competitorSource);
}

function slideCompetitiveMap(pres, idx) {
  const s = baseSlide(pres, idx, "경쟁·대체재 지도", "실제 경쟁은 한 회사가 아니라 여섯 묶음의 행동이다.");
  const groups = [
    ["무료 공공정보", "고입정보포털\n커리어넷\n학교알리미", palette.greenSoft, palette.green],
    ["공공 상담", "함께학교\n학교 상담\n진로교사", palette.blueSoft, palette.blue],
    ["고입 상담", "피오르\n메가스터디\n지역 컨설팅", palette.amberSoft, palette.amber],
    ["AI 생기부 분석", "SKYROAD\n유니고\n바이브온", palette.purpleSoft, palette.purple],
    ["세특·자료화 도구", "생기부마스터\n메가스터디 AI\nipsiai", palette.redSoft, palette.red],
    ["학원/마켓플레이스", "CoreContact\n숨고·크몽\n예비고1 학원", palette.paper2, palette.greenDark],
  ];
  groups.forEach((g, i) => {
    const x = 110 + (i % 3) * 590;
    const y = 292 + Math.floor(i / 3) * 250;
    rect(s, `compmap-${idx}-${i}`, x, y, 520, 190, g[2]);
    text(s, `compmap-title-${idx}-${i}`, g[0], x + 26, y + 24, 320, 40, {
      fontSize: 21,
      bold: true,
      color: g[3],
      bg: g[2],
    });
    text(s, `compmap-body-${idx}-${i}`, g[1], x + 26, y + 78, 450, 96, {
      fontSize: 23,
      bold: true,
      color: palette.ink,
      bg: g[2],
    });
  });
  footer(s, idx, "competitive map", competitorSource);
}

function slidePainOverview(pres, idx) {
  const s = baseSlide(pres, idx, "핵심 페인 포인트 지도", "페르소나별 구매·탐색 행동과 직접 연결되는 페인만 남겼다.");
  openTable(s, `pain-overview-${idx}`, 116, 292, 1680, 92, [
    { label: "연결 페르소나", ratio: 0.25 },
    { label: "남길 페인", ratio: 0.43 },
    { label: "현재 대체재", ratio: 0.32 },
  ], painPoints.map((p) => [p.persona, p.title, p.current]), { rowH: 82, fontSize: 17, headerFill: palette.greenDark });
  footer(s, idx, "pain overview");
}

function slidePainLanguage(pres, idx, p, n) {
  const s = baseSlide(pres, idx, `페인 ${String(n).padStart(2, "0")}: ${p.title}`, `${p.persona}와 직접 연결되는 학생·학부모 언어`);
  sectionTag(s, idx, "PAIN LANGUAGE");
  text(s, `pain-student-label-${idx}`, "학생 표현", 128, 320, 240, 34, { fontSize: 18, bold: true, color: palette.blue });
  text(s, `pain-student-${idx}`, `“${p.student}”`, 128, 370, 700, 86, { fontSize: 32, bold: true });
  text(s, `pain-parent-label-${idx}`, "학부모 표현", 128, 520, 240, 34, { fontSize: 18, bold: true, color: palette.amber });
  text(s, `pain-parent-${idx}`, `“${p.parent}”`, 128, 570, 700, 92, { fontSize: 31, bold: true });
  openTable(s, `pain-lang-table-${idx}`, 940, 320, 820, 98, [
    { label: "현재 대체재", ratio: 0.32 },
    { label: "남는 공백", ratio: 0.68 },
  ], [[p.current, p.gap]], { rowH: 98, fontSize: 18, headerFill: palette.greenDark });
  footer(s, idx, `pain ${n}`, competitorSource);
}

function slidePainEvidence(pres, idx, p, n) {
  const s = baseSlide(pres, idx, `페인 ${String(n).padStart(2, "0")}: 확인할 것`, `${p.persona}에서 검증할 실제 검색·상담·지출 흔적`);
  sectionTag(s, idx, "OBSERVATION CHECK");
  text(s, `pain-gap-${idx}`, p.gap, 130, 330, 760, 118, {
    fontSize: 36,
    bold: true,
    color: palette.greenDark,
  });
  openTable(s, `pain-evidence-${idx}`, 980, 306, 780, 112, [
    { label: "관찰 질문", ratio: 1.0 },
  ], [
    [p.observe],
    [`지금 실제로 쓰는 곳: ${p.current}`],
    ["돈을 냈는지, 무료로만 봤는지, 상담으로 넘어갔는지 확인"],
  ], { rowH: 112, fontSize: 21, headerFill: palette.blue });
  footer(s, idx, `pain evidence ${n}`, competitorSource);
}

function slidePersonaProfile(pres, idx, persona) {
  const s = baseSlide(pres, idx, `${persona.id}. ${persona.name}`, "프로필과 핵심 상황");
  sectionTag(s, idx, "PERSONA");
  text(s, `persona-profile-${idx}`, persona.profile, 128, 330, 860, 130, {
    fontSize: 34,
    bold: true,
    color: palette.greenDark,
  });
  openTable(s, `persona-pain-${idx}`, 1050, 310, 700, 76, [
    { label: "핵심 페인", ratio: 1.0 },
  ], persona.pains.map((x) => [x]), { rowH: 76, fontSize: 20, headerFill: palette.blue });
  text(s, `persona-trigger-${idx}`, persona.trigger, 132, 620, 940, 86, {
    fontSize: 28,
    bold: true,
    color: palette.ink,
  });
  footer(s, idx, `${persona.id} profile`);
}

function slidePersonaAlternatives(pres, idx, persona) {
  const s = baseSlide(pres, idx, `${persona.id}. 지금 어디로 가는가`, "페인 포인트를 가진 중3이 실제로 만나는 대체재");
  sectionTag(s, idx, "ALTERNATIVES");
  openTable(s, `persona-alt-${idx}`, 124, 310, 760, 86, [
    { label: "현재 대체재", ratio: 1.0 },
  ], persona.alternatives.map((x) => [x]), { rowH: 86, fontSize: 22, headerFill: palette.amber });
  text(s, `persona-trigger-copy-${idx}`, "전환 트리거", 1010, 326, 260, 34, {
    fontSize: 20,
    bold: true,
    color: palette.amber,
  });
  text(s, `persona-trigger-body-${idx}`, persona.trigger, 1010, 390, 700, 150, {
    fontSize: 34,
    bold: true,
    color: palette.greenDark,
  });
  footer(s, idx, `${persona.id} alternatives`, competitorSource);
}

function slidePersonaQuestions(pres, idx, persona) {
  const s = baseSlide(pres, idx, `${persona.id}. 조사 질문`, "가설 설명 없이 문제·대체재·지출 흔적만 묻는다.");
  sectionTag(s, idx, "RESEARCH QUESTIONS");
  openTable(s, `persona-q-${idx}`, 120, 306, 1680, 104, [
    { label: "질문", ratio: 0.66 },
    { label: "확인하려는 것", ratio: 0.34 },
  ], persona.questions.map((q, i) => [q, i === 0 ? "문제 인식" : i === 1 ? "현재 행동" : "지불/상담 단서"]), {
    rowH: 104,
    fontSize: 22,
    headerFill: palette.greenDark,
  });
  footer(s, idx, `${persona.id} questions`);
}

function slidePersonaRisk(pres, idx, persona) {
  const s = baseSlide(pres, idx, `${persona.id}. 해석 리스크`, "이 페르소나를 시장으로 볼 때 조심해야 할 오해");
  sectionTag(s, idx, "INTERPRETATION RISK");
  const rows = [
    ["문제 체감", "학생이 아니라 학부모만 문제로 느낄 수 있다"],
    ["현재 대체재", "무료 정보 이용이 곧 지불의향은 아니다"],
    ["시기성", "원서/방학/상담 시즌에만 강해질 수 있다"],
  ];
  openTable(s, `persona-risk-${idx}`, 170, 320, 1580, 116, [
    { label: "리스크", ratio: 0.24 },
    { label: "조사에서 분리할 것", ratio: 0.76 },
  ], rows, { rowH: 116, fontSize: 22, headerFill: palette.red });
  footer(s, idx, `${persona.id} risk`);
}

function slideCompetitorOffer(pres, idx, comp) {
  const s = baseSlide(pres, idx, `${comp.name}: 무엇을 제공하나`, `${comp.type} 대체재`);
  sectionTag(s, idx, "COMPETITOR");
  openTable(s, `comp-offer-${idx}`, 118, 288, 1680, 82, [
    { label: "항목", ratio: 0.20 },
    { label: "내용", ratio: 0.80 },
  ], [
    ["제공 가치", comp.offer],
    ["가격/조건", comp.price],
    ["매출/규모", comp.revenue],
    ["강점", comp.strength],
    ["이용 고객", comp.users],
  ], { rowH: 82, fontSize: 16, headerFill: palette.blue });
  footer(s, idx, `${comp.name} offer`, `${comp.source || competitorSource} | ${comp.revenueSource || ""}`);
}

function slideCompetitorGap(pres, idx, comp) {
  const s = baseSlide(pres, idx, `${comp.name}: 남는 공백`, "공개 정보 기준으로 보이는 강점, 빈틈, 매출/규모 신호를 분리한다.");
  sectionTag(s, idx, "COMPETITOR GAP");
  text(s, `comp-gap-${idx}`, comp.gap, 132, 330, 770, 160, {
    fontSize: 34,
    bold: true,
    color: palette.greenDark,
  });
  openTable(s, `comp-revenue-${idx}`, 1030, 320, 700, 150, [
    { label: "매출/규모 신호", ratio: 1.0 },
  ], [
    [comp.revenue],
  ], { rowH: 150, fontSize: 23, headerFill: palette.amber });
  text(s, `comp-revenue-note-${idx}`, "공개 매출이 없으면 비공개로 표기했다. 기업 전체 매출은 특정 상품 매출과 구분해서 해석한다.", 1050, 570, 650, 70, {
    fontSize: 18,
    color: palette.muted,
  });
  footer(s, idx, `${comp.name} gap`, `${comp.source || competitorSource} | ${comp.revenueSource || ""}`);
}

function slideSynthesis(pres, idx, item, n) {
  const s = baseSlide(pres, idx, `종합 ${String(n).padStart(2, "0")}: ${item[0]}`, "수요·대체재·가격대만으로 볼 때의 관찰");
  sectionTag(s, idx, "SYNTHESIS");
  openTable(s, `synth-${idx}`, 116, 310, 1680, 120, [
    { label: "축", ratio: 0.30 },
    { label: "관찰", ratio: 0.70 },
  ], item[1], { rowH: 120, fontSize: 22, headerFill: palette.greenDark });
  footer(s, idx, `synthesis ${n}`, competitorSource);
}

function slideAppendixCalc(pres, idx) {
  const s = baseSlide(pres, idx, "Appendix: 계산 상세", "최신 2025년 참여율을 적용한 보수적 산식");
  openTable(s, `app-calc-${idx}`, 110, 280, 1700, 72, [
    { label: "항목", ratio: 0.28 },
    { label: "값", ratio: 0.22 },
    { label: "계산/출처", ratio: 0.50 },
  ], [
    ["중학생 수", "1,370,356명", "KEDI 2025 교육기본통계"],
    ["중3 proxy", "456,785명", "1,370,356 / 3"],
    ["사교육 참여율", "70.7%", "KOSTAT 2025 중학교 3학년 참여율"],
    ["paying pool", "322,938명", "456,785 x 70.7%"],
    ["기존 active range", "48,441~80,735명", "paying pool x 15~25%, 상단 민감도"],
    ["현실 AI 리포트 SOM", "7.9억~62.5억 원", "5~15% x 49,000~129,000원"],
    ["현실 유료 상담 SOM", "9.7억~58.1억 원", "1~3% x 300,000~600,000원"],
    ["인접 TAM", "822억 원+", "중3 107억 + 고등학생 715억 공식 진로·진학 학습상담 지출"],
  ], { rowH: 72, fontSize: 14, headerFill: palette.greenDark });
  footer(s, idx, "appendix calculation");
}

function sourceRowsOfficial() {
  return [
    ["KEDI 2025 교육기본통계", "중학생 수 1,370,356명", URLS.kedi],
    ["국가데이터처 2025 사교육비", "중3 참여율·월평균·진로진학 학습상담 지출", URLS.kostat],
    ["사교육비조사 PDF", "중3·고등학생 진로진학 학습상담 상세표", URLS.kostatPdf],
    ["국가지표체계", "2025 학교급별 사교육 총액·참여율", URLS.index],
    ["메가스터디교육 재무 참고", "대형 교육사업자 규모 신호", URLS.alphaSquare],
  ];
}

function sourceRowsCompetitorA() {
  return [
    ["고입정보포털", "고교 유형·학교정보·시도별 입시정보", URLS.hischool],
    ["함께학교", "공공 진로·학업 설계 플랫폼", URLS.together],
    ["정책브리핑 함께학교", "중3·고등학생 대상 서비스 개통", URLS.togetherPolicy],
    ["인천교육청 안내", "1~2주 답변 운영 방식", URLS.togetherNotice],
    ["커리어넷", "중·고등학생 진로검사와 진로상담", URLS.career],
    ["학교알리미", "학교별 공시정보", URLS.schoolinfo],
    ["피오르 고입 컨설팅", "중3 고입 상담·자료 제출·대면상담", URLS.fjord],
    ["CoreContact", "AI 분석·관리형 입시 컨설팅", URLS.core],
  ];
}

function sourceRowsCompetitorB() {
  return [
    ["CoreContact 컨설팅", "예비고1 스타터·정기 관리형", URLS.coreConsulting],
    ["메가스터디 고입전략", "중1~중3 1시간 300,000원 상담", URLS.megastudyHigh],
    ["메가스터디 지역 교습비", "고입 면접 30만 원, 고입전략 45만 원", URLS.megastudyTuition],
    ["SKYROAD 가격", "49,000/79,000/129,000원, 누적 분석 1,800+", URLS.skyroad],
    ["유니고", "생기부 업로드 기반 수시 전략", URLS.unigo],
    ["바이브온 기사", "1회권 9,900원, 연간 159,000원", URLS.vibeon],
    ["생기부마스터", "무료/월 9,900원 생기부·세특 AI 도구", URLS.seteuk],
    ["메가스터디 AI 생기부", "대형 브랜드 AI 생기부 분석 리포트", URLS.megastudyAi],
  ];
}

function sourceRowsCompetitorC() {
  return [
    ["김휘창입시컨설팅/ipsiai", "AI 12지표·월 3~5만 원 안내", URLS.ipsiai],
    ["쌤기부", "교사 전용 생기부·수행평가 AI", URLS.teacherLogbook],
    ["숨고", "전문가 마켓플레이스", URLS.soomgo],
    ["크몽", "전문가·전자책 마켓플레이스", URLS.kmong],
    ["SKYROAD 소개", "AI 분석+전문가 검수 프로세스", URLS.skyroadAbout],
    ["유니고 AI 소개", "생기부·교과·목표대학 분석", URLS.unigoIntro],
    ["메가스터디 대입센터", "고입/대입/학생부종합 프로그램", URLS.megastudyIndex],
  ];
}

function sourceRowsRevenue() {
  return [
    ["메가스터디교육", "2025 연결 매출 8,849억 원", URLS.megastudyRevenue],
    ["피오르에듀", "사업자 정보와 최근 5년 컨설팅 2,400+", URLS.fjordAbout],
    ["CoreContact", "사업자/통신판매업 공개 정보", URLS.coreSupport],
    ["SKYROAD", "누적 분석 1,800+와 가격 정보", URLS.skyroad],
    ["유니고", "수시 진단 7일 59,000원 가격", URLS.unigo],
    ["바이브온", "기업정보 기준 매출 17.1억 원", URLS.vibeonAlbamon],
    ["숨고", "2024 매출 624억 원 분석 기사", URLS.soomgoRevenue],
    ["크몽 엔터프라이즈", "2024 상반기 계약 100억대", URLS.kmongEnterprise],
  ];
}

function slideSourceAppendix(pres, idx, titleText, rows, label) {
  const s = baseSlide(pres, idx, titleText, "출처는 도메인명이 아니라 실제 확인 URL 기준으로 표기했다.");
  openTable(s, `app-src-${idx}`, 86, 270, 1760, 64, [
    { label: "출처", ratio: 0.24 },
    { label: "확인 내용", ratio: 0.31 },
    { label: "URL", ratio: 0.45 },
  ], rows, { rowH: 64, fontSize: 9, headerSize: 12, headerFill: palette.amber });
  footer(s, idx, label, "URL: appendix full source list");
}

function slideAppendixSources(pres, idx) {
  slideSourceAppendix(pres, idx, "Appendix: 공식 통계 URL", sourceRowsOfficial(), "appendix official URLs");
}

function slideAppendixCompetitorUrlsA(pres, idx) {
  slideSourceAppendix(pres, idx, "Appendix: 공공·상담 대체재 URL", sourceRowsCompetitorA(), "appendix competitor URLs A");
}

function slideAppendixCompetitorUrlsB(pres, idx) {
  slideSourceAppendix(pres, idx, "Appendix: 가격 앵커·AI 분석 URL", sourceRowsCompetitorB(), "appendix competitor URLs B");
}

function slideAppendixCompetitorUrlsC(pres, idx) {
  slideSourceAppendix(pres, idx, "Appendix: 추가 AI·마켓플레이스 URL", sourceRowsCompetitorC(), "appendix competitor URLs C");
}

function slideAppendixRevenueUrls(pres, idx) {
  slideSourceAppendix(pres, idx, "Appendix: 기업별 매출·규모 URL", sourceRowsRevenue(), "appendix revenue URLs");
}

function slideClose(pres, idx) {
  const s = pres.slides.add();
  rect(s, `close-bg-${idx}`, 0, 0, W, H, palette.greenDark);
  text(s, `close-kicker-${idx}`, "Conclusion", 118, 116, 540, 40, {
    fontSize: 22,
    bold: true,
    color: palette.greenSoft,
    bg: palette.greenDark,
  });
  text(s, `close-title-${idx}`, "중3 시장은\n기록 자체보다\n전환기 불안에서 열린다.", 118, 246, 1240, 250, {
    fontSize: 66,
    bold: true,
    color: palette.white,
    bg: palette.greenDark,
  });
  text(s, `close-body-${idx}`, "지금 확인해야 할 것은 만들 항목이 아니라,\n학생·학부모가 어느 대체재로 이동하고 얼마짜리 선택지를 진짜 고려하는가다.", 122, 598, 1320, 112, {
    fontSize: 32,
    bold: true,
    color: palette.greenSoft,
    bg: palette.greenDark,
  });
  text(s, `close-metric-${idx}`, "paying pool 32.3만 명 / 중3 직접 SAM 80~150억 원 / 인접 TAM 822억 원+ / 출처 URL appendix 포함", 122, 852, 1560, 46, {
    fontSize: 25,
    bold: true,
    color: palette.white,
    bg: palette.greenDark,
  });
}

const slideFns = [
  slideCover,
  slideThesis,
  slideScope,
  slideEvidence,
  slideMarketCohort,
  slideWallet,
  slideAdjacentSizing,
  slideRealisticSizing,
  slideMarketRangeRecommendation,
  slideCounselWallet,
  slidePriceAnchors,
  slideWhyNow,
  slideSegmentBoundary,
  slideBuyerUser,
  slideJourney,
  slideTimeline,
  slideDecisionMap,
  slidePublicLandscape,
  slideCompetitiveMap,
  slidePainOverview,
  ...painPoints.flatMap((p, i) => [
    (pres, idx) => slidePainLanguage(pres, idx, p, i + 1),
    (pres, idx) => slidePainEvidence(pres, idx, p, i + 1),
  ]),
  ...personas.flatMap((p) => [
    (pres, idx) => slidePersonaProfile(pres, idx, p),
    (pres, idx) => slidePersonaAlternatives(pres, idx, p),
    (pres, idx) => slidePersonaQuestions(pres, idx, p),
    (pres, idx) => slidePersonaRisk(pres, idx, p),
  ]),
  ...competitors.flatMap((c) => [
    (pres, idx) => slideCompetitorOffer(pres, idx, c),
    (pres, idx) => slideCompetitorGap(pres, idx, c),
  ]),
  ...synthSlides.map((item, i) => (pres, idx) => slideSynthesis(pres, idx, item, i + 1)),
  slideAppendixCalc,
  slideAppendixSources,
  slideAppendixCompetitorUrlsA,
  slideAppendixCompetitorUrlsB,
  slideAppendixCompetitorUrlsC,
  slideAppendixRevenueUrls,
  slideClose,
];

function createDeck() {
  const pres = Presentation.create({ slideSize: { width: W, height: H } });
  slideFns.forEach((fn, i) => fn(pres, i + 1));
  return pres;
}

async function writeBlob(blob, filePath) {
  const buffer = Buffer.from(await blob.arrayBuffer());
  await fs.writeFile(filePath, buffer);
}

async function main() {
  const pres = createDeck();
  await fs.rm(scratchDir, { recursive: true, force: true });
  await fs.mkdir(outputDir, { recursive: true });
  await fs.mkdir(previewsDir, { recursive: true });
  await fs.mkdir(layoutsDir, { recursive: true });

  const pptxPath = path.join(outputDir, `${name}.pptx`);
  const pptx = await PresentationFile.exportPptx(pres);
  await pptx.save(pptxPath);

  for (let i = 0; i < pres.slides.count; i += 1) {
    const slide = pres.slides.getItem(i);
    const slideNo = String(i + 1).padStart(3, "0");
    const png = await slide.export({ format: "png" });
    await writeBlob(png, path.join(previewsDir, `slide-${slideNo}.png`));
    const layout = await slide.export({ format: "layout" });
    await fs.writeFile(path.join(layoutsDir, `slide-${slideNo}.layout.json`), JSON.stringify(layout, null, 2), "utf8");
  }

  const report = {
    name,
    slideCount: pres.slides.count,
    pptx: path.resolve(pptxPath),
    previews: path.resolve(previewsDir),
    layouts: path.resolve(layoutsDir),
    generatedAt: new Date().toISOString(),
    scope: "Market, pain, persona, and alternative/competitor evidence only. No launch, screen, package, implementation, or assumption-response material.",
  };
  const reportPath = path.join(scratchDir, "export_report.json");
  await fs.writeFile(reportPath, JSON.stringify(report, null, 2), "utf8");
  console.log(JSON.stringify({ ...report, reportPath: path.resolve(reportPath) }, null, 2));
}

await main();
