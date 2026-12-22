// Local preview only. Production uses api/guestbook.js and a private Blob store.
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { emptyBook, guestbook } from "../lib/guestbook.js";

const types = {
  html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css",
  svg: "image/svg+xml", png: "image/png", gif: "image/gif", webp: "image/webp"
};

export function preview(directory) {
  mkdirSync(directory, { recursive: true });
  const file = join(directory, "guestbook.json");
  const version = () => existsSync(file) ? readFileSync(file, "utf8") : null;
  const handle = guestbook({
    read() {
      const current = version();
      return { book: current ? JSON.parse(current) : emptyBook(), version: current };
    },
    write(book, previous) {
      if (version() !== previous) return false;
      writeFileSync(file + ".tmp", JSON.stringify(book));
      renameSync(file + ".tmp", file);
      return true;
    }
  });

  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://" + req.headers.host);
      if (url.pathname === "/api/guestbook") {
        const headers = new Headers(req.headers);
        headers.set("x-vercel-forwarded-for", req.socket.remoteAddress);
        const request = new Request(url, { method: req.method, headers,
          ...(req.method === "POST" && { body: req, duplex: "half" }) });
        const response = await handle(request);
        res.writeHead(response.status, Object.fromEntries(response.headers));
        res.end(await response.text());
        return;
      }
      const path = url.pathname === "/" ? "/index.html" : url.pathname;
      const type = types[path.split(".").pop()];
      if (!type || !/^\/(?:assets\/(?:mosaic\/)?)?[\w-]+(?:\.[\w-]+)+$/.test(path)) {
        res.writeHead(404).end();
        return;
      }
      const content = readFileSync(new URL("../public" + path, import.meta.url));
      res.writeHead(200, { "Content-Type": type }).end(content);
    } catch (error) {
      res.writeHead(error.code === "ENOENT" ? 404 : 500).end();
    }
  });
}

if (import.meta.main) {
  preview(".local").listen(8000, "127.0.0.1", () => console.log("http://127.0.0.1:8000"));
}
