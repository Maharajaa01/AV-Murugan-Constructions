import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteData';

export function WhatsAppButton() {
  return (
    <div className="fixed bottom-5 right-5 z-40 group flex items-center">
      <div className="hidden md:flex items-center mr-3 px-3.5 py-1.5 rounded-lg bg-inverse-surface/95 backdrop-blur border border-primary-container/40 text-inverse-on-surface text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xl pointer-events-none whitespace-nowrap">
        Consult via WhatsApp
      </div>
      <a
        href={buildWhatsAppUrl('Hello AV Murugan Constructions, I would like to book a consultation.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Consultation"
        className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary shadow-xl border border-primary-fixed/30 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
