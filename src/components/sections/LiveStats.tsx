'use client';

import React, { useEffect, useState } from 'react';
import SectionHeading from '../common/SectionHeading';
import { FiGithub, FiActivity, FiTrendingUp, FiCode } from 'react-icons/fi';
import { SiGeeksforgeeks } from 'react-icons/si';
import { portfolioConfig } from '@/config/portfolio.config';

interface GithubStats {
  publicRepos: number;
  followers: number;
}

interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number;
}

interface GfgStats {
  problemsSolved: string;
  score: string;
  streak: string;
}

export default function LiveStats() {
  const [githubStats, setGithubStats] = useState<GithubStats | null>(null);
  const [leetcodeStats, setLeetcodeStats] = useState<LeetCodeStats | null>(null);
  const [gfgStats, setGfgStats] = useState<GfgStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [ghRes, lcRes, gfgRes] = await Promise.all([
          fetch('/api/github'),
          fetch('/api/leetcode'),
          fetch('/api/gfg'),
        ]);

        if (ghRes.ok) {
          const ghData = await ghRes.json();
          setGithubStats(ghData.data);
        }
        if (lcRes.ok) {
          const lcData = await lcRes.json();
          setLeetcodeStats(lcData.data);
        }
        if (gfgRes.ok) {
          const gfgData = await gfgRes.json();
          setGfgStats(gfgData.data);
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'GitHub Repositories',
      value: githubStats ? githubStats.publicRepos : portfolioConfig.codingStatsFallback.github.publicRepos,
      icon: FiGithub,
      href: portfolioConfig.socials.github,
    },
    {
      title: 'GFG Solved',
      value: gfgStats ? gfgStats.problemsSolved : portfolioConfig.codingStatsFallback.gfg.problemsSolved,
      icon: SiGeeksforgeeks,
      href: portfolioConfig.socials.gfg,
    },
    {
      title: 'LeetCode Solved',
      value: leetcodeStats ? leetcodeStats.totalSolved : portfolioConfig.codingStatsFallback.leetcode.totalSolved,
      icon: FiCode,
      href: portfolioConfig.socials.leetcode,
    },
    {
      title: 'GFG Coding Score',
      value: gfgStats ? gfgStats.score : portfolioConfig.codingStatsFallback.gfg.score,
      icon: FiTrendingUp,
      href: portfolioConfig.socials.gfg,
    }
  ];

  return (
    <section id="stats" className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Live Metrics" subtitle="Real-time data fetched from my profiles." />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {statCards.map((stat, idx) => (
            <a
              key={idx}
              href={stat.href}
              target="_blank"
              rel="noreferrer"
              className="bento-card p-6 flex flex-col justify-between h-32 hover:border-black/30 dark:hover:border-white/30 transition-colors"
            >
              <div className="flex justify-between items-start">
                <span className="text-xs text-light-muted dark:text-dark-muted font-medium uppercase tracking-wider">
                  {stat.title}
                </span>
                <stat.icon className="w-4 h-4 text-light-muted dark:text-dark-muted" />
              </div>
              <div className="text-3xl font-medium text-black dark:text-white">
                {loading ? <span className="animate-pulse">...</span> : stat.value}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
