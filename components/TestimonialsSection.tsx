'use client';

import React, { memo, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import type { Lang, LocalizedValue } from '@/lib/clinic-data';
import revealClient1 from '@/src/assets/images/reveal_client_1_1797591189710.jpg';
import revealClient2 from '@/src/assets/images/reveal_client_2_1797591188875.jpg';
import revealClient3 from '@/src/assets/images/reveal_client_3_1797591189086.jpg';
import revealClient4 from '@/src/assets/images/reveal_client_4_1797591191131.jpg';
import clientSarah from '@/src/assets/images/client_testimonial_sarah_1797517325595.jpg';
import { TestimonialsWaveBackdrop } from './WaveLayers';

interface TestimonialItem {
  id: string;
  name: LocalizedValue;
  treatment: LocalizedValue;
  rating: number;
  photo: StaticImageData;
  quote: LocalizedValue;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: { ar: 'نورة القحطاني', en: 'Noura Al-Qahtani' },
    treatment: {
      ar: 'ليزر PicoWay · د. سعود العبيدة',
      en: 'PicoWay Laser · Dr. Saud Al-Obaida',
    },
    rating: 5,
    photo: revealClient1,
    quote: {
      ar: '«كنت قلقة من تصبغات الخدود لكن د. سعود شرح لي سبب ملاءمة PicoWay لبشرتي؛ بعد ثلاث جلسات توحد اللون دون تهيج أو قشور مزعجة.»',
      en: '“I worried about melasma, yet Dr. Saud explained why PicoWay suits my skin tone. After 3 sessions my complexion looks clearer with zero irritation.”',
    },
  },
  {
    id: 't2',
    name: { ar: 'العنود الدوسري', en: 'Al-Anoud Al-Dosari' },
    treatment: {
      ar: 'شد الفك Ultherapy · د. هيثم القزلان',
      en: 'Ultherapy Lift · Dr. Haitham Al-Gzlan',
    },
    rating: 5,
    photo: revealClient2,
    quote: {
      ar: '«أكثر ما أعجبني صراحة د. هيثم؛ نصحني بالاكتفاء بجلسة ألثيرابي بدل حقن مبالغ فيه، والتخدير الموضعي جعل الجلسة مريحة وعدت للعمل مباشرة.»',
      en: '“Dr. Haitham was refreshingly honest—recommending Ultherapy instead of overfilling. With topical numbing it was very comfortable and zero downtime.”',
    },
  },
  {
    id: 't3',
    name: { ar: 'لمى العبدالله', en: 'Lama Al-Abdullah' },
    treatment: {
      ar: 'نضارة والليزر · د. سارة المنصور',
      en: 'Glow & Laser · Dr. Sarah Al-Mansour',
    },
    rating: 5,
    photo: revealClient3,
    quote: {
      ar: '«ديكور عيادات ريفيل في حي النفل هادئ ومريح، والخصوصية عالية في الجناح النسائي، مع التزام دقيق بموعد الجلسة دون انتظار طويل.»',
      en: '“The An Nafal clinic decor feels calm and private, appointments run right on schedule, and Dr. Sarah took wonderful care of my sensitive skin.”',
    },
  },
  {
    id: 't4',
    name: { ar: 'سلطان العتيبي', en: 'Sultan Al-Otaibi' },
    treatment: {
      ar: 'ندبات الحبوب Fraxel · د. سعود العبيدة',
      en: 'Fraxel Scars · Dr. Saud Al-Obaida',
    },
    rating: 4,
    photo: revealClient4,
    quote: {
      ar: '«راجعت العيادة لآثار حب الشباب القديمة مع جلسات Fraxel، الشرح كان واضحاً حول فترة الاحمرار البسيط والنتيجة تحسنت بشكل ملموس في الملمس.»',
      en: '“Visited for old acne scars with Fraxel. Recovery expectations were explained clearly upfront, and my cheek texture visibly smoothed out.”',
    },
  },
  {
    id: 't5',
    name: { ar: 'سارة السبيعي', en: 'Sarah Al-Subaie' },
    treatment: {
      ar: 'علاج الشعر والفروة · د. هيثم القزلان',
      en: 'Hair Restoration · Dr. Haitham Al-Gzlan',
    },
    rating: 5,
    photo: clientSarah,
    quote: {
      ar: '«بدأ معي د. هيثم بفحص فروة الرأس والتحاليل أولاً قبل أي جلسة، وخلال شهرين خف التساقط بنسبة كبيرة وظهرت شعيرات جديدة بمقدمة الرأس.»',
      en: '“Dr. Haitham started with thorough scalp diagnostics and bloodwork before any procedure. Shedding slowed noticeably within two months.”',
    },
  },
];

export const TestimonialsSection = memo(function TestimonialsSection({
  lang,
}: {
  lang: Lang;
}) {
  const isRtl = lang === 'ar';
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
    <section className="px-3.5 mt-1">
      <div className="relative rounded-[26px] px-2.5 pt-5 pb-4 overflow-hidden">
        <TestimonialsWaveBackdrop />

        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#DFC3CF]" aria-hidden="true" />
            <h2 className="font-serif text-[20px] font-bold text-[#2D1B22]">
              {isRtl ? 'تجارب مراجعي عيادات ريفيل' : 'Verified Riyadh Patient Reviews'}
            </h2>
            <span className="h-[1px] w-6 bg-[#DFC3CF]" aria-hidden="true" />
          </div>
          <p className="mt-0.5 text-[12px] font-medium text-[#4E3741]">
            {isRtl
              ? 'تقييم خرائط جوجل 4.7 / 5 · اسحبي باليد لقراءة المزيد'
              : '4.7 / 5 on Google Maps · Swipe to read real stories'}
          </p>
        </div>

        <div className="relative z-10 mt-3.5 flex items-center gap-1" dir="ltr">
          <button
            type="button"
            onClick={() => scrollToTestimonial(testimonialIdx - 1)}
            aria-label={isRtl ? 'الرأي السابق' : 'Previous review'}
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
              <div
                key={item.id}
                className="w-full shrink-0 snap-center px-1"
                dir={isRtl ? 'rtl' : 'ltr'}
              >
                <div className="bg-white rounded-[18px] shadow-sm border border-[#F8E9EF] p-3 flex items-center gap-3 min-h-[114px]">
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[#F5DCE6] shrink-0 bg-[#FDF7F9]">
                    <Image
                      src={item.photo}
                      alt={item.name[lang]}
                      fill
                      loading="eager"
                      quality={75}
                      sizes="68px"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className={`min-w-0 flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <div className="flex items-center gap-0.5 mb-1">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < item.rating
                              ? 'fill-[#D45084] text-[#D45084]'
                              : 'text-[#E7D0DA]'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-[11.5px] leading-[1.48] font-medium text-[#2D1B22]">
                      {item.quote[lang]}
                    </p>
                    <p className="mt-1 text-[10.5px] font-semibold text-[#5C4750]">
                      {item.name[lang]} ·{' '}
                      <span className="text-[#C84E7D]">{item.treatment[lang]}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToTestimonial(testimonialIdx + 1)}
            aria-label={isRtl ? 'الرأي التالي' : 'Next review'}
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
              aria-label={item.name[lang]}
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
