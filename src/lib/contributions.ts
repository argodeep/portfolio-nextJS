import snapshot from "./contributions-snapshot.json";

/**
 * GitHub contribution calendar, read at build time from the public profile pages.
 * Only daily counts are used: no repository names, commit messages or account names reach the page.
 * If GitHub can't be reached (or changes its markup), the committed snapshot is used instead.
 */
const PERSONAL_ACCOUNT = "argodeep";
// The work account is private: its name is never committed. Set GITHUB_WORK_ACCOUNT in .env (local)
// or in the host's environment variables to keep that calendar fresh; otherwise the snapshot is used.
const WORK_ACCOUNT: string | undefined = import.meta.env.GITHUB_WORK_ACCOUNT ?? process.env.GITHUB_WORK_ACCOUNT;

export type Day = { date: string; count: number };

async function fetchAccount(user: string): Promise<Day[]> {
  const res = await fetch(`https://github.com/users/${user}/contributions`, {
    headers: { "X-Requested-With": "XMLHttpRequest" },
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
  return days;
}

export type Contributions = { personal: Day[]; work: Day[] };

export async function getContributions(): Promise<Contributions & { workIsLive: boolean }> {
  const saved = snapshot as Contributions;
  const byDate = (a: Day, b: Day) => a.date.localeCompare(b.date);
  let workIsLive = false;
  const load = async (user: string | undefined, fallback: Day[]) => {
    if (!user) return fallback;
    try {
      const days = (await fetchAccount(user)).sort(byDate);
      if (user === WORK_ACCOUNT) workIsLive = true;
      return days;
    } catch {
      return fallback;
    }
  };
  const [personal, work] = await Promise.all([
    load(PERSONAL_ACCOUNT, saved.personal),
    load(WORK_ACCOUNT, saved.work),
  ]);
  return { personal, work, workIsLive };
}
