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

test("the latte entrances and the original #latte URL start above the illustration", () => {
  const floor = pages.get("fourth-floor.html");
  assert.match(floor, /<body [^>]*id="latte"/);
  for (const [file, link] of [
    ["index.html", /href="fourth-floor\.html" class="spot"/],
    ["coffee.html", /href="fourth-floor\.html">My usual order/],
    ["secret.html", /href="fourth-floor\.html">Collect your latte!/]
  ]) {
    assert.match(pages.get(file), link, file);
  }
});

test("Stay Tune links each passage to its translation, Korean text and public source", () => {
  const contents = pages.get("writing.html").split('<ol class="contents">')[1].split("</ol>")[0];
  const links = [...contents.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  const expected = [];
  for (const [name, html] of pages) {
    if (!html.includes('class="excerpts"')) continue;
    const entries = [...html.matchAll(/<article id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
    assert.ok(entries.length, name);
    for (const [index, [, id, entry]] of entries.entries()) {
      expected.push(index ? name + "#" + id : name);
      const source = entry.match(/<blockquote cite="(https:\/\/blog\.naver\.com\/algo7112\/\d+)">/)?.[1];
      assert.ok(source, id);
      const [english, korean] = entry.split('<details lang="ko">');
      assert.match(english, /<p>[\s\S]+<\/p>/, id);
      assert.match(korean, /<p[^>]*>[\s\S]*[가-힣]/, id);
      for (const text of [english, korean]) assert.ok(text.includes('href="' + source + '"'), id);
    }
  }
  assert.ok(expected.length);
  assert.deepEqual(links.sort(), expected.sort());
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
