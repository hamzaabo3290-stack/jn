import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = 'w-full h-full bg-[#F3F4F6]',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${wrapperClassName} flex flex-col items-center justify-center gap-2 p-6 text-center text-[#52525B]`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
        <span className="text-xs max-w-[28ch] leading-relaxed">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`${wrapperClassName} overflow-hidden`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
