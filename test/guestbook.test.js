import test from "node:test";
import assert from "node:assert/strict";
import { volumes } from "../scripts/volumes.js";
import { emptyBook, guestbook } from "../lib/guestbook.js";

const url = "https://example.org/api/guestbook";
const entry = { author: "별", message: "방명록 1호!", stamp: "earth" };

function post(data, address = "192.0.2.1", headers = {}) {
  return new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json", "x-vercel-forwarded-for": address, ...headers },
    body: typeof data === "string" ? data : JSON.stringify(data)
  });
}

function memory() {
  let current = { book: emptyBook(), version: null };
  return {
    read() { return structuredClone(current); },
    write(book, version) {
      if (current.version !== version) return false;
      current = { book, version: book.lastId };
      return true;
    }
  };
}

test("new visitors see saved signatures, never internal data or client-supplied IDs", async () => {
  const store = memory();
  const handle = guestbook(store);
  const first = await handle(new Request(url));
  assert.deepEqual(await first.json(), { entries: [], total: 0, more: false });
  const written = await handle(post({
    ...entry, author: " 별  하나 ", message: "  안녕\r\n<b>there</b> ",
    email: "private", id: 2000, createdAt: "yesterday"
  }));
  assert.equal(written.status, 201);
  const anotherSession = guestbook(store);
  const response = await anotherSession(new Request(url));
  assert.equal(response.headers.get("cache-control"), "no-store");
  const data = await response.json();
  assert.deepEqual(data, await written.json());
  const createdAt = data.entries[0].createdAt;
  assert.ok(Number.isFinite(Date.parse(createdAt)));
  assert.deepEqual(data.entries, [{ ...entry, author: "별 하나", message: "안녕\n<b>there</b>", id: 1, createdAt }]);
  assert.ok(!JSON.stringify(store.read()).includes("192.0.2.1"));
});

test("invalid submissions, bots and cross-site writes never reach storage", async () => {
  const handle = guestbook({});
  for (const data of [null, "{", 42, {}, { ...entry, author: " \n" }, { ...entry, author: "a".repeat(33) },
    { ...entry, message: false }, { ...entry, message: "\t" }, { ...entry, message: "a".repeat(481) },
    { ...entry, stamp: "../bad" }, { ...entry, website: "bot" }]) {
    assert.equal((await handle(post(data))).status, 400);
  }
  assert.equal((await handle(post("a".repeat(4097)))).status, 413);
  assert.equal((await handle(post(entry, undefined, { origin: "https://other.example" }))).status, 403);
  assert.equal((await handle(post(entry, undefined, { "content-type": "text/plain" }))).status, 415);
  assert.equal((await handle(new Request(url + "?before=-2"))).status, 400);
  assert.equal((await handle(new Request(url, { method: "DELETE" }))).status, 405);
});

test("simultaneous signatures retry without losing an entry, even in a new book", async () => {
  const store = memory();
  const handle = guestbook(store);
  const writes = await Promise.all([1, 2, 3, 4].map(i =>
    handle(post({ ...entry, author: "visitor" + i }, "192.0.2." + i))));
  assert.deepEqual(writes.map(r => r.status), [201, 201, 201, 201]);
  assert.deepEqual(store.read().book.entries.map(e => e.id), [4, 3, 2, 1]);
  assert.equal(new Set(store.read().book.entries.map(e => e.author)).size, 4);
  const conflict = guestbook({ ...store, write: () => false });
  assert.equal((await conflict(post(entry))).status, 503);
});

test("paging stays stable if someone signs between requests", async () => {
  const handle = guestbook(memory());
  const add = i => handle(post({ ...entry, message: String(i) }, "192.0.2." + i));
  for (let i = 1; i <= 7; i++) await add(i);
  const top = await (await handle(new Request(url))).json();
  assert.equal(top.more, true);
  assert.deepEqual(top.entries.map(e => e.id), [7, 6, 5, 4, 3]);
  await add(8);
  const older = await (await handle(new Request(url + "?before=3"))).json();
  assert.equal(older.total, 8);
  assert.deepEqual(older.entries.map(e => e.id), [2, 1]);
  assert.equal(older.more, false);
});

test("duplicate and burst protection persists between requests and expires", async t => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const store = memory();
  const sign = (message, ip) => guestbook(store)(post({ ...entry, message }, ip));
  assert.equal((await sign("one")).status, 201);
  assert.equal((await sign("one")).status, 429);
  assert.equal((await sign("two")).status, 201);
  assert.equal((await sign("three")).status, 201);
  assert.equal((await sign("four")).status, 429);
  assert.equal((await sign("other", "192.0.2.2")).status, 201);
  t.mock.timers.tick(60_001);
  assert.equal((await sign("four")).status, 201);
  assert.equal(store.read().book.recent.length, 1);
});

test("each printed stamp survives a new session, and unlisted artwork is rejected", async () => {
  const store = memory(), handle = guestbook(store);
  const ids = volumes.flatMap(([, , , rows]) => rows.map(([id]) => id));
  assert.equal(new Set(ids).size, 191);
  for (const [i, id] of ids.entries()) {
    const stamp = "post-" + id;
    const saved = await handle(post({ ...entry, stamp, message: id }, "192.0.2." + i));
    assert.equal(saved.status, 201);
    const guest = await guestbook(store)(new Request(url));
    assert.equal((await guest.json()).entries[0].stamp, stamp);
  }
  for (const stamp of ["post-000000000000", ids[0], "post-" + ids[0] + "#", ["post-" + ids[0]]]) {
    assert.equal((await handle(post({ ...entry, stamp }))).status, 400);
  }
});
