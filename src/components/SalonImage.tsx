import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SalonImage({ src, alt, className = '', fallbackLabel }: SalonImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F1EAE0] via-[#FAF7F2] to-[#E9DEC9] p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#C69C53]/40 bg-[#FFFDF9] text-[#9E7630]">
          <Scissors className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display text-lg font-medium text-[#1C1714]">
          {fallbackLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
