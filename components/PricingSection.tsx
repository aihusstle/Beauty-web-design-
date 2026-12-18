'use client';

import React, { memo, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Check, ChevronLeft, ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import { OFFERS, type Lang } from '@/lib/clinic-data';
import serviceBotoxFillers from '@/src/assets/images/service_botox_fillers_1797517327903.jpg';
import revealDevicePicoway from '@/src/assets/images/reveal_device_picoway_1797589219845.jpg';
import revealDeviceUltherapy from '@/src/assets/images/reveal_device_ultherapy_1797589218546.jpg';
import offerHairCare from '@/src/assets/images/offer_hair_care_1797621310935.jpg';

const OFFER_PHOTOS: Record<string, StaticImageData> = {
  'offer-sculptra-radiance': serviceBotoxFillers,
  'offer-melasma-clear': revealDevicePicoway,
  'offer-ultherapy-jawline': revealDeviceUltherapy,
  'offer-hair-protocol': offerHairCare,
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
    const step = 240;
    const delta = isAr ? (direction === 'next' ? -step : step) : direction === 'next' ? step : -step;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section id="offers" className="pt-6 pb-4 bg-white">
      <div className="px-4 text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          <h2 className="font-serif text-[22px] font-bold text-[#2D1B22]">
            {isAr ? (
              <>
                العروض والباقات <span className="text-[#C63872]">الموسمية</span>
              </>
            ) : (
              <>
                Seasonal <span className="italic text-[#C63872]">Offers & Packages</span>
              </>
            )}
          </h2>
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
        </div>
        <p className="mt-1 text-[12.5px] font-medium text-[#4E3741]">
          {isAr
            ? 'أسعار شفافة بالريال · متاح تقسيط تابي وتمارا على 4 دفعات بدون فوائد'
            : 'Transparent SAR pricing · 4 interest-free installments via Tabby & Tamara'}
        </p>
      </div>

      <div className="relative mt-2" dir={isAr ? 'rtl' : 'ltr'}>
        <button
          type="button"
          onClick={() => scrollPricing('prev')}
          aria-label={isAr ? 'العرض السابق' : 'Previous offer'}
          className={`absolute ${isAr ? 'right-1.5' : 'left-1.5'} top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 border border-[#EED2DE] shadow-sm flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer`}
        >
          {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={() => scrollPricing('next')}
          aria-label={isAr ? 'العرض التالي' : 'Next offer'}
          className={`absolute ${isAr ? 'left-1.5' : 'right-1.5'} top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 border border-[#EED2DE] shadow-sm flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer`}
        >
          {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>

        <div
          ref={pricingScrollRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 pt-4 pb-3 touch-auto overscroll-x-contain"
        >
          {OFFERS.map((offer) => {
            const isSelected = selectedOfferId === offer.id;
            const photo = OFFER_PHOTOS[offer.id] || serviceBotoxFillers;
            return (
              <div
                key={offer.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedOfferId(offer.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedOfferId(offer.id);
                  }
                }}
                className={`relative w-[232px] shrink-0 snap-center rounded-[22px] p-3 flex flex-col justify-between transition-[border-color,background-color,box-shadow] duration-150 cursor-pointer select-none ${
                  isSelected
                    ? 'border-2 border-[#C63872] bg-[#FFF8FB] shadow-[0_8px_22px_-12px_rgba(198,56,114,0.22)]'
                    : 'border border-[#F0DCE5] bg-white shadow-2xs hover:border-[#D99AB4]'
                }`}
              >
                <span
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10.5px] font-semibold whitespace-nowrap z-10 ${
                    isSelected
                      ? 'bg-[#C63872] text-white'
                      : 'bg-[#FCE8F0] text-[#B83B6E] border border-[#F3C5D8]'
                  }`}
                >
                  {offer.savingsText[lang]} · {offer.tag[lang]}
                </span>

                <div>
                  <div className="relative h-[104px] w-full rounded-[14px] overflow-hidden border border-[#F2DFE8] mt-1">
                    <Image
                      src={photo}
                      alt={offer.title[lang]}
                      fill
                      loading="lazy"
                      quality={80}
                      sizes="232px"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-2.5 text-center">
                    <h3 className="text-[13.5px] font-bold text-[#2D1B22] leading-snug">
                      {offer.title[lang]}
                    </h3>
                    <div className="mt-1.5 flex items-baseline justify-center gap-2">
                      <span
                        className={`text-[19px] font-extrabold leading-none tabular-nums ${
                          isSelected ? 'text-[#C63872]' : 'text-[#2D1B22]'
                        }`}
                      >
                        {offer.offerPrice[lang]}
                      </span>
                      <span className="text-[11.5px] font-medium text-[#846B75] line-through tabular-nums">
                        {offer.originalPrice[lang]}
                      </span>
                    </div>
                    <p className="mt-1 text-[10.5px] font-medium text-[#7A3D56] tabular-nums">
                      {offer.installmentNote[lang]}
                    </p>
                  </div>

                  <div
                    className={`mt-2.5 pt-2.5 border-t border-[#F3DDE6] space-y-1.5 text-[11px] text-[#4E3741] ${
                      isAr ? 'text-right' : 'text-left'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold text-[#2D1B22]">
                      <Clock className="w-3.5 h-3.5 text-[#C63872] shrink-0" />
                      <span>{offer.duration[lang]}</span>
                    </div>
                    {offer.includes[lang].map((inc) => (
                      <div key={inc} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#C63872] shrink-0 mt-0.5" />
                        <span className="leading-[1.4]">{inc}</span>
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
                  className={`mt-3.5 w-full min-h-[40px] rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white shadow-xs'
                      : 'bg-[#FDF6F9] border border-[#E7CBD7] text-[#2D1B22] hover:bg-[#FCEBF1]'
                  }`}
                >
                  {isAr ? 'احجزي العرض الآن' : 'Book This Offer'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-4 mt-1 flex items-center justify-center gap-1.5 text-[11.5px] font-medium text-[#5C4750]">
        <ShieldCheck className="w-4 h-4 text-[#C63872] shrink-0" />
        <span>
          {isAr
            ? 'تشمل العروض فتح العبوات أمامكِ والمتابعة الطبية بعد الجلسة'
            : 'Includes sealed syringe opening in front of you & medical follow-up'}
        </span>
      </div>
    </section>
  );
});
