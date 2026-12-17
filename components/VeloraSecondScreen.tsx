'use client';

import React, { memo } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import transformPortrait from '@/src/assets/images/transform_beauty_closeup_1797516753181.jpg';
import { CutoutPetal3D } from './FloralCutouts3D';
import { TransformBannerWave } from './WaveLayers';
import { SpecialistsSection } from './SpecialistsSection';
import { TestimonialsSection } from './TestimonialsSection';
import { BeforeAfterSection } from './BeforeAfterSection';
import { PricingSection } from './PricingSection';
import { GallerySection } from './GallerySection';
import { FaqAndContactSection } from './FaqAndContactSection';
import type { AppTab } from './MobileTabBar';

interface VeloraSecondScreenProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onBookAppointment: (serviceId?: string) => void;
}

const VeloraSecondScreen = memo(function VeloraSecondScreen({
  activeTab,
  onSelectTab,
  onBookAppointment,
}: VeloraSecondScreenProps) {
  return (
    <div className="bg-white">
      <div className={activeTab === 'experts' ? 'block ios-tab-pane' : 'hidden lg:block'}>
        <SpecialistsSection onBookAppointment={onBookAppointment} />
      </div>

      <div className={activeTab === 'home' ? 'block ios-tab-pane' : 'hidden lg:block'}>
        <TestimonialsSection />
      </div>

      <div className={activeTab === 'results' ? 'block ios-tab-pane' : 'hidden lg:block'}>
        <BeforeAfterSection onBookAppointment={onBookAppointment} />
      </div>

      <div className={activeTab === 'services' ? 'block ios-tab-pane' : 'hidden lg:block'}>
        <PricingSection onBookAppointment={onBookAppointment} />
      </div>

      {/* ================= 4. READY TO TRANSFORM BANNER (FULL-BLEED EDGE-TO-EDGE) ================= */}
      <section
        className={`pb-5 pt-2 bg-white ${
          activeTab === 'home' || activeTab === 'services'
            ? 'block ios-tab-pane'
            : 'hidden lg:block'
        }`}
      >
        <div className="relative w-full border-y border-[#F2D5E1]/70 overflow-hidden min-h-[200px] flex items-center">
          <TransformBannerWave />

          <div className="pointer-events-none absolute inset-y-0 right-0 w-[60%] z-0">
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={transformPortrait}
                alt="Serene glowing beauty treatment close-up"
                fill
                loading="lazy"
                quality={76}
                sizes="240px"
                decoding="async"
                referrerPolicy="no-referrer"
                className="object-cover object-[56%_22%]"
              />
              <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F9DFE9] via-[#F9DFE9]/65 to-transparent" />
            </div>

            <CutoutPetal3D
              variant="mid-left"
              className="absolute left-6 bottom-3 w-7 h-7 -rotate-12 z-10"
            />
            <CutoutPetal3D
              variant="bottom-right"
              className="absolute right-3 bottom-2 w-8 h-8 rotate-[16deg] z-10"
            />
          </div>

          <div className="relative z-10 max-w-[220px] px-5 py-5">
            <h3 className="font-serif text-[21px] leading-[1.12] font-bold text-[#2D1B22]">
              Ready to Transform
              <br />
              Your Look?
            </h3>
            <p className="mt-1.5 text-[12px] leading-[1.45] font-medium text-[#3E2831]">
              Book your appointment today and take the first step towards a more confident you.
            </p>
            <button
              type="button"
              onClick={() => onBookAppointment()}
              className="mt-3.5 min-h-[38px] px-4 py-1.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 shadow-sm hover:brightness-105 active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      <div className={activeTab === 'results' ? 'block ios-tab-pane' : 'hidden lg:block'}>
        <GallerySection onBookAppointment={onBookAppointment} />
      </div>

      <FaqAndContactSection activeTab={activeTab} onSelectTab={onSelectTab} />
    </div>
  );
});

export default VeloraSecondScreen;
