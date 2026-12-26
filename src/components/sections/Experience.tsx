'use client';

import React from 'react';
import SectionHeading from '../common/SectionHeading';
import { portfolioConfig } from '@/config/portfolio.config';
import { ExperienceItem } from '@/types/portfolio';

interface ExperienceProps {
  section?: 'Experience' | 'Education';
}

function ExperienceEntry({ item }: { item: ExperienceItem }) {
  return (
    <div className="border-b border-light-border/50 dark:border-dark-border/50 pb-8 last:border-0">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
        <div>
          <h3 className="text-xl font-bold text-black dark:text-white">
            {item.organization}
          </h3>
          <p className="text-base font-medium text-light-muted dark:text-dark-muted mt-1">
            {item.role}
          </p>
        </div>

        <div className="text-sm text-light-muted dark:text-dark-muted md:text-right whitespace-nowrap mt-1 md:mt-0">
          <div>{item.period}</div>
          {item.location && (
            <div className="text-xs opacity-80 mt-0.5">{item.location}</div>
          )}
        </div>
      </div>

      {item.description.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm text-light-muted dark:text-dark-muted leading-relaxed list-disc list-inside">
          {item.description.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      )}

      {item.technologies && item.technologies.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border/30 dark:border-dark-border/30 text-black dark:text-white"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Experience({ section = 'Experience' }: ExperienceProps) {
  const items = portfolioConfig.experiences.filter(
    (item) => item.type === section
  );

  if (items.length === 0) return null;

  const isExperience = section === 'Experience';

  return (
    <section
      id={isExperience ? 'experience' : 'education'}
      className={isExperience ? 'pt-12 pb-20 md:pt-[60px] md:pb-24 px-6' : 'py-24 md:py-32 px-6'}
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading title={section} />

        <div className="space-y-8">
          {items.map((item) => (
            <ExperienceEntry key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
