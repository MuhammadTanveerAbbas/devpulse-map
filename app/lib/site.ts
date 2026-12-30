// One place for the facts every page, file and structured data block repeats.

export const SITE_URL = "https://devpulse-map.vercel.app";
export const SITE_NAME = "DevPulse";
export const SEVEN_WORD_DESCRIPTION = "Live developer activity, salaries, and AI risk";
export const SITE_DESCRIPTION =
  "A live developer dashboard: world map of 27 hubs across 50 countries, salary and AI risk cards, plus live feeds from GitHub, Remotive, Hacker News and Dev.to.";

export const AUTHOR = {
  name: "Muhammad Tanveer Abbas",
  url: "https://muhammadtanveerabbas.vercel.app/",
  github: "https://github.com/MuhammadTanveerAbbas",
  x: "https://x.com/m_tanveerabbas",
  linkedin: "https://linkedin.com/in/muhammadtanveerabbas",
  handleX: "@m_tanveerabbas",
};

// Bump when page content changes so the sitemap stays honest.
export const LAST_UPDATED = "2026-12-23";

export const REPO_URL = "https://github.com/MuhammadTanveerAbbas/devpulse-map";

const ids = {
  website: `${SITE_URL}/#website`,
  person: `${SITE_URL}/#person`,
  app: `${SITE_URL}/#webapplication`,
};

// A single connected graph, rendered by the pages that need each part.
export function structuredDataGraph(extra: Record<string, unknown>[] = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": ids.person },
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: AUTHOR.name,
        url: AUTHOR.url,
        sameAs: [AUTHOR.github, AUTHOR.x, AUTHOR.linkedin],
      },
      ...extra,
    ],
  };
}

export function webApplicationNode() {
  return {
    "@type": "WebApplication",
    "@id": ids.app,
    name: SITE_NAME,
    url: SITE_URL,
    description: SEVEN_WORD_DESCRIPTION,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: "en",
    author: { "@id": ids.person },
    publisher: { "@id": ids.person },
    about: { "@id": ids.website },
  };
}
