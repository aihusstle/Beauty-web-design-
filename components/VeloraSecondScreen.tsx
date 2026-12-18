'use client';

import React, { memo } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Lang } from '@/lib/clinic-data';
import revealTransformPortrait from '@/src/assets/images/reveal_hero_portrait_1797589217213.jpg';
import { TransformBannerWave } from './WaveLayers';
import { SpecialistsSection } from './SpecialistsSection';
import { TestimonialsSection } from './TestimonialsSection';
import { BeforeAfterSection } from './BeforeAfterSection';
import { PricingSection } from './PricingSection';
import { GallerySection } from './GallerySection';
import { FaqAndContactSection } from './FaqAndContactSection';

interface VeloraSecondScreenProps {
  lang: Lang;
  onBookAppointment: (serviceId?: string, prefillNote?: string) => void;
}

const VeloraSecondScreen = memo(function VeloraSecondScreen({
  lang,
  onBookAppointment,
}: VeloraSecondScreenProps) {
  const isRtl = lang === 'ar';
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-white">
      <SpecialistsSection lang={lang} onBookAppointment={onBookAppointment} />

      <TestimonialsSection lang={lang} />

      <BeforeAfterSection lang={lang} onBookAppointment={onBookAppointment} />

      <PricingSection lang={lang} onBookAppointment={onBookAppointment} />

      {/* ================= 4. READY TO TRANSFORM BANNER (DEDICATED NON-DUPLICATE PORTRAIT) ================= */}
      <section className="pb-5 pt-2 bg-white">
        <div className="relative w-full border-y border-[#F2D5E1]/70 overflow-hidden min-h-[200px] flex items-center">
          <TransformBannerWave />

          <div
            className={`pointer-events-none absolute inset-y-0 ${
              isRtl ? 'left-0' : 'right-0'
            } w-[56%] z-0`}
          >
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={revealTransformPortrait}
                alt={
                  isRtl
                    ? 'عناية طبية متكاملة لبشرة صافية في عيادات ريفيل'
                    : 'Natural luminous skin care at Reveal Clinics Riyadh'
                }
                fill
                loading="eager"
                quality={76}
                sizes="220px"
                decoding="async"
                referrerPolicy="no-referrer"
                className="object-cover object-[50%_20%]"
              />
              <div
                className={`absolute inset-y-0 ${
                  isRtl
                    ? 'right-0 bg-gradient-to-l'
                    : 'left-0 bg-gradient-to-r'
                } w-16 from-[#F9DFE9] via-[#F9DFE9]/65 to-transparent`}
              />
            </div>
          </div>

          <div
            className={`relative z-10 max-w-[235px] px-5 py-5 ${
              isRtl ? 'text-right' : 'text-left'
            }`}
          >
            <h3 className="font-serif text-[21px] leading-[1.2] font-bold text-[#2D1B22]">
              {isRtl ? (
                <>
                  جاهزة لإشراقة
                  <br />
                  طبيعية متجددة؟
                </>
              ) : (
                <>
                  Ready for Natural,
                  <br />
                  Refreshed Radiance?
                </>
              )}
            </h3>
            <p className="mt-1.5 text-[12px] leading-[1.55] font-medium text-[#3E2831]">
              {isRtl
                ? 'احجزي استشارتكِ اليوم في عيادات ريفيل بحي النفل وابدئي خطة العناية المصممة لبشرتكِ.'
                : 'Book your consultant assessment in An Nafal, Riyadh for a tailored, zero-overfill skin plan.'}
            </p>
            <button
              type="button"
              onClick={() => onBookAppointment()}
              className="mt-3.5 min-h-[38px] px-4 py-1.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 shadow-sm hover:brightness-105 active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
            >
              <span>{isRtl ? 'احجزي موعدكِ الآن' : 'Book Consultation'}</span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      <GallerySection lang={lang} onBookAppointment={onBookAppointment} />

      <FaqAndContactSection lang={lang} onBookAppointment={() => onBookAppointment()} />
    </div>
  );
});

export default VeloraSecondScreen;
