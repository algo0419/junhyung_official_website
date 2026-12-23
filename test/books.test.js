import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { printRun } from "../scripts/print.js";
import { volumes } from "../scripts/volumes.js";

const text = path => readFileSync("public/" + path, "utf8").replaceAll("\r\n", "\n");
const { posts } = JSON.parse(text("archive-data.js").trim().slice("window.stayTune = ".length, -1));
const album = text("books.html");
const routes = JSON.parse(text("book-routes.js").trim().split("window.bookRoutes = ")[1].slice(0, -1));

test("the illustrated index and every bound page are reproducible from the archive", () => {
  for (const [file, expected] of printRun()) {
    assert.ok(text(file) === expected, file + " needs node scripts/print.js");
  }
  assert.deepEqual(new Set(readdirSync("public/books")), new Set(Object.values(routes).map(url => url.slice(6))));
});

test("each of the 191 posts has its own backdrop and a cover linked to a bilingual scene", () => {
  const plates = new Set();
  const ids = new Set();
  assert.equal(Object.keys(routes).length, 90);
  for (const p of posts) {
    const length = p.blocks.reduce((sum, b) => sum + (b.ko || "").length, 0);
    if (length >= 2500) assert.ok(routes[p.id], p.title);
  }
  for (const [name,,, rows, columns = 3] of volumes) {
    assert.equal(rows.length % columns, 0);
    assert.ok(statSync("public/assets/folio-" + name + ".webp").size > 0);
    for (const [slot, [id, slug,, line, cell = slot]] of rows.entries()) {
      assert.ok(!ids.has(id), id);
      ids.add(id);
      const route = slug ? "books/" + slug + ".html" : "posts/" + id + ".html";
      assert.equal(routes[id] || "posts/" + id + ".html", route);
      assert.ok(album.includes('href="' + route + '" class="postage" id="' + (slug || "post-" + id) + '"'));
      const post = posts.find(p => p.id === id);
      assert.ok(post.blocks[line-1].ko && post.blocks[line-1].en, route);
      const page = text(route);
      const plate = page.match(/--cover:url\([^)]+\);--at:[^;]+;/)[0];
      assert.ok(!plates.has(plate) && cell >= 0 && cell < rows.length, route);
      assert.ok(plate.startsWith("--cover:url(assets/folio-" + name + ".webp);"));
      assert.ok(page.includes('class="scenery" aria-hidden="true"><i class="picture"'));
      plates.add(plate);
      assert.ok(page.includes('class="plate" href="' + route + "#p" + line + '"'));
      assert.equal(page.split('href="' + route + "#p" + line + '"').length, 2, route);
    }
  }
  assert.equal(plates.size, posts.length);
  assert.deepEqual(ids, new Set(posts.map(p => p.id)));
});

test("all posts preserve every numbered paragraph, translation and attachment without scripting", () => {
  const escape = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  for (const post of posts) {
    const route = routes[post.id] || "posts/" + post.id + ".html";
    const html = text(route);
    assert.ok(html.includes('<base href="../">'));
    assert.ok(html.includes(escape(post.title)) && html.includes(escape(post.titleEn)));
    const blocks = html.split(/<div id="p\d+" class="block/).slice(1);
    assert.equal(blocks.length, post.blocks.length);
    for (const [i, block] of post.blocks.entries()) {
      assert.ok(html.includes('id="p' + (i+1) + '"'));
      if (block.image) assert.ok(blocks[i].includes('src="' + block.image + '"'));
      if (block.video) {
        assert.ok(blocks[i].includes('src="' + block.video + '"'));
        assert.ok(blocks[i].includes('poster="' + block.poster + '"'));
      }
      if (block.rule) assert.ok(blocks[i].includes("<hr>"));
      const plain = blocks[i].replace(/<a class="cross" [^>]*>|<\/a>/g, "")
        .replace(/<\/?(?:strong|em|sup|u|span)(?: class="ink-[a-z]+")?>/g, "");
      for (const item of block.table?.flat() || [block]) {
        for (const code of ["ko", "en"]) {
          if (item[code]) assert.ok(plain.includes(escape(item[code])), route + " #" + (i+1));
        }
      }
    }
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(ids.length, new Set(ids).size);
    for (const [, url] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      if (url === "../" || /^https?:/.test(url)) continue;
      const [file, anchor] = url.split("#");
      const path = file.split("?")[0];
      assert.ok(!path.includes("..") && statSync("public/" + path).isFile(), url);
      if (anchor) assert.ok((path === route ? html : text(path)).includes('id="' + anchor + '"'), url);
    }
  }
});

test("every stamp opens the start of the article and retains archive filters", () => {
  const shelves = JSON.parse(text("stamp-data.js").trim().split("window.stampBook = ")[1].slice(0, -1));
  const stamps = shelves.flat();
  const ordered = volumes.flatMap(([, , , rows]) => rows);
  assert.deepEqual(shelves.map(s => s.length), volumes.map(v => v[3].length));
  assert.equal(stamps.length, ordered.length);
  assert.ok(statSync("public/assets/postage.webp").size > 0);
  const window = { stampBook: shelves, reading: { lang: "ko" } };
  const document = { createElement: () => ({
    dataset: {}, style: { setProperty() {} }, append() {}, setAttribute() {}
  }) };
  runInNewContext(text("postage.js"), { document, window });
  for (const [i, shelf] of shelves.entries()) {
    assert.ok(shelf.some(s => s.id === window.postage.today(i).id));
  }
  const home = text("index.html");
  for (const [n, stamp] of stamps.entries()) {
    const [id, slug] = ordered[n];
    const post = posts.find(p => p.id === id);
    const path = routes[id] || "posts/" + id + ".html";
    const book = window.postage.byId.get(id);
    const filtered = path + "?lang=ko&from=archive&sort=oldest";
    assert.deepEqual(stamp, { id, path, ko: post.title, en: post.titleEn });
    assert.equal(window.postage.link(book).href, path + "?lang=ko");
    assert.equal(window.postage.link(book, filtered).href, filtered);
    assert.ok(album.includes('id="' + (slug || "post-" + id) + '" data-post="' + id + '"'));
    assert.ok(home.includes('href="' + path + '"'), path);
  }
  for (const file of ["books.html", "index.html", "mail.html", "collage.html", "archive.html"]) {
    assert.doesNotMatch(text(file), /href="[^"]*#p\d+"/, file);
  }
});

test("the front page leads through five selected articles to the illustrated index", () => {
  const start = text("index.html").split('<nav class="first-reads"')[1].split("</nav>")[0];
  const selection = [...start.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(selection, ["two-old-men", "station", "blind-spot", "one-joke", "cyber-archaeology"]
    .map(slug => "books/" + slug + ".html"));
  const first = posts.find(p => routes[p.id] === selection[0]);
  assert.ok(first.blocks.some(b => b.ko && b.en && start.includes(b.ko) && start.includes(b.en)));
  for (const route of Object.values(routes)) {
    const i = selection.indexOf(route);
    const links = [...text(route).matchAll(/<nav class="next-pick">.*?href="([^"]+)"/g)];
    assert.deepEqual(links.map(m => m[1]), i < 0 ? [] : [selection[i + 1] || "books.html"], route);
  }
});

test("bilingual cross-links and detours lead to whole articles and connect the entire archive", () => {
  const paths = posts.map(p => routes[p.id] || "posts/" + p.id + ".html");
  const graph = new Map(paths.map(path => [path, new Set()]));
  for (const [path, targets] of graph) {
    const html = text(path);
    const body = html.split('<div class="paper">')[1].split('<nav class="detours"')[0];
    const rows = html.match(/<nav class="detours"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(rows, path);
    const cross = part => Array.from(part.matchAll(/<a class="cross" data-read href="([^"]+)" title="[^"]+">[^<]+<\/a>/g), m => m[1]);
    const paired = [];
    for (const [, ko, en] of body.matchAll(/<p lang="ko">([\s\S]*?)<\/p><p lang="en">([\s\S]*?)<\/p>/g)) {
      const links = cross(ko);
      assert.deepEqual(links.sort(), cross(en).sort(), path);
      paired.push(...links);
    }
    assert.equal(paired.length * 2, body.match(/class="cross"/g)?.length || 0, path);
    const further = Array.from(rows.matchAll(/<a data-read href="([^"]+)">/g), m => m[1]);
    assert.ok(further.length >= 2 && further.length <= 4, path);
    for (const dest of further) assert.ok(!body.includes(`href="${dest}"`), path);
    for (const dest of [...paired, ...further]) {
      if (dest === "attic/broth.html" && path === "books/naengmyeon.html") continue;
      assert.ok(graph.has(dest) && dest !== path && !targets.has(dest), path + " → " + dest);
      targets.add(dest);
    }
  }
  // Count only the new links, ignoring the site directory and prev/next controls.
  for (const path of paths) {
    const seen = new Set([path]);
    for (const page of seen) for (const dest of graph.get(page)) seen.add(dest);
    assert.equal(seen.size, paths.length, path);
  }
  assert.ok(graph.get("books/heaven.html").has("posts/223823417542.html"));
  assert.ok(graph.get("posts/223823417542.html").has("books/heaven.html"));
});

test("the same Borges title loops through three essays and the noodle aside leads to the first edition", () => {
  const loop = ["egypt", "cyber-archaeology", "prophecy"];
  for (const [i, name] of loop.entries()) {
    const next = loop[(i + 1) % loop.length];
    const html = text("books/" + name + ".html");
    const phrases = [...html.matchAll(/<a class="cross" data-read href="books\/([^"]+)\.html" [^>]*>([^<]+)<\/a>/g)]
      .filter(m => m[1] === next).map(m => m[2]);
    assert.deepEqual(phrases, ["틀뢴, 우크바르, 오르비스 테르티우스", "Tlön, Uqbar, Orbis Tertius"]);
  }
  assert.ok(text("books/naengmyeon.html").includes('href="attic/broth.html"'));
  assert.ok(text("attic/broth.html").includes("정정 전"));
});

test("static books retain dialogue, stanzas, footnotes and underlined text", () => {
  const sketch = text("books/sketch.html");
  assert.ok(sketch.includes("<strong>지수</strong>: 철학과"));
  assert.ok(sketch.includes("<strong>Jisu</strong>: A PhD"));
  assert.ok(sketch.includes("<em>레디메이드</em>"));
  assert.ok(text("books/station.html").includes('stanza"'));
  assert.ok(text("books/wizard.html").includes("<sup>11</sup>"));
  assert.ok(text("books/ground.html").includes("<u>"));
});

test("all 191 articles have one discoverable URL and a working chronological index", () => {
  const host = "https://junhyungcho.vercel.app/";
  const list = text("posts/all.html");
  const urls = [...text("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(text("robots.txt").includes("Sitemap: " + host + "sitemap.xml"));
  assert.ok(text("archive.html").includes('href="posts/all.html"'));
  assert.ok(text("writing.html").includes('href="posts/all.html"'));
  for (const url of urls) {
    assert.ok(url.startsWith(host) && !/[?#]/.test(url));
    const file = url.slice(host.length) || "index.html";
    assert.ok(!file.startsWith("attic/") && !file.startsWith("api/"));
    assert.doesNotMatch(text(file), /<meta[^>]*noindex/i);
  }
  const paths = posts.map(post => routes[post.id] || "posts/" + post.id + ".html");
  const plain = paths.filter(p => p.startsWith("posts/")).map(p => p.slice(6));
  assert.deepEqual(new Set(readdirSync("public/posts")), new Set(["all.html", ...plain]));
  assert.ok(urls.includes(host + "posts/all.html"));
  assert.deepEqual(new Set(urls.filter(u => /\/(?:posts\/\d+|books\/[^/]+)\.html$/.test(u))),
    new Set(paths.map(p => host + p)));
  const titles = new Set();
  const rows = [...list.matchAll(/<li class="row" id="row-(\d+)">.*?href="([^"]+)"/g)];
  assert.equal(rows.length, posts.length);
  assert.deepEqual(rows.map(m => m[1]), [...posts].sort((a,b) =>
    (b.date + b.id).localeCompare(a.date + a.id)).map(post => post.id));
  for (const [i, post] of posts.entries()) {
    const html = text(paths[i]);
    assert.equal(rows.find(m => m[1] === post.id)[2], paths[i]);
    assert.ok(html.includes('<link rel="canonical" href="' + host + paths[i] + '">'));
    assert.match(html, /<meta name="description" content="[^"]+">/);
    titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
  }
  assert.equal(titles.size, posts.length);
});

test("reviewed English keeps the intended speakers and the meaning of local expressions", () => {
  const english = id => posts.find(post => post.id === id).blocks
    .filter(b => b.layout !== "transcript").map(b => b.en).join("\n");
  const hamburg = english("223831276337");
  assert.match(hamburg, /restaurant in Hamburg that’s been around forever/);
  assert.match(hamburg, /drag shows/);
  assert.doesNotMatch(hamburg, /no-po|Gayba|Drac Queen|recommend a gay\.|all the tables/i);
  const noodles = english("223633576339");
  assert.match(noodles, /Pyongyang naengmyeon/i);
  assert.doesNotMatch(noodles, /refrigerator|cold side|I ate a cold/i);
  assert.match(english("223617825443"), /Hey, Junhyung/);
  assert.match(english("222594656414"), /splinters of words/);
  assert.match(english("222841413334"), /Are you hap\nYes\.\nHappy\nYes!/);
  assert.match(english("223557165811"), /Chickenping\. Copoutping\. Dongjinping\.[\s\S]*Wowping\.$/);
});
