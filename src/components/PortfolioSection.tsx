import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface PortfolioSectionProps {
  onInspectProject: (project: PortfolioProject) => void;
}

const FILTER_TABS: { id: PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'residential', label: 'Residential' },
  { id: 'villas', label: 'Villas' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'interior', label: 'Interiors' },
];

export function PortfolioSection({ onInspectProject }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio-showcase" className="py-24 lg:py-32 bg-surface text-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase block">
              Curated Portfolio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-on-surface tracking-tight leading-tight mt-1">
              Our Work Speaks for Itself.
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant mt-3 max-w-xl leading-relaxed">
              Every structure represents our commitment to quality, craftsmanship, and client
              satisfaction. Select any project to inspect specifications.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-1.5 p-1 bg-surface-container rounded-lg self-start md:self-auto overflow-x-auto max-w-full border border-outline-variant/40"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2.5 min-h-10 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'bg-surface text-on-surface shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => onInspectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspectProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View architectural dossier for ${project.title}`}
              className="group flex flex-col bg-surface-container border border-outline-variant/40 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="relative h-72 overflow-hidden bg-surface-container-highest">
                <ArchitecturalImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackLabel={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  {/* Clean Unboxed Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-primary tabular-nums mb-1.5">
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.areaSqFt}</span>
                    <span aria-hidden="true">·</span>
                    <span>Completed {project.completedYear}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-on-surface mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-on-surface-variant leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-outline-variant/35 flex items-center justify-between">
                  <span className="text-xs font-medium text-on-surface-variant">
                    Location: {project.location}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-primary group-hover:translate-x-1 transition-transform">
                    <span>Inspect Specs</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-on-surface-variant italic max-w-3xl mx-auto">
            *Note: Images displayed in this showcase reflect architectural references and portfolio
            demonstration archetypes. Real-time site walkthroughs and physical build inspections can
            be scheduled upon enquiry.
          </p>
        </div>
      </div>
    </section>
  );
}
