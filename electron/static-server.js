// Minimal static file server for the Next.js export (out/).
// Serving over http://localhost avoids file:// asset-path issues and supports
// client-side routing to /agent. No external dependencies.

const http = require("http");
const fs = require("fs");
const path = require("path");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

function resolveFile(root, urlPath) {
  // Strip query string and decode.
  let p = decodeURIComponent(urlPath.split("?")[0]);
  if (p === "/" || p === "") return path.join(root, "index.html");

  const candidates = [
    path.join(root, p),
    path.join(root, `${p}.html`),
    path.join(root, p, "index.html"),
  ];
  for (const c of candidates) {
    try {
      if (fs.statSync(c).isFile()) return c;
    } catch {
      /* try next */
    }
  }
  return null;
}

function startStaticServer(root) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let file = resolveFile(root, req.url || "/");
      if (!file) {
        // SPA-style fallback to the 404 page, then index.
        const fallback404 = path.join(root, "404.html");
        const index = path.join(root, "index.html");
        file = fs.existsSync(fallback404) ? fallback404 : index;
        res.statusCode = fs.existsSync(fallback404) ? 404 : 200;
      }
      const ext = path.extname(file).toLowerCase();
      res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
      fs.createReadStream(file)
        .on("error", () => {
          res.statusCode = 500;
          res.end("Internal error");
        })
        .pipe(res);
    });

    // Listen on an ephemeral port, loopback only.
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, port, url: `http://127.0.0.1:${port}` });
    });
  });
}

module.exports = { startStaticServer };
