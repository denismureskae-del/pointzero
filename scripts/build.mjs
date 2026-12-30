import { build } from "vite";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

// Client and static HTML use the same components; no browser or runtime server is needed.
await build();
await build({ build: { ssr: "src/entry-server.tsx", outDir: "dist-ssr", emptyOutDir: true } });
const { render, pageMetadata, structuredData } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);
const template = await readFile("dist/index.html", "utf8");
const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
for (const [path, target] of [["/", "dist/index.html"], ["/legal", "dist/legal/index.html"], ["/404", "dist/404.html"]]) {
  const meta = pageMetadata(path);
  let html = template.replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`);
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escape(meta.title)}</title>`);
  for (const [attribute, key, value] of [
    ["name", "description", meta.description], ["name", "robots", meta.robots],
    ["property", "og:title", meta.title], ["property", "og:description", meta.description],
    ["property", "og:url", meta.canonical], ["name", "twitter:title", meta.title],
    ["name", "twitter:description", meta.description],
  ]) html = html.replace(new RegExp(`<meta ${attribute}="${key}" content="[^"]*"\\s*/?>`), `<meta ${attribute}="${key}" content="${escape(value)}" />`);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${meta.canonical}" />`);
  html = html.replace(/<script type="application\/ld\+json">.*?<\/script>/s, `<script type="application/ld+json">${JSON.stringify(structuredData(path)).replace(/</g, "\\u003c")}</script>`);
  if (html.includes('<div id="root"></div>')) throw new Error(`Empty static page: ${path}`);
  await mkdir(resolve(target, ".."), { recursive: true });
  await writeFile(target, html);
  console.log(`Prerendered ${path} → ${target}`);
}
// Keep the configured custom domain in the artifact, without altering it.
await writeFile("dist/CNAME", await readFile("CNAME"));
await rm("dist-ssr", { recursive: true });