import {useState} from 'react';
import {Mountain} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({src, alt, className = '', loading = 'lazy'}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-earth-900 via-earth-800 to-ethno-indigo text-white/85 p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Mountain className="w-7 h-7 mb-2 text-gold-400" strokeWidth={1.5} />
        <span className="text-xs text-center tracking-wide line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
