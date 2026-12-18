'use client';

import React, { memo, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Check, ChevronLeft, ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import { OFFERS, type Lang } from '@/lib/clinic-data';
import serviceBotoxFillers from '@/src/assets/images/service_botox_fillers_1797517327903.jpg';
import serviceGlowFacial from '@/src/assets/images/service_glow_facial_1797517325917.jpg';
import specialistEmma from '@/src/assets/images/specialist_emma_cosmetic_1797517323645.jpg';
import clinicLuxuryLobby from '@/src/assets/images/clinic_luxury_lobby_1797516751957.jpg';

const OFFER_PHOTOS: Record<string, StaticImageData> = {
  'offer-sculptra-radiance': serviceBotoxFillers,
  'offer-melasma-clear': serviceGlowFacial,
  'offer-ultherapy-jawline': specialistEmma,
  'offer-hair-protocol': clinicLuxuryLobby,
};

export const PricingSection = memo(function PricingSection({
  lang,
  onBookAppointment,
}: {
  lang: Lang;
  onBookAppointment: (serviceId?: string, prefillNote?: string) => void;
}) {
  const [selectedOfferId, setSelectedOfferId] = useState<string>('offer-sculptra-radiance');
  const pricingScrollRef = useRef<HTMLDivElement | null>(null);
  const isAr = lang === 'ar';

  const scrollPricing = (direction: 'prev' | 'next') => {
    const el = pricingScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === 'next' ? 210 : -210, behavior: 'smooth' });
  };

  return (
    <section id="offers" className="pt-6 pb-4 bg-white">
      <div className="px-4 text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          <h2 className="font-serif text-[22px] font-bold text-[#2D1B22]">
            {isAr ? (
              <>
                العروض والباقات <span className="italic text-[#C84E7D]">الموسمية</span>
              </>
            ) : (
              <>
                Seasonal <span className="italic text-[#C84E7D]">Offers & Packages</span>
              </>
            )}
          </h2>
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
        </div>
        <p className="mt-0.5 text-[12px] font-medium text-[#4E3741]">
          {isAr
            ? 'أسعار شفافة بالريال · متاح تقسيط تابي وتمارا على 4 دفعات بدون فوائد'
            : 'Transparent SAR pricing · 4 interest-free installments via Tabby & Tamara'}
        </p>
      </div>

      <div className="relative mt-2" dir="ltr">
        <button
          type="button"
          onClick={() => scrollPricing('prev')}
          aria-label={isAr ? 'العرض السابق' : 'Previous offer'}
          className="absolute left-1.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border border-[#F0D4E0] shadow-sm flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => scrollPricing('next')}
          aria-label={isAr ? 'العرض التالي' : 'Next offer'}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border border-[#F0D4E0] shadow-sm flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div
          ref={pricingScrollRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 py-3.5 touch-auto overscroll-x-contain"
        >
          {OFFERS.map((offer) => {
            const isSelected = selectedOfferId === offer.id;
            const photo = OFFER_PHOTOS[offer.id] || serviceBotoxFillers;
            return (
              <div
                key={offer.id}
                dir={isAr ? 'rtl' : 'ltr'}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedOfferId(offer.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedOfferId(offer.id);
                  }
                }}
                className={`relative w-[206px] shrink-0 snap-center rounded-[22px] p-2.5 flex flex-col justify-between transition-transform duration-150 cursor-pointer select-none ${
                  isSelected
                    ? 'border-2 border-[#E03D82] bg-gradient-to-b from-[#FFF6FA] via-[#FFEBF3] to-[#FAD3E4] shadow-sm scale-[1.02]'
                    : 'border border-[#F2DCE5] bg-white shadow-xs hover:border-[#E7B6CB]'
                }`}
              >
                <span
                  className={`absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[9.5px] font-semibold whitespace-nowrap z-10 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#EE4F8F] to-[#C62B6C] text-white'
                      : 'bg-[#FCE8F0] text-[#B83B6E] border border-[#F3C5D8]'
                  }`}
                >
                  {offer.savingsText[lang]} · {offer.tag[lang]}
                </span>

                <div>
                  <div className="relative h-[88px] w-full rounded-[14px] overflow-hidden border border-[#F4DEE7]">
                    <Image
                      src={photo}
                      alt={offer.title[lang]}
                      fill
                      loading="eager"
                      quality={76}
                      sizes="206px"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-2.5 text-center">
                    <h3 className="text-[12.5px] font-bold text-[#2D1B22] leading-snug">
                      {offer.title[lang]}
                    </h3>
                    <div className="mt-1 flex items-baseline justify-center gap-1.5">
                      <span
                        className={`text-[18px] font-extrabold leading-none tabular-nums ${
                          isSelected ? 'text-[#C62B6C]' : 'text-[#2D1B22]'
                        }`}
                      >
                        {offer.offerPrice[lang]}
                      </span>
                      <span className="text-[10.5px] font-medium text-[#8F7680] line-through tabular-nums">
                        {offer.originalPrice[lang]}
                      </span>
                    </div>
                    <p className="mt-1 text-[9.5px] font-medium text-[#7A3D56] tabular-nums">
                      {offer.installmentNote[lang]}
                    </p>
                  </div>

                  <div
                    className={`mt-2 pt-2 border-t border-[#F3DDE6] space-y-1 text-[10px] text-[#4E3741] ${
                      isAr ? 'text-right' : 'text-left'
                    }`}
                  >
                    <div className="flex items-center gap-1 font-semibold text-[#2D1B22]">
                      <Clock className="w-3 h-3 text-[#C84E7D] shrink-0" />
                      <span>{offer.duration[lang]}</span>
                    </div>
                    {offer.includes[lang].map((inc) => (
                      <div key={inc} className="flex items-start gap-1">
                        <Check className="w-3 h-3 text-[#C84E7D] shrink-0 mt-0.5" />
                        <span className="leading-[1.35]">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedOfferId(offer.id);
                    onBookAppointment(offer.serviceId, offer.title[lang]);
                  }}
                  className={`mt-3 w-full min-h-[36px] rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#EE4F8F] to-[#C62B6C] text-white'
                      : 'bg-[#FDF6F9] border border-[#E7C6D4] text-[#2D1B22] hover:bg-[#FCEBF1]'
                  }`}
                >
                  {isAr ? 'احجزي العرض الآن' : 'Book This Offer'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-4 mt-1 flex items-center justify-center gap-1.5 text-[10.5px] font-medium text-[#6C525C]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#C63872] shrink-0" />
        <span>
          {isAr
            ? 'تشمل العروض فتح العبوات أمامكِ والمتابعة الطبية بعد الجلسة'
            : 'Includes sealed syringe opening in front of you & medical follow-up'}
        </span>
      </div>
    </section>
  );
});
