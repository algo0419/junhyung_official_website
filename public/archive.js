(() => {
  const { query, lang, t, keepPlace } = window.reading;
  const book = document.body.dataset.book;
  const catalog = document.querySelector("#catalog");
  const data = window.stayTune;
  if (!data?.posts || !data.comments) {
    if (!book) catalog.textContent = t("자료를 불러오지 못했습니다. 페이지를 새로 고쳐 주세요.", "The archive could not be loaded. Please reload this page.");
    return;
  }

  // Always treat text recovered from the backup as text, including search hits.
  function node(tag, className, ...children) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.append(...children);
    return el;
  }
  function link(href, label, active = false) {
    const a = node("a", "", label);
    a.href = href;
    if (active) a.setAttribute("aria-current", "page");
    return a;
  }
  const routes = new Map(data.posts.map(({ id }) =>
    [id, window.bookRoutes?.[id] || "posts/" + id + ".html"]));
  const archive = options => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries({ lang, ...options })) {
      if (value) params.set(key, value);
    }
    const route = routes.get(params.get("id"));
    if (typeof route === "string") {
      params.delete("id");
      return route + "?" + params;
    }
    return "archive.html?" + params;
  };

  const id = book || query.get("id");
  if (!book && routes.has(id)) {
    // Keep existing citations to archive.html?id=…#pN working.
    const url = new URL(routes.get(id), document.baseURI);
    url.search = location.search;
    url.searchParams.delete("id");
    if (["q", "year", "month", "category", "sort"].some(key => query.has(key))) {
      url.searchParams.set("from", "archive");
    }
    url.hash = location.hash;
    location.replace(url.href);
    return;
  }
  const post = data.posts.find(item => item.id === id);
  const comment = data.comments.find(item => item.id === id);
  const entry = post || comment;
  const comments = !!comment || (!post && query.get("type") === "comments");
  const section = comments ? { type: "comments" } : {};
  const collection = comments ? data.comments : data.posts;
  const label = comments ? t("댓글·답글", "Comments") : t("글", "Posts");
  const both = !!entry && query.get("compare") === "1";
  const comparing = both ? { compare: "1" } : {};
  const locale = both ? ["ko", "en"] : [lang];
  const kind = item => item.kind === "reply" ? t("답글", "Reply") : t("댓글", "Comment");
  const title = item => t(item.title, item.titleEn) || item.title;
  const category = item => t(item.category, item.categoryEn) || item.category;
  const date = item => {
    const time = node("time", "", item.date.replaceAll("-", "."));
    time.dateTime = item.date;
    return time;
  };

  // The same URL parameters drive the index, a filtered reading sequence and
  // the return link, so opening a result in a new tab retains its neighbors.
  const years = [...new Set(collection.map(item => item.date.slice(0, 4)))].sort();
  const categories = new Map(data.posts.map(item => [item.category, category(item)]));
  const filters = {
    year: years.includes(query.get("year")) ? query.get("year") : "",
    month: /^(0[1-9]|1[0-2])$/.test(query.get("month")) ? query.get("month") : "",
    category: !comments && categories.has(query.get("category")) ? query.get("category") : "",
    sort: query.get("sort") === "oldest" ? "oldest" : "",
    q: (query.get("q") || "").trim().slice(0, 120)
  };
  const fieldText = block => [block.ko, block.en, block.alt, block.url];
  function searchable(item) {
    if (item.kind) return [item.ko, item.en];
    return [item.title, item.titleEn, item.category, item.categoryEn,
      ...item.blocks.flatMap(block => block.table ? block.table.flat().flatMap(fieldText) : fieldText(block))];
  }
  const normalize = text => text.toLowerCase().normalize("NFC").replace(/\s+/g, " ");
  let needle = normalize(filters.q);
  const contains = text => text && normalize(text).includes(needle);
  function matches(item) {
    return (!filters.year || item.date.startsWith(filters.year))
      && (!filters.month || item.date.slice(5, 7) === filters.month)
      && (!filters.category || item.category === filters.category)
      && (!needle || searchable(item).some(contains));
  }
  if (entry && !matches(entry)) {
    for (const key in filters) filters[key] = "";
    needle = "";
  }
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replaceAll(" ", "\\s+");
  const pattern = needle ? new RegExp(escaped, "iu") : null;
  const stamp = item => item.date + (item.time || "") + item.id;
  const rows = collection.filter(matches).sort((a, b) => stamp(b).localeCompare(stamp(a)));
  if (filters.sort) rows.reverse();
  const position = rows.indexOf(entry);
  const size = 15;
  const lastPage = Math.max(1, Math.ceil(rows.length / size));
  const requested = parseInt(query.get("page"), 10) || 1;
  const page = entry ? Math.floor(position / size) + 1 : Math.min(Math.max(requested, 1), lastPage);
  const first = (page - 1) * size;
  const list = { ...section, ...filters };
  const current = entry ? { ...list, ...comparing, id } : { ...list, page };
  const read = item => archive({ ...list, ...comparing, id: item.id,
    from: routes.has(item.id) ? "archive" : "" });
  const back = archive({ ...list, page }) + "#row-" + id;
  const random = rows[Math.floor(Math.random() * rows.length)];

  function languageLinks() {
    const nav = node("nav", "languages");
    nav.setAttribute("aria-label", t("언어", "Language"));
    for (const [code, caption] of [["ko", "한국어"], ["en", "English"]]) {
      const a = link(archive({ ...current, lang: code, compare: "" }), caption, lang === code && !both);
      a.lang = a.hreflang = code;
      nav.append(a);
    }
    if (entry) {
      nav.append(link(archive({ ...current, compare: "1" }), t("나란히", "Both"), both));
      keepPlace(nav);
    }
    return nav;
  }

  // The static page already has its full text and language links.
  // Use precisely the same filtered order and page number as the catalog.
  if (book) {
    if (!post) return;
    document.querySelector(".toolbar > a").replaceWith(link(back, t("« 목록", "« Results")));
    document.querySelector(".steps").replaceChildren(neighbor(-1), neighbor(1));
    document.querySelector(".browse").replaceChildren(neighbor(-1),
      link(back, label + " " + (position + 1) + " / " + rows.length), neighbor(1));
    if (needle) {
      for (const el of document.querySelectorAll(".passage p, .table [lang], h1 [lang]")) {
        highlight(el);
      }
    }
    return;
  }

  const path = document.querySelector(".path");
  path.setAttribute("aria-label", t("현재 위치", "Location"));
  path.replaceChildren(link("index.html", t("홈", "Home")), " » ",
    link("writing.html", t("글 선집", "Writing")), " » ", link(archive(), t("자료실", "Archive")));
  const tour = document.querySelector(".ring");
  if (lang === "ko") {
    tour.setAttribute("aria-label", "홈페이지 둘러보기");
    const ko = ["« 이전", "홈", "전체 지도", "아무 곳이나", "다음 »"];
    [...tour.children].forEach((a, i) => { a.textContent = ko[i]; });
  }

  function menus() {
    const tabs = node("nav", "tabs");
    tabs.setAttribute("aria-label", t("자료 종류", "Collections"));
    for (const [type, name, count] of [["", t("글", "Posts"), data.posts.length],
      ["comments", t("댓글·답글", "Comments"), data.comments.length]]) {
      const a = link(archive({ type, q: filters.q, sort: filters.sort }), name, !!type === comments);
      a.append(" ", node("b", "", String(count)));
      tabs.append(a);
    }
    const album = link("books.html?lang=" + lang, t("그림 목차", "Illustrated index"));
    album.className = "illustrated";
    tabs.append(album);
    const drawer = document.querySelector(".drawer");
    if (random) {
      const text = t("아무거나 한 장", "Draw a slip");
      drawer.href = read(random);
      drawer.title = text;
      drawer.setAttribute("aria-label", text);
      tabs.append(link(read(random), text));
    }
    catalog.append(tabs);
    const dates = node("nav", "years");
    dates.setAttribute("aria-label", t("연도", "Year"));
    for (const year of ["", ...years]) {
      dates.append(link(archive({ ...list, year }), year || t("전체", "All years"), year === filters.year));
    }
    catalog.append(dates);

    const form = node("form", "search");
    form.setAttribute("role", "search");
    form.action = "archive.html";
    for (const [name, value] of Object.entries({ lang, ...section, year: filters.year })) {
      if (value) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        form.append(input);
      }
    }
    function select(name, aria, options) {
      const input = document.createElement("select");
      input.name = name;
      input.setAttribute("aria-label", aria);
      for (const [key, value] of options) input.add(new Option(value, key));
      input.value = filters[name];
      form.append(input);
    }
    const months = Array.from({ length: 12 }, (_, i) => [String(i + 1).padStart(2, "0"),
      t((i + 1) + "월", new Date(2000, i).toLocaleString("en", { month: "short" }))]);
    select("month", t("월", "Month"), [["", t("모든 달", "Month")], ...months]);
    if (!comments) select("category", t("분류", "Category"), [["", t("모든 분류", "Category")],
      ...[...categories].sort((a, b) => a[1].localeCompare(b[1], lang))]);
    select("sort", t("정렬", "Order"), [["", t("최신순", "Newest")], ["oldest", t("오래된순", "Oldest")]]);
    const search = document.createElement("input");
    search.type = "search";
    search.name = "q";
    search.maxLength = 120;
    search.value = filters.q;
    search.placeholder = t("한글·영문 검색", "Korean or English");
    search.setAttribute("aria-label", t("한글과 영어로 본문 검색", "Search full text in Korean and English"));
    form.append(search, node("button", "", t("찾기", "Search")));
    catalog.append(form);
  }

  function mark(text) {
    const piece = document.createDocumentFragment();
    const i = needle ? text.toLowerCase().indexOf(needle) : -1;
    if (i < 0) piece.append(text);
    else piece.append(text.slice(0, i), node("mark", "", text.slice(i, i + needle.length)), text.slice(i + needle.length));
    return piece;
  }
  function excerpt(text) {
    const clean = text.trim().replace(/\s+/g, " ");
    const start = Math.max(0, (needle ? normalize(clean).indexOf(needle) : 0) - 28);
    const end = start + Math.max(100, needle.length + 55);
    return (start ? "…" : "") + clean.slice(start, end) + (end < clean.length ? "…" : "");
  }
  function result(item) {
    const row = node("li", "row");
    row.id = "row-" + item.id;
    const when = date(item);
    if (comments) when.append(node("small", "", item.time));
    const line = comments ? excerpt(item[lang]) : title(item);
    const entryLink = link(read(item), mark(line));
    // Give the silent reply a visible link without adding words to the reply itself.
    if (comments && /^[\s\u3164]*$/u.test(line)) {
      entryLink.prepend("[ ");
      entryLink.append(" ]");
      entryLink.setAttribute("aria-label", t("빈 답글 열기", "Open blank reply"));
    }
    const subject = node("div", "subject", entryLink);
    if (needle && !contains(line)) {
      const match = searchable(item).find(contains);
      if (match) subject.append(node("small", "match", mark(excerpt(match))));
    }
    const group = comments ? kind(item) : link(archive({ ...list, category: item.category }), category(item));
    row.append(when, subject, node("small", "group", group));
    const illustrated = !comments && window.postage?.byId.get(item.id);
    if (illustrated) {
      row.classList.add("illustrated-row");
      row.append(window.postage.link(illustrated, read(item)));
    }
    return row;
  }

  function pagination() {
    const nav = node("nav", "pages");
    nav.setAttribute("aria-label", t("목록 페이지", "Result pages"));
    const at = (n, text) => link(archive({ ...list, page: n }), text, page === n);
    if (page > 1) nav.append(at(page - 1, "« " + t("이전", "Prev")));
    for (let i = 1; i <= lastPage; i++) {
      const distance = Math.abs(page - i);
      if (i === 1 || i === lastPage || distance <= 2) nav.append(at(i, String(i)));
      else if (distance === 3) nav.append("…");
    }
    if (page < lastPage) nav.append(at(page + 1, t("다음", "Next") + " »"));
    return nav;
  }
  function index() {
    path.append(languageLinks());
    const brand = t("자료실", "Archive");
    document.querySelector(".mast small").textContent = brand;
    document.title = "Stay Tune " + brand + " · " + label;
    const allYears = [...data.comments, ...data.posts].map(item => item.date.slice(0, 4)).sort();
    const seal = document.querySelector(".stamp");
    seal.querySelector("span").textContent = allYears[0] + "–" + allYears.at(-1);
    seal.href = archive({ id: "223892947584" }) + "#p32";
    seal.title = t("디지털 고고학자를 위한 기록", "A record for future digital archaeologists");
    seal.setAttribute("aria-label", seal.title);
    if (id) catalog.append(node("p", "notice", t("해당 기록을 찾지 못했습니다.", "That entry could not be found.")));
    menus();
    const reset = link(archive(section), t("처음부터", "Reset"));
    if (!rows.length) {
      catalog.append(node("p", "notice", t("일치하는 기록이 없습니다.", "No entries found."), " ", reset));
      return;
    }
    const summary = node("p", "summary");
    const range = (first + 1) + "–" + Math.min(first + size, rows.length);
    summary.append(t("총 " + rows.length + "건 중 " + range, range + " of " + rows.length), " · ",
      t(page + " / " + lastPage + "쪽", "Page " + page + " of " + lastPage));
    if (!comments) summary.append(" · ", link("posts/all.html?lang=" + lang, t("전체 목록", "All titles")));
    if (Object.values(filters).some(Boolean)) summary.append(" · ", reset);
    catalog.append(summary, node("ul", "results", ...rows.slice(first, first + size).map(result)), pagination());
  }

  // The only network resources loaded inside an entry are its own media files.
  function destination(raw) {
    if (!raw) return;
    let url;
    try { url = new URL(raw); } catch { return; }
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return;
    if (["blog.naver.com", "m.blog.naver.com"].includes(url.hostname)) {
      const number = url.pathname.match(/^\/algo7112\/(\d+)/)?.[1] ||
        (url.searchParams.get("blogId") === "algo7112" && url.searchParams.get("logNo"));
      if (data.posts.some(item => item.id === number)) return archive({ id: number, ...comparing });
    }
    return url.href;
  }

  // A match can start in plain text and end inside a link or a bold run.
  // Split only the text nodes touched by the match, keeping their wrappers.
  function highlight(root) {
    if (!pattern) return;
    const match = pattern.exec(root.textContent);
    if (!match) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const end = match.index + match[0].length;
    let pos = 0, text = walker.nextNode();
    while (text && pos < end) {
      const next = walker.nextNode();
      const from = Math.max(0, match.index - pos), to = Math.min(text.length, end - pos);
      pos += text.length;
      if (to > from) text.replaceWith(text.data.slice(0, from),
        node("mark", "", text.data.slice(from, to)), text.data.slice(to));
      text = next;
    }
  }

  function passage(block, code, tag = "p") {
    const href = destination(block.url);
    const piece = node(tag);
    const body = href ? link(href, "") : piece;
    if (href) piece.append(body);
    for (const [text, wrappers] of stayTuneRuns(block, code)) {
      body.append(wrappers.reduce((value, [tag, cls]) => node(tag, cls, value), text));
    }
    if (href && !body.textContent) body.textContent = href;
    highlight(piece);
    piece.lang = block[code] ? code : "ko";
    return piece;
  }

  function table(rows) {
    const table = node("table");
    for (const [r, row] of rows.entries()) {
      const tr = table.insertRow();
      for (const [c, cell] of row.entries()) {
        const td = node(r && c ? "td" : "th");
        if (td.tagName === "TH") td.scope = r ? "row" : "col";
        td.append(passage(cell, locale[0], "div"));
        if (both && cell.en && cell.en !== cell.ko) td.append(passage(cell, "en", "div"));
        tr.append(td);
      }
    }
    const box = node("div", "table", table);
    box.tabIndex = 0;
    return box;
  }

  function content(block, index) {
    const section = node("div", "block");
    section.id = "p" + (index + 1);
    const file = block.image || block.video;
    if (file && /^archive-media\/[\w.-]+\.(?:jpe?g|webp|png|mp4)$/i.test(file)) {
      if (block.video) {
        const video = node("video", "", link(file, t("영상 보기", "Open video")));
        video.preload = "none";
        video.controls = true;
        if (/^archive-media\/[\w.-]+\.(?:jpe?g|webp|png)$/i.test(block.poster)) video.poster = block.poster;
        video.playsInline = true;
        video.src = file;
        section.append(video);
      } else {
        const image = new Image();
        image.alt = block.alt || t("사진 크게 보기", "Open full-size image");
        image.loading = "lazy";
        if (block.width && block.height) {
          image.width = block.width;
          image.height = block.height;
        }
        image.src = file;
        section.append(link(file, image));
      }
    } else if (block.rule) section.append(node("hr"));
    else if (block.table) section.append(table(block.table));
    else {
      section.classList.add("passage");
      if (block.layout) section.classList.add(...block.layout.split(" "));
      for (const code of locale) section.append(passage(block, code));
    }
    return section;
  }

  function neighbor(direction) {
    const item = rows[position + direction];
    const label = direction < 0 ? t("« 이전", "« Prev") : t("다음 »", "Next »");
    if (!item) return node("span", "disabled", label);
    const a = link(read(item), label);
    a.title = comments ? item.date + " " + item.time : title(item);
    return a;
  }

  function reader() {
    document.querySelector(".mast").remove();
    document.body.className = both ? "reading parallel" : "reading";
    const toolbar = node("div", "toolbar", link(back, t("« 목록", "« Index")), languageLinks(),
      node("nav", "steps", neighbor(-1), neighbor(1)));
    const meta = node("div", "meta", date(entry));
    if (post) meta.append(link(archive({ category: post.category }), category(post)));
    else meta.append(comment.time);
    const permalink = link(archive({ id, ...comparing }), t("고유 주소", "Permalink"));
    const heading = node("h1");
    if (post) {
      for (const code of locale) heading.append(passage({ ko: post.title, en: post.titleEn }, code, "span"));
    } else heading.textContent = kind(comment);
    document.title = (post ? title(post) : kind(comment) + " · " + entry.date) + " · Stay Tune";
    const article = node("article", post?.category.startsWith("시") ? "poem" : "", meta, heading);
    if (post && (lang === "en" || both)) {
      article.append(node("small", "credit", t("영문은 기계 번역을 사용했습니다.", "English text translated with machine assistance.")));
    }
    const blocks = post ? post.blocks : [comment];
    if (blocks.length === 0) {
      article.append(node("p", "notice", t("백업에는 공유 글의 제목만 남아 있습니다.", "Only the title of this repost was saved.")));
    }
    blocks.forEach((block, i) => article.append(content(block, i)));
    const end = node("div", "end", permalink);
    if (post) {
      const original = link("https://blog.naver.com/algo7112/" + post.id, t("네이버 원문 ↗", "Original on Naver ↗"));
      original.hreflang = "ko";
      end.append(original);
    }
    article.append(end);
    const place = link(back, label + " " + (position + 1) + " / " + rows.length);
    const foot = node("nav", "browse", neighbor(-1), place, neighbor(1));
    catalog.append(toolbar, article, foot);
  }

  catalog.replaceChildren();
  if (entry) reader();
  else index();
})();
