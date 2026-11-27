import React, { useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

const UNSPLASH_FALLBACKS = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1564859228627-6aef1fbcf0bf?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&auto=format&fit=crop&q=80',
];

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackSrc,
  ...props
}) => {
  // Pick a deterministic fallback based on alt text length
  const fallbackIndex = alt ? alt.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % UNSPLASH_FALLBACKS.length : 0;
  const defaultFallback = UNSPLASH_FALLBACKS[fallbackIndex];

  const [currentSrc, setCurrentSrc] = useState(src || defaultFallback);
  const [hasError, setHasError] = useState(false);

  return (
    <img
      {...props}
      src={hasError ? (fallbackSrc || defaultFallback) : currentSrc}
      alt={alt || 'Markaz Product'}
      onError={() => {
        if (!hasError) {
          setHasError(true);
          setCurrentSrc(fallbackSrc || defaultFallback);
        }
      }}
    />
  );
};
