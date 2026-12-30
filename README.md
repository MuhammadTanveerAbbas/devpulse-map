<a id="top"></a>

<div align="center">

<img src="public/logo.svg" alt="DevPulse logo" width="80" height="80">

<h1>DevPulse</h1>

<p><strong>One live page for global developer activity, salaries, AI risk and fresh industry feeds, made for developers.</strong></p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16.5.3-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16.5.3">
  <img src="https://img.shields.io/badge/React-19.3.1-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19.3.1">
  <img src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9.3">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.3.5">
  <img src="https://img.shields.io/badge/Framer_Motion-15.0.3-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion 15.0.3">
  <img src="https://img.shields.io/badge/License-MIT-22C55E?style=flat-square" alt="License MIT">
</p>

<p>
  <a href="https://devpulse-map.vercel.app/"><img src="https://img.shields.io/badge/Live_app-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live app"></a>
</p>

<a href="https://devpulse-map.vercel.app/"><img src="docs/images/og.png" alt="DevPulse: Live developer activity, salaries, and AI risk" width="100%"></a>

<p>
  <a href="#features"><img src="https://api.iconify.design/lucide/sparkles.svg?color=%23f59e0b" width="14" height="14" alt=""> Features</a> ·
  <a href="#setup"><img src="https://api.iconify.design/lucide/rocket.svg?color=%23ef4444" width="14" height="14" alt=""> Setup</a> ·
  <a href="#usage"><img src="https://api.iconify.design/lucide/mouse-pointer-click.svg?color=%233b82f6" width="14" height="14" alt=""> Usage</a> ·
  <a href="#architecture"><img src="https://api.iconify.design/lucide/network.svg?color=%2310b981" width="14" height="14" alt=""> Architecture</a> ·
  <a href="#structure"><img src="https://api.iconify.design/lucide/folder-tree.svg?color=%23f97316" width="14" height="14" alt=""> Structure</a> ·
  <a href="#case-study"><img src="https://api.iconify.design/lucide/book-open.svg?color=%2306b6d4" width="14" height="14" alt=""> Case study</a> ·
  <a href="#learnings"><img src="https://api.iconify.design/lucide/lightbulb.svg?color=%23eab308" width="14" height="14" alt=""> Learnings</a>
</p>

</div>

<a id="overview"></a>

## <img src="https://api.iconify.design/lucide/info.svg?color=%233b82f6" width="22" height="22" alt=""> Overview

**Problem:** Developer market signals are spread across job boards, news sites, repository browsers and salary reports. Following them means ten tabs and no shared picture.

**Solution:** DevPulse takes public API feeds and a curated developer dataset, projects them onto a world map and stat cards, and returns one dashboard page that updates while you watch.

> [!NOTE]
> Status: active development. Last verified on 29 December 2026 at version 0.1.0. Uses a flat black, blue, and white theme with Geist sans-serif (no glows, no monospace fonts).

<a id="features"></a>

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%23f59e0b" width="22" height="22" alt=""> Features

| Feature | What you can do | What you get |
|---|---|---|
| <img src="https://api.iconify.design/lucide/map.svg?color=%2310b981" width="14" height="14" alt=""> **World map** | Hover, tap or keyboard-focus one of 27 hub markers | A tooltip with developers, pushes per day, top language, AI adoption, remote share and salary where the dataset has them |
| <img src="https://api.iconify.design/lucide/badge-dollar-sign.svg?color=%2322c55e" width="14" height="14" alt=""> **Salary by role** | Read the overlay on the map | Median pay for 8 roles with year over year change |
| <img src="https://api.iconify.design/lucide/shield-alert.svg?color=%23ef4444" width="14" height="14" alt=""> **AI replacement risk** | Flip any of the 8 role cards | An automation risk score and one line of upskilling advice |
| <img src="https://api.iconify.design/lucide/trending-up.svg?color=%2306b6d4" width="14" height="14" alt=""> **Hot niches** | Scan the demand index | Ranked specializations with growth and average freelance rate |
| <img src="https://api.iconify.design/lucide/newspaper.svg?color=%23f97316" width="14" height="14" alt=""> **Live feed** | Read three columns | Hacker News top stories, trending GitHub repositories and Dev.to articles, fetched live |
| <img src="https://api.iconify.design/lucide/briefcase.svg?color=%233b82f6" width="14" height="14" alt=""> **Job ticker** | Watch or pause the scrolling row | Remote software jobs from Remotive with company, location, salary and type |
| <img src="https://api.iconify.design/lucide/clock.svg?color=%23eab308" width="14" height="14" alt=""> **Live clock** | Glance at the header | The time in your own timezone |
| <img src="https://api.iconify.design/lucide/wifi-off.svg?color=%2364748b" width="14" height="14" alt=""> **Offline notice** | Go offline | A banner saying some features are unavailable |

<a id="setup"></a>

## <img src="https://api.iconify.design/lucide/rocket.svg?color=%23ef4444" width="22" height="22" alt=""> Setup

**You need:** Node.js (verified on 26.15.1), pnpm (verified on 12.18.0). No services, no accounts.

```bash
git clone https://github.com/MuhammadTanveerAbbas/devpulse-map.git
cd devpulse-map
pnpm install
```

No environment variables are needed. Every API used is public and keyless, so there is no `.env.example` and nothing to fill in.

### Optional US engineering jobs

Set `NEXT_PUBLIC_US_JOB_SAMPLE=true` in `.env.local` and restart the dev server
to include a daily sample from The [Jobs API](https://thejobsapi.com/) alongside
Remotive. The browser requests up to 20 titles containing “engineer” without an
API key. Entries marked **US sample** can include on-site roles. Any salary
shown for these entries comes from the posting's annual or weekly USD pay, independent
of the map's city averages. If the sample is empty or unavailable, the ticker
still shows Remotive jobs.

Start the app:

```bash
pnpm dev
```

Open http://localhost:3000. You should see the dark dashboard with the world map, the stat cards and three feed columns.

<details>
<summary><strong>All commands</strong></summary>

| Command | What it does |
|---|---|
| `pnpm dev` | Starts local development on port 3000 |
| `pnpm build` | Creates the production build |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs ESLint, including the em dash rule |
| `pnpm typecheck` | Runs `tsc --noEmit` over the whole project |

</details>

<details>
<summary><strong>Troubleshooting</strong></summary>

| Problem | Cause | Fix |
|---|---|---|
| `Error: listen EADDRINUSE: address already in use :::3000` | Another process owns port 3000 | `pnpm dev --port 3200`, then open that port |
| The GitHub Trending column says "No repos available" | The unauthenticated GitHub API allows 60 requests per hour per IP | Wait for the window to reset, or open the site again later |
| The job ticker says "Job feed unavailable, retrying..." | Remotive did not answer, or the browser blocked the cross-origin request | Check your connection, it retries every 5 minutes |

</details>

<a id="usage"></a>

## <img src="https://api.iconify.design/lucide/mouse-pointer-click.svg?color=%233b82f6" width="22" height="22" alt=""> Usage

1. Open the dashboard. The map, counters and feeds load on their own.
2. Point at a hub marker, or Tab to it and press Enter, to read its country stats. Escape closes the tooltip.
3. Flip an AI risk card to see the advice for that role. Press the info button on a stat card for its explanation.
4. Read the three feed columns for what the industry is talking about right now.

<a id="architecture"></a>

## <img src="https://api.iconify.design/lucide/network.svg?color=%2310b981" width="22" height="22" alt=""> Architecture

```mermaid
flowchart LR
    U["Browser"] --> P["Next.js App Router page"]
    P --> S["Server components"]
    S --> HN["Hacker News API"]
    S --> GH["GitHub Search API"]
    S --> DT["Dev.to API"]
    P --> C["Client components"]
    C --> RM["Remotive API"]
    C --> D["Curated dataset in dev-data.ts"]
    C --> M["dotted-map-data.json + d3-geo"]
```

| Area | Tool and version | Role |
|---|---|---|
| Framework | Next.js 16.5.3 | App Router, server components, caching, metadata files |
| Language | TypeScript 5.9.3 | Types across app and components |
| UI | React 19.3.1 | Server and client rendering |
| Styling | Tailwind CSS 4.3.5 | Utility classes plus CSS variables in `app/globals.css` |
| Motion | Framer Motion 15.0.3 | Card flips, tooltips, bar fills |
| Map math | d3-geo 3.1.2 | Mercator projection of country dots and hub markers |

**Security:** there is no backend, no database, no login and no secret. All external data is rendered as text through React escaping, and the only raw HTML is the constant JSON-LD block. Outbound links use `rel="noopener noreferrer"`.

<a id="structure"></a>

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%23f97316" width="22" height="22" alt=""> Structure

```text
devpulse-map/
  app/
    about/
      page.tsx              About page: what it is, data sources, privacy, FAQ
    components/
      AIRiskCard.tsx        Flip card with risk bar and upskilling advice
      ConnectivityIndicator.tsx  Offline banner from online/offline events
      DottedMap.tsx         World map: canvas dots, SVG dots, hub markers, tooltip
      JobTicker.tsx         Scrolling Remotive job row with a pause button
      LiveClock.tsx         Client clock in the visitor's timezone
      LiveFeed.tsx          Server component: HN, GitHub and Dev.to columns
      MapContainer.tsx      Dynamic import wrapper, map is client only
      MotionProvider.tsx    MotionConfig, follows prefers-reduced-motion
      SiteFooter.tsx        Shared footer with credits and real counts
      StatsDisplay.tsx      Stat cards, counters, salary rows, niches
      TimeAgo.tsx           Relative timestamps rendered after mount
    data/
      dev-data.ts           Country activity, salaries, AI risk, niches, hubs
      dotted-map-data.json  Precomputed dot positions per country (184 KB)
    lib/
      api.ts                All external fetch functions and shared types
      site.ts               Name, URL, author and JSON-LD graph builders
    globals.css             Design tokens, animations, reduced motion rules
    layout.tsx              Root layout, metadata, fonts, MotionProvider
    page.tsx                Dashboard page, composes every section
    not-found.tsx           Designed 404 page without navbar or footer
    manifest.ts             Web app manifest
    robots.ts               robots.txt
    sitemap.ts              sitemap.xml
    opengraph-image.png     Social card, also twitter-image.png
  docs/
    images/
      og.png                Social card used in this README
  public/
    llms.txt                Short map of the site for AI crawlers
    logo.svg                Logo, also the favicon
    apple-touch-icon.png    iOS home screen icon
    icon-512.png            Manifest icon
  next.config.ts            Next.js configuration
  package.json              Scripts and dependencies
```

### <img src="https://api.iconify.design/lucide/file-code.svg?color=%2306b6d4" width="18" height="18" alt=""> Key files

| File | What it does | Why it exists | How it connects |
|---|---|---|---|
| `app/page.tsx` | Composes header, map, stats, feeds and footer | The only dashboard route | Imports every section component and `dev-data.ts` |
| `app/components/DottedMap.tsx` | Projects dot data with d3-geo, draws static dots on canvas and animated dots and hubs in SVG | Thousands of dots cannot be React nodes without lag | Uses `dotted-map-data.json`, `dev-data.ts`, Framer Motion |
| `app/components/LiveFeed.tsx` | Server component fetching three feeds in parallel | Keeps API calls on the server and cacheable | Calls `app/lib/api.ts`, renders `TimeAgo` |
| `app/lib/api.ts` | Four fetch functions with error fallbacks | One place for external APIs and their caching | Used by `LiveFeed` and `JobTicker` |
| `app/data/dev-data.ts` | The curated dataset and formatting helpers | The dashboard needs stable numbers without a database | Read by the map, stats and footer |
| `app/lib/site.ts` | Constants and the JSON-LD graph | Metadata, sitemap and structured data must agree | Used by layout, pages, sitemap and manifest |

<a id="tech-stack"></a>

## <img src="https://api.iconify.design/lucide/layers.svg?color=%230ea5e9" width="22" height="22" alt=""> Tech stack

| Tool | Role |
|---|---|
| <img src="https://api.iconify.design/simple-icons/nextdotjs.svg?color=%23000000" width="18" height="18" alt=""> **Next.js** | Framework, routing and metadata |
| <img src="https://api.iconify.design/simple-icons/react.svg?color=%2361DAFB" width="18" height="18" alt=""> **React** | UI rendering |
| <img src="https://api.iconify.design/simple-icons/typescript.svg?color=%233178C6" width="18" height="18" alt=""> **TypeScript** | Type safety |
| <img src="https://api.iconify.design/simple-icons/tailwindcss.svg?color=%2306B6D4" width="18" height="18" alt=""> **Tailwind CSS** | Styling |
| <img src="https://api.iconify.design/simple-icons/framer.svg?color=%230055FF" width="18" height="18" alt=""> **Framer Motion** | Animation |
| <img src="https://api.iconify.design/simple-icons/d3.svg?color=%23F9A03C" width="18" height="18" alt=""> **d3-geo** | Map projection |
| <img src="https://api.iconify.design/simple-icons/pnpm.svg?color=%23F69220" width="18" height="18" alt=""> **pnpm** | Package manager |

<a id="how-it-works"></a>

## <img src="https://api.iconify.design/lucide/workflow.svg?color=%2314b8a6" width="22" height="22" alt=""> How it works

1. **Feeds:** `app/components/LiveFeed.tsx` runs on the server and fetches Hacker News, GitHub and Dev.to in parallel through `app/lib/api.ts`. Responses are cached with `revalidate` windows of 2 to 10 minutes.
2. **Map:** `DottedMap.tsx` projects every country dot with d3-geo. Static dots go to one canvas, active dots and hub markers become SVG, and a tooltip follows the marker you hover, tap or focus.
3. **Stats:** `StatsDisplay.tsx` animates curated base values with small random increments. On any fetch failure `api.ts` returns an empty list and the matching column shows an empty state instead of breaking the page.

<a id="case-study"></a>

## <img src="https://api.iconify.design/lucide/book-open.svg?color=%2306b6d4" width="22" height="22" alt=""> Case study

**Context:** DevPulse is a public dashboard for developers, built by Muhammad Tanveer Abbas and deployed on Vercel.

**Problem:** Developer news, jobs, repositories and market numbers live on separate sites with separate formats.

**Constraints:** No backend, no database and no paid APIs. The machine that builds it is small, so the map cannot be thousands of DOM nodes.

**Approach:** One page that mixes server-fetched feeds with a client-rendered map and animated cards, all from public APIs and a checked-in dataset.

| Decision | Chosen | Alternative | Reason | Cost of this choice |
|---|---|---|---|---|
| Map dots | Canvas for static dots, SVG only for active ones | One SVG or one motion component per dot | The code comments say thousands of nodes would lag | Two rendering layers to keep in sync |
| Dots animation | CSS keyframes | Framer Motion per dot | Same reason, avoids thousands of JS animations | Harder to coordinate timing |
| Map loading | `next/dynamic` with `ssr: false` and a themed loader | Server render the map | d3 projection needs measurements and the map is decorative without hover | A short loading state |
| Country data | Curated dataset in `dev-data.ts` | A database or live API | No backend budget, stable demo numbers | Values go stale and must be edited by hand |
| Counters | Animated simulations from base values | Real measurements | Public APIs do not expose these totals for free | The LIVE label can be mistaken for measured data, now documented in `/llms.txt` and Limitations |

**Outcome:** The dashboard now runs on the public deployment with live feeds, an interactive map with keyboard access, a designed 404 page, full metadata and structured data. No traffic or user numbers have been measured.

<a id="learnings"></a>

## <img src="https://api.iconify.design/lucide/lightbulb.svg?color=%23eab308" width="22" height="22" alt=""> Learnings

| Challenge | What I learned | What I would change |
|---|---|---|
| The first map version animated every dot in JavaScript | Canvas plus CSS is the difference between a smooth page and a hot laptop | Design the cheap path first |
| Hub labels collided in Europe | Dense geographic clusters need collision handling, not more zoom | Decide a label priority order from the data |
| Server and client rendered different clock text | Anything based on `Date.now()` must render after mount | Keep time-dependent UI in one small client component |
| The phone layout had no room for the map | Replacing it with 6 top-country cards in a balanced 2×3 grid was better than shrinking it | Design the small screen version at the same time as the big one |

<a id="deployment"></a>

## <img src="https://api.iconify.design/lucide/cloud-upload.svg?color=%233b82f6" width="22" height="22" alt=""> Deployment

Deploy to Vercel with no environment variables:

```bash
pnpm build
```

The repository is connected to Vercel, so every push to `main` deploys. Then check:

1. [ ] The dashboard loads with the map and three feed columns
2. [ ] The job ticker has jobs or its retry message
3. [ ] `/robots.txt`, `/sitemap.xml` and `/llms.txt` respond
4. [ ] An unknown URL shows the designed 404 page

<a id="limitations"></a>

## <img src="https://api.iconify.design/lucide/triangle-alert.svg?color=%23f59e0b" width="22" height="22" alt=""> Limitations

1. The counters marked LIVE are animated from curated values, not measurements.
2. Country stats, salary medians, AI risk scores and niche indexes are a static dataset, not a live market source.
3. The unauthenticated GitHub API allows 60 requests per hour per IP, so the trending column can be empty.
4. The map tooltip is only available from the `sm` breakpoint up, smaller screens show country cards instead.
5. There are no automated tests yet.

<a id="contributing"></a>

## <img src="https://api.iconify.design/lucide/git-pull-request.svg?color=%2310b981" width="22" height="22" alt=""> Contributing

Make one focused change per pull request and run `pnpm lint`, `pnpm typecheck` and `pnpm build` first.

<a id="license"></a>

## <img src="https://api.iconify.design/lucide/scale.svg?color=%2322c55e" width="22" height="22" alt=""> License

Released under the MIT license. See [LICENSE](LICENSE).

<a id="community"></a>

## <img src="https://api.iconify.design/lucide/users.svg?color=%23ec4899" width="22" height="22" alt=""> Community

<a href="https://github.com/MuhammadTanveerAbbas/devpulse-map"><img src="https://api.iconify.design/lucide/star.svg?color=%23eab308" width="14" height="14" alt=""> Star the repo</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/devpulse-map/issues"><img src="https://api.iconify.design/lucide/message-circle.svg?color=%233b82f6" width="14" height="14" alt=""> Feature requests</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/devpulse-map/releases"><img src="https://api.iconify.design/lucide/rocket.svg?color=%23ef4444" width="14" height="14" alt=""> Releases</a> ·
<a href="https://muhammadtanveerabbas.vercel.app"><img src="https://api.iconify.design/lucide/globe.svg?color=%2310b981" width="14" height="14" alt=""> Website</a> ·
<a href="https://tanveer-resume.netlify.app"><img src="https://api.iconify.design/lucide/file-text.svg?color=%23f97316" width="14" height="14" alt=""> Resume</a> ·
<a href="https://github.com/MuhammadTanveerAbbas"><img src="https://api.iconify.design/simple-icons/github.svg?color=%23181717" width="14" height="14" alt=""> GitHub</a> ·
<a href="https://x.com/m_tanveerabbas"><img src="https://api.iconify.design/simple-icons/x.svg?color=%23000000" width="14" height="14" alt=""> X</a> ·
<a href="https://linkedin.com/in/muhammadtanveerabbas"><img src="https://api.iconify.design/simple-icons/linkedin.svg?color=%230A66C2" width="14" height="14" alt=""> LinkedIn</a>
