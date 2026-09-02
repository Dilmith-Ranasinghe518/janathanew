import React from 'react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'header';
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'header',
  size = 'md',
}) => {
  const isDark = variant === 'dark';

  const scaleClasses = {
    sm: 'h-8 text-xs',
    md: 'h-11 text-sm',
    lg: 'h-16 text-base',
  };

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group cursor-pointer select-none transition-transform active:scale-98 ${className}`}
    >
      <div className="relative flex items-center justify-center">
        {/* Vector SVG Monogram replica of JMS logo */}
        <svg
          viewBox="0 0 240 160"
          className={
            size === 'sm'
              ? 'w-20 h-10'
              : size === 'lg'
              ? 'w-40 h-20 sm:w-48 sm:h-24'
              : 'w-26 h-11 sm:w-34 sm:h-14'
          }
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Circular enclosing arc */}
          <circle
            cx="120"
            cy="70"
            r="60"
            stroke={isDark ? '#F5F5F5' : '#111418'}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="340 40"
            opacity="0.85"
          />

          {/* Stylized J */}
          <path
            d="M 52 40 L 80 40 L 80 84 C 80 94 72 102 62 102 C 52 102 46 94 46 84"
            fill="none"
            stroke={isDark ? '#FFFFFF' : '#111418'}
            strokeWidth="14"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />

          {/* Stylized M */}
          <path
            d="M 78 102 L 78 40 L 115 88 L 152 40 L 152 102"
            fill="none"
            stroke={isDark ? '#FFFFFF' : '#111418'}
            strokeWidth="14"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />

          {/* Stylized S */}
          <path
            d="M 194 48 C 194 40 186 38 174 38 C 160 38 152 45 152 56 C 152 74 194 68 194 88 C 194 98 184 104 170 104 C 156 104 150 96 150 88"
            fill="none"
            stroke={isDark ? '#FFFFFF' : '#111418'}
            strokeWidth="14"
            strokeLinecap="square"
            strokeLinejoin="round"
          />

          {/* Bottom Bold JANATHA MOTORS */}
          <text
            x="120"
            y="132"
            textAnchor="middle"
            fill={isDark ? '#FFFFFF' : '#111418'}
            fontSize="19"
            fontWeight="900"
            letterSpacing="2.5"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            JANATHA MOTORS
          </text>

          {/* Subtitle WE GIVE YOU THE BEST */}
          <text
            x="120"
            y="152"
            textAnchor="middle"
            fill={isDark ? '#D1D5DB' : '#4B5563'}
            fontSize="10"
            fontWeight="600"
            letterSpacing="3"
            fontStyle="italic"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            WE GIVE YOU THE BEST
          </text>
        </svg>
      </div>
    </Link>
  );
};
