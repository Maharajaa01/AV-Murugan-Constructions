import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services-grid"
      className="py-24 bg-surface-container-low text-on-surface border-t border-outline-variant/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-px bg-primary" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Master Capabilities
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-on-surface tracking-tight leading-tight">
              Nine Pillars of Craftsmanship
            </h2>
          </div>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
            A unified, single-point engineering partner. No disparate vendors, no split
            accountabilities—complete turnkey responsibility under one roof.
          </p>
        </div>

        {/* 9 Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service) => {
            if (service.featured) {
              return (
                <article
                  key={service.id}
                  className="flex flex-col bg-inverse-surface text-inverse-on-surface rounded-xl overflow-hidden shadow-xl lg:col-span-2 group border border-primary-container/25"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 h-full items-stretch">
                    <div className="relative h-72 lg:h-full overflow-hidden">
                      <ArchitecturalImage
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackLabel={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-8 lg:p-10 flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-semibold tracking-[0.18em] text-primary-fixed uppercase block mb-2">
                          {service.number}. {service.eyebrow}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl text-white font-medium mb-3">
                          {service.title}
                        </h3>
                        <p className="text-sm sm:text-base text-inverse-on-surface/80 leading-relaxed mb-6">
                          {service.description}
                        </p>
                        {service.highlights && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                            {service.highlights.map((item) => (
                              <div key={item} className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-primary-fixed shrink-0" />
                                <span className="text-xs sm:text-sm text-inverse-on-surface/90">
                                  {item}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className="inline-flex items-center justify-center px-6 py-3 bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary text-xs font-semibold uppercase tracking-wider rounded transition-colors self-start whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed"
                      >
                        {service.ctaLabel}
                      </button>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={service.id}
                className="flex flex-col bg-surface rounded-xl overflow-hidden border border-outline-variant/40 shadow-sm hover:shadow-md transition-shadow duration-200 group"
              >
                <div className="relative h-60 overflow-hidden bg-surface-container-highest">
                  <ArchitecturalImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackLabel={`${service.number}. ${service.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="text-xs font-medium text-primary mb-1.5 tabular-nums">
                      Service {service.number}
                      {service.tags && service.tags.length > 0 && (
                        <span className="text-on-surface-variant font-normal">
                          {' '}
                          · {service.tags.join(' · ')}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-on-surface mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-on-surface-variant leading-relaxed mb-5">
                      {service.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="inline-flex items-center gap-1.5 text-primary hover:text-secondary text-xs font-semibold uppercase tracking-wider self-start cursor-pointer group/btn focus-visible:outline-2 focus-visible:outline-primary rounded"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
