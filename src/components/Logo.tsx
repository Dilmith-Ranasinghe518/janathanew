import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'header';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  href?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  href = '/',
}) => {
  const sizeClasses = {
    sm: 'h-9 sm:h-10 w-auto',
    md: 'h-11 sm:h-13 w-auto',
    lg: 'h-20 sm:h-24 w-auto',
    xl: 'h-28 sm:h-36 w-auto',
  };

  const imgElement = (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Exact uploaded logo image */}
      <img
        src="/logo.png"
        alt="Janatha Motors Logo - We Give You The Best"
        className={`${sizeClasses[size]} object-contain select-none`}
      />
    </div>
  );

  if (!href) {
    return imgElement;
  }

  return (
    <Link
      href={href}
      className="inline-flex items-center group cursor-pointer select-none transition-transform active:scale-95"
    >
      {imgElement}
    </Link>
  );
};
