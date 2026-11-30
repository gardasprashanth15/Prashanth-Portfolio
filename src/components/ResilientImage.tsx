import { useState } from 'react';
import { Coffee } from 'lucide-react';
import { CafeProduct } from '../data/cafeData';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  roastProfile?: CafeProduct['roastProfile'];
  categoryLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  roastProfile,
  categoryLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (roastProfile && (!src || hasError)) {
    return (
      <div
        className={`w-full h-full bg-[#F2E7D8] p-5 flex flex-col justify-between text-[#2B1B12] select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#5C4332] border-b border-[#E2D3C1] pb-2">
          <span>{categoryLabel || 'Roastery Selection'}</span>
          <span>{roastProfile.altitude}</span>
        </div>

        <div className="my-auto py-2">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#A86434] mb-1">
            {roastProfile.process}
          </p>
          <p className="font-editorial text-xl font-semibold leading-snug text-[#2B1B12]">
            {roastProfile.origin}
          </p>
          <p className="text-xs text-[#5C4332] mt-1.5">{roastProfile.notes}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#E2D3C1]">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#5C4332]">
            Body &amp; Roast
          </span>
          <div className="flex items-center gap-1" aria-label={`Intensity ${roastProfile.intensity} of 5`}>
            {[1, 2, 3, 4, 5].map((level) => (
              <span
                key={level}
                className={`w-3.5 h-1.5 rounded-xs ${
                  level <= roastProfile.intensity ? 'bg-[#6B3A1E]' : 'bg-[#E2D3C1]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-[#F2E7D8] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Coffee className="w-7 h-7 text-[#6B3A1E] mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#5C4332] line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
