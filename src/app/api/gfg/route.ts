import { NextResponse } from 'next/server';
import { portfolioConfig } from '@/config/portfolio.config';

export const revalidate = 3600; // Cache for 1 hour

export async function GET() {
  const username = portfolioConfig.socials.gfgUsername;
  const fallback = portfolioConfig.codingStatsFallback.gfg;

  try {
    const res = await fetch(`https://geeks-for-geeks-api.vercel.app/${username}`, {
      headers: { 'User-Agent': 'Khushi-Portfolio-App' },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`GFG API returned ${res.status}`);
    }

    const data = await res.json();
    const info = data?.info ?? data;

    const problemsSolved =
      info?.totalProblemsSolved ??
      info?.problemsSolved ??
      fallback.problemsSolved;

    const codingScore =
      info?.codingScore ??
      info?.score ??
      fallback.score;

    const streak =
      info?.currentStreak ??
      info?.streak ??
      fallback.streak;

    return NextResponse.json({
      success: true,
      data: {
        problemsSolved: String(problemsSolved),
        score: String(codingScore),
        streak: String(streak),
      },
    });
  } catch (error) {
    console.warn('GFG API fetch error, serving fallback stats:', error);
    return NextResponse.json({
      success: true,
      fallback: true,
      data: fallback,
    });
  }
}
