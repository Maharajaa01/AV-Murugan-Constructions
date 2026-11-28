import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { ContactSection, type EnquiryPrefill } from '../components/ContactSection';
import { SERVICES } from '../data/siteData';
import { SERVICE_DETAILS, serviceSlug } from '../data/serviceDetails';
import { DEFAULT_KEYWORDS, SITE_NAME } from '../data/seo';
import { siteUrl, useSeo } from '../hooks/useSeo';

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const index = SERVICES.findIndex((s) => serviceSlug(s.id) === slug);
  const service = SERVICES[index];
  const detail = service ? SERVICE_DETAILS[service.id] : undefined;

  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);

  const prev = SERVICES[(index - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(index + 1) % SERVICES.length];
  const others = useMemo(() => SERVICES.filter((s) => s.id !== service?.id), [service?.id]);

  useEffect(() => {
    if (service) setPrefill({ serviceId: service.id });
  }, [service]);

  const pagePath = service ? `/services/${serviceSlug(service.id)}` : '/';
  const pageUrl = `${siteUrl}${pagePath}`;
  useSeo({
    title: detail?.seo.title ?? SITE_NAME,
    description: detail?.seo.description ?? '',
    keywords: [...(detail?.seo.keywords ?? []), ...DEFAULT_KEYWORDS.slice(0, 4)],
    path: pagePath,
    jsonLd:
      service && detail
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: service.title,
              description: detail.seo.description,
              url: pageUrl,
              serviceType: service.title,
              areaServed: [{ '@type': 'City', name: 'Chennai' }, { '@type': 'State', name: 'Tamil Nadu' }],
              provider: { '@type': 'GeneralContractor', '@id': `${siteUrl}/#business`, name: SITE_NAME },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/#services-grid` },
                { '@type': 'ListItem', position: 3, name: service.title, item: pageUrl },
              ],
            },
          ]
        : undefined,
  });

  if (!service || !detail) return <Navigate to="/" replace />;

  const toEnquiry = () =>
    document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <main className="flex-1 w-full">
      {/* ---------- header band ---------- */}
      <section className="bg-inverse-surface text-inverse-on-surface pt-28 md:pt-32 pb-14 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <nav aria-label="Breadcrumb" className="text-xs text-inverse-on-surface/65 mb-8 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-primary-fixed transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/" state={{ scrollTo: 'services-grid' }} className="hover:text-primary-fixed transition-colors">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary-fixed" aria-current="page">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-7 h-px bg-primary-container" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.2em] text-primary-fixed uppercase">
                  Service {service.number}
                </span>
              </div>
              <h1 className="font-display text-[clamp(2rem,4.4vw,3.6rem)] font-medium text-white tracking-tight leading-[1.08] mb-5 text-balance">
                {service.title}
              </h1>
              <p className="font-display italic text-lg sm:text-xl text-primary-fixed mb-5">{detail.tagline}</p>
              <p className="text-base text-inverse-on-surface/80 leading-relaxed mb-8 max-w-xl">{service.description}</p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={toEnquiry}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] rounded shadow-xl transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <Link
                  to="/"
                  state={{ scrollTo: 'portfolio-showcase' }}
                  className="inline-flex items-center justify-center px-7 py-4 rounded bg-white/10 hover:bg-white/20 border border-white/15 text-inverse-on-surface text-xs sm:text-sm font-medium uppercase tracking-[0.14em] transition-colors"
                >
                  See Our Projects
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-primary-container/25 shadow-2xl">
              <ArchitecturalImage
                src={service.image}
                alt={service.imageAlt}
                fallbackLabel={service.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- overview + specs ---------- */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-3">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-px bg-primary" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Overview</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-on-surface tracking-tight leading-tight mb-6">
              How we approach {service.title.split(' & ')[0].toLowerCase()}
            </h2>
            <div className="space-y-4 text-base text-on-surface-variant leading-relaxed">
              {detail.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            {service.highlights && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {service.highlights.map((h) => (
                  <li key={h} className="text-xs font-medium text-primary border border-primary/30 rounded px-3 py-1.5">
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <aside className="lg:col-span-2 bg-surface-container-low border border-outline-variant/40 rounded-xl p-6 md:p-8 h-fit">
            <h3 className="font-display text-xl font-semibold text-on-surface mb-5">Specifications</h3>
            <dl className="divide-y divide-outline-variant/40">
              {detail.specs.map((s) => (
                <div key={s.label} className="py-3 grid grid-cols-5 gap-3 text-sm">
                  <dt className="col-span-2 text-on-surface-variant">{s.label}</dt>
                  <dd className="col-span-3 text-on-surface font-medium">{s.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* ---------- what's included ---------- */}
      <section className="py-16 md:py-20 bg-surface-container-low border-t border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl text-on-surface tracking-tight mb-10">What’s included</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {detail.included.map((item) => (
              <li key={item} className="flex items-start gap-3 bg-surface rounded-lg border border-outline-variant/40 p-5">
                <span className="mt-0.5 w-6 h-6 rounded-full bg-primary-container/25 text-primary flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span className="text-sm sm:text-base text-on-surface leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- approach ---------- */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl text-on-surface tracking-tight mb-10">Our approach</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {detail.approach.map((step, i) => (
              <li key={step.title} className="relative border-t-2 border-primary-container pt-5">
                <span className="font-display text-3xl text-primary-container tabular-nums">0{i + 1}</span>
                <h3 className="font-display text-lg font-semibold text-on-surface mt-2 mb-2">{step.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- other services ---------- */}
      <section className="py-16 md:py-20 bg-surface-container-low border-t border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-end justify-between gap-6 mb-8">
            <h2 className="font-display text-3xl sm:text-4xl text-on-surface tracking-tight">Explore our other services</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {others.map((s) => (
              <Link
                key={s.id}
                to={`/services/${serviceSlug(s.id)}`}
                className="group block bg-surface rounded-lg border border-outline-variant/40 hover:border-primary-container hover:shadow-md transition p-5 focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="text-xs font-medium text-primary tabular-nums">Service {s.number}</span>
                <span className="block font-display text-base font-semibold text-on-surface mt-1 leading-snug">{s.title}</span>
                <span className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold uppercase tracking-wider text-primary">
                  View <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-outline-variant/40 flex items-center justify-between gap-4 text-sm">
            <Link to={`/services/${serviceSlug(prev.id)}`} className="inline-flex items-center gap-2 text-primary hover:text-secondary font-medium">
              <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">{prev.title}</span>
              <span className="sm:hidden">Previous</span>
            </Link>
            <Link to={`/services/${serviceSlug(next.id)}`} className="inline-flex items-center gap-2 text-primary hover:text-secondary font-medium text-right">
              <span className="hidden sm:inline">{next.title}</span>
              <span className="sm:hidden">Next</span> <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- enquiry (preselects this service) ---------- */}
      <ContactSection prefill={prefill} />
    </main>
  );
}
