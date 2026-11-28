import { useState } from 'react';

interface BrandEmblemProps {
  className?: string;
}

export const BRAND_LOGO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-11-27_at_10.57.50_PM_667c2590.jpeg';

export function BrandEmblem({ className = 'w-11 h-11' }: BrandEmblemProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative rounded-full bg-white overflow-hidden ring-1 ring-primary-container/70 shadow-md flex items-center justify-center ${className}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-surface-container via-white to-primary-fixed/30 animate-pulse"
        />
      )}
      <img
        src={BRAND_LOGO_URL}
        alt="AV Murugan Constructions Logo"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-contain p-0.5 transition-all duration-700 ease-out ${
          loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-95 blur-xs'
        }`}
      />
    </div>
  );
}
