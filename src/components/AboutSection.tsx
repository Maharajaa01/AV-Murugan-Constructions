import {
  CheckCircle2,
  Clock,
  Eye,
  Hammer,
  Handshake,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import { CORE_PILLARS, LEADERS } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

function PillarIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'shield':
      return <ShieldCheck className="w-7 h-7 text-primary mb-4" />;
    case 'eye':
      return <Eye className="w-7 h-7 text-primary mb-4" />;
    case 'heart':
      return <HeartHandshake className="w-7 h-7 text-primary mb-4" />;
    case 'clock':
      return <Clock className="w-7 h-7 text-primary mb-4" />;
    case 'hammer':
      return <Hammer className="w-7 h-7 text-primary mb-4" />;
    default:
      return <Handshake className="w-7 h-7 text-primary mb-4" />;
  }
}

export function AboutSection() {
  return (
    <section id="about-heritage" className="py-24 lg:py-32 bg-surface text-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-5 flex flex-col">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-px bg-primary" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                About Our Legacy
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-on-surface tracking-tight leading-tight">
              Building Trust.{' '}
              <span className="italic font-normal text-secondary block">Creating Legacies.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end pt-1">
            <p className="text-lg sm:text-xl text-on-surface-variant font-light leading-relaxed mb-8">
              AV Murugan Constructions delivers end-to-end building engineering and bespoke property
              solutions across Tamil Nadu. Since 2019, our team has completed over 20 residential
              and commercial structures from the ground up, built upon an inherited foundation of
              more than 30 years in bespoke interior craftsmanship and structural detailing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="flex flex-col p-5 bg-surface-container-low border border-outline-variant/40 rounded-lg">
                <span className="font-display text-2xl font-bold text-on-surface tabular-nums">
                  25+
                </span>
                <span className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Built Landmark Assets
                </span>
              </div>
              <div className="flex flex-col p-5 bg-surface-container-low border border-outline-variant/40 rounded-lg">
                <span className="font-display text-2xl font-bold text-on-surface tabular-nums">
                  30+ Yrs
                </span>
                <span className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Joinery &amp; Interior Pedigree
                </span>
              </div>
              <div className="flex flex-col p-5 bg-surface-container-low border border-outline-variant/40 rounded-lg">
                <span className="font-display text-2xl font-bold text-on-surface tabular-nums">
                  100%
                </span>
                <span className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Regulatory Compliance
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Leadership Profiles */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-outline-variant/40">
            <div>
              <span className="text-xs font-semibold tracking-[0.18em] text-primary uppercase block">
                Executive Leadership
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-on-surface mt-1">
                Steering Vision With Structural Integrity
              </h3>
            </div>
            <div className="hidden sm:flex w-11 h-11 rounded-full bg-primary-container/15 items-center justify-center text-primary">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-10">
            {LEADERS.map((leader) => (
              <div
                key={leader.id}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-7 sm:p-8 bg-surface-container border border-outline-variant/40 rounded-xl shadow-sm"
              >
                {/* Large portrait shown at the photo's own proportions, so the full image is visible (no cropping). */}
                <div
                  className="w-56 sm:w-60 shrink-0 rounded-lg overflow-hidden bg-surface-container-highest border border-outline-variant/50 shadow-md"
                  style={{ aspectRatio: leader.imageAspect }}
                >
                  <ArchitecturalImage
                    src={leader.image}
                    alt={leader.imageAlt}
                    fallbackLabel={leader.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col text-center sm:text-left">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-1">
                    {leader.role}
                  </span>
                  <h4 className="font-display text-2xl text-on-surface font-semibold mb-2">
                    {leader.name}
                  </h4>
                  <p className="text-sm sm:text-[15px] text-on-surface-variant leading-relaxed">
                    {leader.bio}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2">
                    {leader.credentials.map((cred) => (
                      <span
                        key={cred}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>{cred}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values Grid */}
        <div>
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Guiding Philosophy
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-on-surface mt-2">
              Our Immutable Pillars of Practice
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-7 bg-surface-container-low hover:bg-surface-container border border-outline-variant/35 transition-colors duration-200 rounded-xl flex flex-col"
              >
                <PillarIcon icon={pillar.icon} />
                <h4 className="font-display text-xl font-semibold text-on-surface mb-2 tabular-nums">
                  {pillar.number}. {pillar.title}
                </h4>
                <p className="text-sm sm:text-[15px] text-on-surface-variant leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
