import type { APIRoute } from 'astro';
import { getServerEnv, jsonResponse } from '../../lib/env';

export const prerender = false;

interface NormalizedDay {
  date: string;
  count: number;
  level: number;
}

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchFromGitHubGraphql(): Promise<{ total: number; contributions: NormalizedDay[] } | null> {
  const token = getServerEnv('GITHUB_TOKEN');
  if (!token) return null;

  try {
    const query = `query {
      user(login: "MannuVilasara") {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }`;

    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'MannuVilasara-Portfolio',
      },
      body: JSON.stringify({ query }),
    });

    if (!res.ok) return null;
    const payload = (await res.json()) as {
      data?: {
        user?: {
          contributionsCollection?: {
            contributionCalendar?: {
              totalContributions: number;
              weeks: Array<{
                contributionDays: Array<{
                  date: string;
                  contributionCount: number;
                  contributionLevel: string;
                }>;
              }>;
            };
          };
        };
      };
    };

    const cal = payload?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal?.weeks?.length) return null;

    const contributions: NormalizedDay[] = [];
    for (const week of cal.weeks) {
      for (const day of week.contributionDays) {
        contributions.push({
          date: day.date,
          count: day.contributionCount,
          level: LEVEL_MAP[day.contributionLevel] ?? 0,
        });
      }
    }

    return { total: cal.totalContributions, contributions };
  } catch {
    return null;
  }
}

async function fetchFromJogruber(): Promise<{ total: number; contributions: NormalizedDay[] } | null> {
  try {
    // Endpoint used by react-github-calendar
    const res = await fetch('https://github-contributions-api.jogruber.de/v4/MannuVilasara?y=last', {
      cache: 'no-store',
      signal: AbortSignal.timeout(5500),
      headers: {
        'User-Agent': 'MannuVilasara-Portfolio',
        Accept: 'application/json',
      },
    });
    if (!res.ok) return null;

    const data = (await res.json()) as {
      total?: { lastYear?: number };
      contributions?: Array<{ date: string; count: number; level: number }>;
    };
    if (!data?.contributions?.length) return null;

    const total =
      typeof data.total?.lastYear === 'number'
        ? data.total.lastYear
        : data.contributions.reduce((acc, c) => acc + (Number(c.count) || 0), 0);

    return {
      total,
      contributions: data.contributions.map((c) => ({
        date: c.date,
        count: Number(c.count) || 0,
        level: Math.max(0, Math.min(4, Number(c.level) || 0)),
      })),
    };
  } catch {
    return null;
  }
}

export const GET: APIRoute = async () => {
  const fromGraphql = await fetchFromGitHubGraphql();
  if (fromGraphql) {
    return jsonResponse(fromGraphql, 200, 300);
  }

  const fromPublic = await fetchFromJogruber();
  if (fromPublic) {
    return jsonResponse(fromPublic, 200, 300);
  }

  return jsonResponse({ error: 'Failed to fetch GitHub contributions' }, 502);
};
