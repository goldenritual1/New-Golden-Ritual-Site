import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'motion/react';

export const SLEEK_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealOnScrollProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  id,
  children,
  className = '',
  delay = 0,
  yOffset = 22,
}) => {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: SLEEK_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '%',
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.25,
      ease: SLEEK_EASE,
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
      {suffix}
    </span>
  );
};

export const HandDrawnOval: React.FC = () => {
  const ref = useRef<SVGSVGElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 280 100"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      fill="none"
    >
      <motion.path
        d="M 72 12 C 30 10, 7 25, 9 54 C 11 85, 60 95, 138 92 C 214 89, 274 71, 270 39 C 266 12, 206 5, 128 7 C 78 8, 36 14, 21 26"
        stroke="#E56A00"
        strokeWidth="3.4"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        transition={{
          pathLength: { duration: 2.1, delay: 0.25, ease: [0.38, 0.05, 0.28, 1] },
          opacity: { duration: 0.25, delay: 0.25 },
        }}
      />
    </svg>
  );
};

interface ScrollingMarqueeProps {
  onShopClick: () => void;
}

export const ScrollingMarquee: React.FC<ScrollingMarqueeProps> = ({ onShopClick }) => {
  const phrases = [
    'Made for melanin-rich skin',
    'No bleaching agents',
    '100% natural turmeric',
    'Sulfate free & vegan',
    'Refillable twist-up capsule',
  ];

  const renderTrack = (prefix: string) => (
    <div className="flex items-center gap-8 pr-8 shrink-0">
      {phrases.map((phrase) => (
        <div key={`${prefix}-${phrase}`} className="flex items-center gap-8 shrink-0">
          <span className="text-[20px] md:text-[26px] font-medium tracking-tight text-[#141414] whitespace-nowrap">
            {phrase}
          </span>
          <button
            type="button"
            onClick={onShopClick}
            className="rounded-full bg-[#F5F1EC] hover:bg-[#141414] hover:text-white text-[#141414] px-5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Shop
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Brand highlights"
      className="border-t border-b border-black/[0.07] py-5 overflow-hidden bg-white select-none"
    >
      <motion.div
        className="flex w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        {renderTrack('a')}
        {renderTrack('b')}
      </motion.div>
    </section>
  );
};

export const FeltBenefitsBar: React.FC<{ className?: string }> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, 91, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView]);

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl bg-white border border-[#E5DFD5] px-4 sm:px-5 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex items-center gap-4 sm:gap-5 ${className}`}
    >
      {/* Progress Bar Track */}
      <div className="relative flex-1 min-w-0 h-3 rounded-full bg-[#EFECE3]">
        {/* Soft Orange Glow Halo */}
        <motion.div
          aria-hidden="true"
          initial={{ width: '0%', opacity: 0 }}
          animate={isInView ? { width: '91%', opacity: 0.55 } : { width: '0%', opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#FF9F45] via-[#FF6A00] to-[#FF9F45] blur-[6px] pointer-events-none"
        />

        {/* Luminous Orange Fill */}
        <motion.div
          aria-hidden="true"
          initial={{ width: '0%' }}
          animate={isInView ? { width: '91%' } : { width: '0%' }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full rounded-full bg-gradient-to-r from-[#FFA452] via-[#FF6A00] to-[#FFD9B3]"
        >
          {/* Glowing White-Orange Orb at 91% Tip */}
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={isInView ? { opacity: 1, scale: [1, 1.12, 1] } : { opacity: 0, scale: 0.6 }}
            transition={{
              opacity: { duration: 0.35, delay: 0.2 },
              scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, #FFFFFF 22%, rgba(255,214,173,0.95) 58%, rgba(255,106,0,0.45) 100%)',
              boxShadow: '0 0 12px rgba(255, 106, 0, 0.7), 0 0 4px rgba(255, 255, 255, 0.9)',
            }}
          />
        </motion.div>
      </div>

      {/* Bold Orange Label */}
      <p className="shrink-0 text-sm sm:text-[15px] font-bold tracking-[-0.01em] text-[#E56A00] whitespace-nowrap tabular-nums">
        {count}% felt the benefits
      </p>
    </div>
  );
};


