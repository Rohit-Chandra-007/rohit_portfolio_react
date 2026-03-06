import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const serverDir = path.join(distDir, "server");
const serverEntryPath = path.join(serverDir, "prerender-entry.js");
const templatePath = path.join(distDir, "index.html");

const { getPrerenderRoutes, loadPublicSiteData, render } = await import(pathToFileURL(serverEntryPath).href);
const data = await loadPublicSiteData();
const routes = getPrerenderRoutes(data);
const template = await readFile(templatePath, "utf8");

function buildHeadTags(seo) {
  const escapedTitle = escapeHtml(seo.title);
  const escapedDescription = escapeHtml(seo.description);
  const escapedCanonical = escapeHtml(seo.canonical);

  return {
    title: `<title>${escapedTitle}</title>`,
    description: `<meta name="description" content="${escapedDescription}" />`,
    extras: [
      `<link rel="canonical" href="${escapedCanonical}" />`,
      `<meta property="og:title" content="${escapedTitle}" />`,
      `<meta property="og:description" content="${escapedDescription}" />`,
      `<meta property="og:url" content="${escapedCanonical}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${escapedTitle}" />`,
      `<meta name="twitter:description" content="${escapedDescription}" />`,
    ].join("\n    "),
  };
}

function injectPage(templateHtml, page) {
  const head = buildHeadTags(page.seo);
  const appHtml = templateHtml.replace('<div id="root"></div>', `<div id="root">${page.html}</div>`);
  const withHead = appHtml
    .replace(/<title>.*?<\/title>/, head.title)
    .replace(/<meta name="description"[^>]*>/, head.description)
    .replace("</head>", `    ${head.extras}\n  </head>`)
    .replace(
      "</body>",
      `    <script>window.__PUBLIC_SITE_DATA__=${JSON.stringify(page.data).replace(/</g, "\\u003c")};</script>\n  </body>`
    );

  return withHead;
}

function routeToFile(route) {
  if (route === "/") {
    return path.join(distDir, "index.html");
  }

  return path.join(distDir, route.slice(1), "index.html");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

for (const route of routes) {
  const outputPath = routeToFile(route);
  const page = render(route, data);
  const html = injectPage(template, page);

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html);
}

await rm(serverDir, { recursive: true, force: true });
