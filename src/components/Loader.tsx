import React from 'react';

interface WheelSpinnerProps {
  /** Pixel size of the wheel */
  size?: number;
  className?: string;
}

/**
 * Brand spinner: a spinning alloy wheel with a red brake caliper accent.
 * Tyre and spokes use `currentColor`, so set a text color to suit light or dark backgrounds.
 */
export const WheelSpinner: React.FC<WheelSpinnerProps> = ({ size = 40, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    className={`animate-wheel-spin ${className}`}
    aria-hidden="true"
  >
    {/* Tyre */}
    <circle cx="24" cy="24" r="20.5" stroke="currentColor" strokeWidth="5" opacity="0.9" />
    {/* Red highlight arc on the tyre (shows the rotation) */}
    <circle
      cx="24"
      cy="24"
      r="20.5"
      stroke="#E51D24"
      strokeWidth="5"
      strokeLinecap="round"
      strokeDasharray="22 107"
    />
    {/* Rim */}
    <circle cx="24" cy="24" r="13.5" stroke="currentColor" strokeWidth="2" opacity="0.55" />
    {/* Spokes */}
    {[0, 72, 144, 216, 288].map((angle) => (
      <line
        key={angle}
        x1="24"
        y1="24"
        x2="24"
        y2="11.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        transform={`rotate(${angle} 24 24)`}
      />
    ))}
    {/* Hub */}
    <circle cx="24" cy="24" r="4.5" fill="#E51D24" />
    <circle cx="24" cy="24" r="1.6" fill="white" />
  </svg>
);

interface PageLoaderProps {
  label?: string;
  /** Use on dark backgrounds */
  dark?: boolean;
  className?: string;
}

/** Centered loader for whole pages or large sections. */
export const PageLoader: React.FC<PageLoaderProps> = ({
  label = 'Loading',
  dark = false,
  className = 'min-h-[50vh]',
}) => (
  <div
    role="status"
    aria-live="polite"
    className={`w-full flex flex-col items-center justify-center gap-4 ${className}`}
  >
    <div className="relative">
      {/* Soft red glow behind the wheel */}
      <div className="absolute inset-0 rounded-full bg-[#E51D24]/20 blur-xl animate-pulse-subtle" />
      <WheelSpinner size={56} className={`relative ${dark ? 'text-gray-200' : 'text-gray-800'}`} />
    </div>
    <div
      className={`flex items-center gap-1 text-xs font-bold uppercase tracking-[0.2em] ${
        dark ? 'text-gray-400' : 'text-gray-500'
      }`}
    >
      <span>{label}</span>
      <span className="loader-dots" aria-hidden="true">
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </span>
    </div>
  </div>
);

/** Shimmering placeholder shaped like a product / model card. */
export const CardSkeleton: React.FC<{ imageHeight?: string }> = ({ imageHeight = 'h-44' }) => (
  <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden" aria-hidden="true">
    <div className={`skeleton ${imageHeight} w-full`} />
    <div className="p-4 sm:p-5 space-y-3">
      <div className="skeleton h-2.5 w-1/3 rounded-full" />
      <div className="skeleton h-4 w-4/5 rounded-full" />
      <div className="skeleton h-3 w-3/5 rounded-full" />
      <div className="flex gap-2 pt-2">
        <div className="skeleton h-9 flex-1 rounded-xl" />
        <div className="skeleton h-9 flex-1 rounded-xl" />
      </div>
    </div>
  </div>
);
