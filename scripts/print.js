import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { volumes } from "./volumes.js";
import { clippings } from "./clippings.js";
import { issues, pathToPiece, printIssues, writingIndex } from "./issues.js";
import "../public/typography.js";

// Make ordinary HTML files. A bookmarked essay needs neither the rest of
// the archive nor a running server. All copy comes from the bilingual backup.
const root = new URL("../public/", import.meta.url);
const raw = readFileSync(new URL("archive-data.js", root), "utf8").trim();
const { posts, comments } = JSON.parse(raw.slice("window.stayTune = ".length, -1));
const entries = new Map(posts.map(post => [post.id, post]));
const books = volumes.flatMap(([volume, ko, en, rows]) =>
  rows.map(([id, slug, ink, line, cell], slot) => ({
    post: entries.get(id), volume, ko, en, slug, line, ink, cell: cell ?? slot
  })));
const routes = new Map(books.map(({ post, slug }) => [post.id, "books/" + slug + ".html"]));
const site = "https://junhyungcho.vercel.app/";
const postPath = post => routes.get(post.id) || "posts/" + post.id + ".html";
const path = book => postPath(book.post);
const chronological = [...posts].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id));
const num = n => String(n).padStart(2, "0");
const esc = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const pair = (ko, en) => `<span lang="ko">${esc(ko)}</span><span lang="en">${esc(en)}</span>`;
const label = (ko, en) => `<span class="local">${pair(ko, en)}</span>`;
const date = post => `<time datetime="${post.date}">${post.date.replaceAll("-", ".")}</time>`;
const title = book => label(book.post.title, book.post.titleEn);
const nav = (href, text) => `<a data-read href="${href}">${text}</a>`;

function framing({ volume, cell }) {
  // The small inset keeps adjacent pictures out at fractional zoom levels.
  const x = [1, 50, 99][cell % 3];
  const y = (volume === "science" ? [1.8, 48.4, 95] : [1, 50, 99])[Math.floor(cell / 3)];
  return { x, y, height: volume === "science" ? 327 : 312 };
}

function art(book) {
  const { volume, ink } = book;
  const { x, y, height } = framing(book);
  return `--cover:url(assets/folio-${volume}.webp);--at:${x}% ${y}%;${height === 312 ? "" : `--height:${height}%;`}--dye:#${ink}`;
}

// Package the same CSS crops as a single small WebP in catalogue order.
// ImageMagick is needed only when the original sheets or their ordering change.
function thumbnails() {
  const args = [];
  for (const [volume] of volumes) {
    args.push("(", "assets/folio-" + volume + ".webp");
    for (const book of books.filter(b => b.volume === volume)) {
      const { x, y, height } = framing(book);
      const w = Math.round(1536 / 3.12), h = Math.round(102400 / height);
      const left = Math.round((1536 - w) * x / 100), top = Math.round((1024 - h) * y / 100);
      args.push("(", "-clone", "0", "-crop", `${w}x${h}+${left}+${top}`, "+repage", "-thumbnail", "216x144!", ")");
    }
    args.push("-delete", "0", "+append", ")");
  }
  execFileSync("magick", [...args, "-append", "-strip", "-quality", "79", "assets/postage.webp"],
    { cwd: fileURLToPath(root) });
}

function source(link) {
  const url = new URL(link);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
    throw new Error("Invalid link in archive");
  }
  if (["blog.naver.com", "m.blog.naver.com"].includes(url.hostname)) {
    const id = url.pathname.match(/^\/algo7112\/(\d+)/)?.[1] ||
      (url.searchParams.get("blogId") === "algo7112" && url.searchParams.get("logNo"));
    if (entries.has(id)) return postPath(entries.get(id));
  }
  return url.href;
}

function prose(block, tag = "p") {
  const href = block.url && esc(source(block.url));
  return ["ko", "en"].map(lang => {
    let text = "";
    for (const [piece, wrappers] of stayTuneRuns(block, lang)) {
      text += wrappers.reduce((value, [tag, cls]) =>
        `<${tag}${cls ? ' class="' + cls + '"' : ""}>${value}</${tag}>`, esc(piece));
    }
    const body = href ? `<a${href.startsWith("http") ? "" : " data-read"} href="${href}">${text || href}</a>` : text;
    return `<${tag} lang="${lang}">${body}</${tag}>`;
  }).join("");
}

function table(rows) {
  return '<div class="table" tabindex="0"><table>' + rows.map((row, r) =>
    "<tr>" + row.map((cell, c) => {
      const tag = r && c ? "td" : "th";
      const scope = tag === "th" ? ' scope="' + (r ? "row" : "col") + '"' : "";
      return `<${tag}${scope}>${prose(cell, "div")}</${tag}>`;
    }).join("") + "</tr>").join("") + "</table></div>";
}

function block(b, index, chapters) {
  const n = index + 1;
  let content, type = "";
  if (b.image && /^archive-media\/[\w.-]+\.(?:jpe?g|png|webp)$/i.test(b.image)) {
    content = `<a href="${b.image}"><img src="${b.image}" width="${Number(b.width)}" height="${Number(b.height)}" alt="${esc(b.alt || "원본 사진 / Original photo")}" loading="lazy"></a>`;
  } else if (b.video && /^archive-media\/[\w.-]+\.mp4$/.test(b.video) && /^archive-media\/[\w.-]+\.jpg$/.test(b.poster)) {
    content = `<video controls playsinline preload="none" src="${b.video}" poster="${b.poster}"><a href="${b.video}">영상 보기 / Open video</a></video>`;
  } else if (b.table) content = table(b.table);
  else if (b.rule) content = "<hr>";
  else if (b.ko || b.en) {
    type = " passage" + (chapters.includes(n) ? " chapter" : "") + (b.layout ? " " + esc(b.layout) : "");
    content = prose(b);
  } else throw new Error("Unknown block " + n);
  return `<div id="p${n}" class="block${type}">${content}</div>`;
}

function description(post) {
  const passage = post.blocks.filter(b => b.ko && !b.url && !b.layout?.includes("caption"))
    .map(b => b.ko).join(" ").replace(/\s+/g, " ").trim();
  const summary = Array.from(passage);
  return summary.length > 145 ? summary.slice(0, 144).join("").trimEnd() + "…" :
    passage || post.category + " · " + post.title + " · " + post.date;
}

// Several reposts have the same title and publication date.
function postHead(post) {
  const peers = posts.filter(other => other.title === post.title);
  const suffix = peers.length > 1 ? " · " + post.date + " (" + (peers.indexOf(post) + 1) + "/" + peers.length + ")" : "";
  return head(post.title + suffix, postPath(post), description(post));
}

const head = (title, file = "books.html", summary = "") => `<!doctype html>
<!-- Generated by node scripts/print.js from the Stay Tune archive. -->
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="referrer" content="no-referrer">
  ${file.includes("/") ? '<base href="../">\n  ' : ""}<title>${esc(title)} · Stay Tune · 조준형</title>
  <meta name="author" content="Junhyung Cho">
  <link rel="canonical" href="${site + file}">
  ${summary ? '<meta name="description" content="' + esc(summary) + '">\n  ' : ""}<meta property="og:title" content="${esc(title)}">
  <link rel="icon" href="assets/mosaic/text.gif">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="archive.css">
  <link rel="stylesheet" href="books.css">
  <script src="reading.js"></script>
  <script src="books.js" defer></script>
  <script src="common.js" defer></script>
</head>`;

const languages = (book, file = "books.html") => `<nav class="languages" aria-label="언어 / Language">
      <a lang="ko" hreflang="ko" data-lang="ko" href="${book ? path(book) : file}?lang=ko">한국어</a>
      <a lang="en" hreflang="en" data-lang="en" href="${book ? path(book) : file}?lang=en">English</a>
${book ? `      <a data-lang="both" href="${path(book)}?compare=1">${label("나란히", "Both")}</a>` : ""}
    </nav>`;

const home = `<a href="index.html">${label("홈", "Home")}</a> · <a href="writing.html">Stay Tune</a> · ${nav("archive.html", label("자료실", "Archive"))}`;
const shelf = (book, text) => nav("books.html#" + book.slug, text);
const stamp = (book, n) => `<a data-read href="${path(book)}" class="postage" id="${book.slug}" data-post="${book.post.id}" style="${art(book)}">
        <span class="tile"><i class="picture"></i><b>${num(n + 1)}</b> ${date(book.post)}</span>
        ${title(book)}
      </a>`;

function contents() {
  return `${head("그림 목차 · Illustrated Index")}
<body class="album">
  <div class="binder" id="top">
    <nav class="path">${home} ${languages()}</nav>
    <main>
      <header class="album-head">
        <b>Stay Tune</b>
        <h1>${label("그림 목차", "Illustrated Index")}</h1>
        <div>조준형  &nbsp; ✦ &nbsp; JUNHYUNG CHO</div>
      </header>
      <nav class="volumes">
        ${volumes.map(([v, ko, en], i) => `<a href="#vol-${v}"><b>${num(i+1)}</b> ${label(ko,en)}</a>`).join("\n        ")}
      </nav>
      <p class="lucky"><span>${label("전 10권 · 90편", "10 volumes · 90 pieces")}</span>
        <a href="books.html?pick=1" data-pick hidden>${label("방명록에 우표 붙이기", "Pick a guestbook stamp")}</a>
        <a href="books/lightning.html" data-draw hidden>${label("제비뽑기", "Pick one at random")}</a></p>
      ${volumes.map(([v, ko, en], i) => `<section id="vol-${v}" class="collection">
        <h2><b>${num(i+1)}</b> ${label(ko,en)} <a href="#top">${label("목차 ↑", "Index ↑")}</a></h2>
        <div class="sheet">
        ${books.slice(9*i,9*i+9).map((book, j) => stamp(book, 9*i+j)).join("\n        ")}
        </div>
      </section>`).join("\n      ")}
    </main>
    <nav class="ring" aria-label="Junhyung’s site tour">
      <a href="archive.html" rel="prev">« Prev</a>
      <a href="index.html">Home</a>
      <a href="map.html">Site Map</a>
      <a href="map.html" data-random hidden>Random</a>
      <a href="fourth-floor.html" rel="next">Next »</a>
    </nav>
  </div>
</body>
</html>`;
}

// Read the route straight from the front page so the five stories stay in order.
const front = readFileSync(new URL("index.html", root), "utf8").replaceAll("\r\n", "\n");
const selection = front.match(/<nav class="first-reads"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
if (!selection) throw new Error("Missing selected articles on home page");
const picks = [...selection.matchAll(/href="(books\/[^"]+)"/g)].map(([, href]) =>
  books.find(book => path(book) === href));
if (!picks.length || picks.includes(undefined) || new Set(picks).size !== picks.length) {
  throw new Error("Check selected article links");
}

function nextPick(book) {
  const at = picks.indexOf(book);
  if (at === -1) return "";
  const next = picks[at + 1];
  const link = next ? nav(path(next), title(next) + " »") :
    nav("books.html", label("그림 목차로 »", "Illustrated Index »"));
  return `<nav class="next-pick"><b>${label("추천 글", "Selected Articles")} · ${at + 1}/${picks.length}</b> ${link}</nav>\n        `;
}

function page(book, index) {
  const { post, volume, line } = book;
  if (!post.blocks[line-1]?.ko) throw new Error("Check illustration link in " + book.slug);
  const chapters = post.blocks.flatMap((b, i) => /^\s*\d{1,2}\s*\.\s*$/.test(b.ko) ? [i+1] : []);
  const parts = chapters.length > 1 ? `<nav class="parts">${chapters.map(n =>
    nav(path(book) + "#p" + n, post.blocks[n-1].ko.replace(/\D/g, ""))).join(" · ")}</nav>` : "";
  const prev = books.at(index - 1), next = books[(index + 1) % books.length];
  const steps = `<nav class="steps">${nav(path(prev), label("« 이전", "« Prev"))}${nav(path(next), label("다음 »", "Next »"))}</nav>`;
  const size = post.title.length > 49 || post.titleEn.length > 90 ? "small-title" :
    post.title.length > 15 || post.titleEn.length > 33 ? "middle-title" : "";
  return `${postHead(post)}
<body class="reading bound ${volume}${size ? " " + size : ""}" data-book="${post.id}" style="${art(book)}">
  <div class="scenery" aria-hidden="true"><i class="picture"></i></div>
  <main id="catalog">
    <div class="toolbar">
      ${shelf(book, label("« 그림 목차", "« Index"))}
      ${languages(book)}
      ${steps}
    </div>
    <article class="spread${post.category.startsWith("시") ? " poem" : ""}">
      <header class="cover">
        <div class="imprint"><a href="writing.html">Stay Tune</a> ${shelf(book, label(book.ko,book.en))} <b>№ ${num(index+1)}</b></div>
        <a data-here class="plate" href="${path(book)}#p${line}" aria-label="그림 속 문단으로 / Find the passage" title="¶ ${line}"><i class="picture"></i></a>
        <h1>${pair(post.title,post.titleEn)}</h1>
        <div class="byline">${label("조준형", "Junhyung Cho")} <i>✦</i> ${date(post)}</div>
      </header>
      <div class="paper">
        <div class="running"><span>${nav("archive.html?category=" + encodeURIComponent(post.category), label(post.category,post.categoryEn))}</span>
${parts && "          " + parts + "\n"}          <a data-here href="${path(book)}#p${line}">¶ ${line}</a>
        </div>
        ${post.blocks.map((b,i) => block(b,i,chapters)).join("\n        ")}
        ${nextPick(book)}<div class="end">
          ${nav(path(book), label("고유 주소", "Permalink"))}
          <a href="https://blog.naver.com/algo7112/${post.id}" hreflang="ko">${label("네이버 원문 ↗", "Original on Naver ↗")}</a>
          <a data-here href="${path(book)}#catalog">${label("맨 위로 ↑", "Top ↑")}</a>
        </div>
        <small class="credit">${label("영문은 기계 번역을 사용했습니다.", "English text translated with machine assistance.")}</small>
      </div>
    </article>
    <nav class="browse">
      ${nav(path(prev), label("« 이전", "« Prev"))}
      ${shelf(book, label("그림 목차", "Illustrated index"))}
      ${nav(path(next), title(next) + " »")}
    </nav>
    <nav class="book-foot">${home} · <a href="map.html">${label("전체 지도", "Site Map")}</a></nav>
  </main>
</body>
</html>`;
}


// Shorter pieces keep the register layout. Every post has a readable URL
// even when opened without scripts or outside the filtered archive.
function slip(post, index) {
  const href = postPath(post);
  const back = "posts/all.html#row-" + post.id;
  const step = delta => {
    const other = chronological[index + delta];
    const caption = delta < 0 ? label("« 이전", "« Prev") : label("다음 »", "Next »");
    return other ? nav(postPath(other), caption) : `<span class="disabled">${caption}</span>`;
  };
  return `${postHead(post)}
<body class="reading" data-book="${post.id}">
  <main class="register" id="catalog">
    <nav class="path">${home}</nav>
    <div class="toolbar">
      ${nav(back, label("« 목록", "« Index"))}
      ${languages({ post })}
      <nav class="steps">${step(-1)}${step(1)}</nav>
    </div>
    <article${post.category.startsWith("시") ? ' class="poem"' : ""}>
      <div class="meta">${date(post)} ${nav("archive.html?category=" + encodeURIComponent(post.category), label(post.category, post.categoryEn))}</div>
      <h1>${pair(post.title, post.titleEn)}</h1>
      <small class="credit">${label("영문은 기계 번역을 사용했습니다.", "English text translated with machine assistance.")}</small>
      ${post.blocks.map((b, i) => block(b, i, [])).join("\n      ")}
      <div class="end">
        ${nav(href, label("고유 주소", "Permalink"))}
        <a href="https://blog.naver.com/algo7112/${post.id}" hreflang="ko">${label("네이버 원문 ↗", "Original on Naver ↗")}</a>
        <a data-here href="${href}#catalog">${label("맨 위로 ↑", "Top ↑")}</a>
      </div>
    </article>
    <nav class="browse">${step(-1)}${nav(back, label("글", "Posts") + " " + (index + 1) + " / " + chronological.length)}${step(1)}</nav>
  </main>
</body>
</html>`;
}

function allPosts() {
  const years = [...new Set(chronological.map(p => p.date.slice(0, 4)))];
  const sections = years.map(year => {
    const rows = chronological.filter(p => p.date.startsWith(year)).map(post =>
      `<li class="row" id="row-${post.id}">${date(post)}<div class="subject">${nav(postPath(post), title({ post }))}</div><small class="group">${label(post.category, post.categoryEn)}</small></li>`);
    return `<h2 id="y${year}">${year} <a href="posts/all.html#top">↑</a></h2>
      <ul class="results">${rows.join("\n        ")}</ul>`;
  });
  return `${head("글 전체 목록 · All posts", "posts/all.html")}
<body class="chronology">
  <main class="register" id="top">
    <nav class="path">${home} ${languages(null, "posts/all.html")}</nav>
    <h1>${label("글 전체 목록", "All posts")} <small>· ${chronological.length}</small></h1>
    <nav class="years">${years.map(y => nav("posts/all.html#y" + y, y)).join(" · ")}</nav>
    ${sections.join("\n    ")}
    <nav class="ring">${home} · ${nav("books.html", label("그림 목차", "Illustrated index"))}</nav>
  </main>
</body>
</html>`;
}

// List public documents once. Search filters, comments and paragraph
// fragments are reading states, not additional posts.
function sitemap() {
  const pages = readdirSync(root).filter(name => name.endsWith(".html") && name !== "index.html")
    .filter(name => !/\bnoindex\b/i.test(readFileSync(new URL(name, root), "utf8"))).sort();
  const passages = issues.flatMap(issue => issue.pieces.map(piece => pathToPiece(issue, piece)));
  const urls = ["", ...pages, ...passages, "posts/all.html", ...chronological.map(postPath)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(file => "  <url><loc>" + esc(site + file) + "</loc></url>").join("\n")}
</urlset>\n`;
}

// Only this marked part of the hand-written home page comes from the index.
// Plain links make every story reachable even offline, without a script.
function homeLinks() {
  const html = front;
  const start = "<!-- BEGIN BOOK LINKS -->";
  const end = "<!-- END BOOK LINKS -->";
  const before = html.indexOf(start);
  const after = html.indexOf(end);
  if (before < 0 || after < before) throw new Error("Missing home page book list");
  const links = volumes.map(([volume, ko, en]) => {
    const group = books.filter(book => book.volume === volume);
    return `<section class="shelf">
          <h2><a href="books.html#vol-${volume}">${label(ko, en)}</a></h2>
          ${group.map(book => nav(path(book), title(book))).join(" ·\n          ")}
        </section>`;
  });
  return html.slice(0, before) + start + "\n        " + links.join("\n        ") +
    "\n        " + html.slice(after);
}

function writingLinks() {
  const html = readFileSync(new URL("writing.html", root), "utf8").replaceAll("\r\n", "\n");
  const contents = /<ol class="contents">[\s\S]*?<\/ol>/;
  if (!contents.test(html)) throw new Error("Missing selected passages");
  return html.replace(contents, () => '<ol class="contents">\n        ' + writingIndex(label) + '\n      </ol>');
}

export function* printRun() {
  yield ["index.html", homeLinks()];
  yield ["writing.html", writingLinks()];
  yield* printIssues({ entries, postPath, esc, label });
  yield* clippings({ entries, comments, postPath, esc, label });
  const stamps = books.map(({ post, slug, line }) =>
    JSON.stringify({ id: post.id, slug, line, ko: post.title, en: post.titleEn }));
  yield ["stamp-data.js", "// Generated by node scripts/print.js\nwindow.stampBook = [\n  " +
    stamps.join(",\n  ") + "\n];\n"];
  yield ["books.html", contents() + "\n"];
  yield ["book-routes.js", "// Generated by node scripts/print.js\nwindow.bookRoutes = " +
    JSON.stringify(Object.fromEntries(routes), null, 2) + ";\n"];
  for (const [i, book] of books.entries()) yield [path(book), page(book, i) + "\n"];
  for (const [i, post] of chronological.entries()) {
    if (!routes.has(post.id)) yield [postPath(post), slip(post, i) + "\n"];
  }
  yield ["posts/all.html", allPosts() + "\n"];
  yield ["sitemap.xml", sitemap()];
  yield ["robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + site + "sitemap.xml\n"];
}

if (import.meta.main) {
  if (process.argv.includes("--stamps")) thumbnails();
  mkdirSync(new URL("books/", root), { recursive: true });
  mkdirSync(new URL("posts/", root), { recursive: true });
  for (const issue of issues) mkdirSync(new URL(issue.slug + "/", root), { recursive: true });
  for (const [file, text] of printRun()) writeFileSync(new URL(file, root), text);
}
