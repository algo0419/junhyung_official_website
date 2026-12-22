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
      } else if (anchor) assert.ok(pages.get(file || name)?.includes('id="' + anchor + '"'), name + " → " + path);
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
  const messages = [...mail.matchAll(/<article id="([^"]+)">([\s\S]*?)<\/article>/g)];
  assert.equal(messages.length, 7);
  assert.deepEqual(messages.map(([, id]) => id), subjects);
  for (const [, id, message] of messages) {
    const source = message.match(/<blockquote cite="(https:\/\/blog\.naver\.com\/algo7112\/\d+)">[A-Z]/)?.[1];
    assert.ok(source && message.includes('href="' + source + '"'), id);
    assert.match(message, /<p lang="ko">[가-힣]/, id);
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
