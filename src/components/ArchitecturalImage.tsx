import { useState } from 'react';
import { Compass } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#17171B] text-inverse-on-surface flex flex-col items-center justify-center p-6 text-center relative overflow-hidden"
      >
        {/* Subtle drafting grid */}
        <svg
          className="absolute inset-0 w-full h-full opacity-15 text-primary-fixed"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="arch-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#arch-grid)" />
        </svg>
        <div className="relative z-10 flex flex-col items-center gap-2.5 max-w-[220px]">
          <div className="w-10 h-10 rounded-full border border-primary-container/50 bg-primary-container/10 flex items-center justify-center text-primary-fixed">
            <Compass className="w-5 h-5" />
          </div>
          {fallbackLabel && (
            <span className="font-display text-sm tracking-wide text-primary-fixed">
              {fallbackLabel}
            </span>
          )}
          <span className="text-[11px] uppercase tracking-[0.16em] text-inverse-on-surface/65">
            AV Murugan Studio Archive
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
