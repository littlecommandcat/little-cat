import type { APIRoute } from "astro";

const pages = Object.keys(import.meta.glob("./*.astro"))
    .map((file) => file.slice(2, -".astro".length))
    .filter((name) => name !== "404")
    .map((name) => (name === "index" ? "/" : `/${name}/`))
    .sort();

const priority = (path: string) => (path === "/" ? "1.0" : path === "/commands/" ? "0.9" : "0.7");

export const GET: APIRoute = ({ site }) => {
    const lastmod = new Date().toISOString().slice(0, 10);
    const urls = pages
        .map(
            (path) =>
                `  <url><loc>${new URL(path, site).href}</loc><lastmod>${lastmod}</lastmod><priority>${priority(path)}</priority></url>`,
        )
        .join("\n");

    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        { headers: { "Content-Type": "application/xml; charset=utf-8" } },
    );
};
