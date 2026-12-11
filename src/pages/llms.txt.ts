import type { APIRoute } from "astro";
import { SITE } from "../data/site";
import { SERVICES } from "../data/services";
import { AREAS } from "../data/content";
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const url = (p: string) => new URL(`${base}${p}`, site).toString();
  const body = `# ${SITE.name}

> ${SITE.description}

- Founded: ${SITE.founded}, Ras Al Khaimah, UAE
- Serves: Dubai and all UAE emirates
- Phone / WhatsApp: ${SITE.phones.map((p) => p.display).join(", ")}
- Email: ${SITE.email}

## Services
${SERVICES.map((s) => `- [${s.title}](${url(`/services/${s.slug}/`)}): ${s.short}`).join("\n")}

## Areas
${AREAS.map((a) => `- [${a.name}](${url(`/areas/${a.slug}/`)})`).join("\n")}

## Key pages
- [Contact & site visits](${url("/contact/")})
- [Process](${url("/process/")})
- [FAQ](${url("/faq/")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
