import Image from "next/image";
import { devCountryActivity, devHubMarkers } from "../data/dev-data";

const countryCount = Object.keys(devCountryActivity).length;
const hubCount = devHubMarkers.length;

export default function SiteFooter() {
  return (
    <>
      <div className="footer-gradient mx-3 sm:mx-6 md:mx-8" />
      <footer className="footer-section border-t border-[var(--border-color)] bg-[rgba(8,8,14,0.98)]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10">
          {/* Main footer content */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10">
            {/* Brand column */}
            <div className="col-span-2 md:col-span-1 space-y-3">
              <div className="flex items-center gap-2">
                <Image src="/logo.svg" alt="DevPulse logo" width={16} height={16} />
                <span className="text-xs font-bold tracking-widest uppercase text-[var(--ds-gray-1000)]">
                  DevPulse
                </span>
                <span className="inline-flex items-center gap-1 text-[9px] font-medium tracking-wider uppercase text-[var(--accent-primary)] border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 px-1.5 py-0.5 rounded-full">
                  <span className="w-1 h-1 rounded-full bg-[var(--accent-primary)]" />
                  LIVE
                </span>
              </div>
              <p className="text-[11px] text-[var(--ds-gray-500)] leading-relaxed max-w-[260px]">
                Real-time developer ecosystem intelligence across {countryCount} countries and {hubCount} global hubs.
              </p>
            </div>

            {/* Data sources */}
            <div className="space-y-3">
              <div className="text-[10px] font-semibold tracking-widest uppercase text-[var(--ds-gray-400)]">
                Data Sources
              </div>
              <ul className="space-y-2">
                {['GitHub', 'Remotive', 'HackerNews', 'Dev.to', 'Stack Overflow'].map((source) => (
                  <li key={source} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[var(--accent-primary)]/50" />
                    <span className="text-[11px] text-[var(--ds-gray-500)]">{source}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Regions tracked */}
            <div className="space-y-3">
              <div className="text-[10px] font-semibold tracking-widest uppercase text-[var(--ds-gray-400)]">
                Regions
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Americas', 'Europe', 'Asia Pacific', 'Middle East', 'Africa'].map((region) => (
                  <span
                    key={region}
                    className="text-[10px] text-[var(--ds-gray-500)] border border-[var(--border-color)] bg-white/[0.02] px-2 py-0.5 rounded-md"
                  >
                    {region}
                  </span>
                ))}
              </div>
            </div>

            {/* Connect */}
            <div className="col-span-2 md:col-span-1 space-y-3">
              <div className="text-[10px] font-semibold tracking-widest uppercase text-[var(--ds-gray-400)]">
                Connect
              </div>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://x.com/m_tanveerabbas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[11px] text-[var(--ds-gray-500)] hover:text-[var(--accent-primary)] transition-colors group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[var(--ds-gray-400)] group-hover:bg-[var(--accent-primary)] transition-colors" />
                    X: @m_tanveerabbas
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/MuhammadTanveerAbbas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[11px] text-[var(--ds-gray-500)] hover:text-[var(--accent-primary)] transition-colors group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[var(--ds-gray-400)] group-hover:bg-[var(--accent-primary)] transition-colors" />
                    GitHub: MuhammadTanveerAbbas
                  </a>
                </li>
                <li>
                  <a
                    href="https://muhammadtanveerabbas.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[11px] text-[var(--ds-gray-500)] hover:text-[var(--accent-primary)] transition-colors group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[var(--ds-gray-400)] group-hover:bg-[var(--accent-primary)] transition-colors" />
                    Website
                  </a>
                </li>
              </ul>
              <div className="pt-2 border-t border-[var(--border-color)]/60">
                <a
                  href="https://muhammadtanveerabbas.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--ds-gray-300)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <span>Built by Tanveer</span>
                  <span aria-hidden="true" className="text-[10px] opacity-70">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
