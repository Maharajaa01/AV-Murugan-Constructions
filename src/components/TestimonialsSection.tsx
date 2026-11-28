import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-surface text-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase block">
              Verified Client Feedback
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-on-surface tracking-tight leading-tight mt-1">
              Voices of Satisfaction
            </h2>
          </div>

          <div className="flex items-center gap-3 p-3.5 bg-surface-container border border-outline-variant/40 rounded-lg self-start">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm">
              <Star className="w-4 h-4 text-primary fill-primary" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-on-surface tabular-nums">5.0 / 5.0</span>
                <span className="text-primary text-xs tracking-wider" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
              </div>
              <span className="text-xs text-on-surface-variant">Client Handover Rating</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((review) => (
            <blockquote
              key={review.id}
              className="p-8 bg-surface-container-low border border-outline-variant/35 rounded-xl flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center gap-1 text-primary mb-4" aria-label="5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm sm:text-[15px] text-on-surface leading-relaxed italic mb-6">
                  “{review.quote}”
                </p>
              </div>
              <footer className="flex items-center gap-3 pt-4 border-t border-outline-variant/35">
                <div className="w-10 h-10 rounded-full bg-primary-container/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                  {review.initial}
                </div>
                <div className="flex flex-col">
                  <cite className="not-italic text-sm font-semibold text-on-surface">
                    {review.name}
                  </cite>
                  <span className="text-xs text-on-surface-variant">{review.context}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
