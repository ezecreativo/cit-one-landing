import { cp, mkdir, rm, writeFile } from "node:fs/promises";

await rm("dist", { force: true, recursive: true });
await mkdir("dist/server", { recursive: true });
await cp("out", "dist/static", { recursive: true });
await cp(".openai", "dist/.openai", { recursive: true });

const worker = `const STATIC_ASSET_PREFIX = "/static";

function staticRequest(request, pathname) {
  const url = new URL(request.url);
  url.pathname = STATIC_ASSET_PREFIX + pathname;
  return new Request(url, request);
}

async function serveStatic(request, env, pathname) {
  return env.ASSETS.fetch(staticRequest(request, pathname));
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
