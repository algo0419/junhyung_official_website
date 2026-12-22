import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { posix } from "node:path";

const read = file => readFileSync("public/" + file, "utf8").replaceAll("\r\n", "\n");
const { posts, comments } = JSON.parse(read("archive-data.js").trim().slice("window.stayTune = ".length, -1));
const quote = id => comments.find(c => c.id === id);
const page = name => read("attic/" + name + ".html");
const pair = (file, lang) => page(file).split('<span data-reading="' + lang + '" lang="' + lang + '">')[1]
  .split("</blockquote>")[0].split("</h1>")[0].split('<span data-reading=')[0]
  .replace(/<i aria-hidden="true">\d+<\/i> /g, "").replace(/<[^>]+>/g, "");

test("all six hidden links lead to clippings or original comments, off the normal tour", () => {
  const home = read("index.html");
  const found = new Set();
  const queue = new Set();
  for (const cls of ["timetable", "sugar", "dish", "flip", "little-flag", "rights"]) {
    const target = home.match(new RegExp('<a class="' + cls + '" href="([^"]+)"'))[1];
    if (target.startsWith("attic/")) queue.add(target);
    else found.add(new URLSearchParams(target.split("?")[1]).get("id"));
  }
  for (const file of queue) {
    const html = read(file);
    assert.match(html, /name="robots" content="noindex"/);
    assert.doesNotMatch(html, /archive-data\.js/);
    assert.ok(html.includes('href="../index.html" data-keep-lang'));
    for (const [, href] of html.matchAll(/(?:href|src)="([^"?]+)(?:\?id=([^"]+))?"/g)) {
      const target = posix.join(posix.dirname(file), href);
      read(target);
      if (target.startsWith("attic/") && target.endsWith(".html")) queue.add(target);
    }
    for (const [, id] of html.matchAll(/archive\.html\?id=([^"]+)/g)) found.add(id);
  }
  assert.equal(queue.size, 8);
  assert.equal(found.size, 10);
  for (const id of found) assert.ok(quote(id), id);
});

test("the retraction and reprint are verbatim and the reconstruction swaps only the quoted clause", () => {
  const post = posts.find(p => p.id === "223545932736");
  const reply = quote("c202408-1-006");
  for (const lang of ["ko", "en"]) {
    const first = pair("broth", lang);
    const fixed = pair("reprint", lang);
    assert.equal(pair("erratum", lang), reply[lang]);
    assert.equal(fixed, post.blocks[8][lang]);
    const withdrawn = lang === "ko" ? reply.ko.split("'")[1] : reply.en.match(/“([^”]+)”/)[1];
    assert.ok(first.toLowerCase().includes(withdrawn.toLowerCase()));
    const tail = lang === "ko" ? "하신 고 안상홍씨" : ", was the Second Coming";
    assert.ok(first.includes(tail));
    assert.equal(first.slice(first.indexOf(tail)), fixed.slice(fixed.indexOf(tail)));
  }
  assert.doesNotMatch(page("reprint"), /open\.kakao\.com/);
});

test("the poem, its sequel fifty seconds later, the order and the B-side match their sources", () => {
  const poem = quote("c202406-1-034");
  const next = quote("c202406-1-035");
  const seconds = c => Date.parse(c.date + "T" + c.time + "+09:00") / 1000;
  assert.equal(seconds(next) - seconds(poem), 50);
  for (const lang of ["ko", "en"]) {
    assert.equal(pair("atlas", lang), poem[lang]);
    assert.ok(page("leaf").includes(next[lang]));
    assert.equal(pair("order", lang), quote("c202406-1-004")[lang]);
    for (const [file, id] of [["side-b", "c202412-1-012"], ["side-b", "c202508-1-003"], ["one-way", "c202107-1-013"]]) {
      assert.ok(page(file).includes(quote(id)[lang]), id);
    }
  }
  assert.equal(page("order").match(/class="item"/g).length, 2 * 40);
});
