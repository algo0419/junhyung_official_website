// Local preview only. Production uses api/guestbook.js and a private Blob store.
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { emptyBook, guestbook } from "../lib/guestbook.js";

const types = {
  html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css",
  jpg: "image/jpeg", jpeg: "image/jpeg", mp4: "video/mp4",
  xml: "application/xml; charset=utf-8", txt: "text/plain; charset=utf-8",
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
      if (!type || !/^\/(?:assets\/(?:mosaic\/)?|(?:archive-media|books|posts|attic|fourth-floor|paper-boat|helsinki)\/)?[\w-]+(?:\.[\w-]+)+$/.test(path)) {
        res.writeHead(404).end();
        return;
      }
      const content = readFileSync(new URL("../public" + path, import.meta.url));
      res.setHeader("Content-Type", type);
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
      if (type === "video/mp4") {
        res.setHeader("Accept-Ranges", "bytes");
        if (range) {
          const start = Number(range[1]);
          const end = Math.min(Number(range[2] || content.length - 1), content.length - 1);
          if (start > end) return res.writeHead(416, { "Content-Range": "bytes */" + content.length }).end();
          res.setHeader("Content-Range", `bytes ${start}-${end}/${content.length}`);
          res.writeHead(206, { "Content-Length": end - start + 1 }).end(content.subarray(start, end + 1));
          return;
        }
      }
      res.writeHead(200, { "Content-Length": content.length }).end(content);
    } catch (error) {
      res.writeHead(error.code === "ENOENT" ? 404 : 500).end();
    }
  });
}

if (import.meta.main) {
  preview(".local").listen(8000, "127.0.0.1", () => console.log("http://127.0.0.1:8000"));
}
