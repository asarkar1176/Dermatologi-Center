import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ClinicImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ClinicImage: React.FC<ClinicImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[var(--clinic-beige)] via-[var(--clinic-ivory)] to-[var(--clinic-sage)]/20 text-[var(--clinic-teal)] ${className}`}
      >
        <Sparkles className="w-7 h-7 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="font-heading text-sm font-medium opacity-80 max-w-[200px]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
