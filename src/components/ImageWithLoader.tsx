import React, { useState, useRef, useEffect } from 'react';

interface ImageWithLoaderProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

export const ImageWithLoader: React.FC<ImageWithLoaderProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setIsLoaded(true);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-[#FAF2E4] ${containerClassName}`}>
      {/* Warm Background Placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#FAF2E4] animate-pulse z-0" />
      )}

      {/* Actual Image */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-transform duration-300 ease-out relative z-10 ${
          isLoaded ? 'opacity-100' : 'opacity-90'
        } ${className}`}
      />
    </div>
  );
};

