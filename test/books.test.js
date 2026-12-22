import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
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

test("the selection includes every long piece and uses every illustration exactly once", () => {
  const plates = new Set();
  assert.equal(Object.keys(routes).length, 90);
  for (const p of posts) {
    const length = p.blocks.reduce((sum, b) => sum + (b.ko || "").length, 0);
    if (length >= 2500) assert.ok(routes[p.id], p.title);
  }
  for (const [name,,, rows] of volumes) {
    assert.equal(rows.length, 9);
    assert.ok(statSync("public/assets/folio-" + name + ".webp").size > 0);
    for (const [slot, [id, slug,, line, cell = slot]] of rows.entries()) {
      const route = "books/" + slug + ".html";
      assert.equal(routes[id], route);
      assert.ok(album.includes('href="' + route + '" class="postage" id="' + slug + '"'));
      const post = posts.find(p => p.id === id);
      assert.ok(post.blocks[line-1].ko && post.blocks[line-1].en, route);
      const page = text(route);
      const plate = page.match(/--cover:url\([^)]+\);--at:[^;]+;/)[0];
      assert.ok(!plates.has(plate) && cell >= 0 && cell < 9, route);
      plates.add(plate);
      assert.ok(page.includes('class="plate" href="' + route + "#p" + line + '"'));
    }
  }
  assert.equal(plates.size, 90);
});

test("the books preserve every numbered paragraph, translation and photo without scripting", () => {
  const escape = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  for (const [id, route] of Object.entries(routes)) {
    const html = text(route);
    const post = posts.find(p => p.id === id);
    assert.ok(html.includes('<base href="../">'));
    assert.ok(html.includes(escape(post.title)) && html.includes(escape(post.titleEn)));
    const blocks = html.split(/<div id="p\d+" class="block/).slice(1);
    assert.equal(blocks.length, post.blocks.length);
    for (const [i, block] of post.blocks.entries()) {
      assert.ok(html.includes('id="p' + (i+1) + '"'));
      if (block.image) assert.ok(blocks[i].includes('src="' + block.image + '"'));
      if (block.rule) assert.ok(blocks[i].includes("<hr>"));
      for (const item of block.table?.flat() || [block]) {
        for (const code of ["ko", "en"]) {
          if (item[code]) assert.ok(blocks[i].includes(escape(item[code])), route + " #" + (i+1));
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

test("miniatures follow the album order and point to the same bilingual passages", () => {
  const stamps = JSON.parse(text("stamp-data.js").trim().split("window.stampBook = ")[1].slice(0, -1));
  const ordered = volumes.flatMap(([, , , rows]) => rows);
  assert.equal(stamps.length, ordered.length);
  assert.ok(statSync("public/assets/postage.webp").size > 0);
  for (const [n, stamp] of stamps.entries()) {
    const [id, slug, , line] = ordered[n];
    const post = posts.find(p => p.id === id);
    assert.deepEqual(stamp, { id, slug, line, ko: post.title, en: post.titleEn });
    assert.ok(album.includes('id="' + slug + '" data-post="' + id + '"'));
    assert.ok(text(routes[id]).includes('id="p' + line + '"'));
  }
});
