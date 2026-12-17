'use client';

import React, { memo, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Check, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import heroPortrait from '@/src/assets/images/hero_beauty_portrait_1797516752043.jpg';
import transformPortrait from '@/src/assets/images/transform_beauty_closeup_1797516753181.jpg';
import clinicLobby from '@/src/assets/images/clinic_luxury_lobby_1797516751957.jpg';
import serviceGlowFacial from '@/src/assets/images/service_glow_facial_1797517325917.jpg';
import serviceBotoxFillers from '@/src/assets/images/service_botox_fillers_1797517327903.jpg';
import serviceLaserCare from '@/src/assets/images/service_laser_care_1797517327483.jpg';

interface PricingTier {
  id: string;
  serviceId: string;
  name: string;
  price: string;
  period: string;
  duration: string;
  highlights: string[];
  badge?: string;
  photo: StaticImageData;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'glow-facial',
    serviceId: 'facial-hydration',
    name: 'Glow Facial',
    price: '$120',
    period: '/ session',
    duration: '45 min',
    highlights: ['Hyaluronic infusion', 'LED radiance therapy'],
    photo: serviceGlowFacial,
  },
  {
    id: 'botox-fillers',
    serviceId: 'botox-fillers',
    name: 'Botox & Fillers',
    price: '$350',
    period: '/ session',
    duration: '30 min',
    highlights: ['Precision contouring', 'Natural expression'],
    badge: 'Popular',
    photo: serviceBotoxFillers,
  },
  {
    id: 'laser-care',
    serviceId: 'laser-hair-removal',
    name: 'Laser Care',
    price: '$180',
    period: '/ session',
    duration: '40 min',
    highlights: ['Dual cooling tip', 'All skin tones'],
    photo: serviceLaserCare,
  },
  {
    id: 'skin-rejuvenation',
    serviceId: 'skin-rejuvenation',
    name: 'Skin Rejuvenation',
    price: '$240',
    period: '/ session',
    duration: '50 min',
    highlights: ['Collagen renewal', 'Texture refinement'],
    photo: heroPortrait,
  },
  {
    id: 'body-sculpting',
    serviceId: 'body-contouring',
    name: 'Body Sculpting',
    price: '$290',
    period: '/ session',
    duration: '60 min',
    highlights: ['Firming lift', 'Zero downtime'],
    badge: 'VIP',
    photo: clinicLobby,
  },
  {
    id: 'radiance-peel',
    serviceId: 'facial-hydration',
    name: 'Radiance Peel',
    price: '$150',
    period: '/ session',
    duration: '35 min',
    highlights: ['Botanical polish', 'Instant glass glow'],
    photo: transformPortrait,
  },
];

export const PricingSection = memo(function PricingSection({
  onBookAppointment,
}: {
  onBookAppointment: (serviceId?: string) => void;
}) {
  const [selectedPricingId, setSelectedPricingId] = useState<string>('botox-fillers');
  const pricingScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollPricing = (direction: 'prev' | 'next') => {
    const el = pricingScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === 'next' ? 185 : -185, behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="perf-section pt-6 pb-4 bg-white">
      <div className="px-4 text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          <h2 className="font-serif text-[22px] font-bold text-[#2D1B22] tracking-[-0.01em]">
            Our Pricing
          </h2>
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
        </div>
        <p className="mt-0.5 text-[12.5px] font-medium text-[#4E3741]">
          Tap to select · Swipe for more packages
        </p>
      </div>

      <div className="relative mt-2">
        <button
          type="button"
          onClick={() => scrollPricing('prev')}
          aria-label="Scroll pricing left"
          className="absolute left-1.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border border-[#F0D4E0] shadow-sm flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => scrollPricing('next')}
          aria-label="Scroll pricing right"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border border-[#F0D4E0] shadow-sm flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div
          ref={pricingScrollRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 py-3 touch-auto overscroll-x-contain"
        >
          {PRICING_TIERS.map((tier) => {
            const isSelected = selectedPricingId === tier.id;
            return (
              <div
                key={tier.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPricingId(tier.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPricingId(tier.id);
                  }
                }}
                className={`relative w-[166px] shrink-0 snap-center rounded-[20px] p-2.5 flex flex-col justify-between transition-transform duration-150 cursor-pointer select-none ${
                  isSelected
                    ? 'border-2 border-[#E03D82] bg-gradient-to-b from-[#FFF6FA] via-[#FFEBF3] to-[#FAD3E4] shadow-[0_8px_20px_-4px_rgba(224,61,130,0.35)] scale-[1.02]'
                    : 'border border-[#F2DCE5] bg-white shadow-sm hover:border-[#E7B6CB]'
                }`}
              >
                {(isSelected || tier.badge) && (
                  <span
                    className={`absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap z-10 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#EE4F8F] to-[#C62B6C] text-white'
                        : 'bg-[#FCE8F0] text-[#B83B6E] border border-[#F3C5D8]'
                    }`}
                  >
                    {isSelected ? 'Selected' : tier.badge}
                  </span>
                )}

                <div>
                  <div className="relative h-[82px] w-full rounded-[14px] overflow-hidden border border-[#F4DEE7]">
                    <Image
                      src={tier.photo}
                      alt={tier.name}
                      fill
                      loading="lazy"
                      quality={82}
                      sizes="166px"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-2.5 text-center">
                    <h3 className="text-[13.5px] font-bold text-[#2D1B22] leading-tight">
                      {tier.name}
                    </h3>
                    <div className="mt-1 flex items-baseline justify-center gap-1">
                      <span
                        className={`text-[22px] font-extrabold leading-none tabular-nums ${
                          isSelected ? 'text-[#C62B6C]' : 'text-[#2D1B22]'
                        }`}
                      >
                        {tier.price}
                      </span>
                      <span className="text-[10.5px] font-medium text-[#5C4750]">
                        {tier.period}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-[#F3DDE6] space-y-1 text-[10.5px] text-[#4E3741]">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Clock className="w-3 h-3 text-[#C84E7D] shrink-0" />
                      <span>{tier.duration} session</span>
                    </div>
                    {tier.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-[#C84E7D] shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPricingId(tier.id);
                    onBookAppointment(tier.serviceId);
                  }}
                  className={`mt-3 w-full min-h-[36px] rounded-full text-[11.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#EE4F8F] to-[#C62B6C] text-white'
                      : 'bg-[#FDF6F9] border border-[#E7C6D4] text-[#2D1B22] hover:bg-[#FCEBF1]'
                  }`}
                >
                  Book Now
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});
