import React, { useEffect, useState } from 'react';
import { ProductVisualType } from '../data/storeData';

const STICK_PHOTO = '/assets/aistudio/3EFE93E6-4E72-4131-B4FA-523ECB1F3C7E_5f5a75d2.png';
const REFILL_PHOTO = '/assets/aistudio/A383972C-B7C6-4BD2-A370-82418FA08B08_d6e6cfed.jpg';
const REFILL_DUO_PHOTO = '/assets/aistudio/6D8FD5C5-9648-4F5D-9FF4-2349F01EACCF_04ce838b.jpg';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel = 'golden ritual',
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#F2E3D9] via-[#E8CFC2] to-[#D9B6A8] text-[#4C3932] ${className}`}
      >
        <span className="font-sans font-semibold text-lg tracking-tight opacity-75">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

interface ProductVisualProps {
  type: ProductVisualType;
  tintHex: string;
  image?: string;
  isHovered?: boolean;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  type,
  tintHex,
  image,
  isHovered = false,
  className = 'w-full h-full',
}) => {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      {/* Primary studio product view */}
      <div
        className={`w-full h-full flex items-center justify-center transition-all duration-300 ease-out ${
          isHovered ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
      >
        <StudioProductRender type={type} tintHex={tintHex} image={image} />
      </div>

      {/* Secondary hover swap: golden turmeric foam & texture preview */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center p-4 transition-all duration-300 ease-out ${
          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
        }`}
      >
        <TextureSmearSvg type={type} tintHex={tintHex} />
      </div>
    </div>
  );
};

const StudioProductRender: React.FC<{
  type: ProductVisualType;
  tintHex: string;
  image?: string;
}> = ({ type, tintHex, image }) => {
  if (type === 'refill-duo') {
    return (
      <SafeImage
        src={REFILL_DUO_PHOTO}
        alt="Duo Glow Refill - Dark Spot Remover"
        fallbackLabel="golden ritual"
        className="w-full h-full object-contain mix-blend-multiply"
      />
    );
  }

  if (image || type === 'turmeric-stick') {
    return (
      <SafeImage
        src={image ?? STICK_PHOTO}
        alt="Golden Ritual Dark Spot remover Stick"
        fallbackLabel="golden ritual"
        className="w-full h-full object-contain mix-blend-multiply"
      />
    );
  }

  if (type === 'kit-duo') {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <SafeImage
          src={STICK_PHOTO}
          alt="60 Days Glow Duo starter stick"
          fallbackLabel="golden ritual"
          className="h-[88%] w-auto object-contain mix-blend-multiply -translate-x-3"
        />
        <div className="w-[34%] h-[58%] translate-y-4 -translate-x-1 shrink-0">
          <RefillPodSvg tintHex={tintHex} label="50g REFILL" />
        </div>
      </div>
    );
  }

  if (type === 'kit-full') {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <SafeImage
          src={STICK_PHOTO}
          alt="90 Days Full Glow Kit starter stick"
          fallbackLabel="golden ritual"
          className="h-[88%] w-auto object-contain mix-blend-multiply -translate-x-2"
        />
        <div className="flex items-end -ml-4 translate-y-4">
          <div className="w-14 h-24">
            <RefillPodSvg tintHex={tintHex} label="50g" />
          </div>
          <div className="w-14 h-24 -ml-3">
            <RefillPodSvg tintHex="#F08A24" label="50g" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'ritual-trio') {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <SafeImage
          src={STICK_PHOTO}
          alt="3-Stick Ritual Set left"
          fallbackLabel="golden ritual"
          className="h-[74%] w-auto object-contain mix-blend-multiply translate-x-5 opacity-90"
        />
        <SafeImage
          src={STICK_PHOTO}
          alt="3-Stick Ritual Set center"
          fallbackLabel="golden ritual"
          className="h-[88%] w-auto object-contain mix-blend-multiply z-10"
        />
        <SafeImage
          src={STICK_PHOTO}
          alt="3-Stick Ritual Set right"
          fallbackLabel="golden ritual"
          className="h-[74%] w-auto object-contain mix-blend-multiply -translate-x-5 opacity-90"
        />
      </div>
    );
  }

  // 'refill-single'
  return (
    <SafeImage
      src={REFILL_PHOTO}
      alt="Golden Ritual 50 g Refill Pod"
      fallbackLabel="golden ritual"
      className="w-full h-full object-contain mix-blend-multiply"
    />
  );
};

const RefillPodSvg: React.FC<{ tintHex: string; label: string }> = ({ tintHex, label }) => (
  <svg viewBox="0 0 120 180" className="w-full h-full drop-shadow-md">
    <defs>
      <linearGradient id={`refill-${tintHex}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#D67C16" />
        <stop offset="35%" stopColor="#FFBC42" />
        <stop offset="72%" stopColor="#E58B1E" />
        <stop offset="100%" stopColor="#B85C08" />
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="166" rx="34" ry="6" fill="rgba(0,0,0,0.1)" />
    {/* Domed golden turmeric soap refill core */}
    <path
      d="M28 54 C28 24, 92 24, 92 54 L92 146 C92 156, 82 162, 60 162 C38 162, 28 156, 28 146 Z"
      fill={`url(#refill-${tintHex})`}
    />
    {/* Gloss highlight */}
    <path
      d="M40 48 C40 34, 48 30, 52 34 L50 144 C43 144, 40 140, 40 132 Z"
      fill="rgba(255,255,255,0.22)"
    />
    {/* Reusable kraft/terracotta snap collar */}
    <rect x="26" y="128" width="68" height="32" rx="8" fill="#E56A00" />
    <path d="M26 132 H94" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
    <text
      x="60"
      y="143"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="7.5"
      fontFamily="DM Sans, sans-serif"
      fontWeight="700"
    >
      golden ritual<tspan fill="#FFD23F">.</tspan>
    </text>
    <text
      x="60"
      y="153"
      textAnchor="middle"
      fill="rgba(255,255,255,0.9)"
      fontSize="5.2"
      fontFamily="DM Sans, sans-serif"
      fontWeight="600"
      letterSpacing="0.5"
    >
      {label}
    </text>
  </svg>
);

const TextureSmearSvg: React.FC<{ type: ProductVisualType; tintHex: string }> = ({
  type,
  tintHex,
}) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <svg viewBox="0 0 160 160" className="w-3/4 h-3/4">
        <defs>
          <radialGradient id={`smear-${type}-${tintHex}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF0C2" stopOpacity="0.85" />
            <stop offset="48%" stopColor="#F5A623" stopOpacity="0.95" />
            <stop offset="100%" stopColor={tintHex} stopOpacity="0.6" />
          </radialGradient>
        </defs>
        <path
          d="M36 96 C22 72, 44 34, 84 30 C122 26, 138 62, 128 96 C118 128, 56 134, 36 96 Z"
          fill={`url(#smear-${type}-${tintHex})`}
        />
        <path
          d="M52 74 Q78 52 106 66"
          fill="none"
          stroke="rgba(255,255,255,0.68)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="98" cy="94" r="5" fill="rgba(255,255,255,0.55)" />
        <circle cx="64" cy="96" r="3.2" fill="rgba(255,255,255,0.5)" />
      </svg>
      <span className="text-[11px] font-medium tracking-wide text-[#6E6A66] uppercase mt-1">
        Rich Golden Foam
      </span>
    </div>
  );
};
