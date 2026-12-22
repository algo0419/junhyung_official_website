// Print a few stray comments as small independent pages. Visiting the house
// (or finding one of the links) should never require the whole archive.
export function* clippings({ entries, comments, postPath, esc, label }) {
  const byId = new Map(comments.map(c => [c.id, c]));
  const pick = id => byId.get(id);
  const day = c => c.date.replaceAll("-", ".");
  const text = c => label(c.ko, c.en);
  const languages = fn => ["ko", "en"].map(lang =>
    `<span data-reading="${lang}" lang="${lang}">${fn(lang)}</span>`).join("");
  const link = (href, body, cls = "") =>
    `<a${cls ? ` class="${cls}"` : ""} href="${href}" data-keep-lang>${body}</a>`;
  const source = (c, body = day(c) + " · " + c.time) =>
    link("../archive.html?id=" + c.id, body, "source");
  const hand = '<img src="../assets/mosaic/hand.right.gif" width="20" height="22" alt="">';
  const next = (file, ko, en) => link(file, hand + " " + label(ko, en), "turn");

  function sheet(slug, style, title, html) {
    return ["attic/" + slug + ".html", `<!doctype html>
<!-- Printed from the Stay Tune archive by node scripts/print.js -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${esc(title)} · Stay Tune</title>
  <link rel="icon" href="../assets/mosaic/hand.right.gif">
  <link rel="stylesheet" href="../style.css">
  <link rel="stylesheet" href="clippings.css">
  <script src="../reading.js"></script>
  <script src="../language.js" defer></script>
</head>
<body class="${style}">
  <nav>${link("../index.html", label("« 대문", "« Home"))}
    <a class="language" href="?lang=ko" hidden>한국어</a></nav>
  <main>
    ${html}
  </main>
</body>
</html>
`];
  }

  // The backup has the corrected paragraph. Only the withdrawn clause is
  // quoted in the author's reply. Mark the earlier reading as a reconstruction.
  const post = entries.get("223545932736");
  const paragraph = post.blocks[8];
  const reply = pick("c202408-1-006");
  const later = pick("c202408-1-007");
  const name = pick("c202408-1-013");
  const quoted = {
    ko: [...reply.ko.matchAll(/'([^']+)'/g)].map(m => m[1]),
    en: [...reply.en.matchAll(/“([^”]+)”/g)].map(m => m[1])
  };
  const passage = corrected => languages(lang => {
    const ko = lang === "ko";
    const old = quoted[lang][0];
    const replacement = ko ? quoted.ko[1] :
      paragraph.en.match(/who (at approximately .*? of a cerebral hemorrhage), was the Second Coming/)[1];
    const [lead, tail] = paragraph[lang].split(replacement);
    if (!tail) throw new Error("Missing correction in " + post.id);
    const words = corrected ? replacement : old[0].toLowerCase() + old.slice(1);
    const byline = ko ? "조준형" : "Junhyung Cho";
    const rest = corrected ? esc(tail).replace(byline, source(name, byline)) : esc(tail);
    const tag = corrected ? "ins" : "del";
    return esc(lead) + `<${tag}>${esc(words)}</${tag}>` + rest;
  });
  const issue = (date, no) => `<header class="mast">
      <time>${day(date)}</time><b>Stay Tune</b><span>${no}</span>
    </header>`;
  const headline = `<h1>${label(post.title, post.titleEn)}</h1>`;
  const bowl = '<img class="bowl" src="../assets/bowl.svg" alt="" width="160" height="121">';
  yield sheet("broth", "press", "초판 · First edition", `${issue(post, "初 版")}
    ${headline}
    <p class="slug">${label("정정 전 · 작성자의 답글에 인용된 문구로 복원", "Before correction · Reconstructed from the author’s reply")}</p>
    <blockquote>${bowl}${passage(false)}</blockquote>
    <footer>${next("erratum.html", "다음 날, 글쓴이의 답글", "The author replies the next day")}</footer>`);

  const apology = languages(lang => {
    const [old, correction] = quoted[lang];
    return esc(reply[lang]).replace(esc(old), `<del>${esc(old)}</del>`)
      .replace(esc(correction), `<ins>${esc(correction)}</ins>`);
  });
  yield sheet("erratum", "press erratum", "바로잡습니다 · Correction", `${issue(reply, "訂 正")}
    <h1>${label("바로잡습니다", "Correction")}</h1>
    <p class="slug">${label("글쓴이의 답글", "Author’s reply")} · ${source(reply)}</p>
    <blockquote>${apology}</blockquote>
    <footer>${link("broth.html", label("« 초판", "« First edition"))}
      ${next("reprint.html", "수정된 본문 확인", "See the corrected text")}</footer>`);

  // Quote just the sentence about the doctrine, without the contact link.
  const ps = label(later.ko.match(/하나님의교회[^.]+\./)[0], later.en.match(/I’d like to learn[^.]+\./)[0]);
  yield sheet("reprint", "press reprint", "정정판 · Second edition", `${issue(reply, "再 版")}
    ${headline}
    <p class="slug">${label("정정 후", "After correction")} · ${link("../" + postPath(post), label("글 전문", "Full article"))}</p>
    <blockquote>${passage(true)}</blockquote>
    <aside><b>P.S.</b> ${source(later, later.time)} &nbsp; “${ps}”</aside>
    <footer>${link("broth.html", label("« 초판과 비교", "« Compare the first edition"))}
      ${link("erratum.html", label("정정문", "Correction"))}</footer>`);

  const traveler = pick("c202107-1-013");
  yield sheet("one-way", "rail", "편도 승차권 · One way", `<article>
      <div class="ticket">
        <header>${label("보통 승차권", "Ordinary ticket")}<b>STAY TUNE</b>${label("편도", "ONE WAY")}</header>
        <h1>${label("대전", "Daejeon")} <span>⟶</span> 2019</h1>
        <div class="punch">${label("검표", "USED")}</div>
        <p>${label("발매", "Issued")} &nbsp; ${source(traveler)}</p>
      </div>
      <div class="stub">KST <b>2019</b> № 0713</div>
    </article>
    <blockquote>${text(traveler)}</blockquote>`);

  const candy = pick("c202406-1-004");
  const order = languages(lang => {
    const [handle, ...items] = candy[lang].split(/ (?=뭐\?|What\?)/);
    const lines = items.map((phrase, i) =>
      `<span class="item"><i aria-hidden="true">${String(i + 1).padStart(2, "0")}</i> ${esc(phrase)}</span>`);
    return esc(handle) + " " + lines.join(" ");
  });
  yield sheet("order", "candy", "주문서 · Order No. 004", `<header>STAY TUNE &nbsp; No. 004</header>
    <h1>${label("주 문 서", "ORDER SLIP")}</h1>
    <time>${day(candy)} ${candy.time}</time>
    <blockquote>${order}</blockquote>
    <footer><b>${label("합계", "TOTAL")} &nbsp; 40</b>
      <div class="barcode"></div>${source(candy, label("답글 원본", "Original reply"))}</footer>`);

  const poem = pick("c202406-1-034");
  const finis = pick("c202406-1-035");
  const folio = page => `<header>${label("세계 문학 전집", "World Literature")} <i>❦</i> Vol. VI · ${page}</header>`;
  const verse = languages(lang => {
    const [title, ...lines] = poem[lang].split("\n");
    return `<b>${esc(title)}</b>\n` + lines.map((line, i) => {
      if (line === "~") return line;
      const take = lang === "ko" ? 1 : poem.enMarks[i][1] - poem.enMarks[i][0];
      return `<span class="verse"><strong>${esc(line.slice(0, take))}</strong>${esc(line.slice(take))}</span>`;
    }).join("\n");
  });
  yield sheet("atlas", "folio", "세계 문학 전집 · Vol. VI", `${folio("i")}
    <h1>${verse}</h1>
    <footer>${source(poem)}
      ${next("leaf.html", "50초 후", "50 seconds later")}</footer>`);
  yield sheet("leaf", "folio finis", "세계 문학 전집 · Vol. VI, ii", `${folio("ii")}
    <h1>${text(finis)}</h1>
    <div class="flourish">Finis.</div>
    <footer>${link("atlas.html", label("« 앞 장", "« Previous leaf"))}
      ${source(finis)}</footer>`);

  const motto = pick("c202412-1-012");
  const lyrics = pick("c202508-1-003");
  yield sheet("side-b", "record", "Side B · Silent Stereo", `<article>
      <div class="disc"><i class="cut lp"></i>
        <h1>SIDE B</h1>
        <blockquote>${text(motto)}</blockquote>
        ${source(motto)}
      </div>
      <section>
        <header>STAY TUNE <small>◉ SILENT STEREO ◉</small></header>
        <blockquote>${text(lyrics)}</blockquote>
        <footer>${label("가사", "Lyrics")} &nbsp; ${source(lyrics)}</footer>
      </section>
    </article>`);
}
