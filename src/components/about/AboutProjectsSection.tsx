'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  ExternalLink,
  Code2,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { FounderProject } from '@/data/aboutData';

const FILTER_OPTIONS = ['All', 'Django', 'React', 'Flask'] as const;
type FilterOption = (typeof FILTER_OPTIONS)[number];

interface AboutProjectsSectionProps {
  projects: FounderProject[];
}

export default function AboutProjectsSection({ projects }: AboutProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.filterTags.includes(activeFilter));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
            <Code2 className="w-3.5 h-3.5" />
            Featured Projects
          </span>
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight"
          >
            Real Software Systems Built by the Founder
          </h2>
          <p className="text-text-muted text-sm sm:text-base leading-relaxed">
            From educational platforms to e-commerce, healthcare, and business operations—every curriculum at MSK Institute is grounded in real production engineering.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1.5 bg-surface p-1.5 rounded-2xl border border-border-subtle self-start md:self-auto"
          role="tablist"
          aria-label="Filter founder projects by technology"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-text-muted hover:text-primary hover:bg-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="bg-white rounded-3xl border border-border-subtle shadow-xs hover:shadow-md hover:border-primary/20 transition-all flex flex-col overflow-hidden group"
          >
            {/* Visual Thumbnail / Architecture Header */}
            <div className="relative h-48 bg-surface border-b border-border-subtle overflow-hidden">
              {project.imageUrl ? (
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt || project.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full bg-linear-to-br from-primary via-primary-light to-primary p-6 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-[11px] font-bold tracking-wide uppercase">
                      {project.category}
                    </span>
                    <Layers className="w-5 h-5 text-secondary-light opacity-80" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">
                      {project.role}
                    </p>
                    <h3 className="text-lg font-extrabold text-white leading-snug">
                      {project.name}
                    </h3>
                  </div>
                </div>
              )}

              {project.imageUrl && (
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-primary/90 backdrop-blur-xs text-white text-[11px] font-bold tracking-wide uppercase">
                  {project.category}
                </span>
              )}
            </div>

            {/* Card Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-extrabold text-primary">
                    {project.name}
                  </h3>
                  <p className="text-xs font-semibold text-secondary-dark mt-0.5">
                    {project.role}
                  </p>
                </div>

                <p className="text-sm text-text-muted leading-relaxed">
                  {project.shortDescription}
                </p>

                <div className="bg-surface rounded-2xl p-3.5 border border-border-subtle/80">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-primary mb-1">
                    Problem Solved
                  </p>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {project.problemSolved}
                  </p>
                </div>

                <ul className="space-y-1.5" aria-label={`Key features of ${project.name}`}>
                  {project.keyFeatures.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-text-main"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-2 border-t border-border-subtle/70">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-surface border border-border-subtle text-[11px] font-bold text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.liveDemoUrl || project.githubUrl) && (
                  <div className="flex items-center gap-3 pt-1">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary-dark hover:text-primary transition-colors"
                      >
                        <span>Visit Live Platform</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary-dark transition-colors"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Internal Link to Student Projects Showcase */}
      <div className="bg-surface rounded-2xl border border-border-subtle p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm sm:text-base font-extrabold text-primary">
            Want to see what our students build in class?
          </h3>
          <p className="text-xs sm:text-sm text-text-muted">
            Explore full-stack web apps, Python tools, and data dashboards built by MSK Institute trainees.
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-border-subtle hover:border-primary text-xs font-bold text-primary transition-colors shrink-0"
        >
          <span>View Student Projects</span>
          <ArrowUpRight className="w-4 h-4 text-secondary" />
        </Link>
      </div>
    </section>
  );
}
