import { getSecret } from "astro:env/server";
import snapshot from "./contributions-snapshot.json";

/**
 * GitHub contribution calendar, fetched on the server from the public profile pages.
 * Only daily counts are used: no repository names, commit messages or account names reach the page.
 * If GitHub can't be reached (or changes its markup), the committed snapshot is used instead.
 */
const PERSONAL_ACCOUNT = "argodeep";
// The work account is private: its name is never committed or bundled. Set GITHUB_WORK_ACCOUNT in
// .env (local) or in the host's environment variables. `getSecret` reads it at runtime on the server
// (and from `.env` in `astro dev`) without Vite inlining it into build artifacts.
const getWorkAccount = (): string | undefined =>
  getSecret("GITHUB_WORK_ACCOUNT")?.trim() || process.env.GITHUB_WORK_ACCOUNT?.trim() || undefined;

const CACHE_TTL_MS = 60_000; // 1 minute in-memory cache on warm server instances

export type Day = { date: string; count: number };
export type Contributions = { personal: Day[]; work: Day[] };
export type ContributionsResult = Contributions & {
  personalIsLive: boolean;
  workIsLive: boolean;
  isLive: boolean;
};

const byDate = (a: Day, b: Day) => a.date.localeCompare(b.date);

/** Combine daily counts from both accounts into a single sorted calendar. */
export function mergeDays(personal: Day[], work: Day[]): Day[] {
  const byDay = new Map<string, number>();
  for (const { date, count } of [...work, ...personal]) {
    byDay.set(date, (byDay.get(date) ?? 0) + count);
  }
  return [...byDay].map(([date, count]) => ({ date, count })).sort(byDate);
}

/** Merged committed snapshot, used as the instant fallback before the server island hydrates. */
export function getSnapshotDays(): Day[] {
  const saved = snapshot as Contributions;
  return mergeDays(saved.personal, saved.work);
}

async function fetchAccount(user: string): Promise<Day[]> {
  const res = await fetch(`https://github.com/users/${encodeURIComponent(user)}/contributions`, {
    headers: {
      "X-Requested-With": "XMLHttpRequest",
      Accept: "text/html",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const html = await res.text();

  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="(contribution-day-component-[\d-]+)"[^>]*>([^<]*)</g)) {
    counts.set(id, Number(text.trim().match(/^[\d,]+/)?.[0].replace(/,/g, "") ?? 0));
  }

  const days: Day[] = [];
  for (const [cell] of html.matchAll(/<td[^>]*data-date="[^"]*"[^>]*>/g)) {
    const date = cell.match(/data-date="([^"]*)"/)?.[1];
    const id = cell.match(/\sid="([^"]*)"/)?.[1];
    if (date && id) days.push({ date, count: counts.get(id) ?? 0 });
  }
  if (days.length < 300) throw new Error("Unexpected GitHub markup");
  return days.sort(byDate);
}

let cached: { at: number; value: ContributionsResult } | null = null;
let inflight: Promise<ContributionsResult> | null = null;

async function fetchFreshContributions(): Promise<ContributionsResult> {
  const saved = snapshot as Contributions;
  const workAccount = getWorkAccount();

  const load = async (user: string | undefined, fallback: Day[]) => {
    if (!user) return { days: fallback, live: false };
    try {
      const days = await fetchAccount(user);
      return { days, live: true };
    } catch {
      return { days: fallback, live: false };
    }
  };

  const [personalResult, workResult] = await Promise.all([
    load(PERSONAL_ACCOUNT, saved.personal),
    load(workAccount, saved.work),
  ]);

  const result: ContributionsResult = {
    personal: personalResult.days,
    work: workResult.days,
    personalIsLive: personalResult.live,
    workIsLive: workResult.live,
    isLive: personalResult.live && workResult.live,
  };

  // Only cache when both accounts resolved live; partial/fallback results retry on the next request.
  if (result.isLive) {
    cached = { at: Date.now(), value: result };
  }
  return result;
}

export async function getContributions(): Promise<ContributionsResult> {
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
    return cached.value;
  }
  if (!inflight) {
    inflight = fetchFreshContributions().finally(() => {
      inflight = null;
    });
  }
  return inflight;
}
