import { cp, mkdir, rm, writeFile } from "node:fs/promises";

await rm("dist", { force: true, recursive: true });
await mkdir("dist/server", { recursive: true });
await cp("out", "dist/static", { recursive: true });
await cp(".openai", "dist/.openai", { recursive: true });

const worker = `const STATIC_ASSET_PREFIX = "/static";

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

function staticRequest(request, pathname) {
  const url = new URL(request.url);
  url.pathname = STATIC_ASSET_PREFIX + pathname;
  return new Request(url, request);
}

function contentType(pathname) {
  const match = pathname.match(/\\.[^.]+$/);
  return match ? CONTENT_TYPES[match[0]] || "application/octet-stream" : "application/octet-stream";
}

async function serveStatic(request, env, pathname) {
  if (env.ASSETS?.fetch) {
    return env.ASSETS.fetch(staticRequest(request, pathname));
  }

  if (env.__STATIC_CONTENT?.get) {
    const cleanPath = pathname.replace(/^\\//, "") || "index.html";
    for (const key of ["static/" + cleanPath, cleanPath]) {
      const body = await env.__STATIC_CONTENT.get(key, "stream");
      if (body) {
        return new Response(body, {
          headers: {
            "content-type": contentType(cleanPath),
            "cache-control": cleanPath.endsWith(".html") ? "public, max-age=0, must-revalidate" : "public, max-age=31536000, immutable"
          }
        });
      }
    }
  }

  return new Response("Not found", { status: 404 });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    let response = await serveStatic(request, pathname);
    if (response.status !== 404) {
      return response;
    }

    if (!pathname.includes(".")) {
      response = await serveStatic(request, pathname + ".html");
      if (response.status !== 404) {
        return response;
      }

      const routePath = pathname.endsWith("/") ? pathname + "index.html" : pathname + "/index.html";
      response = await serveStatic(request, routePath);
      if (response.status !== 404) {
        return response;
      }
    }

    return serveStatic(request, "/index.html");
  }
};
`;

await writeFile("dist/server/index.js", worker);
