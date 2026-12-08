import { useState } from 'react';
import { Layers } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function StudioImage({ src, alt, fallbackTitle, className = '' }: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#131C31] via-[#0F172A] to-[#1E293B] text-slate-400 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 text-indigo-400/70 mb-3" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-sm font-medium text-slate-300 text-center">{fallbackTitle}</span>
      </div>
    );
  }

  const resolvedSrc = src.startsWith('/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
