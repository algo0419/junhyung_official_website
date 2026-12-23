import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const pages = new Map(readdirSync("public").filter(name => name.endsWith(".html"))
  .map(name => [name, readFileSync(join("public", name), "utf8")]));

test("every local link, image, script and fragment has a destination", () => {
  for (const [name, html] of pages) {
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, "duplicate id on " + name);
    const paths = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map(match => match[1]);
    for (const [, srcset] of html.matchAll(/\bsrcset="([^"]+)"/g)) {
      for (const candidate of srcset.split(",")) paths.push(candidate.trim().split(/\s+/)[0]);
    }
    for (const path of paths) {
      if (/^(https:|mailto:)/.test(path)) continue;
      const [target, anchor] = path.split("#");
      const file = target.split("?")[0];
      assert.ok(statSync(join("public", file || name), { throwIfNoEntry: false })?.isFile(), name + " → " + path);
      if (file === "archive.html" && /^p\d+$/.test(anchor)) {
        const id = new URL(path, "https://example.test/").searchParams.get("id");
        const data = readFileSync("public/archive-data.js", "utf8").trim();
        const { posts } = JSON.parse(data.slice("window.stayTune = ".length, -1));
        assert.ok(posts.find(p => p.id === id)?.blocks[Number(anchor.slice(1)) - 1], path);
      } else if (anchor) {
        const html = pages.get(file || name) ?? readFileSync(join("public", file), "utf8");
        assert.ok(html.includes('id="' + anchor + '"'), name + " → " + path);
      }
    }
  }
});

test("the tour visits every page once and works with JavaScript turned off", () => {
  const seen = new Set();
  let name = "index.html";
  const neighbor = (name, direction) => {
    const ring = pages.get(name).split('<nav class="ring"')[1].split("</nav>")[0];
    return ring.match(new RegExp('href="([^"]+)" rel="' + direction + '"'))[1];
  };
  while (!seen.has(name)) {
    seen.add(name);
    const next = neighbor(name, "next");
    assert.equal(neighbor(next, "prev"), name);
    name = next;
  }
  assert.equal(name, "index.html");
  assert.deepEqual(seen, new Set(pages.keys()));
});

test("Infinite’s TV and record lead directly to the full performance and vocal track", () => {
  const live = "https://www.youtube.com/watch?v=aao6tO_BaUs";
  const song = "https://open.spotify.com/track/4LNuYEQhbpBDX9qZaQkIsk";
  for (const file of ["index.html", "music.html"]) {
    for (const link of [live, song]) assert.ok(pages.get(file).includes('href="' + link + '"'), file);
  }
  const home = pages.get("index.html");
  for (const [link, image] of [[live, "infinite-live.jpg"], [song, "banmalma.jpg"]]) {
    const body = home.split('href="' + link + '"')[1].split("</a>")[0];
    assert.ok(body.includes('src="assets/' + image + '"'));
  }
  assert.ok(home.includes('href="books/reading-list.html" data-ko="TV조선 대학가요제에 제가 출연합니다."'));
});

test("the room and site map work as alternative entrances", () => {
  const room = pages.get("study.html").split('<nav aria-label="Explore my room">')[1].split("</nav>")[0];
  const spots = [...room.matchAll(/<a href="([^"]+)"[^>]*aria-label="([^"]+)"/g)];
  const destinations = spots.map(([, path]) => path).sort();
  assert.deepEqual(destinations, [
    "about.html", "guestbook.html", "links.html", "map.html", "music.html",
    "music.html#bass", "paper-boat.html", "research.html", "writing.html"
  ]);
  const building = pages.get("index.html").split('<nav aria-label="Explore the building">')[1].split("</nav>")[0];
  const targets = [...building.matchAll(/<a href="([^"]+)"[^>]*aria-label="([^"]+)"/g)];
  assert.equal(new Set(targets.map(([, href]) => href)).size, 16);
  for (const name of pages.keys()) {
    if (name !== "map.html") assert.ok(pages.get("map.html").includes('href="' + name + '"'), name);
  }
});

test("mail has a matching message, English and Korean excerpts, and a source for each subject", () => {
  const mail = pages.get("mail.html");
  const subjects = [...mail.matchAll(/<a href="#([^"]+)"/g)].map(match => match[1]);
  const archive = readFileSync("public/archive-data.js", "utf8").trim();
  const { posts } = JSON.parse(archive.slice("window.stayTune = ".length, -1));
  const messages = [...mail.matchAll(/<article id="([^"]+)" data-line="(\d+)">([\s\S]*?)<\/article>/g)];
  assert.equal(messages.length, 7);
  assert.deepEqual(messages.map(([, id]) => id), subjects);
  for (const [, id, line, message] of messages) {
    const source = message.match(/<blockquote cite="(https:\/\/blog\.naver\.com\/algo7112\/\d+)">[A-Z]/)?.[1];
    assert.ok(source && message.includes('href="' + source + '"'), id);
    const post = posts.find(p => p.id === source.split("/").at(-1));
    const korean = message.match(/<p lang="ko">([^<]+)<\/p>/)?.[1];
    assert.ok(korean && post.blocks[line - 1]?.ko.includes(korean), id + " should point to the quoted paragraph");
  }
});

const sections = {
  "fourth-floor": ["latte", "dawn", "portfolio", "collage", "borges"],
  "paper-boat": ["boat", "seeing", "thoughts", "shadowbox", "joke", "laugh"],
  helsinki: ["finland", "perilla", "doner", "airport", "seasons"]
};

test("cover links, excerpts and old latte entrances point to the start of distinct documents", () => {
  for (const [file, href] of [
    ["index.html", "fourth-floor.html"], ["index.html", "helsinki.html"],
    ["coffee.html", "fourth-floor/latte.html"], ["secret.html", "fourth-floor/latte.html"],
    ["dawn.html", "fourth-floor/dawn.html"], ["mirror.html", "fourth-floor/borges.html"],
    ["links.html", "helsinki/airport.html"], ["music.html", "helsinki/perilla.html"],
    ["fridge.html", "helsinki/doner.html"], ["index.html", "paper-boat/laugh.html"],
    ["secret.html", "paper-boat/seeing.html?lang=ko"]
  ]) assert.ok(pages.get(file).includes('href="' + href + '"'), file + " → " + href);
  const dirs = Object.keys(sections);
  const all = readdirSync("public", { recursive: true }).filter(f => /\.(js|html)$/.test(f));
  for (const file of all) {
    if (file === "archive-data.js") continue;
    const html = readFileSync(join("public", file), "utf8");
    assert.doesNotMatch(html, new RegExp("(?:" + dirs.join("|") + ")\\.html(?:\\?[^\"#\\s]*)?#"), file);
  }
  assert.match(pages.get("music.html"), /<body [^>]*id="bass"/);
});

test("the three covers and the writing index list all 16 bilingual pages in reading order", () => {
  const contents = pages.get("writing.html").split('<ol class="contents">')[1].split("</ol>")[0];
  const links = [...contents.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  const expected = [];
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  const { posts } = JSON.parse(readFileSync("public/archive-data.js", "utf8").trim().slice("window.stayTune = ".length, -1));
  const normalize = s => s.replace(/<[^>]+>|\s+/g, "");
  for (const [base, ids] of Object.entries(sections)) {
    const cover = pages.get(base + ".html");
    const children = ids.map(id => base + "/" + id + ".html");
    expected.push(base + ".html", ...children);
    assert.match(cover, /src="issue\.js"/);
    assert.doesNotMatch(cover, /<article|class="excerpts"/);
    assert.deepEqual([...cover.matchAll(/href="([^"]+)" data-passage=/g)].map(m => m[1]), children);
    for (const [i, file] of children.entries()) {
      const html = readFileSync(join("public", file), "utf8");
      assert.ok(sitemap.includes("/" + file + "</loc>"));
      assert.match(html, /<base href="\.\.\/">/);
      assert.equal(html.match(/<article\b/g)?.length, 1, file);
      const quotes = [...html.matchAll(/<blockquote cite="(https:\/\/blog\.naver\.com\/algo7112\/(\d+))" lang="(ko|en)"[^>]*>([\s\S]*?)<\/blockquote>/g)];
      assert.deepEqual(quotes.map(q => q[3]), ["ko", "en"]);
      assert.equal(quotes[0][1], quotes[1][1]);
      assert.ok(html.includes('href="' + quotes[0][1] + '"'), file);
      const post = posts.find(p => p.id === quotes[0][2]);
      assert.ok(post && normalize(post.blocks.map(b => b.ko).join("")).includes(normalize(quotes[0][4])), file);
      assert.match(quotes[1][4], /[a-z]/i);
      const turns = html.split('<nav class="turns"')[1].split("</nav>")[0];
      assert.deepEqual([...turns.matchAll(/href="([^"]+)"/g)].map(m => m[1]),
        [children[i - 1] || base + ".html", children[i + 1] || base + ".html"]);
      for (const [, path] of html.matchAll(/<(?:a|link|img|script)\b[^>]*?(?:href|src)="([^"?]+)(?:\?[^"]*)?"/g)) {
        if (!path.startsWith("https:")) assert.ok(statSync(join("public", path), { throwIfNoEntry: false })?.isFile(), file + " → " + path);
      }
    }
  }
  assert.deepEqual(links, expected);
});

test("the front door opens real pages for cuttings, stories and the concealed detector", () => {
  const home = pages.get("index.html");
  assert.match(home, /class="snip" href="collage\.html"/);
  assert.match(home, /class="birds" href="collage\.html\?cut=6\.6\.6"/);
  assert.doesNotMatch(home, /#collage|data-fire|Fire a photon|id="counter"/);
  for (const page of [home, pages.get("music.html")]) assert.doesNotMatch(page, /jukebox|data-song/);
  const beam = home.match(/class="emitter" href="([^"]+)"/)[1];
  assert.ok(readFileSync(join("public", beam), "utf8").includes("data-fire"));
  assert.ok(pages.get("music.html").includes("bass.js"));
  const links = [...home.matchAll(/href="(books\/[a-z0-9-]+\.html)"/g)].map(match => match[1]);
  assert.deepEqual(new Set(links), new Set(readdirSync("public/books").map(name => "books/" + name)));
  for (const n of ["", "-2", "-3", "-4", "-5"]) {
    assert.ok(pages.get("collage.html").includes('href="books/self-collage' + n + '.html"'));
  }
});
