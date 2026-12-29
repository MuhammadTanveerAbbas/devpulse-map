import MapContainer from "./components/MapContainer";
import JobTicker from "./components/JobTicker";
import LiveClock from "./components/LiveClock";
import ConnectivityIndicator from "./components/ConnectivityIndicator";
import Image from "next/image";
import {
  TotalRequests,
  TopCountries,
  RegionCount,
  StatsGrid,
} from "./components/StatsDisplay";
import LiveFeed from "./components/LiveFeed";
import SiteFooter from "./components/SiteFooter";
import { devCountryActivity, devHubMarkers } from "./data/dev-data";
import { structuredDataGraph, webApplicationNode } from "./lib/site";

export const revalidate = 120;

const appGraph = JSON.stringify(structuredDataGraph([webApplicationNode()])).replace(/</g, "\\u003c");

const topCountriesForMobile = Object.entries(devCountryActivity)
  .sort((a, b) => b[1].intensity - a[1].intensity)
  .slice(0, 6);

export default function Home() {
  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: appGraph }} />
      <ConnectivityIndicator />

      {/* ── Top nav ── */}
      <header className="sticky top-0 z-50 border-b border-[var(--border-color)] bg-black/95">
        {/* Main nav row */}
        <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 h-11 sm:h-12 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Image src="/logo.svg" alt="DevPulse" width={16} height={16} className="shrink-0" />
            <h1 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[var(--ds-gray-1000)] truncate m-0">DevPulse</h1>
            <span className="hidden sm:block text-[9px] tracking-widest uppercase text-[var(--ds-gray-500)] border border-[var(--border-color)] px-2 py-0.5 rounded-full shrink-0">
              Global Dev Intelligence
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] pulse-dot" />
              <span className="text-[10px] uppercase tracking-widest text-[var(--accent-primary)] font-semibold">Live</span>
            </div>
            <span className="hidden lg:block text-[10px] text-[var(--ds-gray-500)] tabular-nums">
              <LiveClock />
            </span>
          </div>
        </div>
        {/* Job ticker row */}
        <JobTicker />
      </header>

      <main className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 space-y-3 sm:space-y-4 md:space-y-5">

        {/* ── Map section ── */}
        <section className="map-section relative rounded-xl sm:rounded-2xl overflow-hidden"
          style={{ border: '1px solid var(--border-color)', background: 'var(--ds-background-200)' }}>

          {/* Map: hidden on mobile, shown sm+ */}
          <div className="hidden sm:block w-full">
            <MapContainer />
          </div>

          {/* Mobile: top 6 country cards instead of blank map */}
          <div className="sm:hidden p-4 space-y-3.5">
            <div className="flex items-center gap-2 pb-2.5 border-b border-[var(--border-color)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] pulse-dot" />
              <h2 className="text-[11px] font-semibold tracking-wider uppercase text-white m-0">Developer Activity</h2>
              <span className="ml-auto text-[10px] text-[var(--ds-gray-500)] tabular-nums">
                {Object.keys(devCountryActivity).length} countries
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {topCountriesForMobile.map(([code, data]) => (
                <div
                  key={code}
                  className="rounded-lg p-3 border border-[var(--border-color)] bg-black/60 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-base leading-none shrink-0">{data.flag}</span>
                      <span className="text-xs font-semibold text-white">{code}</span>
                    </div>
                    <span className="text-[11px] font-semibold tabular-nums text-[var(--accent-primary)]">
                      {Math.round(data.intensity * 100)}%
                    </span>
                  </div>
                  <div className="h-1 rounded-full overflow-hidden bg-white/10">
                    <div
                      className="h-full rounded-full bg-[var(--accent-primary)]"
                      style={{ width: `${data.intensity * 100}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[var(--ds-gray-500)] tabular-nums">
                    <span>{(data.devCount / 1_000_000).toFixed(1)}M devs</span>
                    <span className="truncate ml-1 text-[var(--ds-gray-400)]">{data.topLanguage}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-1 text-center">
              <span className="text-[10px] text-[var(--ds-gray-500)] tabular-nums">
                {devHubMarkers.length} dev hubs worldwide
              </span>
            </div>
          </div>

          {/* Desktop overlays: only on sm+ */}
          {/* Top-left: devs online */}
          <div className="hidden sm:block absolute top-3 left-3 md:top-5 md:left-5 z-10">
            <TotalRequests />
          </div>

          {/* Bottom-left: salary + countries (hidden on tablet to prevent overlap) */}
          <div className="hidden lg:block absolute bottom-3 left-3 md:bottom-5 md:left-5 z-10 space-y-2">
            <TopCountries />
            <RegionCount />
          </div>

          {/* Top-right: label */}
          <div className="hidden sm:block absolute top-3 right-3 md:top-5 md:right-5 z-10 text-right">
            <h2 className="text-[9px] tracking-widest uppercase text-[var(--ds-gray-500)] m-0 font-normal">Developer Activity Map</h2>
            <div className="text-[9px] text-[var(--ds-gray-500)] mt-0.5">Hover cities for details</div>
          </div>

          {/* Bottom-right: data sources */}
          <div className="hidden md:block absolute bottom-3 right-3 md:bottom-5 md:right-5 z-10 text-right">
            <div className="text-[9px] text-[var(--ds-gray-500)]">
              {Object.keys(devCountryActivity).length} countries · {devHubMarkers.length} dev hubs
            </div>
          </div>
        </section>

        {/* ── Stats grid ── */}
        <StatsGrid />

        {/* ── Live feed ── */}
        <div className="livefeed-section">
          <LiveFeed />
        </div>

      </main>

      <SiteFooter />
    </div>
  );
}
