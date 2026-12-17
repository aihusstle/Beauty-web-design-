'use client';

import React, { memo, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import clientSarah from '@/src/assets/images/client_testimonial_sarah_1797517325595.jpg';
import heroPortrait from '@/src/assets/images/hero_beauty_portrait_1797516752043.jpg';
import transformPortrait from '@/src/assets/images/transform_beauty_closeup_1797516753181.jpg';
import { TestimonialsWaveBackdrop } from './WaveLayers';

const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Sarah M.',
    treatment: 'Glow Facial',
    photo: clientSarah,
    quote: '"Velora gave me back my confidence. The results are amazing!"',
  },
  {
    id: 't2',
    name: 'Layla K.',
    treatment: 'Skin Rejuvenation',
    photo: heroPortrait,
    quote: '"Calm atmosphere, attentive doctors, and my skin looks luminous."',
  },
  {
    id: 't3',
    name: 'Nadia R.',
    treatment: 'Hydra & Laser Care',
    photo: transformPortrait,
    quote: '"Every visit feels thoughtful and tailored. Truly natural results."',
  },
];

export const TestimonialsSection = memo(function TestimonialsSection() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const testimonialScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollToTestimonial = (idx: number) => {
    const clamped = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
    setTestimonialIdx(clamped);
    const el = testimonialScrollRef.current;
    if (el) {
      el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
    }
  };

  const handleTestimonialScroll = () => {
    const el = testimonialScrollRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== testimonialIdx && idx >= 0 && idx < TESTIMONIALS.length) {
      setTestimonialIdx(idx);
    }
  };

  return (
    <section className="perf-section px-3.5 mt-1">
      <div className="relative rounded-[26px] px-2.5 pt-5 pb-4 overflow-hidden">
        <TestimonialsWaveBackdrop />

        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#DFC3CF]" aria-hidden="true" />
            <h2 className="font-serif text-[20px] font-bold text-[#2D1B22] tracking-[-0.01em]">
              What Our Clients Say
            </h2>
            <span className="h-[1px] w-6 bg-[#DFC3CF]" aria-hidden="true" />
          </div>
          <p className="mt-0.5 text-[12px] font-medium text-[#4E3741]">
            Real stories. Real confidence.
          </p>
        </div>

        <div className="relative z-10 mt-3.5 flex items-center gap-1">
          <button
            type="button"
            onClick={() => scrollToTestimonial(testimonialIdx - 1)}
            aria-label="Previous testimonial"
            className="w-7 h-7 rounded-full bg-white border border-[#F2DCE5] shadow-sm flex items-center justify-center text-[#4E3741] hover:text-[#C63872] active:scale-95 transition-transform shrink-0 cursor-pointer z-20"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={testimonialScrollRef}
            onScroll={handleTestimonialScroll}
            className="flex-1 flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth touch-auto overscroll-x-contain"
          >
            {TESTIMONIALS.map((item) => (
              <div key={item.id} className="w-full shrink-0 snap-center px-1">
                <div className="bg-white rounded-[18px] shadow-sm border border-[#F8E9EF] p-3 flex items-center gap-3 min-h-[96px]">
                  <div className="relative w-15 h-15 rounded-2xl overflow-hidden border border-[#F5DCE6] shrink-0">
                    <Image
                      src={item.photo}
                      alt={item.name}
                      fill
                      loading="lazy"
                      quality={82}
                      sizes="64px"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="min-w-0 flex-1 text-left">
                    <div className="flex items-center gap-0.5 mb-1">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#D45084] text-[#D45084]"
                        />
                      ))}
                    </div>
                    <p className="text-[12px] leading-[1.38] font-medium text-[#2D1B22]">
                      {item.quote}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-[#5C4750]">
                      {item.name} · <span className="text-[#C84E7D]">{item.treatment}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToTestimonial(testimonialIdx + 1)}
            aria-label="Next testimonial"
            className="w-7 h-7 rounded-full bg-white border border-[#F2DCE5] shadow-sm flex items-center justify-center text-[#4E3741] hover:text-[#C63872] active:scale-95 transition-transform shrink-0 cursor-pointer z-20"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="relative z-10 mt-3 flex items-center justify-center gap-1.5">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={`View testimonial ${idx + 1}`}
              onClick={() => scrollToTestimonial(idx)}
              className={`h-2 rounded-full transition-transform duration-150 cursor-pointer ${
                idx === testimonialIdx ? 'w-5 bg-[#C94B7C]' : 'w-2 bg-[#E2C2D0]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
