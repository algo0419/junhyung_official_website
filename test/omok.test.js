import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import "../public/attic/omok-rules.js";

const { size, center, win, reply } = globalThis.omok;
function position(black = [], white = []) {
  const board = new Uint8Array(size * size);
  for (const i of black) board[i] = 1;
  for (const i of white) board[i] = 2;
  return board;
}

test("freestyle Gomoku checks both diagonals, the edges and overlines without wrapping", () => {
  for (const row of [[10,11,12,13,14], [14,29,44,59,74], [14,28,42,56,70], [0,16,32,48,64]]) {
    assert.deepEqual(win(position(row), row[3]), row);
    assert.deepEqual(win(position([], row), row[1]), row);
    assert.ok(!win(position(row.slice(1)), row[1]));
  }
  assert.ok(win(position([0,1,2,3,4,5]), 3));
  assert.ok(!win(position([12,13,14,15,16]), 16));
  assert.ok(!win(position([0,1,3,4], [2]), 1));
});

test("the house takes a win before blocking and only plays on empty intersections", () => {
  assert.equal(reply(position(), 1), center);
  const threat = [0, 1, 3, 4];
  const board = position(threat);
  assert.equal(reply(board, 2), 2);
  assert.deepEqual(board, position(threat));
  assert.equal(reply(position(threat, [14, 29, 59, 74]), 2), 44);
  const last = position().fill(2);
  last[0] = 0;
  assert.equal(reply(last, 1), 0);
  assert.equal(reply(last.fill(2), 1), -1);
});

test("tournament photos, quotations and the zigzag through the diaries come from the archive", () => {
  const read = file => readFileSync("public/" + file, "utf8");
  const { posts } = JSON.parse(read("archive-data.js").trim().slice("window.stayTune = ".length, -1));
  const home = read("index.html");
  const game = read("attic/omok.html");
  const tournament = posts.find(p => p.id === "223488093776");
  const photos = tournament.blocks.filter(b => b.image).slice(0, 2);
  for (const { image } of photos) assert.ok(home.includes('src="' + image + '"'));
  assert.ok(home.includes('class="match" href="attic/omok.html"'));
  assert.ok(home.includes('href="https://openreview.net/forum?id=MfUUE2aJTB"'));
  const check = (post, ko, en) => assert.ok(post.blocks.some(b => b.ko?.includes(ko) && b.en?.includes(en)), ko);
  const quotes = [...home.match(/<blockquote cite="[^"]+223488093776">([\s\S]+?)<\/blockquote>/)[1]
    .matchAll(/data-ko="([^"]+)">([^<]+)/g), game.match(/<q data-ko="([^"]+)">([^<]+)/)];
  assert.equal(quotes.length, 3);
  for (const [, ko, en] of quotes) check(tournament, ko, en);
  const years = [...game.matchAll(/href="\.\.\/posts\/(\d+)\.html" data-keep-lang><time>\d{4}<\/time> <span data-ko="([^"]+)">([^<]+)/g)];
  assert.equal(years.length, 3);
  for (const [, id, ko, en] of years) check(posts.find(p => p.id === id), ko, en);
});
