import React from 'react';

interface BrandLogoProps {
  variant?: 'brown' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LOGO_SRC = '/assets/aistudio/97F32AEC-45DF-493B-BA9F-9ED04F29FD3E_54347fc3.png';

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'brown',
  size = 'md',
  className = '',
}) => {
  const wrapperClass =
    size === 'lg'
      ? 'h-12 md:h-14'
      : size === 'sm'
      ? 'h-9'
      : 'h-10 md:h-11';

  const imgClass =
    size === 'lg'
      ? 'h-[98px] md:h-[112px] -mx-6 md:-mx-7'
      : size === 'sm'
      ? 'h-[76px] -mx-5'
      : 'h-[82px] md:h-[94px] -mx-5 md:-mx-6';

  const logoElement = (
    <span
      className={`inline-flex items-center justify-center overflow-hidden select-none shrink-0 ${wrapperClass} ${
        variant === 'dark' ? '' : className
      }`}
    >
      <img
        src={LOGO_SRC}
        alt="golden ritual."
        className={`${imgClass} w-auto max-w-none object-contain`}
      />
    </span>
  );

  if (variant === 'dark') {
    return (
      <span
        className={`inline-flex items-center rounded-2xl bg-[#FAD6B0] px-4 py-1 select-none shrink-0 ${className}`}
      >
        {logoElement}
      </span>
    );
  }

  return logoElement;
};
