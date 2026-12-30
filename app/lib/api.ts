// app/lib/api.ts

const REMOTIVE_URL = 'https://remotive.com/api/remote-jobs?category=software-dev&limit=20';
const HN_TOP_URL   = 'https://hacker-news.firebaseio.com/v0/topstories.json';
const DEVTO_URL    = 'https://dev.to/api/articles?tag=javascript&per_page=7&top=1';

export interface TickerJob {
  url: string;
  title: string;
  company_name: string;
  salary?: string;
  category?: { name: string };
  job_type?: string;
  candidate_required_location?: string;
}

function getGitHubTrendingUrl(): string {
  const d = new Date(Date.now() - 90 * 86400000);
  const dateStr = d.toISOString().split('T')[0];
  const q = encodeURIComponent(`stars:>1000 created:>${dateStr}`);
  return `https://api.github.com/search/repositories?q=${q}&sort=stars&order=desc&per_page=7`;
}

async function safeFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText} for ${url}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchRemotiveJobs(): Promise<TickerJob[]> {
  try {
    // Called from the client ticker, so no Next.js cache options here.
    const data = await safeFetch<{ jobs?: TickerJob[] }>(REMOTIVE_URL);
    return data.jobs?.slice(0, 20) ?? [];
  } catch (e) {
    console.error('[DevPulse] fetchRemotiveJobs failed:', e);
    return [];
  }
}

interface SampleJob {
  title: string;
  organization: string;
  url: string;
  locations: { label: string }[];
  salary?: { currency: string; period: string; min: number | null; max: number | null } | null;
}

function sampleSalary(pay: SampleJob['salary']): string | undefined {
  if (pay?.currency !== 'USD') return;
  const unit = pay.period === 'YEAR' ? 'yr' : pay.period === 'WEEK' ? 'wk' : undefined;
  if (!unit) return;
  const { min, max } = pay;
  const usd = (n: number) => '$' + n.toLocaleString('en-US');
  if (min && min > 0 && max && max > min) return `${usd(min)}–${usd(max)}/${unit}`;
  if (min && min > 0 && min === max) return `${usd(min)}/${unit}`;
  if (min && min > 0 && !max) return `From ${usd(min)}/${unit}`;
  if (max && max > 0 && !min) return `Up to ${usd(max)}/${unit}`;
}

async function fetchEngineeringSample(): Promise<TickerJob[]> {
  const { jobs } = await safeFetch<{ jobs: SampleJob[] }>(
    'https://api.thejobsapi.com/v1/demo/jobs?title=engineer&limit=20',
    { credentials: 'omit', signal: AbortSignal.timeout(5000) },
  );
  return jobs
    .filter(job => job.url?.startsWith('https://') && job.title && job.organization)
    .map(job => ({
      url: job.url,
      title: job.title,
      company_name: job.organization,
      category: { name: 'US sample' },
      candidate_required_location: job.locations.map(place => place.label).join(' · '),
      salary: sampleSalary(job.salary),
    }));
}

export async function fetchTickerJobs(): Promise<TickerJob[]> {
  if (process.env.NEXT_PUBLIC_US_JOB_SAMPLE !== 'true') return fetchRemotiveJobs();

  const [remote, sample] = await Promise.all([
    fetchRemotiveJobs(),
    fetchEngineeringSample().catch(() => []),
  ]);
  const jobs = new Map(remote.map(job => [job.url, job]));
  for (const job of sample) {
    if (!jobs.has(job.url)) jobs.set(job.url, job);
  }
  return [...jobs.values()];
}

export async function fetchHNTopStories() {
  try {
    const ids = await safeFetch<number[]>(HN_TOP_URL, { next: { revalidate: 120 } });
    const top7 = ids.slice(0, 7);
    const results = await Promise.allSettled(
      top7.map(id =>
        safeFetch<Record<string, unknown>>(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
      )
    );
    return results
      .filter((r): r is PromiseFulfilledResult<Record<string, unknown>> => r.status === 'fulfilled')
      .map(r => r.value)
      .filter(s => s && s.title);
  } catch (e) {
    console.error('[DevPulse] fetchHNTopStories failed:', e);
    return [];
  }
}

export async function fetchGithubTrending() {
  try {
    const data = await safeFetch<{ items?: unknown[] }>(getGitHubTrendingUrl(), { next: { revalidate: 600 } });
    return data.items ?? [];
  } catch (e) {
    console.error('[DevPulse] fetchGithubTrending failed:', e);
    return [];
  }
}

export async function fetchDevToArticles() {
  try {
    return await safeFetch<unknown[]>(DEVTO_URL, { next: { revalidate: 300 } });
  } catch (e) {
    console.error('[DevPulse] fetchDevToArticles failed:', e);
    return [];
  }
}
