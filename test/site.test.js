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
    for (const [, path] of html.matchAll(/\b(?:href|src|data-gif)="([^"]+)"/g)) {
      if (/^(https:|mailto:)/.test(path)) continue;
      const [file, anchor] = path.split("#");
      assert.ok(statSync(join("public", file || name), { throwIfNoEntry: false })?.isFile(), name + " → " + path);
      if (anchor) assert.ok(pages.get(file || name)?.includes('id="' + anchor + '"'), name + " → " + path);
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
  const room = pages.get("index.html").split('<nav aria-label="Explore my room">')[1].split("</nav>")[0];
  const spots = [...room.matchAll(/<a href="([^"]+)"[^>]*aria-label="([^"]+)"/g)];
  assert.equal(spots.length, 8);
  for (const name of pages.keys()) {
    if (name !== "map.html") assert.ok(pages.get("map.html").includes('href="' + name + '"'), name);
  }
});
