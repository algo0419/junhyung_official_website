import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import "../public/typography.js";

// The same file loads in the browser and when a saved copy is opened offline.
const source = readFileSync("public/archive-data.js", "utf8").trim();
assert.ok(source.startsWith("window.stayTune = ") && source.endsWith(";"));
const { posts, comments } = JSON.parse(source.slice("window.stayTune = ".length, -1));

test("every entry has a stable ID, date and both languages", () => {
  assert.equal(posts.length, 191);
  assert.equal(comments.length, 399);
  const ids = new Set();
  for (const item of [...posts, ...comments]) {
    assert.ok(item.id && !ids.has(item.id), item.id);
    ids.add(item.id);
    assert.match(item.date, /^\d{4}-\d\d-\d\d$/);
    if (item.kind) {
      assert.ok(["reply", "comment"].includes(item.kind));
      assert.match(item.time, /^\d\d:\d\d:\d\d$/);
      assert.ok(item.ko && item.en, item.id);
      assert.ok(!("secret" in item || "sensitive" in item));
    } else {
      assert.match(item.id, /^\d{12}$/);
      assert.ok(item.category && item.categoryEn && item.title && item.titleEn);
      assert.ok(item.blocks.length, item.id);
      for (const b of item.blocks) {
        for (const block of b.table?.flat() || [b]) {
          if (block.ko) assert.ok(block.en?.trim(), item.id);
          if (block.url) {
            const url = new URL(block.url);
            assert.ok(["https:", "http:"].includes(url.protocol));
            assert.ok(!url.username && !url.password && url.hostname.includes("."));
          }
        }
      }
    }
  }
});

test("comment translations keep line breaks, mentions, links and deliberate repetitions", () => {
  for (const { id, ko, en } of comments) {
    assert.equal(en.split("\n").length, ko.split("\n").length, id);
    if (ko.startsWith("@")) {
      const mention = ko.match(/^@.*?\*+(?=\s|$)/u)?.[0] || ko.split(" ")[0];
      assert.ok(en.startsWith(mention), id);
    }
    for (const url of ko.match(/https?:\/\/[\w./-]+/g) || []) assert.ok(en.includes(url), id);
  }
  const reply = id => comments.find(c => c.id === id);
  const loop = reply("c202406-1-004");
  assert.equal(loop.en.split("What? Tanghulu too?").length, loop.ko.split("뭐? 탕후루도?").length);
  const silence = reply("c202502-1-002");
  assert.equal(silence.en, silence.ko);
  const quote = reply("c202408-1-013");
  assert.equal(posts.find(p => p.id === "223565814399").blocks.find(b => b.ko === quote.ko).en, quote.en);
});

test("the English acrostics still read down the page", () => {
  const words = {};
  for (const c of comments.filter(c => c.enMarks)) {
    const runs = [...stayTuneRuns(c, "en")];
    assert.equal(runs.map(([s]) => s).join(""), c.en, c.id);
    for (const [start] of c.enMarks) assert.ok(start === 0 || c.en[start - 1] === "\n", c.id);
    words[c.id] = runs.filter(([, tags]) => tags.some(([tag]) => tag === "strong"))
      .map(([s]) => s).join("").replaceAll(" ", "").toUpperCase();
  }
  assert.deepEqual(words, {
    "c202105-1-001": "LIB", "c202106-1-003": "SMS", "c202106-1-007": "ICEDHOT",
    "c202106-1-008": "DIARY", "c202106-1-013": "EXAM", "c202106-1-015": "BLOCK",
    "c202106-1-017": "AGE", "c202106-1-019": "MOMENT", "c202107-1-019": "RICECAKESOUP",
    "c202406-1-034": "TANJANIA"
  });
});

test("every local photo and video belongs to a post, including the poster", () => {
  const names = new Set(posts.flatMap(p => p.blocks.flatMap(b => [b.image, b.video, b.poster].filter(Boolean))));
  assert.equal(names.size, 273);
  assert.deepEqual(names, new Set(readdirSync("public/archive-media").map(name => "archive-media/" + name)));
  assert.equal(posts.filter(post => post.blocks.some(b => b.ko === "공유한 원문" && b.url)).length, 17);
});

test("the dated cuttings come from the corresponding archived post", () => {
  const script = readFileSync("public/window.js", "utf8");
  const clippings = [...script.matchAll(/\["(\d{12})", "(\d{4}\.\d\d\.\d\d)", "([^"]+)", "([^"]+)", (\d+)\]/g)];
  assert.equal(clippings.length, 21);
  for (const [, id, date, words, english, paragraph] of clippings) {
    const post = posts.find(p => p.id === id);
    assert.equal(post?.date, date.replaceAll(".", "-"), id);
    const block = post.blocks[Number(paragraph) - 1];
    assert.ok(block?.ko?.includes(words), id);
    assert.ok(block?.en?.toLowerCase().includes(english.toLowerCase()), id + " " + english);
  }
});

test("poems reused in later pieces retain their line breaks and English wording", () => {
  const lines = (id, first, count) => posts.find(p => p.id === id).blocks
    .slice(first - 1, first - 1 + count).map(b => b.en.replace(/\s+/g, " "));
  assert.deepEqual(lines("222776460658", 4, 25), lines("222863291611", 1, 25));
  assert.deepEqual(lines("223565814399", 185, 7), lines("224264381749", 3, 7));
});

test("Spanish grammar tables use grammatical gender and number", () => {
  const cells = posts.find(p => p.id === "223009841842").blocks.flatMap(b => b.table?.flat() || []);
  for (const [ko, en] of [["여성형", "Feminine"], ["남성형", "Masculine"], ["복수", "Plural"]]) {
    assert.deepEqual(cells.filter(c => c.ko === ko).map(c => c.en), [en, en]);
  }
});

test("archived emphasis stays inside the original text and matches the translation", () => {
  const counts = { strong: 0, em: 0, u: 0, sup: 0 };
  const boldPosts = new Set();
  for (const post of posts) {
    for (const block of post.blocks.flatMap(b => b.table?.flat() || [b])) {
      if (!block.koMarks && !block.enMarks) continue;
      const tags = lang => {
        const runs = [...stayTuneRuns(block, lang)];
        assert.equal(runs.map(([s]) => s).join(""), block[lang], post.title);
        assert.ok(runs.every(([s]) => s.length && s.isWellFormed()), post.title);
        return new Set(runs.flatMap(([, wrappers]) => wrappers.map(([tag, cls]) => cls || tag)));
      };
      const ko = tags("ko");
      assert.deepEqual(tags("en"), ko, post.title);
      for (const tag of Object.keys(counts)) if (ko.has(tag)) counts[tag]++;
      if (ko.has("strong")) boldPosts.add(post.id);
    }
  }
  assert.deepEqual(counts, { strong: 682, em: 56, u: 19, sup: 25 });
  assert.equal(boldPosts.size, 30);
});

test("inline formatting cannot add arbitrary tags or attributes", () => {
  const runs = marks => [...stayTuneRuns({ ko: "abc", koMarks: marks }, "ko")];
  assert.throws(() => runs([[0, 2, "strong"], [1, 3, "em"]]), /range/);
  assert.throws(() => runs([[0, 4, "em"]]), /range/);
  assert.throws(() => runs([[0, 3, "script"]]), /mark/);
  assert.throws(() => runs([[0, 3, 'ink-small"']]), /mark/);
});
