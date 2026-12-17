'use client';

import React, { memo, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Columns2,
  MoveHorizontal,
  Sparkles,
} from 'lucide-react';
import baGlowFacial from '@/src/assets/images/before_after_glow_facial_1797523046927.jpg';
import baBotoxSmooth from '@/src/assets/images/before_after_botox_smooth_1797523045921.jpg';
import baLipContour from '@/src/assets/images/before_after_lip_contour_1797523046611.jpg';
import baLaserClarity from '@/src/assets/images/before_after_laser_clarity_1797523046031.jpg';
import baUndereyeLift from '@/src/assets/images/before_after_undereye_lift_1797523047279.jpg';

interface BeforeAfterCase {
  id: string;
  title: string;
  shortTitle: string;
  serviceId: string;
  timeframe: string;
  summary: string;
  photo: StaticImageData;
}

const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'case-glow',
    title: 'Hydra Glass-Skin Glow',
    shortTitle: 'Glass Skin',
    serviceId: 'facial-hydration',
    timeframe: 'After 1 Session',
    summary:
      'Deep hyaluronic barrier restoration for mirror-luminous radiance and refined pores.',
    photo: baGlowFacial,
  },
  {
    id: 'case-botox',
    title: 'Expression Line Smoothing',
    shortTitle: 'Smooth Lift',
    serviceId: 'botox-fillers',
    timeframe: '14 Days Post-Care',
    summary:
      'Micro-precision relaxing protocol softening forehead & eye lines with natural expression.',
    photo: baBotoxSmooth,
  },
  {
    id: 'case-lips',
    title: 'Natural Lip & Contour Harmony',
    shortTitle: 'Lip Harmony',
    serviceId: 'botox-fillers',
    timeframe: 'Immediate Result',
    summary: 'Subtle hydration balancing symmetry and velvet volume with zero stiffness.',
    photo: baLipContour,
  },
  {
    id: 'case-laser',
    title: 'Laser Pigment & Tone Clarity',
    shortTitle: 'Laser Clarity',
    serviceId: 'laser-hair-removal',
    timeframe: 'After 2 Sessions',
    summary:
      'Targeted wavelength renewal fading sunspots and redness for porcelain evenness.',
    photo: baLaserClarity,
  },
  {
    id: 'case-undereye',
    title: 'Under-Eye Brightening & Lift',
    shortTitle: 'Eye Renewal',
    serviceId: 'skin-rejuvenation',
    timeframe: 'After 1 Session',
    summary:
      'Collagen bio-revitalization brightening dark shadows and smoothing delicate creases.',
    photo: baUndereyeLift,
  },
];

export const BeforeAfterSection = memo(function BeforeAfterSection({
  onBookAppointment,
}: {
  onBookAppointment: (serviceId?: string) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'slider' | 'split'>('slider');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const afterLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const currentCase = BEFORE_AFTER_CASES[activeIdx];

  const applySliderPercent = (pct: number) => {
    const clamped = Math.max(6, Math.min(94, pct));
    if (afterLayerRef.current) {
      afterLayerRef.current.style.clipPath = `inset(0 0 0 ${clamped}%)`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${clamped}%`;
    }
  };

  const updateFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => applySliderPercent(pct));
  };

  const selectCase = (idx: number) => {
    const wrapped = (idx + BEFORE_AFTER_CASES.length) % BEFORE_AFTER_CASES.length;
    setActiveIdx(wrapped);
    applySliderPercent(50);
  };

  return (
    <section
      id="results"
      className="perf-section relative py-6 px-4 bg-gradient-to-b from-white via-[#FDF4F8] to-white overflow-hidden"
    >
      <div className="relative z-10 text-center">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FDF0F5] border border-[#F5D6E3] mb-1.5">
          <Sparkles className="w-3 h-3 text-[#D14F82]" />
          <span className="text-[10.5px] font-semibold text-[#7A3D56]">
            Clinical Proof · 5 Real Cases
          </span>
        </div>

        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          <h2 className="font-serif text-[22px] font-bold text-[#2D1B22] tracking-[-0.01em]">
            Before &amp; <span className="italic text-[#C84E7D]">After</span>
          </h2>
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
        </div>
        <p className="mt-0.5 text-[12.5px] font-medium text-[#4E3741]">
          Slide across to reveal luminous, natural transformations
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="relative z-10 mt-3.5 flex justify-center">
        <div className="inline-flex rounded-full bg-[#FDF0F5] border border-[#F2D7E3] p-0.5">
          <button
            type="button"
            onClick={() => setViewMode('slider')}
            className={`px-3.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
              viewMode === 'slider'
                ? 'bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white shadow-xs'
                : 'text-[#5C4750] hover:text-[#2D1B22]'
            }`}
          >
            <MoveHorizontal className="w-3 h-3" />
            <span>Interactive Reveal</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`px-3.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
              viewMode === 'split'
                ? 'bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white shadow-xs'
                : 'text-[#5C4750] hover:text-[#2D1B22]'
            }`}
          >
            <Columns2 className="w-3 h-3" />
            <span>Side by Side</span>
          </button>
        </div>
      </div>

      {/* Main Cinematic Comparison Card */}
      <div className="relative z-10 mt-3 rounded-[26px] bg-white border border-[#F2D5E1] shadow-[0_10px_24px_-12px_rgba(190,60,110,0.24)] overflow-hidden">
        {viewMode === 'slider' ? (
          <div
            ref={stageRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            className="relative w-full h-[300px] select-none touch-pan-y cursor-ew-resize overflow-hidden bg-[#F9EDF2]"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <Image
                src={currentCase.photo}
                alt={`${currentCase.title} before treatment`}
                width={800}
                height={533}
                loading="lazy"
                quality={75}
                sizes="420px"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-y-0 left-0 w-[202%] max-w-none h-full object-cover object-left"
              />
            </div>

            <div
              ref={afterLayerRef}
              style={{ clipPath: 'inset(0 0 0 50%)' }}
              className="absolute inset-0 overflow-hidden pointer-events-none"
            >
              <Image
                src={currentCase.photo}
                alt={`${currentCase.title} after treatment`}
                width={800}
                height={533}
                loading="lazy"
                quality={75}
                sizes="420px"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-y-0 right-0 w-[202%] max-w-none h-full object-cover object-right"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#2D1B22]/24 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#2D1B22]/28 to-transparent"
            />

            <div
              ref={dividerRef}
              style={{ left: '50%' }}
              className="pointer-events-none absolute inset-y-0 -translate-x-1/2 z-20 flex flex-col items-center justify-center"
            >
              <div className="w-[2px] h-full bg-white shadow-sm" />
              <div className="absolute top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border-2 border-[#E45C91] shadow-md flex items-center justify-center text-[#C63872]">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            <div className="pointer-events-none absolute top-3 inset-x-3 z-20 flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-[#2D1B22]/65 text-white text-[10.5px] font-semibold tracking-wide">
                Before
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[10.5px] font-semibold tracking-wide shadow-xs">
                After · {currentCase.timeframe}
              </span>
            </div>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-white/95 border border-white rounded-full px-2 py-1 shadow-sm">
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => applySliderPercent(92)}
                className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-[#5C4750] hover:text-[#2D1B22] cursor-pointer"
              >
                Full Before
              </button>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => applySliderPercent(50)}
                className="px-2.5 py-0.5 rounded-full bg-[#FDF0F5] text-[10px] font-semibold text-[#C63872] cursor-pointer"
              >
                50 / 50
              </button>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => applySliderPercent(8)}
                className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-[#5C4750] hover:text-[#2D1B22] cursor-pointer"
              >
                Full After
              </button>
            </div>
          </div>
        ) : (
          <div className="relative w-full aspect-[3/2] bg-[#F9EDF2] overflow-hidden">
            <Image
              src={currentCase.photo}
              alt={`${currentCase.title} before and after comparison`}
              fill
              loading="lazy"
              quality={75}
              sizes="400px"
              decoding="async"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div className="pointer-events-none absolute top-3 inset-x-3 flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-[#2D1B22]/65 text-white text-[10.5px] font-semibold">
                Before
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[10.5px] font-semibold shadow-xs">
                After · {currentCase.timeframe}
              </span>
            </div>
          </div>
        )}

        {/* Case Details & Direct Booking Strip */}
        <div className="p-3.5 bg-white flex items-center justify-between gap-3 border-t border-[#F6E4EC]">
          <div className="min-w-0">
            <h3 className="font-serif text-[16px] font-bold text-[#2D1B22] leading-tight truncate">
              {currentCase.title}
            </h3>
            <p className="mt-0.5 text-[11.5px] leading-[1.4] text-[#4E3741] line-clamp-2">
              {currentCase.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookAppointment(currentCase.serviceId)}
            className="shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[11.5px] font-semibold inline-flex items-center gap-1 shadow-xs hover:brightness-105 active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
          >
            <span>Book</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Side-to-Side Navigation Arrows + Case Counter */}
      <div className="relative z-10 mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => selectCase(activeIdx - 1)}
          aria-label="Previous case"
          className="w-9 h-9 rounded-full bg-white border border-[#F0D4E0] shadow-xs flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[11.5px] font-bold text-[#2D1B22] tabular-nums">
            0{activeIdx + 1} / 0{BEFORE_AFTER_CASES.length}
          </span>
          <span className="text-[11px] font-medium text-[#5C4750]">
            · {currentCase.shortTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={() => selectCase(activeIdx + 1)}
          aria-label="Next case"
          className="w-9 h-9 rounded-full bg-white border border-[#F0D4E0] shadow-xs flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer shrink-0"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 5 Case Visual Thumbnails Strip */}
      <div className="relative z-10 mt-2.5 grid grid-cols-5 gap-1.5">
        {BEFORE_AFTER_CASES.map((item, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectCase(idx)}
              className={`group rounded-2xl p-1 text-center transition-transform duration-150 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-b from-[#FFF5F9] to-[#FCE3EE] border-2 border-[#D14F82] shadow-sm scale-[1.03]'
                  : 'bg-white border border-[#F2DCE5] hover:border-[#E5B4C9]'
              }`}
            >
              <div className="relative h-12 w-full rounded-xl overflow-hidden">
                <Image
                  src={item.photo}
                  alt={item.shortTitle}
                  fill
                  loading="lazy"
                  quality={55}
                  sizes="76px"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <span
                className={`mt-1 block text-[9.5px] leading-tight font-semibold truncate ${
                  isSelected ? 'text-[#C62B6C]' : 'text-[#4E3741]'
                }`}
              >
                {item.shortTitle}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
});
