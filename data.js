/* AI 부업 궁합 — 질문과 유형 데이터
   점수 규칙: 고른 답의 pts를 유형별로 더하고, 그 유형이 받을 수 있는 최고점으로 나눠 궁합 %를 낸다. */

window.QUESTIONS = [
  {
    id: "time",
    q: { ko: "일주일에 부업에 쓸 수 있는 시간은?", en: "How much time can you give it each week?" },
    opts: [
      { ko: "3시간 이하", en: "3 hours or less",
        why: { ko: "주 3시간 이하라고 했어요. 한 번 만들어 두면 계속 팔리는 일이 잘 맞아요.", en: "You have 3 hours or less a week, so make-once, sell-many work fits." },
        pts: { template: 2, goods: 2, ebook: 1, translate: 1, study: 1 } },
      { ko: "3~7시간", en: "3–7 hours",
        why: { ko: "주 3~7시간이면 주말 하루로 첫 판을 만들 수 있어요.", en: "3–7 hours a week is enough to build a first version over a weekend." },
        pts: { ebook: 2, template: 2, study: 2, goods: 1, blog: 1, translate: 1, photo: 1, webtool: 1 } },
      { ko: "7~15시간", en: "7–15 hours",
        why: { ko: "주 7~15시간을 쓸 수 있어서 꾸준히 올리거나 주문을 받는 일도 돼요.", en: "With 7–15 hours a week you can post regularly or take client orders." },
        pts: { shorts: 2, blog: 2, webtool: 2, translate: 2, photo: 2, study: 1, automate: 1, classes: 1 } },
      { ko: "15시간 이상", en: "15 hours or more",
        why: { ko: "주 15시간 이상이면 사람을 직접 만나는 일까지 해 볼 수 있어요.", en: "15+ hours a week leaves room for hands-on client work." },
        pts: { shorts: 3, webtool: 2, automate: 2, classes: 2, photo: 1, blog: 1 } }
    ]
  },
  {
    id: "skill",
    q: { ko: "남보다 조금 더 자신 있는 것은?", en: "What are you a little better at than most people?" },
    opts: [
      { ko: "✍️ 글로 정리하기", en: "✍️ Writing things down clearly",
        why: { ko: "글로 정리하는 게 자신 있다고 했어요.", en: "You said writing is your strength." },
        pts: { ebook: 3, blog: 3, study: 1, translate: 1 } },
      { ko: "🎨 그리기·꾸미기", en: "🎨 Drawing and decorating",
        why: { ko: "그리고 꾸미는 게 자신 있다고 했어요.", en: "You said drawing and design are your strength." },
        pts: { goods: 3, photo: 2, template: 1, shorts: 1 } },
      { ko: "🎤 말하기·가르치기", en: "🎤 Talking and teaching",
        why: { ko: "말하고 가르치는 게 자신 있다고 했어요.", en: "You said talking and teaching are your strength." },
        pts: { classes: 3, shorts: 2, study: 2 } },
      { ko: "📊 숫자·표 정리하기", en: "📊 Numbers and spreadsheets",
        why: { ko: "숫자와 표를 정리하는 게 자신 있다고 했어요.", en: "You said numbers and spreadsheets are your strength." },
        pts: { template: 3, automate: 2, study: 1 } },
      { ko: "🛠️ 뚝딱 만들기(코딩·도구)", en: "🛠️ Building things (code, tools)",
        why: { ko: "직접 만들어 보는 걸 좋아한다고 했어요.", en: "You said you like building things yourself." },
        pts: { webtool: 3, automate: 3 } }
    ]
  },
  {
    id: "face",
    q: { ko: "얼굴이나 목소리를 드러내도 괜찮나요?", en: "Are you OK showing your face or voice?" },
    opts: [
      { ko: "얼굴도 괜찮아요", en: "Face is fine",
        why: { ko: "얼굴을 드러내도 괜찮다고 했어요. 사람 앞에 서는 일이 열려 있어요.", en: "You're fine showing your face, so people-facing work is open to you." },
        pts: { classes: 3, shorts: 2 } },
      { ko: "목소리까지만", en: "Voice only",
        why: { ko: "목소리까지는 괜찮다고 했어요. 얼굴 없이 해설하는 영상도 돼요.", en: "Voice is fine, so faceless narrated videos work." },
        pts: { shorts: 2, classes: 1 } },
      { ko: "아니요, 뒤에서 만들래요", en: "No, I'd rather stay behind the scenes",
        why: { ko: "뒤에서 만들고 싶다고 했어요. 결과물이 대신 말하는 일이 맞아요.", en: "You'd rather stay behind the scenes, so work that speaks for itself fits." },
        pts: { ebook: 1, template: 1, goods: 1, webtool: 1, translate: 1, photo: 1, study: 1, classes: -3, shorts: -1 } }
    ]
  },
  {
    id: "who",
    q: { ko: "누구에게 팔고 싶나요?", en: "Who do you want to sell to?" },
    opts: [
      { ko: "나 같은 학생·직장인", en: "Students and office workers like me",
        why: { ko: "나 같은 학생·직장인에게 팔고 싶다고 했어요. 내 불편이 곧 상품이 돼요.", en: "You want to sell to people like you, so your own pain points become products." },
        pts: { study: 3, ebook: 2, template: 2, blog: 1, webtool: 1 } },
      { ko: "동네 가게 사장님", en: "Local shop owners",
        why: { ko: "가게 사장님을 돕고 싶다고 했어요. 바쁜 사장님의 시간을 줄여 주는 일이 맞아요.", en: "You want to help shop owners, so saving their time is the job." },
        pts: { photo: 3, automate: 3, classes: 1 } },
      { ko: "해외 사람들", en: "People abroad",
        why: { ko: "해외에도 팔고 싶다고 했어요. 말이 달라도 팔리는 것이 좋아요.", en: "You want to sell abroad, so language-light products fit." },
        pts: { translate: 3, goods: 2, template: 1, webtool: 1 } },
      { ko: "누구든, 많은 사람", en: "Anyone — as many as possible",
        why: { ko: "많은 사람에게 닿고 싶다고 했어요. 구독자를 모으는 일이 맞아요.", en: "You want to reach many people, so audience-building fits." },
        pts: { shorts: 3, blog: 2, goods: 1 } }
    ]
  },
  {
    id: "money",
    q: { ko: "처음에 쓸 수 있는 돈은?", en: "How much can you spend to start?" },
    opts: [
      { ko: "0원", en: "Nothing",
        why: { ko: "돈을 쓰지 않고 시작하고 싶다고 했어요.", en: "You want to start for free." },
        pts: { blog: 2, ebook: 1, translate: 1, study: 1, shorts: 1, webtool: 1 } },
      { ko: "5만 원까지", en: "Up to ₩50,000 (about $35)",
        why: { ko: "5만 원까지는 쓸 수 있다고 했어요. 유료 도구 한 달 정도는 써 볼 수 있어요.", en: "Up to ₩50,000 covers about a month of a paid tool." },
        pts: { template: 1, webtool: 1, photo: 1, automate: 1, classes: 1, ebook: 1 } },
      { ko: "30만 원까지", en: "Up to ₩300,000 (about $200)",
        why: { ko: "30만 원까지 쓸 수 있다고 했어요. 실물 샘플을 찍어 볼 수 있어요.", en: "Up to ₩300,000 lets you print physical samples." },
        pts: { goods: 3, photo: 1, classes: 1, shorts: 1 } }
    ]
  },
  {
    id: "mode",
    q: { ko: "어떤 방식으로 벌고 싶나요?", en: "How would you like to earn?" },
    opts: [
      { ko: "한 번 만들어 계속 팔기", en: "Make once, sell many times",
        why: { ko: "한 번 만들어 계속 팔고 싶다고 했어요.", en: "You want to make something once and keep selling it." },
        pts: { ebook: 3, template: 3, goods: 2, study: 2, webtool: 2 } },
      { ko: "주문 받아 그때그때", en: "Take orders one by one",
        why: { ko: "주문을 받아 그때그때 일하고 싶다고 했어요. 첫 수입이 빨리 생기는 편이에요.", en: "You prefer taking orders, which usually brings the first income sooner." },
        pts: { photo: 3, automate: 3, translate: 3, classes: 1 } },
      { ko: "꾸준히 올려 구독자 모으기", en: "Post regularly and grow followers",
        why: { ko: "꾸준히 올려 구독자를 모으고 싶다고 했어요.", en: "You want to post regularly and grow an audience." },
        pts: { shorts: 3, blog: 3, classes: 1 } }
    ]
  },
  {
    id: "lang",
    q: { ko: "외국어는 어느 정도 편한가요?", en: "How comfortable are you with a second language?" },
    opts: [
      { ko: "영어 등 외국어가 편해요", en: "Comfortable in another language",
        why: { ko: "외국어가 편하다고 했어요. AI 번역을 사람 눈으로 다듬는 일에 강해요.", en: "You're comfortable in another language — great for polishing AI translations." },
        pts: { translate: 3, template: 1, goods: 1, webtool: 1 } },
      { ko: "보통이에요", en: "So-so",
        why: { ko: "", en: "" },
        pts: {} },
      { ko: "한국어가 제일 편해요", en: "Korean is what I'm best at",
        why: { ko: "한국어가 편하다고 했어요. 가까운 사람·가게부터 시작하는 일이 좋아요.", en: "You're most comfortable in Korean, so starting close to home fits." },
        pts: { photo: 1, automate: 1, classes: 1, study: 1, blog: 1, translate: -2 } }
    ]
  },
  {
    id: "style",
    q: { ko: "나는 어떤 쪽인가요?", en: "Which sounds most like you?" },
    opts: [
      { ko: "꼼꼼하게 끝까지 다듬어요", en: "I polish things until they're right",
        why: { ko: "꼼꼼하게 다듬는 편이라고 했어요. 틀리면 안 되는 일에 믿음이 가요.", en: "You polish carefully — people trust you with detail work." },
        pts: { template: 2, translate: 2, study: 2, ebook: 1 } },
      { ko: "일단 빨리 해 보고 고쳐요", en: "I try fast and fix later",
        why: { ko: "일단 빨리 해 보는 편이라고 했어요. 작게 만들어 바로 내보이는 일이 맞아요.", en: "You try fast, so ship-small-and-fix work suits you." },
        pts: { webtool: 2, shorts: 1, goods: 1, photo: 1, automate: 1 } },
      { ko: "같은 일을 꾸준히 오래 해요", en: "I keep at the same thing for a long time",
        why: { ko: "꾸준히 오래 하는 편이라고 했어요. 쌓일수록 커지는 일이 맞아요.", en: "You're consistent, so work that compounds over time fits." },
        pts: { blog: 2, shorts: 2, classes: 1 } }
    ]
  }
];

window.TYPES = {
  ebook: {
    emoji: "📘", hall: "product",
    name: { ko: "전자책·가이드 작가", en: "E-book & Guide Writer" },
    one: { ko: "내가 겪어 본 일을 30쪽 PDF 가이드로 묶어 파는 일", en: "Turn something you've lived through into a 30-page PDF guide and sell it." },
    sell: { ko: "PDF 가이드, 체크리스트", en: "PDF guides, checklists" },
    tools: { ko: "ChatGPT·Claude(목차·문장 다듬기), Canva(표지)", en: "ChatGPT / Claude (outline, editing), Canva (cover)" },
    cost: { ko: "0원부터", en: "From ₩0" },
    hours: { ko: "주 3~7시간", en: "3–7 h / week" },
    plan: {
      ko: ["남보다 잘 아는 일 10개 적기(입시, 자취, 알바, 여행 등)",
           "AI에게 '돈 내고 배우고 싶어 할 사람'을 물어 주제 하나 고르기",
           "목차 10장을 정하고 친구 2명에게 보여 주기",
           "장마다 내 경험을 먼저 쓰고, AI로는 문장만 다듬기",
           "AI가 쓴 사실·숫자를 하나씩 다시 확인하기",
           "표지와 미리보기 3쪽 만들기",
           "판매 쪽 글을 쓰고 판매처에 올리기"],
      en: ["List 10 things you know better than most (exams, living alone, part-time jobs, travel…)",
           "Ask an AI who would pay to learn each one, then pick one topic",
           "Draft a 10-chapter outline and show it to 2 friends",
           "Write your own experience first for each chapter; use AI only to polish",
           "Fact-check every number and claim the AI wrote",
           "Make a cover and a 3-page preview",
           "Write the sales page and list it on a marketplace"]
    },
    prompt: {
      ko: "나는 [내 경험]을 해 본 대학생이야. 이 경험으로 30쪽짜리 PDF 가이드를 만들려고 해. 돈을 내고서라도 이걸 알고 싶어 할 사람을 세 부류로 나누고, 부류마다 가이드 제목 하나와 10장짜리 목차를 제안해 줘. 내 경험에서 꼭 들어가야 할 내용을 끌어내도록 나에게 질문도 5개 해 줘.",
      en: "I'm a student who has [your experience]. I want to turn it into a 30-page PDF guide. Split the people who would pay to learn this into three groups, and for each group suggest one guide title and a 10-chapter outline. Then ask me 5 questions that pull out what must be in the guide from my experience."
    },
    caution: {
      ko: ["AI가 지어낸 사실·숫자가 섞이기 쉬워요. 팔기 전에 꼭 확인하세요.", "판매처마다 AI로 쓴 글을 표시하는 규정이 다를 수 있어요."],
      en: ["AI easily slips in made-up facts and numbers. Check them before you sell.", "Marketplaces may have different rules for labelling AI-written text."]
    }
  },

  template: {
    emoji: "🗂️", hall: "product",
    name: { ko: "노션·시트 템플릿 제작자", en: "Notion & Sheet Template Maker" },
    one: { ko: "내가 쓰던 정리 틀(가계부·시간표·취업 준비)을 다듬어 템플릿으로 파는 일", en: "Polish the planner you already use (budget, schedule, job hunt) and sell it as a template." },
    sell: { ko: "노션 템플릿, 구글 시트·엑셀 양식", en: "Notion templates, Google Sheets / Excel files" },
    tools: { ko: "ChatGPT·Claude(구조 설계·수식), 노션, 구글 시트", en: "ChatGPT / Claude (structure, formulas), Notion, Google Sheets" },
    cost: { ko: "0원부터", en: "From ₩0" },
    hours: { ko: "주 3~7시간", en: "3–7 h / week" },
    plan: {
      ko: ["내가 실제로 쓰는 정리 습관 3개 적기",
           "AI에게 같은 고민을 가진 사람들의 불편 10개를 뽑게 하기",
           "템플릿 하나로 좁히고 칸(항목) 설계하기",
           "수식·자동 계산을 AI와 함께 넣기",
           "빈 판과 예시를 채운 판, 두 벌 만들기",
           "사용법 화면 캡처 3장과 1분 설명 만들기",
           "친구 3명에게 써 보게 하고 고친 뒤 판매 시작"],
      en: ["Write down 3 organizing habits you actually use",
           "Ask an AI for 10 pain points of people with the same problem",
           "Narrow it to one template and design its fields",
           "Add formulas and auto-calculations with AI's help",
           "Make two versions: blank, and filled with an example",
           "Make 3 how-to screenshots and a 1-minute guide",
           "Let 3 friends try it, fix it, then start selling"]
    },
    prompt: {
      ko: "나는 [학생/직장인]이고 [가계부·시간표·운동 기록 등]을 노션으로 관리해. 같은 일을 하는 사람이 돈 내고 살 만한 노션 템플릿을 만들려고 해. 꼭 있어야 할 데이터베이스와 속성(칸), 보기 구성을 표로 설계하고, 처음 쓰는 사람이 5분 안에 시작할 수 있는 사용 안내문도 써 줘.",
      en: "I'm a [student / office worker] and I track [budget / schedule / workouts] in Notion. I want to make a Notion template people would pay for. Design the databases, properties and views it must have as a table, and write a guide that gets a first-time user started in 5 minutes."
    },
    caution: {
      ko: ["남의 유료 템플릿을 베끼면 안 돼요. 구조부터 내 것으로 만드세요.", "사용 안내가 없으면 환불 요청이 늘어요."],
      en: ["Don't copy someone else's paid template — design the structure yourself.", "Without a clear guide, refund requests go up."]
    }
  },

  goods: {
    emoji: "🎨", hall: "product",
    name: { ko: "그림·스티커 굿즈 작가", en: "Illustration & Sticker Maker" },
    one: { ko: "AI로 아이디어를 넓히고 내 손으로 다듬은 그림을 스티커·엽서로 파는 일", en: "Use AI to explore ideas, refine the art by hand, and sell it as stickers and postcards." },
    sell: { ko: "스티커, 엽서, 배경화면, 디지털 다이어리 스티커", en: "Stickers, postcards, wallpapers, digital planner stickers" },
    tools: { ko: "이미지 생성 AI(시안), ChatGPT·Claude(콘셉트·문구), 그림 앱", en: "Image AI (sketch ideas), ChatGPT / Claude (concept, copy), a drawing app" },
    cost: { ko: "디지털은 0원, 실물 샘플은 수만 원부터", en: "₩0 for digital; samples cost more" },
    hours: { ko: "주 3~7시간", en: "3–7 h / week" },
    plan: {
      ko: ["그리고 싶은 세계관·캐릭터를 한 줄로 정하기",
           "AI로 시안 20개를 뽑고 마음에 드는 방향 3개 고르기",
           "고른 방향을 내 손으로 다시 그리거나 크게 고치기",
           "스티커 한 장(그림 8~10개)으로 묶기",
           "디지털 파일로 먼저 팔 곳 정하기",
           "실물은 소량 샘플만 인쇄해 보기",
           "만드는 과정을 사진·영상으로 올려 첫 반응 보기"],
      en: ["Describe your world or character in one line",
           "Generate 20 AI sketches and pick 3 directions you like",
           "Redraw or heavily rework those directions by hand",
           "Bundle 8–10 drawings into one sticker sheet",
           "Pick a place to sell the digital files first",
           "Print only a small sample batch",
           "Post the making-of and watch the first reactions"]
    },
    prompt: {
      ko: "나는 [좋아하는 것: 고양이, 자취 생활 등]을 주제로 스티커를 만들고 싶어. 20대가 다이어리에 붙이고 싶어 할 캐릭터 콘셉트 5개를 제안해 줘. 콘셉트마다 성격 한 줄, 스티커 10개에 들어갈 표정·문구 목록, 어울리는 색 3개를 적어 줘.",
      en: "I want to make stickers about [something you love: cats, living alone…]. Suggest 5 character concepts people in their 20s would want in their planners. For each, give a one-line personality, a list of 10 sticker expressions or phrases, and 3 matching colors."
    },
    caution: {
      ko: ["AI만으로 만든 그림은 저작권 보호를 받기 어려울 수 있어요. 내 손을 많이 대세요.", "실존 캐릭터·브랜드를 흉내 낸 그림은 팔면 안 돼요. 판매처의 AI 그림 규정도 확인하세요."],
      en: ["Purely AI-made images may not be protected by copyright. Add a lot of your own work.", "Never sell art that imitates existing characters or brands. Check each shop's AI-art rules."]
    }
  },

  shorts: {
    emoji: "🎬", hall: "product",
    name: { ko: "숏폼 채널 운영자", en: "Short-form Video Creator" },
    one: { ko: "한 가지 주제로 60초 영상을 꾸준히 올려 구독자를 모으는 일", en: "Post 60-second videos on one topic, consistently, and grow an audience." },
    sell: { ko: "구독자가 모인 뒤 광고 수익·협찬", en: "Ad revenue and sponsorships once you have an audience" },
    tools: { ko: "ChatGPT·Claude(대본), 영상 편집 앱, 자막 AI", en: "ChatGPT / Claude (scripts), a video editor, auto-caption AI" },
    cost: { ko: "0원부터(휴대폰만 있으면 돼요)", en: "From ₩0 (a phone is enough)" },
    hours: { ko: "주 7~15시간", en: "7–15 h / week" },
    plan: {
      ko: ["매주 10개를 만들어도 질리지 않을 주제 고르기",
           "AI에게 그 주제로 쇼츠 아이디어 30개를 뽑게 하기",
           "첫 대본 3개를 15초 단위로 쓰기(첫 2초가 가장 중요)",
           "휴대폰 촬영이나 화면 녹화로 3개 만들기",
           "자막 AI로 자막을 넣고 올리기",
           "사흘 뒤 조회 수와 끝까지 본 비율 비교하기",
           "반응 좋은 형식으로 다음 주 10개 계획 세우기"],
      en: ["Pick a topic you could make 10 videos a week about",
           "Ask an AI for 30 short-video ideas on it",
           "Write 3 scripts in 15-second beats (the first 2 seconds matter most)",
           "Shoot 3 with your phone or a screen recording",
           "Add captions with an auto-caption AI and post",
           "After 3 days, compare views and watch-through",
           "Plan next week's 10 using the format that worked"]
    },
    prompt: {
      ko: "나는 [주제] 쇼츠 채널을 시작하려고 해. 얼굴은 [나와도 됨/안 나옴]. 처음 2초 안에 멈추게 만드는 쇼츠 아이디어 30개를 표로 만들어 줘. 각각 첫 문장, 보여 줄 장면, 마지막 한마디를 적고, 가장 찍기 쉬운 3개를 골라 15초 단위 대본으로 써 줘.",
      en: "I'm starting a short-video channel about [topic]. My face [will / won't] appear. Make a table of 30 ideas that stop the scroll in the first 2 seconds: opening line, what's on screen, closing line. Then pick the 3 easiest to shoot and write them as scripts in 15-second beats."
    },
    caution: {
      ko: ["남의 영상·음악을 허락 없이 쓰면 채널이 막힐 수 있어요.", "수익 조건(구독자·시청 시간)을 채우기까지 오래 걸려요. 길게 보고 시작하세요."],
      en: ["Using others' clips or music without permission can get your channel blocked.", "Reaching monetization thresholds takes a while. Plan for the long run."]
    }
  },

  blog: {
    emoji: "✍️", hall: "product",
    name: { ko: "블로그·뉴스레터 작가", en: "Blog & Newsletter Writer" },
    one: { ko: "한 분야 소식을 내 말로 정리해 꾸준히 보내고, 독자가 모이면 광고·유료 구독으로 버는 일", en: "Explain one field in your own words every week; earn from ads or paid subscriptions once readers gather." },
    sell: { ko: "광고, 유료 구독, 제휴", en: "Ads, paid subscriptions, affiliates" },
    tools: { ko: "ChatGPT·Claude(자료 정리·초안), 검색 AI, 블로그·뉴스레터 서비스", en: "ChatGPT / Claude (research, drafts), an AI search tool, a blog or newsletter service" },
    cost: { ko: "0원", en: "₩0" },
    hours: { ko: "주 3~7시간", en: "3–7 h / week" },
    plan: {
      ko: ["1년 동안 써도 질리지 않을 분야 하나 고르기",
           "같은 분야 글 10개를 읽고 AI와 비교해 비어 있는 자리 찾기",
           "고정 형식 정하기(예: 매주 '이번 주 ○○ 3가지')",
           "첫 글: 자료는 AI로 모으고, 의견과 경험은 내가 쓰기",
           "출처 링크를 모두 달고 올리기",
           "친구 10명에게 구독을 부탁하고 의견 받기",
           "다음 4주 글감을 미리 적어 두기"],
      en: ["Pick a field you could write about for a year",
           "Read 10 posts in that field and use AI to find the gap",
           "Fix a recurring format (e.g., '3 things in ___ this week')",
           "First post: let AI gather sources; write the opinions yourself",
           "Link every source and publish",
           "Ask 10 friends to subscribe and give feedback",
           "Write down topics for the next 4 weeks"]
    },
    prompt: {
      ko: "나는 [분야]에 관심 있는 대학생이야. 매주 한 번 보내는 뉴스레터를 시작하려고 해. 이 분야 사람들이 매주 받아 보고 싶어 할 고정 코너 5개를 제안하고, 첫 4주 글감 목록을 만들어 줘. 각 글에 내 경험이나 의견이 들어갈 자리를 표시해 줘.",
      en: "I'm a student interested in [field]. I'm starting a weekly newsletter. Suggest 5 recurring sections readers in this field would want every week, and list topics for the first 4 weeks. Mark where my own experience or opinion should go in each."
    },
    caution: {
      ko: ["AI 글을 그대로 올리면 비슷한 글 사이에 묻혀요. 내 경험이 들어가야 읽혀요.", "기사나 남의 글을 통째로 옮기면 저작권 침해예요. 요약하고 출처를 다세요."],
      en: ["Unedited AI text gets lost among look-alikes. Your own experience is what gets read.", "Copying articles wholesale is infringement. Summarize and cite."]
    }
  },

  webtool: {
    emoji: "🛠️", hall: "service",
    name: { ko: "작은 웹 도구 메이커", en: "Tiny Web Tool Maker" },
    one: { ko: "AI에게 코드를 맡겨 계산기·테스트 같은 작은 웹사이트를 만들어 공개하는 일", en: "Have an AI write the code and publish small web tools — calculators, quizzes, organizers." },
    sell: { ko: "광고, 후원, 유료 기능, 주문 제작", en: "Ads, tips, paid features, custom builds" },
    tools: { ko: "Claude Code·Codex·Cursor 같은 코딩 AI, GitHub Pages(무료 공개)", en: "Coding AIs like Claude Code, Codex or Cursor; GitHub Pages (free hosting)" },
    cost: { ko: "0원부터(도메인은 선택)", en: "From ₩0 (a domain is optional)" },
    hours: { ko: "주 7~15시간", en: "7–15 h / week" },
    plan: {
      ko: ["내가 자주 손으로 하는 귀찮은 계산·정리 하나 고르기",
           "AI에게 화면 한 장짜리 도구로 설계해 달라고 하기",
           "코딩 AI로 첫 판을 만들고 내 휴대폰에서 써 보기",
           "친구 3명이 쓰는 걸 옆에서 보며 막힌 곳 적기",
           "막힌 곳을 고치고 무료로 공개하기",
           "필요한 사람이 모인 곳(카페·커뮤니티)에 소개하기",
           "다 만들었으면 선봄 박람회에 부스로 내기"],
      en: ["Pick one annoying calculation or chore you do by hand",
           "Ask an AI to design it as a one-screen tool",
           "Build v1 with a coding AI and try it on your phone",
           "Watch 3 friends use it and note where they get stuck",
           "Fix those spots and publish it for free",
           "Share it where the people who need it hang out",
           "Then show it as a booth at the SEONBOM AI Expo"]
    },
    prompt: {
      ko: "나는 코딩을 잘 모르지만 [귀찮은 일]을 대신해 주는 웹 도구를 만들고 싶어. 설치·로그인 없이 휴대폰에서 바로 쓰는 화면 한 장짜리 도구로 설계해 줘. 입력 칸, 단추, 결과 화면을 정하고, 파일 하나(index.html)로 동작하는 코드를 써 줘. 내가 열어서 확인하는 방법도 알려 줘.",
      en: "I can't really code, but I want a web tool that does [annoying task] for me. Design it as a one-screen tool that works on a phone with no install or login. Decide the inputs, buttons and result view, write it as a single index.html, and tell me how to open and test it."
    },
    caution: {
      ko: ["다른 사람의 개인정보를 받는 도구라면 저장·보관 규칙부터 정하세요.", "남의 서비스 이름이나 화면을 그대로 베끼면 안 돼요."],
      en: ["If your tool collects personal data, decide how it's stored before launch.", "Don't copy another service's name or screens."]
    }
  },

  study: {
    emoji: "📝", hall: "product",
    name: { ko: "학습 자료 제작자", en: "Study Material Maker" },
    one: { ko: "자신 있는 과목을 요약 노트·연습 문제·단어장으로 만들어 후배들에게 파는 일", en: "Turn a subject you're good at into summary notes, practice sets and word lists for others." },
    sell: { ko: "요약 노트, 연습 문제, 단어장, 공부 계획표", en: "Summary notes, practice problems, word lists, study planners" },
    tools: { ko: "ChatGPT·Claude(문제·해설 초안), 문서 앱", en: "ChatGPT / Claude (problem & solution drafts), a document app" },
    cost: { ko: "0원부터", en: "From ₩0" },
    hours: { ko: "주 3~7시간", en: "3–7 h / week" },
    plan: {
      ko: ["남에게 설명해 본 적 있는 과목·시험 하나 고르기",
           "그 시험에서 사람들이 가장 많이 틀리는 부분 5개 적기",
           "AI로 연습 문제 초안 30개 만들기",
           "문제·정답·해설을 하나씩 직접 풀며 검토하기",
           "보기 좋게 묶어 10쪽 맛보기 만들기",
           "후배나 스터디원 3명에게 풀어 보게 하기",
           "고쳐서 판매 시작"],
      en: ["Pick a subject or exam you've explained to others",
           "List the 5 spots people get wrong most often",
           "Draft 30 practice problems with AI",
           "Solve and check every problem, answer and explanation yourself",
           "Package a 10-page free sample",
           "Have 3 juniors or study-mates try it",
           "Fix it and start selling"]
    },
    prompt: {
      ko: "나는 [과목/시험]을 [점수·경험]만큼 잘해. 이 시험을 준비하는 사람들이 자주 틀리는 개념 5개를 고르고, 개념마다 연습 문제 6개(쉬움 2·보통 2·어려움 2)와 해설을 만들어 줘. 정답이 애매한 문제는 따로 표시해 줘.",
      en: "I'm good at [subject/exam] ([score or experience]). Pick 5 concepts people often get wrong, and for each make 6 practice problems (2 easy, 2 medium, 2 hard) with explanations. Flag any problem whose answer might be ambiguous."
    },
    caution: {
      ko: ["교재·강의 자료를 그대로 옮기면 저작권 침해예요. 내 말로 새로 쓰세요.", "AI가 낸 정답이 틀릴 때가 있어요. 한 문제씩 직접 풀어 보세요."],
      en: ["Copying textbooks or lecture material is infringement. Write it fresh.", "AI answers are sometimes wrong. Solve every problem yourself."]
    }
  },

  translate: {
    emoji: "🌏", hall: "service",
    name: { ko: "번역·자막 다듬기", en: "Translation & Subtitle Polisher" },
    one: { ko: "AI가 먼저 옮긴 글과 자막을 사람 눈으로 자연스럽게 다듬어 주는 일", en: "Let AI do the first draft, then make translations and subtitles sound natural." },
    sell: { ko: "번역 다듬기, 영상 자막, 해외 판매용 상품 설명", en: "Translation editing, video subtitles, product listings for overseas" },
    tools: { ko: "DeepL·ChatGPT·Claude(초벌 번역), 자막 AI", en: "DeepL / ChatGPT / Claude (first draft), subtitle AI" },
    cost: { ko: "0원", en: "₩0" },
    hours: { ko: "주 3~7시간", en: "3–7 h / week" },
    plan: {
      ko: ["자신 있는 언어 짝 하나 정하기(예: 한국어→영어)",
           "같은 글을 AI 두 개로 옮겨 차이 비교해 보기",
           "내가 다듬은 '전/후' 견본 3개 만들기",
           "한 쪽을 다듬는 데 걸리는 시간을 재서 가격 기준 잡기",
           "재능 거래 사이트에 견본과 함께 올리기",
           "아는 사람에게 첫 일감 하나 받아 보기",
           "받은 의견으로 견본과 소개 고치기"],
      en: ["Choose one language pair you're strong in (e.g., Korean → English)",
           "Translate the same text with two AIs and compare",
           "Make 3 before/after samples of your edits",
           "Time how long one page takes and set your price",
           "List your service on a freelance site with the samples",
           "Get a first small job from someone you know",
           "Improve your samples and profile with the feedback"]
    },
    prompt: {
      ko: "다음 [한국어] 글을 [영어]로 옮겨 줘. 먼저 그대로 옮긴 판을 주고, 그다음 원어민이 쓴 것처럼 자연스럽게 다듬은 판을 따로 줘. 두 판에서 바뀐 부분과 이유를 표로 정리해 줘. 글: [붙여 넣기]",
      en: "Translate the following [Korean] text into [English]. First give a literal version, then a separate version polished to sound native. Then list in a table what changed between them and why. Text: [paste here]"
    },
    caution: {
      ko: ["맡은 글에 개인정보나 회사 비밀이 있으면 AI에 넣기 전에 허락을 받으세요.", "계약서·의료 문서처럼 틀리면 위험한 글은 전문 번역가에게 넘기세요."],
      en: ["Get permission before pasting private or confidential text into an AI.", "Hand high-risk texts (contracts, medical) to a professional translator."]
    }
  },

  photo: {
    emoji: "📸", hall: "service",
    name: { ko: "상품 사진·상세페이지 도우미", en: "Product Photo & Listing Helper" },
    one: { ko: "동네 가게나 온라인 판매자의 상품 사진을 AI로 보정하고 상세페이지 글을 써 주는 일", en: "Edit product photos with AI and write listing pages for local shops and online sellers." },
    sell: { ko: "사진 보정, 상세페이지 제작, 메뉴판", en: "Photo editing, product pages, menus" },
    tools: { ko: "AI 사진 편집(배경 지우기·보정), ChatGPT·Claude(상품 설명), Canva", en: "AI photo editing (background removal, retouch), ChatGPT / Claude (copy), Canva" },
    cost: { ko: "0원~5만 원", en: "₩0–50,000" },
    hours: { ko: "주 7~15시간", en: "7–15 h / week" },
    plan: {
      ko: ["휴대폰으로 집에 있는 물건 5개 찍어 보기",
           "AI로 배경을 지우고 밝기를 맞춰 '전/후' 견본 만들기",
           "같은 물건으로 상세페이지 한 장 만들어 보기",
           "아는 가게나 지인 판매자 한 곳에 무료로 해 주겠다고 제안하기",
           "결과를 보여 주고 솔직한 의견 듣기",
           "견본 3개로 소개 쪽 만들기",
           "가격표(사진 1장·상세페이지 1개) 정하기"],
      en: ["Shoot 5 items at home with your phone",
           "Remove backgrounds and fix lighting with AI — make before/after samples",
           "Build one product page for the same item",
           "Offer one shop or seller you know a free trial",
           "Show the result and ask for honest feedback",
           "Build a portfolio page from 3 samples",
           "Set prices (per photo, per product page)"]
    },
    prompt: {
      ko: "나는 [가게 종류]의 상세페이지를 만들어 주려고 해. 상품은 [상품]이고 장점은 [장점 3개]야. 휴대폰으로 보는 손님이 3초 안에 관심을 갖도록 제목 문구 5개, 이미지 순서(장면 6개), 장면마다 들어갈 짧은 글을 제안해 줘. 과장 광고가 되지 않게 써 줘.",
      en: "I'm making a product page for a [type of shop]. The product is [product] and its strengths are [3 strengths]. Suggest 5 headlines that catch a phone shopper within 3 seconds, an image order of 6 scenes, and a short caption for each. Avoid exaggerated claims."
    },
    caution: {
      ko: ["실제와 다르게 보이도록 고친 사진은 손님을 속이는 일이 될 수 있어요.", "원본 사진의 저작권과 초상권을 먼저 확인하세요."],
      en: ["Editing a photo so the product looks different from reality can mislead buyers.", "Check copyright and portrait rights of the original photos first."]
    }
  },

  automate: {
    emoji: "⚙️", hall: "service",
    name: { ko: "가게 업무 자동화 도우미", en: "Small-Business Automation Helper" },
    one: { ko: "예약 확인, 재고 정리, 자주 묻는 질문 답장처럼 반복되는 일을 AI와 스프레드시트로 줄여 주는 일", en: "Cut repetitive work — booking checks, stock lists, FAQ replies — with AI and spreadsheets." },
    sell: { ko: "자동화 설정 대행, 월 관리", en: "Automation setup, monthly maintenance" },
    tools: { ko: "ChatGPT·Claude(수식·스크립트), 구글 시트, 자동화 도구", en: "ChatGPT / Claude (formulas, scripts), Google Sheets, automation tools" },
    cost: { ko: "0원~5만 원", en: "₩0–50,000" },
    hours: { ko: "주 7~15시간", en: "7–15 h / week" },
    plan: {
      ko: ["내 생활에서 반복되는 일 하나를 먼저 자동화해 보기",
           "아는 가게에 '하루 중 가장 귀찮은 일'을 물어보기",
           "그 일을 단계로 적고 AI에게 자동화 방법 3가지 받기",
           "가장 단순한 방법으로 시험판 만들기",
           "사장님과 일주일 같이 써 보기",
           "걸리던 시간이 얼마나 줄었는지 재기",
           "사례를 한 장으로 정리해 다음 가게에 보여 주기"],
      en: ["Automate one repetitive task in your own life first",
           "Ask a shop you know: 'What's the most annoying task of your day?'",
           "Write it as steps and get 3 automation options from an AI",
           "Build a test version with the simplest option",
           "Use it with the owner for a week",
           "Measure how much time it saved",
           "Turn it into a one-page case study for the next shop"]
    },
    prompt: {
      ko: "[가게 종류]를 하는 사장님이 매일 [반복 업무]에 시간을 많이 써. 코딩을 모르는 사장님도 쓸 수 있게 구글 시트와 무료 도구로 이 일을 줄이는 방법 3가지를 쉬운 순서로 알려 줘. 가장 쉬운 방법은 내가 따라 할 수 있게 단계별로 써 줘.",
      en: "The owner of a [type of shop] spends a lot of time every day on [repetitive task]. Give me 3 ways to cut this using Google Sheets and free tools, easiest first, usable by someone who can't code. Write the easiest one as step-by-step instructions I can follow."
    },
    caution: {
      ko: ["손님 연락처·결제 정보를 함부로 외부 도구에 넣으면 안 돼요.", "자동화가 멈췄을 때 사장님이 손으로 할 수 있는 방법도 남겨 두세요."],
      en: ["Never paste customer contacts or payment data into outside tools carelessly.", "Leave a manual fallback for when the automation breaks."]
    }
  },

  classes: {
    emoji: "🎤", hall: "service",
    name: { ko: "AI 활용 원데이 클래스", en: "AI How-to Class Host" },
    one: { ko: "부모님 세대·동네 가게·학생에게 AI 쓰는 법을 2시간 수업으로 알려 주는 일", en: "Teach parents, shop owners or students how to use AI in a 2-hour class." },
    sell: { ko: "원데이 클래스, 소모임 강의, 온라인 강의", en: "One-day classes, small-group sessions, online courses" },
    tools: { ko: "ChatGPT·Claude·Gemini(수업 예제), 발표 자료 앱", en: "ChatGPT / Claude / Gemini (class examples), a slides app" },
    cost: { ko: "0원~5만 원(장소)", en: "₩0–50,000 (venue)" },
    hours: { ko: "주 7~15시간", en: "7–15 h / week" },
    plan: {
      ko: ["가르칠 대상 하나 정하기(예: 부모님 세대, 자영업자)",
           "그 대상이 AI로 하고 싶은 일 10개를 AI와 함께 뽑기",
           "2시간 수업 순서 짜기(따라 하기 실습 3번 포함)",
           "가족·친구 2명 앞에서 시험 수업 하기",
           "막힌 곳을 고치고 나눠 줄 한 장짜리 안내서 만들기",
           "동네 커뮤니티나 소모임에 무료 체험반 열기",
           "후기를 받아 유료 수업 일정 올리기"],
      en: ["Choose one audience (e.g., parents' generation, shop owners)",
           "With AI, list 10 things that audience wants to do with AI",
           "Plan a 2-hour class with 3 hands-on exercises",
           "Run a trial class for 2 family members or friends",
           "Fix the confusing parts and make a one-page handout",
           "Open a free trial session in a local community",
           "Collect reviews and post paid class dates"]
    },
    prompt: {
      ko: "나는 [대상]에게 AI 쓰는 법을 2시간 동안 알려 주려고 해. 이분들이 생활에서 바로 쓸 수 있는 예제 5개를 고르고, 따라 하기 실습 3번이 들어간 수업 순서를 10분 단위로 짜 줘. 어려운 용어는 쉬운 말로 바꾸고, 자주 나올 질문 5개와 답도 적어 줘.",
      en: "I'm teaching [audience] how to use AI in a 2-hour class. Pick 5 examples they can use in daily life right away, and plan the class in 10-minute blocks with 3 hands-on exercises. Replace jargon with plain words and add 5 likely questions with answers."
    },
    caution: {
      ko: ["수업 중에 참가자의 개인정보를 AI에 넣지 않도록 미리 알려 주세요.", "AI 답이 틀릴 수 있다는 것을 수업에서 꼭 보여 주세요."],
      en: ["Tell participants up front not to paste personal data into AI.", "Show in class that AI answers can be wrong."]
    }
  }
};

window.TYPE_ORDER = ["ebook", "template", "goods", "shorts", "blog", "webtool", "study", "translate", "photo", "automate", "classes"];
