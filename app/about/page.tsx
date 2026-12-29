import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import { structuredDataGraph, webApplicationNode, SITE_URL, AUTHOR, REPO_URL } from "../lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "What DevPulse is, where its data comes from, whether it stores anything, and how to run it. Built by Muhammad Tanveer Abbas.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    siteName: "DevPulse",
    title: "About DevPulse",
    description:
      "What DevPulse is, where its data comes from, whether it stores anything, and how to run it.",
    url: "/about",
    locale: "en_US",
  },
};

const breadcrumb = {
  "@type": "BreadcrumbList",
  "@id": `${SITE_URL}/about#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
  ],
};

const graph = JSON.stringify(structuredDataGraph([webApplicationNode(), breadcrumb])).replace(/</g, "\\u003c");

const questions = [
  {
    q: "What is DevPulse?",
    a: "DevPulse is a single-page developer intelligence dashboard. It shows a world map of developer hubs, salary medians by role, AI automation risk by role, in-demand niches, and live feeds of Hacker News stories, trending GitHub repositories, Dev.to articles and remote software jobs.",
  },
  {
    q: "Who is it for?",
    a: "Developers, students and anyone curious about the global developer landscape. There is nothing to sign up for.",
  },
  {
    q: "Is the data real?",
    a: "Partly. The Hacker News, GitHub, Dev.to and Remotive sections are fetched live from their public APIs. The counters marked LIVE (developers online, commits per second, salary tickers, AI adoption percentage, Stack Overflow questions per hour) are animated simulations from base values, not measurements. The country map figures, salary medians, AI risk scores and niche demand indexes are a curated static dataset in the code.",
  },
  {
    q: "Is it free?",
    a: "Yes. It is free to use and the source is published under the MIT license.",
  },
  {
    q: "Does it store my data?",
    a: "No. There are no accounts, no cookies, no analytics and no database. The app keeps nothing in your browser.",
  },
  {
    q: "How do I run it locally?",
    a: "Clone the repository, run pnpm install, then pnpm dev and open http://localhost:3000. No environment variables are needed.",
  },
  {
    q: "Where is the code?",
    a: "On GitHub at MuhammadTanveerAbbas/devpulse-map, and the live site is devpulse-map.vercel.app.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen font-mono">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph }} />

      <header className="sticky top-0 z-50 border-b border-[var(--border-color)] bg-[rgba(5,5,8,0.95)]">
        <div className="max-w-[900px] mx-auto px-3 sm:px-4 md:px-6 h-11 sm:h-12 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0 no-underline">
            <Image src="/logo.svg" alt="" width={16} height={16} className="shrink-0" />
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[var(--ds-gray-1000)] truncate">DevPulse</span>
            <span className="text-[10px] tracking-widest uppercase text-[var(--ds-gray-500)] border border-[var(--border-color)] px-2 py-0.5 rounded-full shrink-0">
              About
            </span>
          </Link>
          <Link
            href="/"
            className="text-[10px] uppercase tracking-widest text-[var(--ds-gray-500)] hover:text-[var(--accent-primary)] transition-colors no-underline shrink-0"
          >
            ← Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-[900px] mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-10 space-y-6 sm:space-y-8">
        <section>
          <h1 className="text-lg sm:text-2xl font-bold tracking-widest uppercase text-[var(--ds-gray-1000)] m-0">
            About DevPulse
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[var(--ds-gray-600)] leading-relaxed max-w-[65ch]">
            DevPulse is a live developer dashboard. It maps global developer hubs, ranks salaries, AI
            automation risk and in-demand niches, and streams fresh news, repositories, articles and jobs
            from public APIs. It is one page, no account, no setup.
          </p>
        </section>

        <section>
          <h2 className="text-[10px] font-semibold tracking-widest uppercase text-[var(--ds-gray-400)] m-0 mb-3">
            Questions, answered
          </h2>
          <div className="space-y-4">
            {questions.map((item) => (
              <div key={item.q} className="card-base p-3 sm:p-4">
                <h3 className="text-xs sm:text-sm font-semibold text-[var(--ds-gray-1000)] m-0">{item.q}</h3>
                <p className="mt-1.5 text-[11px] sm:text-xs text-[var(--ds-gray-600)] leading-relaxed m-0">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[10px] font-semibold tracking-widest uppercase text-[var(--ds-gray-400)] m-0 mb-3">
            Data sources and credits
          </h2>
          <ul className="list-none pl-0 m-0 space-y-1.5 text-[11px] sm:text-xs text-[var(--ds-gray-600)]">
            <li><a className="text-[var(--accent-cyan)] hover:underline" href="https://hacker-news.firebaseio.com/v0/topstories.json">Hacker News Firebase API</a>: top stories and their scores.</li>
            <li><a className="text-[var(--accent-cyan)] hover:underline" href="https://docs.github.com/en/rest/search">GitHub Search API</a>: trending repositories of the last 90 days.</li>
            <li><a className="text-[var(--accent-cyan)] hover:underline" href="https://developers.forem.com/api">Dev.to API</a>: trending articles.</li>
            <li><a className="text-[var(--accent-cyan)] hover:underline" href="https://remotive.com/api/remote-jobs">Remotive API</a>: remote software jobs in the ticker.</li>
            <li>Map projection with d3-geo, dot positions precomputed into a local JSON file.</li>
            <li>Built with Next.js, React, TypeScript, Tailwind CSS and Framer Motion.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[10px] font-semibold tracking-widest uppercase text-[var(--ds-gray-400)] m-0 mb-3">
            Built by
          </h2>
          <p className="text-[11px] sm:text-xs text-[var(--ds-gray-600)] leading-relaxed m-0">
            Muhammad Tanveer Abbas, a full stack developer. Find him on{" "}
            <a className="text-[var(--accent-cyan)] hover:underline" href={AUTHOR.url}>his website</a>,{" "}
            <a className="text-[var(--accent-cyan)] hover:underline" href={AUTHOR.github}>GitHub</a>,{" "}
            <a className="text-[var(--accent-cyan)] hover:underline" href={AUTHOR.x}>X</a> and{" "}
            <a className="text-[var(--accent-cyan)] hover:underline" href={AUTHOR.linkedin}>LinkedIn</a>.
            The source code is on <a className="text-[var(--accent-cyan)] hover:underline" href={REPO_URL}>GitHub</a>.
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
