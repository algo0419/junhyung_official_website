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

  const { query, lang, t } = window.reading;
  const saved = query.get("cut")?.split(".");
  const chosen = piles.map((pile, i) => pile[Number(saved?.[i])] ? Number(saved[i]) : 0);
  const $ = s => document.querySelector(s);

  // Every arrangement is a document address. Back undoes a cut, and a link
  // sent to someone else opens the same three sentences in the same order.
  function url(lines) {
    const target = new URL("collage.html", location.href);
    target.searchParams.set("cut", lines.join("."));
    target.searchParams.set("lang", lang);
    return target.href;
  }
  function replace(index) {
    // The last item in each pile is reserved for the birds on the wire.
    const n = piles[index].length - 1;
    const current = chosen[index];
    const r = Math.floor(Math.random() * (current < n ? n - 1 : n));
    return r >= current ? r + 1 : r;
  }

  // Tear each sentence at spaces, retaining continuous text for copying.
  for (const [i, strip] of document.querySelectorAll(".clippings > div").entries()) {
    const [id, date, ko, en, paragraph] = piles[i][chosen[i]];
    const source = strip.querySelector(".date");
    const route = window.bookRoutes[id];
    source.href = (route ? route + "?" : "archive.html?id=" + id + "&") + "lang=" + lang + "#p" + paragraph;
    source.textContent = date;
    source.title = t("이날의 글 읽기", "Read the post");
    const line = strip.querySelector(".line");
    const words = t(ko, en).split(" ");
    line.replaceChildren();
    if (words.length > 7 || t(ko, en).length > 39) line.classList.add("long");
    words.forEach((word, n) => {
      const scrap = document.createElement("span");
      scrap.textContent = word;
      if (n) line.append(" ");
      line.append(scrap);
    });
    line.title = t("이 줄만 바꾸기", "Replace this line");
    line.href = url(chosen.map((item, j) => i === j ? replace(j) : item));
  }
  $("#new-cut").href = url(chosen.map((_, i) => replace(i)));
  $("#new-cut").hidden = false;
  $(".instructions").hidden = false;
  const copy = $("#copy-cut");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(url(chosen));
      copy.textContent = t("복사했어요!", "Copied!");
    } catch {
      const input = $("#cut-url");
      input.value = url(chosen);
      input.hidden = false;
      input.select();
    }
  });
})();
