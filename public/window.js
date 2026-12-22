(() => {
  // Three piles, each with its own publication dates. The last clipping
  // in each pile belongs to one of the three birds above the house.
  const piles = [
    [
      ["223661125660", "2024.11.15", "나의 머릿속엔 창문이 있어", "There’s a window in my head", 6],
      ["222097582126", "2020.09.23", "집에 가는 길에 우연히 보았다.", "I happened to see it on my way home.", 3],
      ["222443387536", "2021.07.24", "중학교 신입생 시절의 일기를 찾았습니다.", "I found the diary I kept in my first year of middle school.", 1],
      ["223694611827", "2024.12.15", "출발지로서의 역은 항상 설렌다", "A station you’re leaving from is always exciting", 1],
      ["223892947584", "2025.06.09", "나는 가끔 예전에 내가 쓴 글들을 검색한다.", "Sometimes I run a search for things I wrote years ago.", 7],
      ["224263154002", "2026.04.24", "머릿속에 관객을 그린다.", "I picture an audience.", 10],
      ["223797364920", "2025.03.15", "그때 날개 달린 천사가 내게 몸짓으로 말을 건넸다.", "Just then, a winged angel spoke to me in gestures.", 5]
    ],
    [
      ["222842589886", "2022.08.08", "밖의 거센 비가 창문을 두드렸다.", "Outside, rain pounded on the window.", 1],
      ["223798382583", "2025.03.16", "미술관에서 노래하고 노래방에서 그림 그린다", "I sing in the art museum and draw at karaoke", 42],
      ["222425775390", "2021.07.09", "시간에 의해 검증된 음악이 있다.", "Some music has stood the test of time.", 1],
      ["223099464905", "2023.05.11", "물의 깊이를 재는 것.", "Measuring the depth of the water.", 5],
      ["223546603426", "2024.08.13", "진정으로 우리 것인 것은 하나도 없습니다.", "Nothing is ever really ours.", 8],
      ["224151247766", "2026.01.18", "마치 우연을 가장한 구조처럼.", "Like a structure disguised as chance.", 9],
      ["222859023062", "2022.08.26", "새소리이거나, 혹은, 시계 소리인 듯 했다.", "A bird, I thought. Or perhaps a clock.", 68]
    ],
    [
      ["223855737997", "2025.05.05", "베이스 소리가 들렸다", "I could hear the bass", 27],
      ["222144456424", "2020.11.15", "쓰다 졸았나?", "Did I nod off writing this?", 1],
      ["223083209531", "2023.04.24", "그런데 여기서 한가지 더 궁금증이 생긴다.", "But now there’s one more thing I’m curious about.", 5],
      ["224404335340", "2026.09.08", "사실 적고 있지 않다.", "Actually, I’m not writing.", 3],
      ["223465672075", "2024.06.01", "여러분은 무엇을 좋아하시나요?", "What do you like?", 2],
      ["222848144709", "2022.08.14", "다른 문제를 풀고 있었잖아?", "I was solving a different problem all along?", 2],
      ["223565814399", "2024.08.30", "더위먹은 갈매기", "A seagull with heatstroke", 463]
    ]
  ];

  const $ = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);
  const query = new URLSearchParams(location.search);
  const saved = query.get("cut")?.split(".");
  const chosen = piles.map((pile, i) => pile[Number(saved?.[i])] ? Number(saved[i]) : 0);
  const strips = all(".clippings > div");
  const languageKey = "stay-tune:lang";
  const preferred = () => navigator.language.startsWith("ko") ? "ko" : "en";
  function language() {
    const request = query.get("lang");
    if (request === "ko" || request === "en") return request;
    try {
      const stored = localStorage.getItem(languageKey);
      return stored === "ko" || stored === "en" ? stored : preferred();
    }
    catch { return preferred(); }
  }

  let lang = language();
  let timer;
  const copy = $("#copy-cut");
  const urlBox = $("#cut-url");
  all("[data-ko]").forEach(el => { el.dataset.en = el.textContent; });
  function render() {
    const ko = lang === "ko";
    clearTimeout(timer);
    urlBox.hidden = true;
    copy.textContent = copy.dataset[lang];
    strips.forEach((strip, i) => {
      const [id, date, korean, english, paragraph] = piles[i][chosen[i]];
      const link = strip.querySelector("a");
      link.textContent = date;
      const route = window.bookRoutes?.[id];
      link.href = (route ? route + "?" : "archive.html?id=" + id + "&") + "lang=" + lang + "#p" + paragraph;
      link.title = ko ? "이날의 글 읽기" : "Read the post";
      strip.querySelector("span").textContent = ko ? korean : english;
      const cut = strip.querySelector("button");
      cut.title = ko ? (i + 1) + "번째 줄 바꾸기" : "Replace line " + (i + 1);
      cut.setAttribute("aria-label", cut.title);
      cut.hidden = false;
    });
  }

  function translate() {
    all(".archive-bar, #collage").forEach(el => { el.lang = lang; });
    all("[data-reading]").forEach(el => { el.hidden = el.dataset.reading !== lang; });
    all("[data-ko]").forEach(el => {
      el.lang = lang;
      el.textContent = el.dataset[lang];
    });
    all(".archive-bar a:not(.snip), .cuttings a").forEach(a => {
      const target = new URL(a.href);
      target.searchParams.set("lang", lang);
      if (target.searchParams.get("id") === "223806145400") target.hash = "p3";
      a.href = target.href;
    });
    all(".language").forEach(button => {
      button.lang = lang === "ko" ? "en" : "ko";
      button.textContent = lang === "ko" ? "English" : "한국어";
      button.hidden = false;
    });
    $(".birds").title = lang === "ko" ? "전깃줄 위에 새 세 마리" : "Three birds on the wire";
    render();
  }
  all(".language").forEach(button => button.addEventListener("click", () => {
    lang = button.lang;
    query.delete("lang");
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", lang);
      history.replaceState(history.state, "", url);
    }
    try { localStorage.setItem(languageKey, lang); } catch { /* The links carry the language too. */ }
    translate();
  }));
  window.addEventListener("pageshow", event => {
    if (event.persisted) {
      lang = language();
      translate();
    }
  });

  function replace(i) {
    // Keep the three birds out of the ordinary shuffle.
    const n = piles[i].length - 1;
    chosen[i] = (chosen[i] + 1 + Math.floor(Math.random() * (n - 1))) % n;
  }
  strips.forEach((strip, i) => strip.querySelector("button").addEventListener("click", () => {
    replace(i);
    render();
  }));
  $("#new-cut").addEventListener("click", () => {
    piles.forEach((_, i) => replace(i));
    render();
  });
  $(".birds").addEventListener("click", () => {
    piles.forEach((pile, i) => { chosen[i] = pile.length - 1; });
    render();
  });
  copy.addEventListener("click", async () => {
    const target = new URL(location.pathname, location.href);
    target.searchParams.set("cut", chosen.join("."));
    target.searchParams.set("lang", lang);
    target.hash = "collage";
    try {
      await navigator.clipboard.writeText(target.href);
      copy.textContent = lang === "ko" ? "복사했어요!" : "Copied!";
      clearTimeout(timer);
      timer = setTimeout(() => { copy.textContent = copy.dataset[lang]; }, 2000);
    } catch {
      urlBox.value = target.href;
      urlBox.hidden = false;
      urlBox.select();
    }
  });
  translate();
  $(".paste").hidden = false;
})();
