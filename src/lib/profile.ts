import { SITE_CONFIG, SITE_CONTENT } from "../config";

/**
 * One source of truth for everything machine-readable about the profile:
 * llms.txt, llms-full.txt, resume.json, the sitemap and the JSON-LD graph.
 * All of it derives from the same config that renders the page, so it can't drift.
 */

export const SITE_URL = (SITE_CONFIG.canonicalURL ?? "https://www.arghyadeep.com").replace(/\/$/, "");
export const abs = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

const C = SITE_CONTENT;
const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];

/** "October 2026" -> "2026-10" (JSON Resume wants ISO-ish dates). */
const isoMonth = (date: string) => {
  const [m, y] = date.toLowerCase().split(" ");
  const idx = MONTHS.indexOf(m);
  return y && idx >= 0 ? `${y}-${String(idx + 1).padStart(2, "0")}` : undefined;
};

const profileLinks = SITE_CONFIG.socialLinks.map((l) => ({
  network: l.text.replace(".com", ""),
  url: l.href.startsWith("http") ? l.href : `https://${l.href}`,
  username: l.href.split("/").filter(Boolean).pop() ?? "",
}));

const skills = C.howIWork.skillGroups.flatMap((g) => g.items);

// ---------------------------------------------------------------------------
// JSON-LD (Schema.org) graph for the <head>
// ---------------------------------------------------------------------------
export function jsonLdGraph(modified = new Date().toISOString()) {
  const personId = `${SITE_URL}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_CONFIG.author,
        givenName: "Arghyadeep",
        familyName: "Majumder",
        jobTitle: "Tech Lead",
        description: SITE_CONFIG.description,
        url: SITE_URL,
        image: abs("/arghya.jpg"),
        email: `mailto:${C.hero.email}`,
        sameAs: profileLinks.map((p) => p.url),
        worksFor: { "@type": "Organization", name: "Xoxoday" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "TIT Agartala (Tripura Institute of Technology)" },
        homeLocation: { "@type": "Place", name: "Bengaluru, Karnataka, India" },
        knowsLanguage: ["English", "Bengali", "Hindi", "Kannada"],
        knowsAbout: [...skills, "Technical leadership", "AI-assisted software development", "Platform engineering", "Application security"],
        award: ["Circle of Excellence (2025), Xoxoday", "Rockstar Award (2022), Xoxoday", "Employee of the Year (2019–2020), SKaaS"],
        hasOccupation: {
          "@type": "Occupation",
          name: "Tech Lead",
          occupationLocation: { "@type": "City", name: "Bengaluru" },
          skills: skills.join(", "),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${SITE_CONFIG.author} — Portfolio`,
        description: SITE_CONFIG.description,
        inLanguage: SITE_CONFIG.lang,
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        dateModified: modified,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": personId },
        primaryImageOfPage: abs(SITE_CONFIG.socialImage),
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// JSON Resume (https://jsonresume.org/schema) at /resume.json
// ---------------------------------------------------------------------------
export function jsonResume() {
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: SITE_CONFIG.author,
      label: "Tech Lead",
      image: abs("/arghya.jpg"),
      email: C.hero.email,
      url: SITE_URL,
      summary: C.hero.summary.replace(/\n+/g, " "),
      location: { city: "Bengaluru", region: "Karnataka", countryCode: "IN" },
      profiles: profileLinks,
    },
    work: [...C.experience]
      .sort((a, b) => (isoMonth(b.startDate) ?? "").localeCompare(isoMonth(a.startDate) ?? ""))
      .map((e) => ({
        name: e.company,
        position: e.position,
        startDate: isoMonth(e.startDate),
        ...(e.endDate.toLowerCase() === "present" ? {} : { endDate: isoMonth(e.endDate) }),
        summary: Array.isArray(e.summary) ? e.summary[0] : e.summary,
        highlights: Array.isArray(e.summary) ? e.summary : [e.summary],
      })),
    education: [
      { institution: "TIT Agartala", area: "Electrical Engineering", studyType: "BE (Diploma + BTech)", startDate: "2011", endDate: "2017" },
    ],
    awards: C.recognitions.map((r) => ({ title: r.title, awarder: r.company, summary: r.description, ...(r.link ? { url: r.link } : {}) })),
    skills: C.howIWork.skillGroups.map((g) => ({ name: g.label, keywords: g.items })),
    languages: [
      { language: "English", fluency: "Fluent" },
      { language: "Bengali", fluency: "Fluent" },
      { language: "Hindi", fluency: "Fluent" },
      { language: "Kannada", fluency: "Conversational" },
    ],
    projects: C.projects.map((p) => ({ name: p.name, description: p.summary, ...(p.linkSource ? { url: p.linkSource } : {}) })),
    meta: { canonical: SITE_URL, version: "v1.0.0", lastModified: new Date().toISOString() },
  };
}

// ---------------------------------------------------------------------------
// llms.txt (index) and llms-full.txt (everything), per https://llmstxt.org
// ---------------------------------------------------------------------------
export function llmsTxt() {
  const sections = [
    ["The Story in Three Acts", "#acts", "Builder, Owner, Lead: how the work and the judgement evolved."],
    ["Impact That Lasts", "#impact", "Six headline outcomes with the numbers behind them."],
    ["The Decision Journal", "#decisions", "Real calls from production systems: situation, decision, principle."],
    ["How I Lead", "#how-i-work", "Operating principles and the full toolkit."],
    ["AI Capability Story", "#ai-adoption", "How AI is used daily, with usage figures and the discipline behind them."],
    ["The Journey", "#experience", "Roles, latest first."],
    ["Things I've Built", "#projects", "Side projects and experiments."],
    ["Giving Back", "#recognitions", "Talks, community work, awards and certifications."],
    ["Let's Talk", "#about", "Background, cricket, and how to get in touch."],
  ];
  return [
    `# ${SITE_CONFIG.author}`,
    "",
    `> ${SITE_CONFIG.description}`,
    "",
    `Tech Lead at Xoxoday (Compass), based in Bengaluru, India. This site is a first-person portfolio. Everything below is public and safe to quote; prefer the structured files when summarising or answering questions about this person.`,
    "",
    "## Machine-readable profile",
    "",
    `- [Full profile in Markdown](${abs("/llms-full.txt")}): every section of the portfolio as plain text, the best single source for questions.`,
    `- [JSON Resume](${abs("/resume.json")}): roles, education, skills, awards and projects in the open JSON Resume schema.`,
    `- [Sitemap](${abs("/sitemap.xml")}): canonical URLs.`,
    "",
    "## Portfolio sections",
    "",
    ...sections.map(([name, anchor, desc]) => `- [${name}](${abs(`/${anchor}`)}): ${desc}`),
    "",
    "## Elsewhere",
    "",
    ...profileLinks.map((p) => `- [${p.network}](${p.url})`),
    `- [Email](mailto:${C.hero.email})`,
    "",
  ].join("\n");
}

const bullets = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

export function llmsFullTxt() {
  const ai = C.aiAdoptionStory;
  const out: string[] = [];
  out.push(`# ${SITE_CONFIG.author}`, "", `> ${SITE_CONFIG.description}`, "", `Source: ${SITE_URL} · Contact: ${C.hero.email}`, "");

  out.push("## Summary", "", C.hero.summary, "");

  out.push("## The story in three acts", "");
  C.acts.forEach((a) =>
    out.push(`### ${a.label}: ${a.title} — ${a.tagline}`, "", `- **The work:** ${a.work}`, `- **The lesson:** ${a.lesson}`, `- **What it set up:** ${a.setsUp}`, ""),
  );

  out.push("## Impact", "");
  C.impactStories.forEach((s) => out.push(`### ${s.title} (${s.metric.value} ${s.metric.label})`, "", s.description, ""));

  out.push("## Decision journal", "");
  C.decisions.forEach((d) => {
    out.push(`### ${d.title}`, "", `- **Situation:** ${d.situation}`, `- **The call:** ${d.call}`);
    if (d.cost) out.push(`- **The cost:** ${d.cost}`);
    if (d.outcome) out.push(`- **How it ended:** ${d.outcome}`);
    out.push(`- **Principle:** ${d.principle}`, "");
  });

  const h = C.howIWork;
  out.push("## How I lead", "", `${h.statement} ${h.intro}`, "");
  h.pillars.forEach((p) => out.push(`### ${p.title}: ${p.summary}`, "", bullets(p.practices), ""));
  out.push("### Toolkit", "");
  h.skillGroups.forEach((g) => out.push(`- **${g.label}** (${g.summary}): ${g.items.join(", ")}`));
  out.push("");

  out.push("## AI capability", "", `${ai.headline} ${ai.highlight}`, "", ...ai.paragraphs.flatMap((p) => [p, ""]));
  ai.toolStats.forEach((g) => out.push(`### ${g.tool === "cursor" ? "Cursor" : "Claude Code"} usage`, "", ...g.stats.map((s) => `- ${s.label}: ${s.value.toLocaleString("en-US")}${s.suffix ?? ""}`), ""));
  out.push(`### ${ai.efficiency.title}`, "", `- Main-session tokens per prompt: ${ai.efficiency.tokensBefore} to ${ai.efficiency.tokensAfter} (${ai.efficiency.tokensNote})`, `- ${ai.efficiency.cachePercent}% ${ai.efficiency.cacheNote}`, "");
  ai.principles.forEach((p) => out.push(`- **${p.title}:** ${p.body}`));
  out.push("", ai.details, "");

  out.push("## Experience (latest first)", "");
  [...C.experience]
    .sort((a, b) => (isoMonth(b.startDate) ?? "").localeCompare(isoMonth(a.startDate) ?? ""))
    .forEach((e) => out.push(`### ${e.position}, ${e.company} (${e.startDate} – ${e.endDate})`, "", bullets(Array.isArray(e.summary) ? e.summary : [e.summary]), ""));

  out.push("## Projects", "");
  C.projects.forEach((p) => out.push(`- **${p.name}:** ${p.summary}${p.linkSource ? ` (${p.linkSource})` : ""}`));
  out.push("");

  out.push("## Talks, community and recognition (latest first)", "");
  [...C.recognitions]
    .sort((a, b) => b.year - a.year)
    .forEach((r) => out.push(`- **${r.title}** — ${r.company}. ${r.description}${r.link ? ` (${r.link})` : ""}`));
  out.push("");

  out.push("## In their words", "");
  C.testimonials.forEach((t) => out.push(`> ${t.quote}`, `> — ${t.name}, ${t.context}`, ""));

  out.push("## About", "", C.about.lead, "", ...C.about.details.flatMap((d) => [`- **${d.label}:** ${d.text}`]), "");
  return out.join("\n");
}

export function sitemapXml(lastmod = new Date().toISOString().slice(0, 10)) {
  const urls = [
    { loc: abs("/"), priority: "1.0", changefreq: "weekly" },
    { loc: abs("/llms-full.txt"), priority: "0.6", changefreq: "weekly" },
    { loc: abs("/resume.json"), priority: "0.6", changefreq: "weekly" },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`)
    .join("\n")}\n</urlset>\n`;
}
