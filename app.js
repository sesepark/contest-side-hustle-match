(function () {
  "use strict";
  var Q = window.QUESTIONS, T = window.TYPES, ORDER = window.TYPE_ORDER;
  var N = Q.length;

  /* ---------- 글(한국어·영어) ---------- */
  var S = {
    brand: { ko: "AI 부업 궁합", en: "AI Side-Hustle Match" },
    kicker: { ko: "질문 8개 · 1분 · 설치·로그인 없음", en: "8 questions · 1 minute · no sign-up" },
    h1: { ko: "나에게 맞는<br>AI 부업은?", en: "Which AI side hustle<br>fits you?" },
    lead: { ko: "AI로 무엇을 만들어 팔지 막막하다면, 답 8개로 11가지 부업 가운데 나와 맞는 것을 골라 드려요. 첫 7일 할 일과 바로 복사해 쓰는 AI 지시문까지.",
            en: "Not sure what to build and sell with AI? Answer 8 questions and we'll match you with one of 11 side hustles — plus a 7-day starter plan and a ready-to-paste AI prompt." },
    start: { ko: "1분 테스트 시작", en: "Start the 1-minute test" },
    privacy: { ko: "공유를 누르기 전까지 답은 이 기기 밖으로 나가지 않아요.", en: "Your answers stay on this device unless you tap Share." },
    galleryTitle: { ko: "11가지 AI 부업 구경하기", en: "Browse all 11 AI side hustles" },
    gallerySub: { ko: "테스트 없이 눌러서 바로 볼 수도 있어요.", en: "Tap any of them to look without taking the test." },
    howTitle: { ko: "이렇게 알려 드려요", en: "What you get" },
    how1t: { ko: "나와 맞는 부업 1~3위", en: "Your top 3 matches" },
    how1: { ko: "시간·자신 있는 것·쓸 돈·버는 방식에 맞춰 궁합을 계산해요.", en: "Scored on your time, strengths, budget and how you like to earn." },
    how2t: { ko: "첫 7일 할 일", en: "A 7-day starter plan" },
    how2: { ko: "하루에 하나씩. 체크하면 이 기기에 저장돼요.", en: "One task a day. Check-offs are saved on this device." },
    how3t: { ko: "복사해서 쓰는 AI 지시문", en: "A copy-paste AI prompt" },
    how3: { ko: "ChatGPT·Claude·Gemini에 그대로 붙여 넣으면 첫날 할 일을 바로 시작할 수 있어요.", en: "Paste it into ChatGPT, Claude or Gemini and day one is underway." },
    how4t: { ko: "조심할 것", en: "Watch-outs" },
    how4: { ko: "AI 그림 저작권, 남의 글 베끼기, 세금 신고처럼 미리 알면 좋은 것.", en: "AI-art copyright, copying, taxes — things worth knowing up front." },
    storyTitle: { ko: "만든 이야기", en: "How this was made" },
    story1: { ko: "선봄 AI 박람회에 내려고 만든 작은 웹 도구예요. \"AI로 뭘 만들어 팔지\"에서 멈춘 사람이 첫걸음을 떼게 하려고 만들었어요.",
              en: "A small web tool made for the SEONBOM AI Expo. It's for people stuck on \"what should I build and sell with AI?\" — to help them take the first step." },
    madeTool: { ko: "쓴 AI", en: "AI used" },
    madeToolV: { ko: "Claude Code(Claude Opus 5.5) — 조사, 기획, 질문·유형 글, 코드, 화면", en: "Claude Code (Claude Opus 5.5) — research, planning, questions and type texts, code, design" },
    madeTime: { ko: "걸린 시간", en: "Time" },
    madeTimeV: { ko: "하루(2026년 12월 1일)", en: "One day (Dec 1, 2026)" },
    madeHow: { ko: "만든 방법", en: "Process" },
    madeHowV: { ko: "참가자가 미리 적어 둔 정보와 기준을 바탕으로 AI 에이전트가 공모전 공고를 읽고, 부업 유형 11개와 질문 8개를 설계하고, 사이트를 만들었어요. 다른 AI가 검수했어요.",
                en: "Working from the maker's pre-written profile and criteria, an AI agent read the contest notice, designed the 11 side-hustle types and 8 questions, and built the site. Another AI reviewed it." },
    madeCalc: { ko: "계산 방식", en: "Scoring" },
    madeCalcV: { ko: "답마다 유형별 점수를 더하고, 그 유형이 받을 수 있는 최고점과 비교해 궁합을 내요. 답을 받아 가는 서버 없이, 휴대폰 브라우저 안에서 바로 계산해요.",
                en: "Each answer adds points to some types; your match is your score versus that type's maximum. It's all calculated right in your browser; no server collects your answers." },
    disclaimer: { ko: "결과는 참고용이에요. 수입을 약속하지 않아요.", en: "Results are for guidance only. No income is promised." },
    tax: { ko: "수입이 생기면 다음 해 5월 종합소득세 신고 대상이 될 수 있어요. 학교·회사의 겸업 규정도 확인하세요.",
           en: "In Korea, side income may need to be reported in the following May's income-tax filing. Check your school's or employer's side-job rules too." },
    back: { ko: "← 이전 질문", en: "← Previous" },
    match: { ko: "궁합", en: "match" },
    resultKicker: { ko: "나와 가장 잘 맞는 AI 부업", en: "Your best-fit AI side hustle" },
    rankKicker: { ko: "나와 맞는 AI 부업 {n}위", en: "Your #{n} AI side hustle" },
    browseKicker: { ko: "AI 부업 구경하기", en: "Browsing AI side hustles" },
    whyTitle: { ko: "이렇게 답해서 잘 맞아요", en: "Why it fits you" },
    planTitle: { ko: "첫 7일 할 일", en: "Your first 7 days" },
    day: { ko: "{n}일째", en: "Day {n}" },
    planDone: { ko: "{n}/7 완료", en: "{n}/7 done" },
    promptTitle: { ko: "첫날 AI에게 이렇게 말해 보세요", en: "Say this to an AI on day one" },
    promptSub: { ko: "[ ] 안을 내 이야기로 바꿔 ChatGPT·Claude·Gemini에 붙여 넣으세요.", en: "Replace the [ ] parts with your own details, then paste into ChatGPT, Claude or Gemini." },
    copy: { ko: "지시문 복사", en: "Copy prompt" },
    copied: { ko: "복사했어요. AI 대화창에 붙여 넣으세요.", en: "Copied. Paste it into an AI chat." },
    cautionTitle: { ko: "조심할 것", en: "Watch out for" },
    runnerTitle: { ko: "이것도 잘 맞아요", en: "Also a good fit" },
    shareTitle: { ko: "친구는 뭐가 나올까?", en: "What would your friends get?" },
    shareLink: { ko: "결과 링크 보내기", en: "Share my result" },
    saveCard: { ko: "결과 카드 저장", en: "Save result card" },
    linkCopied: { ko: "링크를 복사했어요.", en: "Link copied." },
    cardSaved: { ko: "결과 카드를 저장했어요.", en: "Result card saved." },
    expoT: { ko: "다 만들었다면, 선봄 AI 박람회에 부스를 내 보세요", en: "Built something? Show it at the SEONBOM AI Expo" },
    expoS: { ko: "AI로 만든 서비스와 부업 상품을 무료로 전시하는 온라인 박람회예요. 이 테스트도 거기 출품했어요.",
             en: "A free online expo for services and side-hustle products made with AI. This test is an entry there too." },
    vote: { ko: "이 부스에 투표하기", en: "Vote for this booth" },
    voteBefore: { ko: "선봄 박람회에서 이 부스 보기", en: "See this booth at the expo" },
    voteBeforeNoBooth: { ko: "선봄 AI 박람회 보기", en: "Visit the SEONBOM AI Expo" },
    voteAfter: { ko: "선봄에서 이 부스 보기", en: "See this booth on SEONBOM" },
    expoGo: { ko: "박람회 구경하기", en: "Explore the expo" },
    again: { ko: "테스트 다시 하기", en: "Retake the test" },
    tryTest: { ko: "나도 테스트 해 보기", en: "Take the test" },
    home: { ko: "처음으로", en: "Home" },
    foot: { ko: "AI 부업 궁합 · 제1회 선봄 AI 박람회 출품작 · Claude Code로 만듦", en: "AI Side-Hustle Match · Entry to the 1st SEONBOM AI Expo · Built with Claude Code" },
    font: { ko: "글꼴 Pretendard(OFL)", en: "Font: Pretendard (OFL)" },
    fSell: { ko: "무엇을 파나", en: "What you sell" },
    fCost: { ko: "시작 비용", en: "Start-up cost" },
    fHours: { ko: "필요한 시간", en: "Time needed" },
    fHall: { ko: "선봄 박람회라면", en: "At the expo" },
    fTools: { ko: "쓰는 AI·도구", en: "AI & tools" },
    hallProduct: { ko: "🎁 AI 부업·상품관", en: "🎁 Side-hustle products hall" },
    hallService: { ko: "🛠 AI 서비스관", en: "🛠 AI services hall" },
    shareText: { ko: "나와 맞는 AI 부업은 '{name}' (궁합 {pct}%). 너는 뭐가 나와?", en: "My best-fit AI side hustle: {name} ({pct}% match). What's yours?" },
    cardHead: { ko: "나와 맞는 AI 부업", en: "My AI side hustle" },
    cardFoot: { ko: "질문 8개로 내 부업 찾기", en: "Find yours in 8 questions" }
  };

  var lang = (function () {
    var m = /[?&]lang=(ko|en)/.exec(location.search + "&" + location.hash);
    if (m) return m[1];
    try { var s = localStorage.getItem("shm-lang"); if (s) return s; } catch (e) {}
    // 박람회 방문자는 대부분 한국어 사용자다. 영어 기기에서도 한국어로 열고, EN 단추로 바꾼다.
    return "ko";
  })();

  function t(key, vars) {
    var v = (S[key] && S[key][lang]) || key;
    if (vars) Object.keys(vars).forEach(function (k) { v = v.replace("{" + k + "}", vars[k]); });
    return v;
  }
  function L(obj) { return obj[lang]; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (S[k]) el.innerHTML = S[k][lang];
    });
    $("langBtn").textContent = lang === "ko" ? "EN" : "한국어";
    document.title = lang === "ko" ? "AI 부업 궁합 — 질문 8개로 찾는 나에게 맞는 AI 부업" : "AI Side-Hustle Match — find your AI side hustle in 8 questions";
    renderGallery();
  }

  /* ---------- 점수 ---------- */
  var MAX = {};
  ORDER.forEach(function (k) {
    MAX[k] = Q.reduce(function (s, q) {
      return s + Math.max.apply(null, [0].concat(q.opts.map(function (o) { return o.pts[k] || 0; })));
    }, 0);
  });

  function rank(ans) {
    var sc = {}; ORDER.forEach(function (k) { sc[k] = 0; });
    ans.forEach(function (a, i) {
      var p = Q[i].opts[a].pts;
      Object.keys(p).forEach(function (k) { sc[k] += p[k]; });
    });
    return ORDER.map(function (k) {
      var r = Math.max(0, sc[k]) / MAX[k];
      return { key: k, ratio: r, pct: Math.round(50 + 49 * r) };
    }).sort(function (a, b) { return b.ratio - a.ratio || ORDER.indexOf(a.key) - ORDER.indexOf(b.key); });
  }

  function reasons(ans, key) {
    var list = [];
    ans.forEach(function (a, i) {
      var o = Q[i].opts[a], p = o.pts[key] || 0;
      if (p >= 2 && L(o.why)) list.push({ p: p, s: L(o.why) });
    });
    list.sort(function (a, b) { return b.p - a.p; });
    return list.slice(0, 3).map(function (x) { return x.s; });
  }

  function parseAns(str) {
    if (!str || str.length !== N) return null;
    var a = str.split("").map(Number);
    for (var i = 0; i < N; i++) if (!(a[i] >= 0 && a[i] < Q[i].opts.length)) return null;
    return a;
  }

  /* ---------- 상태 ---------- */
  var answers = [];
  try { var saved = JSON.parse(sessionStorage.getItem("shm-ans") || "[]"); if (Array.isArray(saved)) answers = saved; } catch (e) {}
  function saveAns() { try { sessionStorage.setItem("shm-ans", JSON.stringify(answers)); } catch (e) {} }

  /* ---------- 화면 ---------- */
  function show(id) {
    ["home", "quiz", "result"].forEach(function (v) { $(v).hidden = v !== id; });
    window.scrollTo(0, 0);
  }

  function renderGallery() {
    $("gallery").innerHTML = ORDER.map(function (k) {
      return '<li><a href="#/t/' + k + '"><span class="em" aria-hidden="true">' + T[k].emoji + "</span><span>" + esc(L(T[k].name)) + "</span></a></li>";
    }).join("");
  }

  function renderQuestion(n, sel) {
    var q = Q[n - 1];
    $("progFill").style.width = (100 * n / N) + "%";
    $("stepLabel").textContent = n + " / " + N;
    $("qText").textContent = L(q.q);
    var cur = typeof sel === "number" ? sel : answers[n - 1];
    $("opts").innerHTML = q.opts.map(function (o, i) {
      return '<button type="button" role="listitem" class="opt' + (cur === i ? " on" : "") + '" data-i="' + i + '">' + esc(L(o)) + "</button>";
    }).join("");
    $("opts").querySelectorAll(".opt").forEach(function (b) {
      b.addEventListener("click", function () {
        var i = +b.getAttribute("data-i");
        answers[n - 1] = i; answers.length = Math.max(answers.length, n); saveAns();
        b.classList.add("on");
        setTimeout(function () {
          if (n < N) location.hash = "#/q/" + (n + 1);
          else {
            var a = answers.slice(0, N);
            if (a.length === N && a.every(function (x) { return typeof x === "number"; })) {
              var r = rank(a);
              location.hash = "#/r/" + r[0].key + "?a=" + a.join("");
            } else location.hash = "#/q/1";
          }
        }, 160);
      });
    });
    $("backBtn").style.visibility = n > 1 ? "visible" : "hidden";
    $("backBtn").onclick = function () { location.hash = "#/q/" + (n - 1); };
    show("quiz");
  }

  function voteInfo() {
    var now = Date.now();
    var start = Date.parse("2026-12-15T00:00:00+09:00"), end = Date.parse("2026-12-22T00:00:00+09:00");
    var url = window.BOOTH_URL || window.EXPO_URL;
    if (now >= start && now < end) return { url: url, label: t("vote") };
    if (now >= end) return { url: url, label: t("voteAfter") };
    return { url: url, label: window.BOOTH_URL ? t("voteBefore") : t("voteBeforeNoBooth") };
  }

  var current = null;

  function renderType(key, ans) {
    var ty = T[key]; if (!ty) { location.hash = "#/"; return; }
    var ranked = ans ? rank(ans) : null;
    var me = ranked ? ranked.filter(function (r) { return r.key === key; })[0] : null;
    current = { key: key, ans: ans, pct: me ? me.pct : null };

    var place = ranked ? ranked.indexOf(me) + 1 : 0;
    $("rKicker").textContent = !ans ? t("browseKicker") : place === 1 ? t("resultKicker") : t("rankKicker", { n: place });
    $("rEmoji").textContent = ty.emoji;
    $("rScoreBox").hidden = !me;
    if (me) $("rScore").textContent = me.pct + "%";
    $("rName").textContent = L(ty.name);
    $("rOne").textContent = L(ty.one);

    var why = ans ? reasons(ans, key) : [];
    $("whyBox").hidden = !why.length;
    $("rWhy").innerHTML = why.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");

    $("rFacts").innerHTML =
      '<div class="full"><dt>' + t("fSell") + "</dt><dd>" + esc(L(ty.sell)) + "</dd></div>" +
      "<div><dt>" + t("fCost") + "</dt><dd>" + esc(L(ty.cost)) + "</dd></div>" +
      "<div><dt>" + t("fHours") + "</dt><dd>" + esc(L(ty.hours)) + "</dd></div>" +
      '<div class="full"><dt>' + t("fTools") + "</dt><dd>" + esc(L(ty.tools)) + "</dd></div>" +
      '<div class="full"><dt>' + t("fHall") + "</dt><dd>" + (ty.hall === "product" ? t("hallProduct") : t("hallService")) + "</dd></div>";

    var store = "shm-plan-" + key, done = [];
    try { done = JSON.parse(localStorage.getItem(store) || "[]"); } catch (e) {}
    $("rPlan").innerHTML = L(ty.plan).map(function (s, i) {
      return '<li><label><input type="checkbox" data-i="' + i + '"' + (done[i] ? " checked" : "") + '>' +
        '<span class="day">' + t("day", { n: i + 1 }) + '</span><span class="box" aria-hidden="true"></span><span class="txt">' + esc(s) + "</span></label></li>";
    }).join("");
    function countDone() {
      var n = done.filter(Boolean).length;
      $("planDone").textContent = n ? t("planDone", { n: n }) : "";
    }
    countDone();
    $("rPlan").querySelectorAll("input").forEach(function (c) {
      c.addEventListener("change", function () {
        done[+c.getAttribute("data-i")] = c.checked;
        try { localStorage.setItem(store, JSON.stringify(done)); } catch (e) {}
        countDone();
      });
    });

    $("rPrompt").textContent = L(ty.prompt);
    $("rCaution").innerHTML = L(ty.caution).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");

    $("runnerBox").hidden = !ranked;
    if (ranked) {
      var others = ranked.filter(function (r) { return r.key !== key; }).slice(0, 2);
      $("rRunners").innerHTML = others.map(function (r) {
        var o = T[r.key];
        return '<li><a href="#/r/' + r.key + "?a=" + ans.join("") + '"><span class="em" aria-hidden="true">' + o.emoji + '</span><span class="nm">' +
          esc(L(o.name)) + "<small>" + esc(L(o.one)) + '</small></span><span class="pc">' + r.pct + "%</span></a></li>";
      }).join("");
    }

    $("shareBox").hidden = !ans;
    $("againBtn").innerHTML = ans ? t("again") : t("tryTest");

    var v = voteInfo();
    $("voteBtn").href = v.url; $("voteBtn").textContent = v.label;

    show("result");
  }

  /* ---------- 공유 ---------- */
  function baseUrl() {
    return /^https?:$/.test(location.protocol) ? location.origin + location.pathname : window.SITE_URL;
  }
  function toast(msg) {
    var el = $("toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }
  function copyText(s, msg) {
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = s; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); toast(msg);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(s).then(function () { toast(msg); }, fallback);
    else fallback();
  }

  $("copyPrompt").addEventListener("click", function () { copyText($("rPrompt").textContent, t("copied")); });

  $("shareLink").addEventListener("click", function () {
    if (!current || !current.ans) return;
    var url = baseUrl() + "#/r/" + current.key + "?a=" + current.ans.join("") + (lang === "en" ? "&lang=en" : "");
    var text = t("shareText", { name: L(T[current.key].name), pct: current.pct });
    if (navigator.share) {
      navigator.share({ title: t("brand"), text: text, url: url }).catch(function () {});
    } else copyText(text + "\n" + url, t("linkCopied"));
  });

  function wrapLines(ctx, text, maxW) {
    var words = lang === "ko" ? text.split(" ") : text.split(" ");
    var lines = [], line = "";
    words.forEach(function (w) {
      var test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }

  function drawCard() {
    var W = 1080, H = 1350, c = document.createElement("canvas");
    c.width = W; c.height = H;
    var x = c.getContext("2d"), ty = T[current.key];
    var F = getComputedStyle(document.body).fontFamily;
    x.fillStyle = "#1F3A93"; x.fillRect(0, 0, W, H);
    x.fillStyle = "#FFFFFF"; x.fillRect(60, 300, W - 120, 860);
    x.textBaseline = "alphabetic";
    x.fillStyle = "#FFFFFF"; x.font = "700 44px " + F;
    x.fillText("🧭 " + t("brand"), 80, 130);
    x.font = "600 40px " + F; x.globalAlpha = .85;
    x.fillText(t("cardHead"), 80, 220); x.globalAlpha = 1;
    // 이모지
    x.font = "200px " + F; x.fillText(ty.emoji, 110, 560);
    // 궁합 원
    x.fillStyle = "#F2994A"; x.beginPath(); x.arc(W - 230, 450, 130, 0, Math.PI * 2); x.fill();
    x.fillStyle = "#1E2430"; x.textAlign = "center";
    x.font = "800 84px " + F; x.fillText(current.pct + "%", W - 230, 470);
    x.font = "700 34px " + F; x.fillText(t("match"), W - 230, 520);
    x.textAlign = "left";
    // 이름
    x.fillStyle = "#1F3A93"; x.font = "800 72px " + F;
    var nl = wrapLines(x, L(ty.name), W - 240), y = 700;
    nl.forEach(function (s) { x.fillText(s, 110, y); y += 86; });
    // 한 줄
    x.fillStyle = "#1E2430"; x.font = "500 40px " + F;
    y += 10;
    wrapLines(x, L(ty.one), W - 240).slice(0, 4).forEach(function (s) { x.fillText(s, 110, y); y += 58; });
    // 아래
    x.fillStyle = "#FFFFFF"; x.font = "700 40px " + F;
    x.fillText(t("cardFoot"), 80, 1240);
    x.font = "500 30px " + F; x.globalAlpha = .85;
    x.fillText(window.SITE_URL.replace(/^https:\/\//, ""), 80, 1290); x.globalAlpha = 1;
    return c;
  }

  $("saveCard").addEventListener("click", function () {
    if (!current || !current.ans) return;
    var go = function () {
      var c = drawCard();
      c.toBlob(function (blob) {
        var name = "ai-side-hustle-" + current.key + ".png";
        try {
          var file = new File([blob], name, { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] }) && /Mobi|Android|iPhone/i.test(navigator.userAgent)) {
            navigator.share({ files: [file], title: t("brand") }).catch(function () {});
            return;
          }
        } catch (e) {}
        var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        toast(t("cardSaved"));
      }, "image/png");
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  });

  /* ---------- 언어 ---------- */
  $("langBtn").addEventListener("click", function () {
    lang = lang === "ko" ? "en" : "ko";
    try { localStorage.setItem("shm-lang", lang); } catch (e) {}
    applyStatic(); route();
  });

  /* ---------- 길 찾기 ---------- */
  function route() {
    var h = location.hash.replace(/^#/, "");
    var path = h.split("?")[0], qs = h.split("?")[1] || "";
    var params = {}; qs.split("&").forEach(function (p) { var kv = p.split("="); if (kv[0]) params[kv[0]] = kv[1]; });
    var m;
    if ((m = /^\/q\/(\d+)$/.exec(path))) {
      var n = Math.min(Math.max(+m[1], 1), N);
      if (params.new !== undefined) { answers = []; saveAns(); history.replaceState(null, "", "#/q/1"); }
      renderQuestion(n, params.sel !== undefined ? +params.sel : undefined);
    } else if ((m = /^\/r\/([a-z]+)$/.exec(path))) {
      var a = parseAns(params.a);
      if (!a) { renderType(m[1], null); return; }
      renderType(m[1], a);
    } else if ((m = /^\/t\/([a-z]+)$/.exec(path))) {
      renderType(m[1], null);
    } else {
      show("home");
    }
    if (params.at && document.getElementById(params.at)) {
      var el = document.getElementById(params.at);
      window.scrollTo(0, el.getBoundingClientRect().top + window.pageYOffset - 66);
    }
  }

  applyStatic();
  window.addEventListener("hashchange", route);
  route();
})();
