/**
 * Runs after `vite build`. GitHub Pages only serves files that exist, so a visitor opening
 * maecacao.ca/projects/aqualens directly (or reloading it) needs a real file at that path.
 * This writes dist/<route>/index.html for every page of the site, each a copy of the built
 * index.html with that page's title and description, plus dist/404.html for unknown addresses.
 * Keep the routes here in step with src/app/routes.jsx.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { categories, seedProjects } from "../src/data/portfolio.js";
import { visibleCategories, paths } from "../src/features/projects/selectors.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE = "Mae Cacao";

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const pages = [
  { path: paths.work, title: "Work", description: "All graphic design projects by Mae Cacao." },
  ...visibleCategories(categories, seedProjects).map((c) => ({
    path: paths.category(c.id),
    title: c.title,
    description: c.blurb,
  })),
  ...seedProjects.map((p) => ({ path: paths.project(p.id), title: p.title, description: p.description })),
  { path: paths.about, title: "About", description: "How Mae Cacao works: accessibility, typography and the tools she uses." },
];

const template = await readFile(join(dist, "index.html"), "utf8");

const render = ({ title, description }) => {
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escape(`${title} — ${SITE}`)}</title>`);
  if (description) {
    html = html.replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(description)}$2`);
  }
  return html;
};

for (const page of pages) {
  const dir = join(dist, page.path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), render(page));
}
await writeFile(join(dist, "404.html"), render({ title: "Page not found" }));

console.log(`prerender-routes: wrote ${pages.length} pages + 404.html`);
