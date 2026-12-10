import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Clock, Copy, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SLEEK_EASE } from './MotionPrimitives';

export interface CouponLead {
  name: string;
  email: string;
  phone: string;
  unlockedAt?: string;
}

export const COUPON_CODE = 'GR15';
export const COUPON_DISCOUNT_RATE = 0.15;
const FORM_TIMER_SECONDS = 60;

type GiftBoxId = 'emerald' | 'crimson' | 'ivory';
type PopupStage = 'pick' | 'opening' | 'capture' | 'revealed';
type FormStep = 'name' | 'email' | 'phone';

interface GiftTheme {
  id: GiftBoxId;
  label: string;
  boxFill: string;
  boxDark: string;
  lidRim: string;
  ribbonMain: string;
  ribbonLight: string;
  ribbonDark: string;
  idleRotate: number[];
  idleDuration: number;
  idleDelay: number;
  hoverRotate: number[];
  hoverDuration: number;
}

const GIFT_THEMES: GiftTheme[] = [
  {
    id: 'emerald',
    label: 'Emerald & gold star gift box with crimson bow',
    boxFill: '#1B4332',
    boxDark: '#122E22',
    lidRim: '#0F271D',
    ribbonMain: '#9B191E',
    ribbonLight: '#C52E34',
    ribbonDark: '#6D0E12',
    idleRotate: [0, -1.8, 1.8, -1.2, 1.2, 0],
    idleDuration: 0.72,
    idleDelay: 1.6,
    hoverRotate: [0, -3.8, 3.8, -2.6, 2.6, 0],
    hoverDuration: 0.38,
  },
  {
    id: 'crimson',
    label: 'Crimson pine tree gift box with champagne bow',
    boxFill: '#8C1E23',
    boxDark: '#6B1317',
    lidRim: '#580F12',
    ribbonMain: '#E5DBC7',
    ribbonLight: '#F4EFE3',
    ribbonDark: '#C2B49A',
    idleRotate: [0, 1.7, -1.9, 1.4, -1, 0],
    idleDuration: 0.78,
    idleDelay: 2.1,
    hoverRotate: [0, 3.5, -3.8, 2.8, -2.2, 0],
    hoverDuration: 0.44,
  },
  {
    id: 'ivory',
    label: 'Ivory holly berry gift box with forest green bow',
    boxFill: '#F2EDE1',
    boxDark: '#DED6C4',
    lidRim: '#CEC5B0',
    ribbonMain: '#163B2A',
    ribbonLight: '#24573F',
    ribbonDark: '#0D261A',
    idleRotate: [0, -1.4, 1.6, -1.1, 0.9, 0],
    idleDuration: 0.84,
    idleDelay: 2.5,
    hoverRotate: [0, -3.2, 3.4, -2.4, 2, 0],
    hoverDuration: 0.48,
  },
];

const BoxPatternDefs: React.FC<{ prefix: string }> = ({ prefix }) => (
  <defs>
    {/* Emerald Gold Star Pattern */}
    <pattern id={`${prefix}-pat-emerald`} width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="6" cy="7" r="1.2" fill="#D7B565" opacity="0.88" />
      <circle cx="20" cy="5" r="0.9" fill="#D7B565" opacity="0.72" />
      <path d="M14 14 L15 17 L18 18 L15 19 L14 22 L13 19 L10 18 L13 17 Z" fill="#D7B565" opacity="0.82" />
      <circle cx="5" cy="23" r="0.85" fill="#D7B565" opacity="0.7" />
      <circle cx="24" cy="22" r="1.15" fill="#D7B565" opacity="0.85" />
    </pattern>

    {/* Crimson Pine Tree Pattern */}
    <pattern id={`${prefix}-pat-crimson`} width="30" height="32" patternUnits="userSpaceOnUse">
      <path d="M9 5 L12.5 11.5 L10.5 11.5 L13.5 16.5 L4.5 16.5 L7.5 11.5 L5.5 11.5 Z" fill="#E6DAC5" opacity="0.82" />
      <rect x="8.3" y="16.5" width="1.4" height="2.2" fill="#E6DAC5" opacity="0.82" />
      <path d="M23 17 L26.2 23 L24.5 23 L27 27.5 L19 27.5 L21.5 23 L19.8 23 Z" fill="#E6DAC5" opacity="0.78" />
      <rect x="22.3" y="27.5" width="1.4" height="2" fill="#E6DAC5" opacity="0.78" />
      <circle cx="23" cy="8" r="1" fill="#E6DAC5" opacity="0.55" />
      <circle cx="7" cy="26" r="0.9" fill="#E6DAC5" opacity="0.55" />
    </pattern>

    {/* Ivory Botanical Holly & Berry Pattern */}
    <pattern id={`${prefix}-pat-ivory`} width="36" height="36" patternUnits="userSpaceOnUse">
      <g opacity="0.88">
        <path d="M10 10 C13 6, 17 7, 16 12 C14 13, 11 12, 10 10 Z" fill="#2A4F38" />
        <path d="M10 10 C6 11, 5 15, 9 16 C11 14, 11 12, 10 10 Z" fill="#466B50" />
        <circle cx="10.5" cy="9.5" r="1.5" fill="#A52427" />
        <circle cx="8" cy="11.2" r="1.3" fill="#B92D30" />
      </g>
      <g opacity="0.85">
        <path d="M26 24 C29 20, 33 21, 32 26 C30 27, 27 26, 26 24 Z" fill="#2A4F38" />
        <path d="M26 24 C22 25, 21 29, 25 30 C27 28, 27 26, 26 24 Z" fill="#466B50" />
        <circle cx="26.5" cy="23.5" r="1.4" fill="#A52427" />
        <circle cx="28.7" cy="25.2" r="1.2" fill="#B92D30" />
      </g>
      <circle cx="26" cy="9" r="1.2" fill="#A52427" opacity="0.75" />
      <path d="M6 27 C8 25, 11 26, 10 29 Z" fill="#466B50" opacity="0.75" />
    </pattern>
  </defs>
);

const SatinBowSvg: React.FC<{ theme: GiftTheme }> = ({ theme }) => (
  <g>
    <path
      d="M110 56 C96 72, 82 88, 69 98 L81 99 L88 92 C98 81, 104 68, 110 56 Z"
      fill={theme.ribbonDark}
    />
    <path
      d="M110 56 C124 72, 138 88, 151 98 L139 99 L132 92 C122 81, 116 68, 110 56 Z"
      fill={theme.ribbonDark}
    />
    <path
      d="M108 50 C88 26, 54 24, 52 44 C50 61, 82 61, 108 52 Z"
      fill={theme.ribbonDark}
    />
    <path
      d="M112 50 C132 26, 166 24, 168 44 C170 61, 138 61, 112 52 Z"
      fill={theme.ribbonDark}
    />
    <path
      d="M108 50 C86 16, 48 18, 48 40 C48 56, 80 57, 108 51 Z"
      fill={theme.ribbonMain}
    />
    <path
      d="M104 48 C86 24, 58 25, 57 38 C56 46, 82 48, 104 49 Z"
      fill={theme.ribbonLight}
      opacity="0.48"
    />
    <path
      d="M112 50 C134 16, 172 18, 172 40 C172 56, 140 57, 112 51 Z"
      fill={theme.ribbonMain}
    />
    <path
      d="M116 48 C134 24, 162 25, 163 38 C164 46, 138 48, 116 49 Z"
      fill={theme.ribbonLight}
      opacity="0.48"
    />
    <rect x="99" y="42" width="22" height="16" rx="6" fill={theme.ribbonMain} />
    <rect x="102" y="44" width="16" height="6" rx="3" fill={theme.ribbonLight} opacity="0.4" />
  </g>
);

const ClosedGiftBoxSvg: React.FC<{ theme: GiftTheme; uid: string }> = ({ theme, uid }) => {
  const patternId = `${uid}-pat-${theme.id}`;
  return (
    <svg viewBox="0 0 220 230" className="w-full h-auto drop-shadow-[0_14px_16px_rgba(30,24,18,0.18)]">
      <BoxPatternDefs prefix={uid} />
      <rect x="24" y="88" width="172" height="128" rx="4" fill={theme.boxFill} />
      <rect x="24" y="88" width="172" height="128" rx="4" fill={`url(#${patternId})`} />
      <rect x="24" y="88" width="172" height="12" fill="#000000" opacity="0.16" />
      <rect x="24" y="88" width="14" height="128" fill="#000000" opacity="0.06" />
      <rect x="182" y="88" width="14" height="128" fill="#000000" opacity="0.08" />

      <rect x="96" y="88" width="28" height="128" fill={theme.ribbonMain} />
      <rect x="100" y="88" width="5" height="128" fill={theme.ribbonLight} opacity="0.35" />
      <rect x="120" y="88" width="4" height="128" fill={theme.ribbonDark} opacity="0.35" />
      <circle cx="110" cy="112" r="2.6" fill="#D5B97A" opacity="0.9" />

      <rect x="18" y="54" width="184" height="38" rx="4" fill={theme.boxFill} />
      <rect x="18" y="54" width="184" height="38" rx="4" fill={`url(#${patternId})`} />
      <rect x="18" y="88" width="184" height="4" fill={theme.lidRim} opacity="0.5" />

      <rect x="96" y="54" width="28" height="38" fill={theme.ribbonMain} />
      <rect x="100" y="54" width="5" height="38" fill={theme.ribbonLight} opacity="0.35" />

      <SatinBowSvg theme={theme} />
    </svg>
  );
};

const DetachedLidSvg: React.FC<{ theme: GiftTheme; uid: string }> = ({ theme, uid }) => {
  const patternId = `${uid}-pat-${theme.id}`;
  return (
    <svg
      viewBox="0 0 220 112"
      className="w-[148px] sm:w-[214px] md:w-[244px] h-auto drop-shadow-[0_14px_14px_rgba(30,24,18,0.22)]"
    >
      <BoxPatternDefs prefix={uid} />
      <g transform="translate(0, 8)">
        <rect x="18" y="54" width="184" height="38" rx="4" fill={theme.boxFill} />
        <rect x="18" y="54" width="184" height="38" rx="4" fill={`url(#${patternId})`} />
        <rect x="18" y="88" width="184" height="4" fill={theme.lidRim} opacity="0.5" />
        <rect x="96" y="54" width="28" height="38" fill={theme.ribbonMain} />
        <rect x="100" y="54" width="5" height="38" fill={theme.ribbonLight} opacity="0.35" />
        <SatinBowSvg theme={theme} />
      </g>
    </svg>
  );
};

interface ConfettiPiece {
  id: number;
  x: number;
  peakY: number;
  endY: number;
  rotate: number;
  color: string;
  w: number;
  h: number;
  delay: number;
  isStar: boolean;
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  { id: 1, x: -92, peakY: -128, endY: 16, rotate: -145, color: '#DC2626', w: 9, h: 5, delay: 0.02, isStar: false },
  { id: 2, x: -68, peakY: -156, endY: 4, rotate: 210, color: '#16A34A', w: 7, h: 11, delay: 0.05, isStar: false },
  { id: 3, x: -46, peakY: -172, endY: -14, rotate: -95, color: '#FACC15', w: 10, h: 10, delay: 0.03, isStar: true },
  { id: 4, x: -24, peakY: -182, endY: -20, rotate: 165, color: '#FFFFFF', w: 8, h: 5, delay: 0.06, isStar: false },
  { id: 5, x: 14, peakY: -186, endY: -18, rotate: -180, color: '#0EA5E9', w: 9, h: 6, delay: 0.02, isStar: false },
  { id: 6, x: 42, peakY: -170, endY: -8, rotate: 130, color: '#EC4899', w: 10, h: 10, delay: 0.04, isStar: true },
  { id: 7, x: 74, peakY: -152, endY: 10, rotate: -220, color: '#FACC15', w: 8, h: 5, delay: 0.07, isStar: false },
  { id: 8, x: 96, peakY: -124, endY: 20, rotate: 175, color: '#16A34A', w: 10, h: 5, delay: 0.03, isStar: false },
  { id: 9, x: -112, peakY: -96, endY: 32, rotate: 95, color: '#EC4899', w: 8, h: 5, delay: 0.09, isStar: false },
  { id: 10, x: -58, peakY: -138, endY: 8, rotate: -125, color: '#0EA5E9', w: 9, h: 9, delay: 0.08, isStar: true },
  { id: 11, x: -12, peakY: -162, endY: -4, rotate: 240, color: '#DC2626', w: 7, h: 10, delay: 0.07, isStar: false },
  { id: 12, x: 32, peakY: -154, endY: 2, rotate: -160, color: '#FFFFFF', w: 9, h: 9, delay: 0.09, isStar: true },
  { id: 13, x: 64, peakY: -134, endY: 16, rotate: 145, color: '#DC2626', w: 8, h: 5, delay: 0.08, isStar: false },
  { id: 14, x: 110, peakY: -98, endY: 34, rotate: -195, color: '#FACC15', w: 7, h: 10, delay: 0.1, isStar: false },
  { id: 15, x: -80, peakY: -114, endY: 24, rotate: 155, color: '#FFFFFF', w: 8, h: 8, delay: 0.11, isStar: true },
  { id: 16, x: 4, peakY: -144, endY: 6, rotate: -110, color: '#16A34A', w: 9, h: 5, delay: 0.1, isStar: false },
  { id: 17, x: 50, peakY: -118, endY: 22, rotate: 205, color: '#0EA5E9', w: 7, h: 9, delay: 0.12, isStar: false },
  { id: 18, x: -34, peakY: -126, endY: 18, rotate: -140, color: '#FACC15', w: 8, h: 5, delay: 0.11, isStar: false },
];

const ConfettiPaperBurst: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-40 w-0 h-0 overflow-visible"
  >
    {CONFETTI_PIECES.map((piece) => (
      <motion.span
        key={piece.id}
        initial={{ x: 0, y: 12, scale: 0.3, rotate: 0, opacity: 1 }}
        animate={{
          x: [0, piece.x * 0.72, piece.x],
          y: [12, piece.peakY, piece.endY],
          scale: [0.3, 1.12, 0.88],
          rotate: [0, piece.rotate * 0.65, piece.rotate],
          opacity: [1, 1, 0],
        }}
        transition={{
          duration: 2.35,
          delay: piece.delay + 0.14,
          times: [0, 0.42, 1],
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          position: 'absolute',
          width: piece.w,
          height: piece.h,
          backgroundColor: piece.isStar ? 'transparent' : piece.color,
          borderRadius: piece.isStar ? 0 : 2,
          boxShadow: piece.isStar ? undefined : '0 1px 3px rgba(0,0,0,0.14)',
        }}
      >
        {piece.isStar && (
          <svg viewBox="0 0 12 12" className="w-full h-full">
            <path
              d="M6 0 L7.4 4.6 L12 6 L7.4 7.4 L6 12 L4.6 7.4 L0 6 L4.6 4.6 Z"
              fill={piece.color}
            />
          </svg>
        )}
      </motion.span>
    ))}
  </div>
);

const UnboxingScene: React.FC<{
  theme: GiftTheme;
  stage: Exclude<PopupStage, 'pick'>;
  isDesktop: boolean;
}> = ({ theme, stage, isDesktop }) => {
  const isOpening = stage === 'opening';
  const showPriceTag = stage === 'capture' || stage === 'revealed';
  const isCodeReleased = stage === 'revealed';
  const uid = `unbox-${theme.id}`;
  const patternId = `${uid}-pat-${theme.id}`;

  return (
    <motion.div
      initial={{ x: isDesktop ? -175 : 0, opacity: 0.92 }}
      animate={{
        x: isOpening ? (isDesktop ? -175 : 0) : isDesktop ? -50 : -28,
        opacity: 1,
      }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex items-end justify-center pt-10 sm:pt-14 pb-1 sm:pb-2 select-none"
    >
      {/* Box Base + Rising 15% Off Tag + Centered Product Bottle */}
      <div className="relative z-20 w-[160px] sm:w-[224px] md:w-[260px]">
        {/* Warm Radiant Glow Behind Opened Gift Box */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.55, 0.8, 0.55], scale: [0.97, 1.04, 0.97] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-x-10 -inset-y-6 z-0 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 250, 224, 0.85) 0%, rgba(255, 232, 168, 0.42) 48%, rgba(255, 184, 102, 0) 75%)',
          }}
        />
        {/* Burst of colored paper confetti & sparkles when present opens */}
        <ConfettiPaperBurst />
        {/* Lifted/Settled Lid */}
        <motion.div
          initial={{ x: 0, y: -22, rotate: 0 }}
          animate={
            isOpening
              ? { x: 8, y: -94, rotate: 9 }
              : {
                  x: isDesktop ? 142 : 90,
                  y: isDesktop ? 94 : 60,
                  rotate: 4,
                }
          }
          transition={{ duration: isOpening ? 0.42 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
        >
          <DetachedLidSvg theme={theme} uid={`lid-${uid}`} />
        </motion.div>

        {/* Rising 15% Off Price Tag + Golden Ritual Product Side-by-Side Centered Inside Box */}
        <AnimatePresence>
          {showPriceTag && (
            <div className="relative z-20 mx-auto w-full -mb-[48px] sm:-mb-[68px] md:-mb-[80px] flex items-end justify-center gap-1.5 sm:gap-2.5 md:gap-3 pointer-events-none">
              {/* Chamfered White 15% Off Price Tag */}
              <motion.div
                key="gift-price-tag"
                initial={{ y: 74, opacity: 0, rotate: -3 }}
                animate={{ y: 0, opacity: 1, rotate: -3 }}
                exit={{ y: 38, opacity: 0 }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
                className="relative z-20 mb-[10px] sm:mb-[14px] md:mb-[16px] w-[82px] sm:w-[108px] md:w-[122px] shrink-0 flex flex-col items-center"
              >
                {/* Red V-Shaped Satin Ribbon Tails Tied at Brass Grommet */}
                <svg viewBox="0 0 96 74" className="w-[60px] h-[46px] sm:w-[76px] sm:h-[58px] -mb-[17px] sm:-mb-[22px] relative z-20 overflow-visible">
                  {/* Left Red Satin Tail */}
                  <path
                    d="M44 62 L21 20 L29 15 L49 58 Z"
                    fill="#B3171D"
                  />
                  <path
                    d="M44 62 L23 19 L26 17 L46 60 Z"
                    fill="#DC282F"
                    opacity="0.55"
                  />
                  {/* Right Red Satin Tail (taller) */}
                  <path
                    d="M48 61 L55 5 L63 11 L54 62 Z"
                    fill="#780D11"
                  />
                  <path
                    d="M49 61 L56 6 L60 9 L53 62 Z"
                    fill="#B3171D"
                  />
                  <path
                    d="M50 58 L57 10 L59 11 L52 59 Z"
                    fill="#DC282F"
                    opacity="0.5"
                  />
                  {/* Red Ribbon Knot Above Brass Eyelet */}
                  <rect x="42" y="53" width="12" height="12" rx="4" fill="#B3171D" />
                  <rect x="44" y="55" width="4" height="8" rx="2" fill="#DC282F" opacity="0.5" />
                </svg>

                {/* Chamfered Pure White Price Tag */}
                <div className="relative z-10 w-full drop-shadow-[0_14px_22px_rgba(30,18,6,0.22)]">
                  <div className="w-full bg-white border border-[#E5DFD3] px-1.5 sm:px-2.5 pt-2.5 sm:pt-3.5 pb-4.5 sm:pb-6 text-center [clip-path:polygon(16%_0%,84%_0%,100%_12%,100%_100%,0%_100%,0%_12%)]">
                    {/* Antique Brass Grommet */}
                    <span className="mx-auto mb-1.5 sm:mb-2 flex items-center justify-center w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-gradient-to-br from-[#C8A662] to-[#6B5022] shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#241A12]" />
                    </span>

                    <p className="text-[15px] sm:text-[20px] md:text-[23px] font-extrabold tracking-tight text-[#0A0A0A] leading-none tabular-nums">
                      15% off
                    </p>

                    <div className="w-8 sm:w-11 h-[1px] bg-[#0A0A0A]/30 mx-auto my-1.5 sm:my-2" />

                    <p className="text-[10px] sm:text-[12px] md:text-[13px] font-extrabold tracking-[0.2em] text-[#0E6B34] font-mono leading-none">
                      {isCodeReleased ? COUPON_CODE : '• • • •'}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Golden Ritual Product Bottle Nestled Inside Present Box (covered slightly at base, slightly smaller than tag) */}
              <motion.div
                key="gift-product-stick"
                initial={{ y: 80, opacity: 0, rotate: 3 }}
                animate={{ y: 0, opacity: 1, rotate: 3 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 1.08, ease: [0.16, 1, 0.3, 1], delay: 0.24 }}
                className="relative z-20 -mb-[8px] sm:-mb-[10px] md:-mb-[12px] w-[32px] sm:w-[40px] md:w-[46px] shrink-0 drop-shadow-[0_12px_18px_rgba(30,18,6,0.26)]"
              >
                <div
                  className="relative w-full aspect-[27/70] overflow-hidden"
                  style={{ borderRadius: '28% 28% 18% 18% / 7% 7% 3.5% 3.5%' }}
                >
                  <img
                    src="/assets/aistudio/3EFE93E6-4E72-4131-B4FA-523ECB1F3C7E_5f5a75d2.png"
                    alt="Golden Ritual Turmeric Dark Spot Remover"
                    className="absolute max-w-none select-none"
                    style={{
                      width: '373%',
                      height: 'auto',
                      left: '-134.3%',
                      top: '-24.9%',
                    }}
                  />
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Open Box Base + Rumpled Cream Tissue Paper */}
        <svg
          viewBox="0 0 220 185"
          className="relative z-30 w-full h-auto drop-shadow-[0_16px_18px_rgba(30,24,18,0.20)]"
        >
          <BoxPatternDefs prefix={uid} />
          <polygon points="30,36 190,36 196,52 24,52" fill={theme.lidRim} />
          <path
            d="M34 52 C38 28, 62 24, 78 38 C94 18, 128 20, 144 38 C162 25, 184 30, 186 52 Z"
            fill="#F6F2E8"
          />
          <path
            d="M44 52 C52 34, 76 32, 92 44 C108 30, 134 32, 150 45 C166 36, 178 40, 180 52 Z"
            fill="#EAE3D3"
            opacity="0.75"
          />
          <path
            d="M110 46 C106 32, 118 22, 126 28 C132 33, 122 44, 115 52 Z"
            fill={theme.ribbonMain}
          />
          <rect x="24" y="50" width="172" height="124" rx="4" fill={theme.boxFill} />
          <rect x="24" y="50" width="172" height="124" rx="4" fill={`url(#${patternId})`} />
          <rect x="24" y="50" width="172" height="6" fill="#000000" opacity="0.16" />
          <rect x="96" y="50" width="28" height="124" fill={theme.ribbonMain} />
          <rect x="100" y="50" width="5" height="124" fill={theme.ribbonLight} opacity="0.35" />
          <rect x="120" y="50" width="4" height="124" fill={theme.ribbonDark} opacity="0.35" />
          <circle cx="110" cy="70" r="2.4" fill="#D5B97A" opacity="0.9" />
        </svg>
      </div>
    </motion.div>
  );
};

interface CouponPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  unlockedLead: CouponLead | null;
  onUnlockSuccess: (lead: CouponLead) => void;
  onApplyAndShop: () => void;
}

export const CouponPopupModal: React.FC<CouponPopupModalProps> = ({
  isOpen,
  onClose,
  unlockedLead,
  onUnlockSuccess,
  onApplyAndShop,
}) => {
  const [selectedBox, setSelectedBox] = useState<GiftBoxId>('emerald');
  const [stage, setStage] = useState<PopupStage>('pick');
  const [formStep, setFormStep] = useState<FormStep>('name');
  const [hoveredBox, setHoveredBox] = useState<GiftBoxId | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSentStatus, setEmailSentStatus] = useState<'idle' | 'sent' | 'unconfigured' | 'failed'>('idle');
  const [secondsLeft, setSecondsLeft] = useState(FORM_TIMER_SECONDS);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    setCopied(false);
    setFormStep('name');
    setSecondsLeft(FORM_TIMER_SECONDS);
    if (unlockedLead) {
      setStage('revealed');
    } else {
      setStage('pick');
    }
  }, [isOpen, unlockedLead]);

  useEffect(() => {
    if (stage !== 'opening') return;
    const timer = window.setTimeout(() => {
      setSecondsLeft(FORM_TIMER_SECONDS);
      setStage(unlockedLead ? 'revealed' : 'capture');
    }, 520);
    return () => window.clearTimeout(timer);
  }, [stage, unlockedLead]);

  useEffect(() => {
    if (!isOpen || stage !== 'capture' || isSubmitting) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          window.setTimeout(() => onCloseRef.current(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isOpen, stage, isSubmitting]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const formattedTimer = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}`;
  const isTimerUrgent = secondsLeft <= 15;

  const activeTheme = GIFT_THEMES.find((t) => t.id === selectedBox) ?? GIFT_THEMES[0];

  const handlePickBox = (boxId: GiftBoxId) => {
    setSelectedBox(boxId);
    setFormStep('name');
    setErrorMsg(null);
    setStage('opening');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (formStep === 'name') {
      if (trimmedName.length < 2) {
        setErrorMsg('Please enter your name.');
        return;
      }
      setErrorMsg(null);
      setFormStep('email');
      return;
    }

    if (formStep === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
        setErrorMsg('Please enter a valid email address.');
        return;
      }
      setErrorMsg(null);
      setFormStep('phone');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/welcome-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        sent?: boolean;
        configured?: boolean;
      } | null;

      if (response.ok && data?.sent) {
        setEmailSentStatus('sent');
      } else if (response.ok && data?.configured === false) {
        setEmailSentStatus('unconfigured');
      } else {
        setEmailSentStatus('failed');
      }
    } catch {
      setEmailSentStatus('failed');
    } finally {
      setIsSubmitting(false);
    }

    onUnlockSuccess({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      unlockedAt: new Date().toISOString(),
    });
    setStage('revealed');
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(COUPON_CODE);
    } catch {
      // Fallback still shows Copied! confirmation
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gift-popup-heading"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: SLEEK_EASE }}
            className="relative z-10 font-sans antialiased w-[95vw] sm:w-[92vw] max-w-[1200px] min-h-[74dvh] sm:min-h-[78dvh] max-h-[94dvh] overflow-y-auto overflow-x-hidden rounded-[28px] sm:rounded-[34px] bg-gradient-to-b from-[#FFB866] to-[#FFA640] shadow-2xl border border-[#EA9438] flex flex-col justify-center"
          >
            {/* Top-Right Floating Close Button (saves vertical headroom) */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close popup"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/30 hover:bg-white/55 text-[#141414] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Stage Content */}
            <div className="relative z-20 w-full px-5 sm:px-12 md:px-16 py-7 sm:py-9 md:py-10">
              <AnimatePresence mode="wait">
                {stage === 'pick' ? (
                  <motion.div
                    key="stage-pick"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: SLEEK_EASE }}
                    className="flex flex-col items-center text-center"
                  >
                    <p className="font-sans text-[13px] sm:text-[15px] font-semibold uppercase tracking-[0.14em] text-[#141414]/80">
                      Golden Ritual Gift Draw
                    </p>
                    <h2
                      id="gift-popup-heading"
                      className="font-sans text-[34px] sm:text-[50px] md:text-[58px] font-bold tracking-[-0.025em] text-[#141414] leading-[1.06] mt-2 text-balance px-4 sm:px-0"
                    >
                      Three gifts. One is yours.
                    </h2>
                    <p className="font-sans text-[15px] sm:text-[18px] md:text-[20px] font-normal tracking-[-0.01em] text-[#141414]/85 mt-2.5 leading-[1.45] max-w-xl text-balance">
                      They each rattle a little differently. Pick the one that sounds right to you.
                    </p>

                    {/* Three Slightly Shaking Presents with Warm Luminous Glow Behind */}
                    <div className="relative mt-6 sm:mt-8 w-full max-w-[820px]">
                      {/* Wide Soft Ambient Halo Behind All Three Presents */}
                      <motion.div
                        aria-hidden="true"
                        animate={{ opacity: [0.65, 0.9, 0.65], scale: [0.98, 1.02, 0.98] }}
                        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="pointer-events-none absolute -inset-x-6 -inset-y-4 z-0 rounded-full blur-2xl"
                        style={{
                          background:
                            'radial-gradient(ellipse at center, rgba(255, 250, 224, 0.78) 0%, rgba(255, 234, 175, 0.45) 45%, rgba(255, 184, 102, 0) 74%)',
                        }}
                      />

                      <div className="relative z-10 grid grid-cols-3 gap-3 sm:gap-9 md:gap-12 items-end">
                        {GIFT_THEMES.map((theme, idx) => {
                          const isHovered = hoveredBox === theme.id;
                          return (
                            <motion.button
                              key={theme.id}
                              type="button"
                              aria-label={theme.label}
                              onMouseEnter={() => setHoveredBox(theme.id)}
                              onMouseLeave={() => setHoveredBox(null)}
                              onFocus={() => setHoveredBox(theme.id)}
                              onBlur={() => setHoveredBox(null)}
                              onClick={() => handlePickBox(theme.id)}
                              animate={
                                isHovered
                                  ? {
                                      rotate: theme.hoverRotate,
                                      y: [0, -3, 0, -2, 0],
                                    }
                                  : {
                                      rotate: theme.idleRotate,
                                      y: [0, -2, 0, -1, 0],
                                    }
                              }
                              transition={
                                isHovered
                                  ? {
                                      duration: theme.hoverDuration,
                                      repeat: Infinity,
                                      repeatDelay: 0.08,
                                      ease: 'easeInOut',
                                    }
                                  : {
                                      duration: theme.idleDuration,
                                      repeat: Infinity,
                                      repeatDelay: theme.idleDelay,
                                      ease: 'easeInOut',
                                    }
                              }
                              whileTap={{ scale: 0.96 }}
                              style={{ transformOrigin: '50% 92%' }}
                              className="group relative flex flex-col items-center rounded-2xl p-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                            >
                              {/* Individual Radiant Glow Directly Behind Each Present */}
                              <motion.span
                                aria-hidden="true"
                                animate={
                                  isHovered
                                    ? { opacity: 0.98, scale: 1.12 }
                                    : {
                                        opacity: [0.62, 0.88, 0.62],
                                        scale: [0.95, 1.04, 0.95],
                                      }
                                }
                                transition={
                                  isHovered
                                    ? { duration: 0.25, ease: 'easeOut' }
                                    : {
                                        duration: 3.2,
                                        delay: idx * 0.45,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                      }
                                }
                                className="pointer-events-none absolute -inset-3 sm:-inset-5 z-0 rounded-full blur-xl"
                                style={{
                                  background:
                                    'radial-gradient(circle, rgba(255, 253, 236, 0.95) 0%, rgba(255, 236, 178, 0.56) 46%, rgba(255, 196, 118, 0) 74%)',
                                }}
                              />
                              <span className="relative z-10 w-full block">
                                <ClosedGiftBoxSvg theme={theme} uid={`pick-${theme.id}`} />
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-5 sm:mt-7 flex flex-col items-center">
                      <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer font-sans bg-transparent px-2 py-1 text-sm sm:text-base font-medium tracking-[-0.01em] text-[#141414]/80 hover:text-[#141414] hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded"
                      >
                        No thanks, maybe later
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="stage-unboxing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24, ease: SLEEK_EASE }}
                    className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-8"
                  >
                    {/* Left Column: Site-Styled Rounded Form OR Revealed Rounded Buttons */}
                    <div className="md:col-span-5 order-2 md:order-1 flex flex-col justify-center text-left">
                      <AnimatePresence mode="wait">
                        {stage === 'opening' ? (
                          <div key="left-spacer" className="hidden md:block h-36" />
                        ) : stage === 'capture' ? (
                          <motion.div
                            key="left-capture"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.3, ease: SLEEK_EASE }}
                            className="w-full max-w-md mx-auto md:mx-0"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#141414]/80">
                                Your Gift From Golden Ritual
                              </p>
                              <span
                                role="timer"
                                aria-live="off"
                                aria-label={`${secondsLeft} seconds remaining to claim code`}
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] sm:text-xs font-bold tabular-nums transition-colors ${
                                  isTimerUrgent
                                    ? 'bg-[#9B191E] text-white'
                                    : 'bg-[#141414]/12 text-[#141414]'
                                }`}
                              >
                                <Clock className="w-3.5 h-3.5 shrink-0" />
                                <span>{formattedTimer} left</span>
                              </span>
                            </div>
                            <h2
                              id="gift-popup-heading"
                              className="text-[24px] sm:text-[34px] md:text-[38px] font-medium tracking-tight text-[#141414] leading-[1.1] mt-1"
                            >
                              You unwrapped{' '}
                              <span className="italic font-normal">15% off.</span>
                            </h2>
                            <p className="text-xs sm:text-[15px] text-[#141414]/85 mt-1.5 sm:mt-2 leading-relaxed">
                              {formStep === 'name'
                                ? 'Enter your name to get started.'
                                : formStep === 'email'
                                ? 'Now enter your email address.'
                                : 'Last step — enter your phone number to reveal your code.'}
                            </p>

                            {/* Subtle 3-Step Progress Bars */}
                            <div
                              aria-label={`Step ${
                                formStep === 'name' ? 1 : formStep === 'email' ? 2 : 3
                              } of 3`}
                              className="mt-3 sm:mt-4 flex items-center gap-2"
                            >
                              {(['name', 'email', 'phone'] as const).map((stepKey, idx) => {
                                const currentIdx =
                                  formStep === 'name' ? 0 : formStep === 'email' ? 1 : 2;
                                const isDoneOrActive = idx <= currentIdx;
                                return (
                                  <span
                                    key={stepKey}
                                    className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                                      isDoneOrActive ? 'bg-[#141414]' : 'bg-[#141414]/20'
                                    }`}
                                  />
                                );
                              })}
                            </div>

                            <form onSubmit={handleSubmit} noValidate className="mt-3.5 sm:mt-4 space-y-3">
                              <AnimatePresence mode="wait">
                                {formStep === 'name' && (
                                  <motion.div
                                    key="step-name"
                                    initial={{ opacity: 0, x: 14 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -14 }}
                                    transition={{ duration: 0.2, ease: SLEEK_EASE }}
                                  >
                                    <label
                                      htmlFor="gift-lead-name"
                                      className="block text-xs font-semibold text-[#141414] mb-1 pl-1"
                                    >
                                      1. Name
                                    </label>
                                    <div className="liquid-glass-pill rounded-full">
                                      <input
                                        id="gift-lead-name"
                                        type="text"
                                        required
                                        autoFocus
                                        autoComplete="name"
                                        value={name}
                                        onChange={(e) => {
                                          setName(e.target.value);
                                          if (errorMsg) setErrorMsg(null);
                                        }}
                                        placeholder="Your name"
                                        className="relative z-10 w-full rounded-full bg-transparent px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-[15px] font-medium text-[#141414] placeholder:text-[#141414]/60 focus:outline-none"
                                      />
                                    </div>
                                  </motion.div>
                                )}

                                {formStep === 'email' && (
                                  <motion.div
                                    key="step-email"
                                    initial={{ opacity: 0, x: 14 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -14 }}
                                    transition={{ duration: 0.2, ease: SLEEK_EASE }}
                                  >
                                    <label
                                      htmlFor="gift-lead-email"
                                      className="block text-xs font-semibold text-[#141414] mb-1 pl-1"
                                    >
                                      2. Email
                                    </label>
                                    <div className="liquid-glass-pill rounded-full">
                                      <input
                                        id="gift-lead-email"
                                        type="email"
                                        required
                                        autoFocus
                                        autoComplete="email"
                                        value={email}
                                        onChange={(e) => {
                                          setEmail(e.target.value);
                                          if (errorMsg) setErrorMsg(null);
                                        }}
                                        placeholder="you@example.com"
                                        className="relative z-10 w-full rounded-full bg-transparent px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-[15px] font-medium text-[#141414] placeholder:text-[#141414]/60 focus:outline-none"
                                      />
                                    </div>
                                  </motion.div>
                                )}

                                {formStep === 'phone' && (
                                  <motion.div
                                    key="step-phone"
                                    initial={{ opacity: 0, x: 14 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -14 }}
                                    transition={{ duration: 0.2, ease: SLEEK_EASE }}
                                  >
                                    <label
                                      htmlFor="gift-lead-phone"
                                      className="block text-xs font-semibold text-[#141414] mb-1 pl-1"
                                    >
                                      3. Phone Number
                                    </label>
                                    <div className="liquid-glass-pill rounded-full">
                                      <input
                                        id="gift-lead-phone"
                                        type="tel"
                                        required
                                        autoFocus
                                        autoComplete="tel"
                                        value={phone}
                                        onChange={(e) => {
                                          setPhone(e.target.value);
                                          if (errorMsg) setErrorMsg(null);
                                        }}
                                        placeholder="(555) 234-5678"
                                        className="relative z-10 w-full rounded-full bg-transparent px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-[15px] font-medium text-[#141414] placeholder:text-[#141414]/60 focus:outline-none"
                                      />
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>

                              {errorMsg && (
                                <p
                                  role="alert"
                                  className="inline-block rounded-full bg-white/95 px-4 py-1 text-xs font-semibold text-[#9B191E]"
                                >
                                  {errorMsg}
                                </p>
                              )}

                              <div className="pt-0.5 flex items-center gap-2.5">
                                {formStep !== 'name' && (
                                  <button
                                    type="button"
                                    aria-label="Go back"
                                    onClick={() => {
                                      setErrorMsg(null);
                                      setFormStep(formStep === 'phone' ? 'email' : 'name');
                                    }}
                                    className="h-[44px] w-[44px] sm:h-[48px] sm:w-[48px] shrink-0 rounded-full bg-white/40 hover:bg-white/65 text-[#141414] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                                  >
                                    <ArrowLeft className="w-4 h-4" />
                                  </button>
                                )}
                                <button
                                  type="submit"
                                  disabled={isSubmitting}
                                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] text-white px-6 py-3 text-sm sm:text-[15px] font-semibold hover:bg-[#2E2C2A] disabled:opacity-70 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                                >
                                  {formStep === 'phone' ? (
                                    <span>{isSubmitting ? 'Sending...' : 'Reveal My Code'}</span>
                                  ) : (
                                    <>
                                      <span>Next</span>
                                      <ArrowRight className="w-4 h-4" />
                                    </>
                                  )}
                                </button>
                              </div>
                            </form>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="left-revealed"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.3, ease: SLEEK_EASE }}
                            className="w-full max-w-md mx-auto md:mx-0"
                          >
                            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#141414]/80">
                              Your Gift From Golden Ritual
                            </p>
                            <h2
                              id="gift-popup-heading"
                              className="text-[26px] sm:text-[38px] md:text-[42px] font-medium tracking-tight text-[#141414] leading-[1.08] mt-1.5"
                            >
                              You unwrapped{' '}
                              <span className="italic font-normal">15% off.</span>
                            </h2>
                            <p className="text-xs sm:text-[15px] text-[#141414]/85 mt-2 leading-relaxed max-w-sm">
                              Use code{' '}
                              <strong className="font-semibold text-[#141414] font-mono">
                                {COUPON_CODE}
                              </strong>{' '}
                              at checkout for 15% off everything in the shop.
                            </p>
                            {emailSentStatus === 'sent' && (unlockedLead?.email || email) && (
                              <p className="text-xs sm:text-[13px] font-medium text-[#141414]/85 mt-2 leading-relaxed max-w-sm">
                                We also sent your welcome message &amp; 20% off subscription offer to{' '}
                                <span className="font-semibold text-[#141414]">
                                  {unlockedLead?.email || email}
                                </span>
                                .
                              </p>
                            )}

                            <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={handleCopyCode}
                                className="min-w-[136px] inline-flex items-center justify-center gap-1.5 rounded-full border border-black/15 bg-white px-5 py-3 text-sm sm:text-[15px] font-semibold text-[#141414] hover:bg-[#F5F1EC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                              >
                                {copied ? (
                                  <>
                                    <Check className="w-4 h-4 text-[#1F8A5B]" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-4 h-4" />
                                    <span>Copy Code</span>
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={onApplyAndShop}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] text-white px-6 py-3 text-sm sm:text-[15px] font-semibold hover:bg-[#2E2C2A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                              >
                                <ShoppingBag className="w-4 h-4" />
                                <span>Add to Cart</span>
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Right Column: Unboxing Animation (Lid Lifts -> Moves Beside Box -> Tag Rises) */}
                    <div className="md:col-span-7 order-1 md:order-2 flex items-center justify-center">
                      <UnboxingScene
                        theme={activeTheme}
                        stage={stage}
                        isDesktop={isDesktop}
                      />
                    </div>

                    {/* Compact Revealed Code Centered at Bottom Middle */}
                    {stage === 'revealed' && (
                      <motion.div
                        key="bottom-revealed-code"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: SLEEK_EASE }}
                        className="order-3 md:col-span-12 flex justify-center mt-1 sm:mt-3"
                      >
                        <button
                          type="button"
                          onClick={handleCopyCode}
                          aria-label={`Copy coupon code ${COUPON_CODE}`}
                          className="inline-flex items-center gap-2 rounded-full bg-white/95 hover:bg-white border border-black/10 px-4 py-1.5 shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                        >
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#141414]/55">
                            Code
                          </span>
                          <span className="text-sm sm:text-[15px] font-extrabold tracking-[0.18em] text-[#0E6B34] leading-none font-mono">
                            {COUPON_CODE}
                          </span>
                        </button>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
