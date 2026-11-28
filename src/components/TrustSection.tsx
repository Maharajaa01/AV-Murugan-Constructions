import {
  Armchair,
  Award,
  Building2,
  CalendarCheck,
  Layers,
  ReceiptIndianRupee,
} from 'lucide-react';
import { TRUST_PILLARS } from '../data/siteData';

function TrustIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'building':
      return <Building2 className="w-6 h-6" />;
    case 'armchair':
      return <Armchair className="w-6 h-6" />;
    case 'receipt':
      return <ReceiptIndianRupee className="w-6 h-6" />;
    case 'layers':
      return <Layers className="w-6 h-6" />;
    case 'calendar':
      return <CalendarCheck className="w-6 h-6" />;
    default:
      return <Award className="w-6 h-6" />;
  }
}

export function TrustSection() {
  return (
    <section className="py-24 bg-[#17171B] text-inverse-on-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.22em] text-primary-fixed uppercase">
            Competitive Distinction
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mt-2">
            Why Clients Trust AV Murugan
          </h2>
          <p className="text-base sm:text-lg text-inverse-on-surface/75 mt-4 leading-relaxed">
            Six foundational standards that protect your investment, eliminate surprise costs, and
            ensure generational build longevity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="p-8 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 transition-colors duration-200"
            >
              <div className="w-12 h-12 rounded bg-primary-container/20 flex items-center justify-center text-primary-fixed mb-6">
                <TrustIcon icon={pillar.icon} />
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-white font-semibold mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-inverse-on-surface/75 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
