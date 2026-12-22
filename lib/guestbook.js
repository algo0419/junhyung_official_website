import { createHmac, randomBytes } from "node:crypto";
import { volumes } from "../scripts/volumes.js";

const stamps = new Set(["diamond", "earth", "cd", "atom", "computer", "hat"]);
// A blog ID stays with the illustration even when the album is reordered.
for (const [,,, rows] of volumes) {
  for (const [id] of rows) stamps.add("post-" + id);
}
const pageSize = 5;
const minute = 60_000;

function reply(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function page(book, before = Infinity) {
  const entries = [];
  for (const entry of book.entries) {
    if (entry.id >= before) continue;
    if (entries.length === pageSize) return { entries, total: book.entries.length, more: true };
    entries.push(entry);
  }
  return { entries, total: book.entries.length, more: false };
}

function clean(value) {
  if (typeof value !== "string") return "";
  return value.normalize("NFC").replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, "").trim();
}

async function parse(request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return reply({ error: "Send a JSON entry." }, 415);
  }
  const origin = request.headers.get("origin");
  if ((origin && origin !== new URL(request.url).origin) || request.headers.get("sec-fetch-site") === "cross-site") {
    return reply({ error: "Please sign from the homepage." }, 403);
  }

  const tooLarge = () => reply({ error: "That entry is too large." }, 413);
  if (Number(request.headers.get("content-length")) > 4096) return tooLarge();
  const body = await request.text();
  if (Buffer.byteLength(body) > 4096) return tooLarge();

  let data;
  try { data = JSON.parse(body); }
  catch { return reply({ error: "Invalid entry." }, 400); }
  const author = clean(data?.author).replace(/\s+/g, " ");
  const message = clean(data?.message);
  if (!author || author.length > 32 || !message || message.length > 480 ||
      !stamps.has(data?.stamp) || data.website) {
    return reply({ error: "Please enter a name (1–32 characters) and a message (1–480)." }, 400);
  }
  return { author, message, stamp: data.stamp };
}

async function sign(request, store) {
  const entry = await parse(request);
  if (entry instanceof Response) return entry;
  const address = request.headers.get("x-vercel-forwarded-for") || "local";

  // Re-read on conflict, including the very first two visitors arriving together.
  for (let attempt = 0; attempt < 5; attempt++) {
    const { book, version } = await store.read();
    const now = Date.now();
    book.salt ??= randomBytes(32).toString("hex");
    const key = createHmac("sha256", book.salt).update(address).digest("hex");
    book.recent = book.recent.filter(item => now - item.time < minute);
    const duplicate = book.entries.some(item => now - Date.parse(item.createdAt) < minute &&
      item.author === entry.author && item.message === entry.message);
    if (duplicate || book.recent.filter(item => item.key === key).length >= 3) {
      return reply({ error: duplicate ? "That entry is already in the book!" : "Give the ink a minute to dry, then try again." },
        429, { "Retry-After": "60" });
    }
    book.recent.push({ key, time: now });
    book.entries.unshift({ ...entry, id: ++book.lastId, createdAt: new Date(now).toISOString() });
    if (await store.write(book, version)) return reply(page(book), 201);
  }
  return reply({ error: "The guestbook is busy. Please try again." }, 503);
}

export function emptyBook() {
  return { entries: [], lastId: 0, recent: [] };
}

export function guestbook(store) {
  return async request => {
    try {
      if (request.method === "POST") return await sign(request, store);
      if (request.method !== "GET") {
        return reply({ error: "Method not allowed." }, 405, { Allow: "GET, POST" });
      }
      const before = new URL(request.url).searchParams.get("before");
      if (before !== null && (!Number.isSafeInteger(Number(before)) || Number(before) < 1)) {
        return reply({ error: "Invalid page." }, 400);
      }
      const { book } = await store.read();
      return reply(page(book, before === null ? Infinity : Number(before)));
    } catch (error) {
      console.error("Guestbook storage error", error.name);
      return reply({ error: "Guestbook unavailable. Please try again in a moment." }, 503);
    }
  };
}
