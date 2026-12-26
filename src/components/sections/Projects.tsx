'use client';

import React from 'react';
import { portfolioConfig } from '@/config/portfolio.config';
import SectionHeading from '../common/SectionHeading';
import Badge from '../common/Badge';
import { FiArrowUpRight, FiExternalLink, FiGithub } from 'react-icons/fi';

export default function Projects() {
  const featuredProjects = portfolioConfig.projects.filter((project) => project.featured);

  return (
    <section id="projects" className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading 
          title="Featured Work" 
          subtitle="Two core projects built with a focus on security, architecture, and real-world workflows." 
        />

        <div className="grid grid-cols-1 gap-8">
          {featuredProjects.map((project, idx) => (
            <div 
              key={project.id}
              className="bento-card group overflow-hidden flex flex-col animate-fadeIn"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start gap-4 mb-3">
                  <div>
                    <h3 className="text-xl md:text-2xl font-medium text-black dark:text-white">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="text-sm text-light-muted dark:text-dark-muted mt-1">
                        {project.subtitle}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-3 shrink-0">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-light-muted dark:text-dark-muted hover:text-black dark:hover:text-white transition-colors"
                        aria-label="GitHub Repository"
                      >
                        <FiGithub className="w-5 h-5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-light-muted dark:text-dark-muted hover:text-black dark:hover:text-white transition-colors"
                        aria-label="Live Project"
                      >
                        <FiExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-light-muted dark:text-dark-muted text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {project.why && (
                  <div className="mb-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-black dark:text-white mb-1.5">
                      Why This Project
                    </h4>
                    <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed">
                      {project.why}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                  {project.features && project.features.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-black dark:text-white mb-2">
                        Key Features
                      </h4>
                      <ul className="space-y-1.5 text-sm text-light-muted dark:text-dark-muted leading-relaxed list-disc list-inside">
                        {project.features.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.security && project.security.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-black dark:text-white mb-2">
                        Security & Architecture
                      </h4>
                      <ul className="space-y-1.5 text-sm text-light-muted dark:text-dark-muted leading-relaxed list-disc list-inside">
                        {project.security.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-light-border/40 dark:border-dark-border/40">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="outline">{tech}</Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <a
            href={`${portfolioConfig.socials.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-light-muted dark:text-dark-muted hover:text-black dark:hover:text-white transition-colors"
          >
            <span>View more projects on GitHub</span>
            <FiArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
