import { NextResponse } from "next/server";

const GITHUB_USERNAME = "madhavan7393";

interface CalendarDay {
  date: string;
  contributionCount: number;
}

interface CalendarWeek {
  contributionDays: CalendarDay[];
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;

  try {
    if (token) {
      const query = `
        query($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                weeks {
                  contributionDays {
                    date
                    contributionCount
                  }
                }
              }
            }
          }
        }
      `;
      const res = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
        next: { revalidate: 3600 },
      });

      if (res.ok) {
        const json = await res.json();
        const weeks: CalendarWeek[] =
          json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? [];
        const days = weeks.flatMap((w) => w.contributionDays);
        if (days.length > 0) {
          return NextResponse.json({
            data: days.map((d) => d.contributionCount),
            endDate: days[days.length - 1].date,
          });
        }
      }
    }

    // Fallback: public contribution graph counts (no private activity exposed)
    const pubRes = await fetch(
      `https://github.com/users/${GITHUB_USERNAME}/contributions`,
      { next: { revalidate: 3600 } }
    );
    if (pubRes.ok) {
      const html = await pubRes.text();
      const matches = [...html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d+)"/g)];
      if (matches.length > 0) {
        const sorted = matches
          .map((m) => ({ date: m[1], level: Number(m[2]) }))
          .sort((a, b) => a.date.localeCompare(b.date));
        return NextResponse.json({
          data: sorted.map((d) => d.level),
          endDate: sorted[sorted.length - 1].date,
        });
      }
    }
  } catch {
    // Fall through to empty response so ActivityTerrain falls back cleanly
  }

  return NextResponse.json({ data: null, endDate: null });
}
