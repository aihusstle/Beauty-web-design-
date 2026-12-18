'use client';

import React, { memo, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import {
  CLINIC_GOOGLE_RATING,
  CLINIC_GOOGLE_REVIEWS_URL,
  type Lang,
  type LocalizedValue,
} from '@/lib/clinic-data';
import { trackClinicEvent } from '@/lib/tracking';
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
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const stepTestimonial = (delta: number) => {
    setTestimonialIdx((prev) => (prev + delta + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Positive X moves slide left-to-right in LTR, right-to-left in RTL
  const trackOffsetPct = isRtl ? testimonialIdx * 100 : -testimonialIdx * 100;

  return (
    <section className="px-3.5 mt-1">
      <div className="relative rounded-[26px] px-2.5 pt-5 pb-4 overflow-hidden">
        <TestimonialsWaveBackdrop />

        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#DFC3CF]" aria-hidden="true" />
            <h2 className="font-serif text-[20.5px] font-bold text-[#2D1B22]">
              {isRtl ? 'تجارب مراجعي عيادات ريفيل' : 'Verified Riyadh Patient Reviews'}
            </h2>
            <span className="h-[1px] w-6 bg-[#DFC3CF]" aria-hidden="true" />
          </div>
          <p className="mt-0.5 text-[12px] font-medium text-[#4E3741] flex flex-wrap items-center justify-center gap-1">
            <a
              href={CLINIC_GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClinicEvent('reviews_click', { location: 'testimonials' })}
              className="inline-flex items-center gap-1 font-semibold text-[#C63872] hover:underline"
            >
              <span>
                {isRtl
                  ? `تقييم خرائط جوجل ${CLINIC_GOOGLE_RATING} / 5`
                  : `${CLINIC_GOOGLE_RATING} / 5 on Google Maps`}
              </span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
            <span>· {isRtl ? 'اسحبي لقراءة المزيد' : 'Swipe to read real stories'}</span>
          </p>
        </div>

        <div className="relative z-10 mt-3.5 flex items-center gap-1.5" dir={isRtl ? 'rtl' : 'ltr'}>
          <button
            type="button"
            onClick={() => stepTestimonial(-1)}
            aria-label={isRtl ? 'الرأي السابق' : 'Previous review'}
            className="w-9 h-9 rounded-full bg-white border border-[#EED2DE] shadow-sm flex items-center justify-center text-[#4E3741] hover:text-[#C63872] active:scale-95 transition-transform shrink-0 cursor-pointer z-20"
          >
            {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          <div
            onPointerDown={(e) => {
              swipeStartRef.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={(e) => {
              const start = swipeStartRef.current;
              swipeStartRef.current = null;
              if (!start) return;
              const dx = e.clientX - start.x;
              const dy = e.clientY - start.y;
              if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
                const goNext = isRtl ? dx > 0 : dx < 0;
                stepTestimonial(goNext ? 1 : -1);
              }
            }}
            className="flex-1 overflow-hidden touch-pan-y select-none"
          >
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{ transform: `translate3d(${trackOffsetPct}%, 0, 0)` }}
            >
              {TESTIMONIALS.map((item) => (
                <div key={item.id} className="w-full shrink-0 px-0.5">
                  <div className="bg-white rounded-[18px] shadow-xs border border-[#F0DCE5] p-3.5 flex items-start gap-3 min-h-[126px]">
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-[#F2D5E1] shrink-0 bg-[#FDF7F9] mt-0.5">
                      <Image
                        src={item.photo}
                        alt={item.name[lang]}
                        fill
                        loading="lazy"
                        quality={75}
                        sizes="64px"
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
                      <p className="text-[12px] leading-[1.58] font-medium text-[#2D1B22]">
                        {item.quote[lang]}
                      </p>
                      <p className="mt-1.5 text-[11.5px] font-semibold text-[#5C4750]">
                        {item.name[lang]} ·{' '}
                        <span className="text-[#C63872]">{item.treatment[lang]}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => stepTestimonial(1)}
            aria-label={isRtl ? 'الرأي التالي' : 'Next review'}
            className="w-9 h-9 rounded-full bg-white border border-[#EED2DE] shadow-sm flex items-center justify-center text-[#4E3741] hover:text-[#C63872] active:scale-95 transition-transform shrink-0 cursor-pointer z-20"
          >
            {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>

        <div className="relative z-10 mt-3 flex items-center justify-center gap-1">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.name[lang]}
              onClick={() => setTestimonialIdx(idx)}
              className="p-1.5 cursor-pointer flex items-center justify-center"
            >
              <span
                className={`block h-2 rounded-full transition-[width,background-color] duration-150 ${
                  idx === testimonialIdx ? 'w-5 bg-[#C63872]' : 'w-2 bg-[#DFBFCF]'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
});
