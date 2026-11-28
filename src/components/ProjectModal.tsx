import { useEffect } from 'react';
import { Check, MapPin, Ruler, ShieldCheck, X } from 'lucide-react';
import type { PortfolioProject } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestSimilar: (project: PortfolioProject) => void;
}

export function ProjectModal({ project, onClose, onRequestSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-surface text-on-surface rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/40 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#17171B]/85 text-white hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-64 sm:h-80 shrink-0 bg-surface-container-highest">
          <ArchitecturalImage
            src={project.image}
            alt={project.imageAlt}
            fallbackLabel={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17171B]/80 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-6 right-16 text-white">
            <div className="text-xs font-medium text-primary-fixed uppercase tracking-wider tabular-nums mb-1">
              {project.categoryLabel} · {project.areaSqFt} · Completed {project.completedYear}
            </div>
            <h3 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-semibold">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <p className="text-base text-on-surface-variant leading-relaxed">{project.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-outline-variant/40">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-on-surface-variant block">Location</span>
                <span className="text-sm font-semibold text-on-surface">{project.location}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Ruler className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-on-surface-variant block">Execution Timeline</span>
                <span className="text-sm font-semibold text-on-surface tabular-nums">
                  {project.duration}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-on-surface-variant block">Structural System</span>
                <span className="text-sm font-semibold text-on-surface">
                  {project.structuralSystem}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
              Key Engineering &amp; Craft Highlights
            </h4>
            <ul className="space-y-2.5">
              {project.specifications.map((spec) => (
                <li key={spec} className="flex items-start gap-2.5 text-sm text-on-surface">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded border border-outline-variant text-sm font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="px-6 py-2.5 rounded bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Request Similar Build Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
