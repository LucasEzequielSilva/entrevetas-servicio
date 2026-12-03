// Prerender sin navegador: usa el bundle SSR (dist-server) para generar HTML
// estático en español de cada ruta pública y lo inyecta en dist/.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serverEntry = path.join(root, "dist-server", "entry-server.js");

const SITE = "https://entre-vetas.es";
const routes = [
  { url: "/", file: "index.html" },
  { url: "/aviso-legal", file: "aviso-legal/index.html", title: "Aviso legal | Entre Vetas" },
  { url: "/politica-de-privacidad", file: "politica-de-privacidad/index.html", title: "Política de privacidad | Entre Vetas" },
  { url: "/politica-de-cookies", file: "politica-de-cookies/index.html", title: "Política de cookies | Entre Vetas" },
];

const { render } = await import(pathToFileURL(serverEntry).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
if (!template.includes('<div id="root"></div>')) throw new Error("No se encontró <div id=\"root\"></div> en dist/index.html");

for (const route of routes) {
  const appHtml = render(route.url);
  let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (route.title) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`)
      .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${SITE}${route.url}" />`);
  }
  const out = path.join(dist, route.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  const words = appHtml.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  console.log(`prerender: ${route.url} -> dist/${route.file} (${words} palabras)`);
}

fs.rmSync(path.join(root, "dist-server"), { recursive: true, force: true });
