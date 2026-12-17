'use client';

import React, { memo, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import clientSarah from '@/src/assets/images/client_testimonial_sarah_1797517325595.jpg';
import heroPortrait from '@/src/assets/images/hero_beauty_portrait_1797516752043.jpg';
import transformPortrait from '@/src/assets/images/transform_beauty_closeup_1797516753181.jpg';
import clinicLobby from '@/src/assets/images/clinic_luxury_lobby_1797516751957.jpg';
import serviceGlowFacial from '@/src/assets/images/service_glow_facial_1797517325917.jpg';
import serviceBotoxFillers from '@/src/assets/images/service_botox_fillers_1797517327903.jpg';
import serviceLaserCare from '@/src/assets/images/service_laser_care_1797517327483.jpg';

interface GalleryItem {
  id: string;
  title: string;
  tag: string;
  serviceId: string;
  caption: string;
  photo: StaticImageData;
  objectPos?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-glow',
    title: 'Botanical Serum Glow',
    tag: 'Radiance Ritual',
    serviceId: 'facial-hydration',
    caption: 'Golden-hour botanical hydration droplets for mirror-smooth luminosity.',
    photo: serviceGlowFacial,
    objectPos: 'center',
  },
  {
    id: 'g-lobby',
    title: 'Velora Marble Lounge',
    tag: 'Clinic Sanctuary',
    serviceId: 'facial-hydration',
    caption: 'Sunlit marble architecture designed for calm, unhurried care.',
    photo: clinicLobby,
    objectPos: '40% 50%',
  },
  {
    id: 'g-elixirs',
    title: 'Rose-Gold Elixirs',
    tag: 'Precision Care',
    serviceId: 'botox-fillers',
    caption: 'Medical-grade bio-serums and bespoke facial artistry.',
    photo: serviceBotoxFillers,
    objectPos: 'center',
  },
  {
    id: 'g-laser',
    title: 'Luminous Laser Suite',
    tag: 'Advanced Tech',
    serviceId: 'laser-hair-removal',
    caption: 'Cooling rose-light wavelengths tailored gently for every tone.',
    photo: serviceLaserCare,
    objectPos: 'center',
  },
  {
    id: 'g-transform',
    title: 'Silk Facial Ritual',
    tag: 'Skin Renewal',
    serviceId: 'skin-rejuvenation',
    caption: 'Restorative touch wrapped in serene botanical comfort.',
    photo: transformPortrait,
    objectPos: '55% 25%',
  },
  {
    id: 'g-radiance',
    title: 'Sunlit Skin Radiance',
    tag: 'Natural Results',
    serviceId: 'skin-rejuvenation',
    caption: 'Fresh, healthy skin luminosity with zero downtime.',
    photo: heroPortrait,
    objectPos: '45% 20%',
  },
  {
    id: 'g-confidence',
    title: 'Confidence Restored',
    tag: 'Client Glow',
    serviceId: 'facial-hydration',
    caption: 'Timeless elegance and effortless radiance after every visit.',
    photo: clientSarah,
    objectPos: 'top',
  },
];

function getPoseForOffset(rel: number) {
  switch (rel) {
    case 0:
      return {
        transform: 'translate3d(0px, 0px, 0px) rotate(0deg) scale(1)',
        opacity: 1,
        zIndex: 30,
      };
    case 1:
      return {
        transform: 'translate3d(38px, 8px, 0px) rotate(6deg) scale(0.92)',
        opacity: 0.94,
        zIndex: 25,
      };
    case -1:
      return {
        transform: 'translate3d(-38px, 8px, 0px) rotate(-6deg) scale(0.92)',
        opacity: 0.94,
        zIndex: 25,
      };
    case 2:
      return {
        transform: 'translate3d(68px, 16px, 0px) rotate(10deg) scale(0.84)',
        opacity: 0.68,
        zIndex: 20,
      };
    case -2:
      return {
        transform: 'translate3d(-68px, 16px, 0px) rotate(-10deg) scale(0.84)',
        opacity: 0.68,
        zIndex: 20,
      };
    case 3:
      return {
        transform: 'translate3d(84px, 22px, 0px) rotate(12deg) scale(0.76)',
        opacity: 0,
        zIndex: 10,
      };
    default:
      return {
        transform: 'translate3d(-84px, 22px, 0px) rotate(-12deg) scale(0.76)',
        opacity: 0,
        zIndex: 10,
      };
  }
}

export const GallerySection = memo(function GallerySection({
  onBookAppointment,
}: {
  onBookAppointment: (serviceId?: string) => void;
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);

  const frontCardRef = useRef<HTMLDivElement | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number; captured: boolean } | null>(null);
  const movedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const stepGallery = (dir: 1 | -1) => {
    setGalleryIdx((prev) => (prev + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const resetFrontCardStyle = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = frontCardRef.current;
    if (!el) return;
    el.style.transition =
      'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease';
    el.style.transform = getPoseForOffset(0).transform;
  };

  return (
    <section
      id="gallery"
      className="perf-section relative bg-gradient-to-b from-white via-[#FDF2F7] to-[#FDF5F8] pt-3 pb-6 px-4 overflow-hidden"
    >
      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          <h2 className="font-serif text-[22px] font-bold text-[#2D1B22] tracking-[-0.01em]">
            Our Gallery
          </h2>
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
        </div>
        <p className="mt-0.5 text-[12.5px] font-medium text-[#4E3741]">
          Swipe smoothly or tap a card to explore
        </p>
      </div>

      {/* Smooth Symmetric GPU Coverflow Card Stage */}
      <div className="relative mt-4 h-[312px] flex items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle,rgba(255,202,224,0.68)_0%,rgba(255,202,224,0)_70%)]"
        />

        <button
          type="button"
          onClick={() => stepGallery(-1)}
          aria-label="Previous gallery photo"
          className="absolute left-0.5 top-1/2 -translate-y-1/2 z-40 w-8 h-8 rounded-full bg-white/90 border border-[#F0D4E0] shadow-sm flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => stepGallery(1)}
          aria-label="Next gallery photo"
          className="absolute right-0.5 top-1/2 -translate-y-1/2 z-40 w-8 h-8 rounded-full bg-white/90 border border-[#F0D4E0] shadow-sm flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="relative w-[240px] h-[288px]">
          {GALLERY_ITEMS.map((item, idx) => {
            const total = GALLERY_ITEMS.length;
            let rel = (idx - galleryIdx + total) % total;
            if (rel > total / 2) rel -= total;

            const isFront = rel === 0;
            const isVisible = Math.abs(rel) <= 2;
            const pose = getPoseForOffset(rel);

            return (
              <div
                key={item.id}
                ref={isFront ? frontCardRef : undefined}
                style={{
                  zIndex: pose.zIndex,
                  transform: pose.transform,
                  opacity: pose.opacity,
                  transformOrigin: 'center bottom',
                  transition:
                    'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease',
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
                onPointerDown={(e) => {
                  if (!isFront) return;
                  pointerStartRef.current = { x: e.clientX, y: e.clientY, captured: false };
                  movedRef.current = false;
                }}
                onPointerMove={(e) => {
                  const start = pointerStartRef.current;
                  if (!isFront || !start) return;
                  const dxRaw = e.clientX - start.x;
                  const dyRaw = e.clientY - start.y;
                  if (!start.captured) {
                    if (Math.abs(dyRaw) > Math.abs(dxRaw) && Math.abs(dyRaw) > 6) {
                      pointerStartRef.current = null;
                      return;
                    }
                    if (Math.abs(dxRaw) > 8 && Math.abs(dxRaw) > Math.abs(dyRaw)) {
                      start.captured = true;
                      if (frontCardRef.current) {
                        frontCardRef.current.style.transition = 'none';
                      }
                    } else {
                      return;
                    }
                  }
                  const dx = Math.max(-140, Math.min(140, dxRaw));
                  movedRef.current = true;
                  if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
                  rafRef.current = requestAnimationFrame(() => {
                    if (frontCardRef.current) {
                      frontCardRef.current.style.transform = `translate3d(${dx}px, -2px, 0px) rotate(${(dx * 0.05).toFixed(2)}deg) scale(1.01)`;
                    }
                  });
                }}
                onPointerUp={(e) => {
                  const start = pointerStartRef.current;
                  if (!isFront || !start) return;
                  const dx = e.clientX - start.x;
                  pointerStartRef.current = null;
                  resetFrontCardStyle();
                  if (start.captured && Math.abs(dx) > 36) {
                    stepGallery(dx < 0 ? 1 : -1);
                  } else if (!movedRef.current) {
                    setActiveGalleryItem(item);
                  }
                }}
                onPointerCancel={() => {
                  pointerStartRef.current = null;
                  resetFrontCardStyle();
                }}
                onClick={() => {
                  if (!isFront && isVisible) {
                    setGalleryIdx(idx);
                  }
                }}
                className={`absolute inset-0 rounded-[24px] overflow-hidden border-2 border-white bg-white select-none touch-pan-y cursor-pointer ${
                  isFront
                    ? 'will-change-transform shadow-[0_12px_24px_-10px_rgba(224,61,130,0.3)]'
                    : 'shadow-[0_6px_14px_-8px_rgba(160,65,105,0.2)]'
                }`}
              >
                <Image
                  src={item.photo}
                  alt={item.title}
                  fill
                  loading={isVisible ? 'eager' : 'lazy'}
                  quality={75}
                  sizes="240px"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: item.objectPos || 'center' }}
                  className="object-cover pointer-events-none"
                />

                <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-semibold text-[#C63872] shadow-xs">
                    {item.tag}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/95 text-[10px] font-bold text-[#2D1B22] tabular-nums shadow-xs">
                    {String(idx + 1).padStart(2, '0')} / {String(GALLERY_ITEMS.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="absolute inset-x-2.5 bottom-2.5 rounded-[16px] bg-white/95 border border-white px-3 py-2 shadow-sm pointer-events-none">
                  <h3 className="font-serif text-[14.5px] font-bold text-[#2D1B22] leading-tight truncate">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[10.5px] font-medium text-[#5C4750] truncate">
                    {item.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 7 Luminous Dot Indicators */}
      <div className="relative z-10 mt-3 flex items-center justify-center gap-1.5">
        {GALLERY_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            aria-label={`View gallery card ${idx + 1}: ${item.title}`}
            onClick={() => setGalleryIdx(idx)}
            className={`h-2 rounded-full transition-transform duration-200 cursor-pointer ${
              idx === galleryIdx
                ? 'w-6 bg-gradient-to-r from-[#E45C91] to-[#C63872]'
                : 'w-2 bg-[#E5C6D4] hover:bg-[#D49EB6]'
            }`}
          />
        ))}
      </div>

      {/* Gallery Lightbox Modal */}
      {activeGalleryItem && (
        <div
          className="fixed inset-0 z-50 bg-[#2D1B22]/55 flex justify-center items-center p-4"
          onClick={() => setActiveGalleryItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] bg-white rounded-[24px] overflow-hidden shadow-2xl border border-[#F5DCE6] animate-pop-in"
          >
            <div className="relative h-[220px] w-full">
              <Image
                src={activeGalleryItem.photo}
                alt={activeGalleryItem.title}
                fill
                quality={75}
                sizes="360px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveGalleryItem(null)}
                aria-label="Close gallery preview"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white text-[#2D1B22] shadow-md flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute left-3 bottom-3 px-2.5 py-0.5 rounded-full bg-white text-[10.5px] font-semibold text-[#C63872]">
                {activeGalleryItem.tag}
              </span>
            </div>

            <div className="p-4 text-left">
              <h3 className="font-serif text-[20px] font-semibold text-[#2D1B22]">
                {activeGalleryItem.title}
              </h3>
              <p className="mt-1 text-[13px] leading-[1.5] text-[#4E3741]">
                {activeGalleryItem.caption}
              </p>

              <button
                type="button"
                onClick={() => {
                  const sid = activeGalleryItem.serviceId;
                  setActiveGalleryItem(null);
                  onBookAppointment(sid);
                }}
                className="mt-4 w-full min-h-[42px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>Book This Experience</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});
