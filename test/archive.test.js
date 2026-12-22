import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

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

test("every local photo and video belongs to a post, including the poster", () => {
  const names = new Set(posts.flatMap(p => p.blocks.flatMap(b => [b.image, b.video, b.poster].filter(Boolean))));
  assert.equal(names.size, 273);
  assert.deepEqual(names, new Set(readdirSync("public/archive-media").map(name => "archive-media/" + name)));
  assert.equal(posts.filter(post => post.blocks.some(b => b.ko === "공유한 원문" && b.url)).length, 17);
});

test("the dated cuttings come from the corresponding archived post", () => {
  const script = readFileSync("public/window.js", "utf8");
  const clippings = [...script.matchAll(/\["(\d{12})", "(\d{4}\.\d\d\.\d\d)", "([^"]+)", "[^"]+", (\d+)\]/g)];
  assert.equal(clippings.length, 21);
  for (const [, id, date, words, paragraph] of clippings) {
    const post = posts.find(p => p.id === id);
    assert.equal(post?.date, date.replaceAll(".", "-"), id);
    assert.ok(post.blocks[Number(paragraph) - 1]?.ko?.includes(words), id);
  }
});
