import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const baseUrl = "https://quoriongroup.netlify.app";
const routes = [
  {
    path: "/",
    title: "Quorion Tech LLC | IT Solutions, AI & Cybersecurity",
    description:
      "Quorion Tech LLC delivers innovative IT solutions, AI automation, cybersecurity, helpdesk support and digital business services to help businesses grow.",
  },
  {
    path: "/contact",
    title: "Contact - Quoriongroup",
    description:
      "Contact Quorion Tech LLC to discuss IT support, AI automation, cybersecurity and digital business services for your organization.",
  },
  {
    path: "/ai-automation",
    title: "AI & Automation - Quoriongroup",
    description:
      "Explore Quorion Tech LLC AI and automation services, from workflow automation to AI solutions for business productivity.",
  },
  {
    path: "/cybersecurity",
    title: "Cybersecurity - Quoriongroup",
    description:
      "Quorion Tech LLC provides cybersecurity services to help protect business networks, cloud environments and data.",
  },
  {
    path: "/digital-business-services",
    title: "Digital Business Services - Quoriongroup",
    description:
      "Discover Quorion Tech LLC digital business services, including web and mobile development, design, marketing and cloud solutions.",
  },
  {
    path: "/about",
    title: "About - Quoriongroup",
    description:
      "Learn about Quorion Tech LLC and its approach to tailored, secure and scalable technology solutions for business growth.",
  },
  {
    path: "/services",
    title: "Service - Quoriongroup",
    description:
      "Explore Quorion Tech LLC services, including AI automation, cybersecurity and digital business solutions.",
  },
];

const sourceHtml = await readFile("dist/index.html", "utf8");
const escapeHtml = (value) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

for (const route of routes) {
  const canonical = `${baseUrl}${route.path === "/" ? "/" : route.path}`;
  const image = `${baseUrl}/og-image.png`;
  let html = sourceHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(route.description)}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1${canonical}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(route.title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(route.description)}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/?>)/, `$1${canonical}$2`)
    .replace(/(<meta\s+property="og:image"\s+content=")[^"]*("\s*\/?>)/, `$1${image}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(route.title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(route.description)}$2`)
    .replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*("\s*\/?>)/, `$1${image}$2`);

  const outputPath = route.path === "/" ? "dist/index.html" : join("dist", route.path.slice(1), "index.html");
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html);
}

console.log(`Generated crawler metadata for ${routes.length} public routes.`);
