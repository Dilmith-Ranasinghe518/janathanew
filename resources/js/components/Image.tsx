import React from 'react';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  /** Widths prepared by scripts/optimize-images.mjs in public/optimized */
  widths: number[];
}

/** Fills its parent with a WebP copy sized for the screen. */
export default function Image({ src, widths, className = '', ...rest }: ImageProps) {
  const name = src.split('/').pop()!.replace(/\.[^.]+$/, '');
  const file = (width: number) => `/optimized/${encodeURIComponent(name)}-${width}.webp`;

  return (
    <img
      {...rest}
      src={file(widths[widths.length - 1])}
      srcSet={widths.map((width) => `${file(width)} ${width}w`).join(', ')}
      className={`absolute inset-0 h-full w-full ${className}`}
      decoding="async"
    />
  );
}
