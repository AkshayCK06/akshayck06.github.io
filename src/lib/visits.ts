// Reads visit counts from GoatCounter's public counter (runs in the browser).
// Needs "Allow adding visitor counts on your website" switched on in GoatCounter's settings.
import { goatcounterCode } from '../data/site';

/** No account connected yet: `npm run dev` shows made-up numbers, always labelled "sample". Never in production. */
export const isSample = import.meta.env.DEV && !goatcounterCode;
export const visitsEnabled = Boolean(goatcounterCode) || isSample;

type Range = { start?: string; end?: string };

function sampleCount(key: string, range: Range): number {
  let h = 7;
  for (const c of key + (range.start ?? '')) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  if (key === 'TOTAL') {
    if (!range.start) return 1284;
    if (range.start === 'month') return 412;
    if (range.start === 'week') return 126;
    return 6 + (h % 28);
  }
  return 20 + (h % 300);
}

/** Visits for a path ('/blog/my-post') or the whole site ('TOTAL'). Null means the count could not be read. */
export async function getVisits(path: string, range: Range = {}): Promise<number | null> {
  if (isSample) return sampleCount(path, range);
  if (!goatcounterCode) return null;
  const query = new URLSearchParams(range as Record<string, string>).toString();
  try {
    const res = await fetch(
      `https://${goatcounterCode}.goatcounter.com/counter/${encodeURIComponent(path)}.json${query ? `?${query}` : ''}`,
    );
    // A page nobody has visited yet answers 404, with a normal body and a count of 0.
    if (!res.ok && res.status !== 404) return null;
    const { count } = await res.json();
    const digits = String(count).replace(/\D/g, ''); // "1 234" -> 1234
    return digits ? Number(digits) : null;
  } catch {
    return null; // offline, blocked by an ad blocker, or the setting is off
  }
}

export const formatCount = (n: number) => n.toLocaleString('en-GB');
