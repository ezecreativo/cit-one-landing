import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

await rm("dist", { force: true, recursive: true });
await mkdir("dist/server", { recursive: true });
await cp("out", "dist/static", { recursive: true });
await cp(".openai", "dist/.openai", { recursive: true });

async function collectAssets(directory, base = directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const assets = {};

  for (const entry of entries) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      Object.assign(assets, await collectAssets(filePath, base));
      continue;
    }

    const relativePath = path.relative(base, filePath).split(path.sep).join("/");
    assets[relativePath] = (await readFile(filePath)).toString("base64");
  }

  return assets;
}

const assets = await collectAssets("dist/static");
const worker = `const ASSETS = ${JSON.stringify(assets)};

const CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp"
};

function contentType(pathname) {
  const match = pathname.match(/\\.[^.]+$/);
  return match ? CONTENT_TYPES[match[0]] || "application/octet-stream" : "application/octet-stream";
}

function decodeBase64(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

function candidatesFor(pathname) {
  const cleanPath = decodeURIComponent(pathname).replace(/^\\//, "") || "index.html";
  const candidates = [cleanPath];

  if (!cleanPath.includes(".")) {
    candidates.push(cleanPath + ".html");
    candidates.push(cleanPath.replace(/\\/$/, "") + "/index.html");
  }

  return candidates;
}

function assetResponse(request, key, body) {
  return new Response(request.method === "HEAD" ? null : decodeBase64(body), {
    headers: {
      "content-type": contentType(key),
      "cache-control": key.endsWith(".html") ? "public, max-age=0, must-revalidate" : "public, max-age=31536000, immutable"
    }
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    for (const key of candidatesFor(url.pathname)) {
      if (ASSETS[key]) {
        return assetResponse(request, key, ASSETS[key]);
      }
    }

    return assetResponse(request, "404.html", ASSETS["404.html"]);
  }
};
`;

await writeFile("dist/server/index.js", worker);
