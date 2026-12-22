(() => {
  const { query, lang, t, keepPlace } = window.reading;
  const view = document.documentElement.dataset.view;
  const book = document.body.dataset.book;
  const both = view === "both";
  document.body.classList.toggle("parallel", both && !!book);

  // Bind the current language to real links, including file: links.
  for (const a of document.querySelectorAll("[data-read], [data-here]")) {
    const url = new URL(a.href);
    if (a.hasAttribute("data-here") || a.closest(".parts")) url.search = location.search;
    else {
      url.searchParams.set("lang", lang);
      if (both && /\/(books|posts)\/(?!all\.html)/.test(url.pathname)) url.searchParams.set("compare", "1");
    }
    a.href = url.href;
  }
  for (const a of document.querySelectorAll("[data-lang]")) {
    const code = a.dataset.lang;
    const url = new URL(location.href);
    url.searchParams.set("lang", code === "both" ? lang : code);
    if (code === "both") url.searchParams.set("compare", "1");
    else url.searchParams.delete("compare");
    if (book) url.hash = "";
    a.href = url.href;
    if (code === (book ? view : lang)) a.setAttribute("aria-current", "page");
  }

  if (document.body.classList.contains("chronology")) {
    document.title = t("글 전체 목록", "All posts") + " · Stay Tune";
    return;
  }

  if (!book) {
    document.title = t("그림 목차", "Illustrated Index") + " · Stay Tune";
    const draw = document.querySelector("[data-draw]");
    const pool = document.querySelectorAll(".postage");
    const picker = document.querySelector("[data-pick]");
    const picking = query.get("pick") === "1";
    picker.hidden = false;
    if (picking) {
      document.body.classList.add("picking");
      const heading = t("방명록에 붙일 우표", "Choose a guestbook stamp");
      document.title = heading + " · Stay Tune";
      document.querySelector("h1").textContent = heading;
      picker.textContent = t("« 방명록으로", "« Back to guestbook");
      picker.href = "guestbook.html?lang=" + lang + "#guest-form";
      for (const a of pool) {
        a.href = "guestbook.html?lang=" + lang + "&stamp=" + a.dataset.post + "#guest-form";
      }
    } else {
      picker.href = "books.html?pick=1&lang=" + lang;
    }
    const shuffle = () => { draw.href = pool[Math.floor(Math.random() * pool.length)].href; };
    shuffle();
    draw.hidden = false;
    window.addEventListener("pageshow", shuffle);
    return;
  }

  document.title = document.querySelector("h1 [lang=" + lang + "]").textContent + " · Stay Tune";
  keepPlace(document.querySelector(".languages"));
  const picture = document.querySelector(".plate");
  if (picture) {
    picture.title = t("이 장면이 나오는 문단으로", "Find this scene in the text") + " · " + picture.title;
    picture.setAttribute("aria-label", picture.title);
    const sign = document.createElement("a");
    sign.href = "guestbook.html?lang=" + lang + "&stamp=" + book + "#guest-form";
    sign.textContent = t("이 글 우표로 방명록 쓰기", "Sign the guestbook with this stamp");
    document.querySelector(".book-foot").append(" · ", sign);
  }

  // Only a reader following the results of an archive query needs all
  // 191 posts. Preserve the static page and its links if it cannot load.
  if (query.get("from") === "archive") {
    for (const src of ["book-routes.js", "archive-data.js", "archive.js"]) {
      const script = document.createElement("script");
      script.async = false;
      script.src = src;
      document.head.append(script);
    }
  }
})();
