import { Camera, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_ADDRESS_LINES, BUSINESS_PHONE_DISPLAY } from '../data/siteData';
import { BrandEmblem } from './BrandEmblem';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#17171B] text-inverse-on-surface border-t border-primary-container/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-16 pb-28 md:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex items-center gap-3 mb-5">
              <BrandEmblem className="w-12 h-12 shrink-0" />
              <div className="flex flex-col">
                <span className="font-display text-lg font-semibold tracking-wide text-white uppercase">
                  AV Murugan
                </span>
                <span className="text-[11px] tracking-[0.18em] text-primary-fixed-dim uppercase">
                  Constructions · Building Trust
                </span>
              </div>
            </div>
            <p className="text-sm text-inverse-on-surface/70 leading-relaxed mb-6 max-w-sm">
              Pioneering precision civil engineering, luxury residential sanctuaries, and visionary
              commercial landmarks rooted in generational integrity.
            </p>
            <a
              href="https://www.instagram.com/av.murugan_constructions/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary-fixed hover:text-secondary-fixed transition-colors text-xs font-medium uppercase tracking-wider self-start"
            >
              <Camera className="w-4 h-4" />
              <span>@av.murugan_constructions</span>
            </a>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-xs font-semibold tracking-widest text-primary-fixed uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', target: 'hero' },
                { label: 'About Us', target: 'about-heritage' },
                { label: 'Featured Projects', target: 'portfolio-showcase' },
                { label: 'Our Methodology', target: 'process-timeline' },
                { label: 'Transparent Pricing', target: 'pricing-estimator' },
                { label: 'Client Enquiries', target: 'enquiry-form' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.target);
                    }}
                    className="text-inverse-on-surface/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Directory */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="text-xs font-semibold tracking-widest text-primary-fixed uppercase mb-4">
              Services Directory
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ['Custom Luxury Villas', 'building-construction'],
                ['Structural & Civil Engineering', 'building-construction'],
                ['Architectural Turnkey Execution', 'building-construction'],
                ['Interior Monolith Craftsmanship', 'interior-decoration'],
                ['Teakwood Joinery & False Ceilings', 'wood-works'],
              ].map(([serviceLabel, slug]) => (
                <li key={serviceLabel}>
                  <Link
                    to={`/services/${slug}`}
                    className="text-inverse-on-surface/75 hover:text-white transition-colors"
                  >
                    {serviceLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Head Office */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="text-xs font-semibold tracking-widest text-primary-fixed uppercase mb-4">
              Studio Head Office
            </h4>
            <address className="not-italic text-sm text-inverse-on-surface/75 leading-relaxed space-y-2">
              <div>Civil Engineering &amp; Design Studio</div>
              {BUSINESS_ADDRESS_LINES.map((line) => (
                <div key={line}>{line}</div>
              ))}
              <div className="pt-2 flex items-center gap-2 text-inverse-on-surface/90 font-medium tabular-nums">
                <Phone className="w-3.5 h-3.5 text-primary-fixed shrink-0" />
                <span>{BUSINESS_PHONE_DISPLAY}</span>
              </div>
              <div className="flex items-center gap-2 text-inverse-on-surface/90 font-medium">
                <Mail className="w-3.5 h-3.5 text-primary-fixed shrink-0" />
                <span>contact@avmurugan.com</span>
              </div>
            </address>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-inverse-on-surface/60">
          <p>© {currentYear} AV Murugan Constructions. All Rights Reserved. Built on Trust.</p>
          <div className="flex items-center gap-6">
            <a
              href="#about-heritage"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about-heritage');
              }}
              className="hover:text-primary-fixed transition-colors"
            >
              Quality Charter
            </a>
            <a
              href="#pricing-estimator"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('pricing-estimator');
              }}
              className="hover:text-primary-fixed transition-colors"
            >
              Pricing Terms
            </a>
            <a
              href="#enquiry-form"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('enquiry-form');
              }}
              className="hover:text-primary-fixed transition-colors"
            >
              Site Assessment
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
