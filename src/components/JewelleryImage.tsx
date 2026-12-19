import { useState } from 'react';
import { Gem } from 'lucide-react';

interface JewelleryImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function JewelleryImage({
  src,
  alt,
  className = 'object-center',
  containerClassName = '',
  fallbackTitle,
  loading = 'lazy',
}: JewelleryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2EAE0] via-[#E8DCCB] to-[#D9C7AF] p-6 text-center text-[#4A3326] ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Gem className="mb-2 h-8 w-8 text-[#8A682C]" strokeWidth={1.25} aria-hidden="true" />
        <span className="font-serif text-base font-medium leading-snug">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F2EAE0] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out ${className}`}
      />
    </div>
  );
}
