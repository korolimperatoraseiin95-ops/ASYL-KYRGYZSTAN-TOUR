import {useState} from 'react';
import {Mountain} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/** Each built-in photo also has an 800px copy, so cards and phones download less. */
function photoSrcSet(src: string): string | undefined {
  if (!/\/assets\/photos\/[^/]+\.webp$/.test(src)) return undefined;
  return `${src.replace(/\.webp$/, '-800.webp')} 800w, ${src} 1440w`;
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
      srcSet={photoSrcSet(src)}
      sizes={loading === 'eager' ? '100vw' : '(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 70vw'}
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
