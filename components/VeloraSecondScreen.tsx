'use client';

import React, { memo } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Lang } from '@/lib/clinic-data';
import revealReadyBeauty from '@/src/assets/images/reveal_ready_cutout.png';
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

      {/* ================= 4. READY TO TRANSFORM BANNER (TEMPLATE-MATCHED BLUSH CARD + BIGGER TYPE) ================= */}
      <section className="px-3.5 pb-6 pt-3 bg-white">
        <div
          className="relative w-full rounded-[24px] border border-[#F0D4E0] shadow-[0_8px_24px_-14px_rgba(45,27,34,0.14)] overflow-hidden min-h-[264px] flex items-center"
          style={{
            background: isRtl
              ? 'linear-gradient(to left, #FFF7FA 0%, #FBEAF0 52%, #F6DCE7 100%)'
              : 'linear-gradient(to right, #FFF7FA 0%, #FBEAF0 52%, #F6DCE7 100%)',
          }}
        >
          {/* Smiling Transparent Cutout Portrait — generous clearance away from copy */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-0 ${
              isRtl ? '-left-11' : '-right-11'
            } w-[238px] h-[238px] z-0`}
          >
            <Image
              src={revealReadyBeauty}
              alt={
                isRtl
                  ? 'عناية طبية متكاملة لبشرة صافية وابتسامة واثقة في عيادات ريفيل'
                  : 'Radiant smiling skin care portrait at Reveal Clinics Riyadh'
              }
              fill
              loading="lazy"
              quality={90}
              sizes="240px"
              decoding="async"
              referrerPolicy="no-referrer"
              className="object-contain object-bottom"
            />
          </div>

          {/* Enlarged Editorial Copy — crisp, bold, clear */}
          <div
            className={`relative z-10 w-[53%] max-w-[224px] py-6 ${
              isRtl ? 'pr-4 pl-0 text-right' : 'pl-4 pr-0 text-left'
            }`}
          >
            <h3
              className={`font-serif font-bold text-[#2D1B22] ${
                isRtl ? 'text-[26px] leading-[1.24]' : 'text-[25px] leading-[1.16]'
              }`}
            >
              {isRtl ? (
                <>
                  جاهزة لإشراقة
                  <br />
                  <span className="text-[#C63872]">طبيعية متجددة؟</span>
                </>
              ) : (
                <>
                  Ready to
                  <br />
                  Transform{' '}
                  <span className="italic text-[#C63872]">Your Look?</span>
                </>
              )}
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.6] font-medium text-[#3E2831]">
              {isRtl
                ? 'احجزي موعدكِ اليوم في حي النفل وابدئي خطوتكِ الأولى نحو إشراقة أكثر ثقة.'
                : 'Book your appointment today and take the first step toward a more confident you.'}
            </p>
            <div className="mt-4.5">
              <button
                type="button"
                onClick={() => onBookAppointment()}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-sm hover:brightness-105 active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
              >
                <span>{isRtl ? 'احجزي موعدكِ' : 'Book Appointment'}</span>
                <DirArrow className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <GallerySection lang={lang} onBookAppointment={onBookAppointment} />

      <FaqAndContactSection lang={lang} onBookAppointment={() => onBookAppointment()} />
    </div>
  );
});

export default VeloraSecondScreen;
