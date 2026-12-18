'use client';

import React, { memo, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Lang, LocalizedValue } from '@/lib/clinic-data';
import { useModalBehavior } from '@/lib/use-modal-behavior';
import revealDeviceUltherapy from '@/src/assets/images/reveal_device_ultherapy_1797589218546.jpg';
import revealDevicePicoway from '@/src/assets/images/reveal_device_picoway_1797589219845.jpg';
import revealDeviceFraxel from '@/src/assets/images/reveal_device_fraxel_1797589218759.jpg';
import serviceLaserCare from '@/src/assets/images/service_laser_care_1797517327483.jpg';
import revealClinicLounge from '@/src/assets/images/reveal_clinic_lounge_1797589220254.jpg';

interface GalleryItem {
  id: string;
  title: LocalizedValue;
  tag: LocalizedValue;
  serviceId: string;
  durationSpec: LocalizedValue;
  comfortSpec: LocalizedValue;
  idealFor: LocalizedValue;
  highlights: { ar: string[]; en: string[] };
  caption: LocalizedValue;
  photo: StaticImageData;
  objectPos?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-ultherapy',
    title: {
      ar: 'جهاز Ultherapy الأمريكي الأصلي',
      en: 'Genuine Ultherapy System (FDA)',
    },
    tag: { ar: 'أجهزة العيادة', en: 'FDA Technology' },
    serviceId: 'ultherapy-lift',
    durationSpec: { ar: '45 – 60 دقيقة · جلسة واحدة', en: '45 – 60 mins · Single session' },
    comfortSpec: {
      ar: 'كريم تخدير موضعي مسبق · بدون جراحة أو ندبات',
      en: 'Topical numbing · zero surgery or scars',
    },
    idealFor: {
      ar: 'ترهل خط الفك، ارتخاء الرقبة، ورفع الحاجب',
      en: 'Jawline laxity, neck tightening & brow lift',
    },
    highlights: {
      ar: [
        'رؤية طبقات الجلد مباشرة بالموجات فوق الصوتية (DeepSEE)',
        'عودة فورية للعمل والمناسبات في نفس اليوم',
        'تحفيز الكولاجين الطبيعي حتى 18 شهراً',
      ],
      en: [
        'Real-time DeepSEE ultrasound tissue imaging',
        'Immediate return to work with zero downtime',
        'Builds natural collagen for up to 18 months',
      ],
    },
    caption: {
      ar: 'تقنية الموجات فوق الصوتية المركزة للشد العميق دون تدخل جراحي.',
      en: 'Micro-focused ultrasound for deep non-surgical facial & neck lifting.',
    },
    photo: revealDeviceUltherapy,
  },
  {
    id: 'g-picoway',
    title: {
      ar: 'ليزر PicoWay للتصبغات والكلف',
      en: 'PicoWay Picosecond Laser',
    },
    tag: { ar: 'أجهزة العيادة', en: 'FDA Technology' },
    serviceId: 'picoway-laser',
    durationSpec: { ar: '25 – 35 دقيقة للجلسة', en: '25 – 35 mins/session' },
    comfortSpec: {
      ar: 'تبريد هوائي مستمر · آمن جداً للبشرة الخليجية',
      en: 'Cryo-air cooling · Safe for Gulf skin tones',
    },
    idealFor: {
      ar: 'الكلف، النمش، تصبغات الشمس، وآثار الحبوب',
      en: 'Melasma, sunspots & post-acne dark marks',
    },
    highlights: {
      ar: [
        'نبضات بيكوسكند تفتت الصبغة دون حرارة حارقة',
        'يمنع التصبغات العكسية في البشرة الحنطية والسمراء',
        'احمرار خفيف يزول خلال ساعات فقط',
      ],
      en: [
        'Photoacoustic pulses shatter pigment without excess heat',
        'Designed to prevent rebound pigmentation',
        'Light redness resolves within hours',
      ],
    },
    caption: {
      ar: 'تفتيح دقيق للكلف والتصبغات وتوحيد لون البشرة بأمان عالٍ.',
      en: 'Ultra-fast picosecond pulses for safe melasma & dark spot clearance.',
    },
    photo: revealDevicePicoway,
  },
  {
    id: 'g-fraxel',
    title: {
      ar: 'جهاز Fraxel لترميم الندبات والمسام',
      en: 'Fraxel Dual Fractional Laser',
    },
    tag: { ar: 'أجهزة العيادة', en: 'FDA Technology' },
    serviceId: 'fraxel-renewal',
    durationSpec: { ar: '35 – 45 دقيقة للجلسة', en: '35 – 45 mins/session' },
    comfortSpec: {
      ar: 'تخدير موضعي 30 دقيقة · تقشر لطيف 3–5 أيام',
      en: '30-min numbing cream · 3–5 days mild peeling',
    },
    idealFor: {
      ar: 'ندبات حب الشباب الحفرية، المسام الواسعة، وملمس البشرة',
      en: 'Acne scars, enlarged pores & uneven texture',
    },
    highlights: {
      ar: [
        'يجدد أدمة البشرة بنسبة مدروسة مع تعافٍ أسرع',
        'نتائج تراكمية واضحة في نعومة الخدين',
        'يُنفذ بإشراف استشاريي الجلدية والليزر',
      ],
      en: [
        'Fractional dermal resurfacing for rapid healing',
        'Visible smoothing across cheeks & scars',
        'Performed under dermatologist supervision',
      ],
    },
    caption: {
      ar: 'الليزر المجزأ العالمي لعلاج الندبات الحفرية والمسام الواسعة.',
      en: 'Fractional skin resurfacing for acne scars, enlarged pores, and glow.',
    },
    photo: revealDeviceFraxel,
  },
  {
    id: 'g-splendor',
    title: {
      ar: 'ليزر Splendor X و M22 المتكامل',
      en: 'Splendor X & M22 Laser Suite',
    },
    tag: { ar: 'تقنيات الليزر', en: 'Laser Tech' },
    serviceId: 'splendor-m22',
    durationSpec: { ar: '20 – 45 دقيقة', en: '20 – 45 mins' },
    comfortSpec: {
      ar: 'تبريد مزدوج DCS شبه معدوم الألم',
      en: 'DCS dual-cooling · virtually painless',
    },
    idealFor: {
      ar: 'إزالة الشعر لجميع ألوان البشرة، الوردية، والشعيرات',
      en: 'Hair removal for all skin tones & rosacea redness',
    },
    highlights: {
      ar: [
        'يمزج موجتي Alexandrite و Nd:YAG في ضربة واحدة',
        'بقعة مربعة دقيقة تمنع تفويت أي منطقة',
        'نظام M22 لضبط الاحمرار والوردية بلطف',
      ],
      en: [
        'Synchronized Alexandrite + Nd:YAG wavelengths',
        'Square spot coverage avoids missed patches',
        'M22 IPL calms rosacea and facial redness',
      ],
    },
    caption: {
      ar: 'تبريد مزدوج لإزالة الشعر دون ألم ومعالجة الاحمرار والوردية.',
      en: 'Dual-cooled laser hair removal and intense pulsed light facial clarity.',
    },
    photo: serviceLaserCare,
  },
  {
    id: 'g-lounge',
    title: {
      ar: 'صالة الاستشارات والانتظار · حي النفل',
      en: 'Private Consultation Lounge · An Nafal',
    },
    tag: { ar: 'ديكور العيادة', en: 'Clinic Interior' },
    serviceId: 'botox-fillers',
    durationSpec: { ar: 'مواعيد دقيقة دون انتظار طويل', en: 'Punctual scheduled visits' },
    comfortSpec: {
      ar: 'خصوصية تامة ومساحات انتظار منفصلة',
      en: 'Complete privacy & quiet separate suites',
    },
    idealFor: {
      ar: 'الاستشارات التشخيصية الخاصة وتنسيق الخطط العلاجية',
      en: 'Confidential consultations & customized plans',
    },
    highlights: {
      ar: [
        'مساحات استقبال مريحة بعيدة عن الازدحام',
        'أقسام علاجية خاصة تحفظ خصوصية المراجعات',
        'موقع ميسر في شارع محمد المقديمي بحي النفل',
      ],
      en: [
        'Calm hospitality-grade Riyadh reception',
        'Dedicated women-only treatment corridors',
        'Easy access in An Nafal, Northern Riyadh',
      ],
    },
    caption: {
      ar: 'مساحات انتظار مريحة ومنفصلة تضمن سرعة المواعيد وخصوصية المراجعين.',
      en: 'Calm, private architectural lounge designed for unhurried Riyadh consultations.',
    },
    photo: revealClinicLounge,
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
    default:
      return {
        transform: 'translate3d(0px, 22px, 0px) scale(0.76)',
        opacity: 0,
        zIndex: 10,
      };
  }
}

export const GallerySection = memo(function GallerySection({
  lang,
  onBookAppointment,
}: {
  lang: Lang;
  onBookAppointment: (serviceId?: string, prefillNote?: string) => void;
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);
  const isAr = lang === 'ar';
  const ArrowActionIcon = isAr ? ArrowLeft : ArrowRight;

  useModalBehavior(Boolean(activeGalleryItem), () => setActiveGalleryItem(null));

  const frontCardRef = useRef<HTMLDivElement | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number; captured: boolean } | null>(null);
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
    <section id="gallery" className="relative bg-[#FDF7FA] pt-4 pb-6 px-4 overflow-hidden scroll-mt-16">
      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          <h2 className="font-serif text-[22px] font-bold text-[#2D1B22]">
            {isAr ? (
              <>
                معرض <span className="text-[#C63872]">الأجهزة والديكور</span>
              </>
            ) : (
              <>
                Clinic <span className="italic text-[#C63872]">Devices & Suites</span>
              </>
            )}
          </h2>
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
        </div>
        <p className="mt-1 text-[12.5px] font-medium text-[#4E3741]">
          {isAr
            ? 'اضغطي على أي صورة لعرض المواصفات الكاملة والحجز الفوري'
            : 'Tap any photo to view complete clinical specs & book directly'}
        </p>
      </div>

      {/* Smooth Symmetric Card Stage */}
      <div className="relative mt-4 h-[318px] flex items-center justify-center" dir={isAr ? 'rtl' : 'ltr'}>
        <button
          type="button"
          onClick={() => stepGallery(-1)}
          aria-label={isAr ? 'البطاقة السابقة' : 'Previous card'}
          className={`absolute ${isAr ? 'right-0.5' : 'left-0.5'} top-1/2 -translate-y-1/2 z-40 w-9 h-9 rounded-full bg-white/95 border border-[#EED2DE] shadow-sm flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer`}
        >
          {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={() => stepGallery(1)}
          aria-label={isAr ? 'البطاقة التالية' : 'Next card'}
          className={`absolute ${isAr ? 'left-0.5' : 'right-0.5'} top-1/2 -translate-y-1/2 z-40 w-9 h-9 rounded-full bg-white/95 border border-[#EED2DE] shadow-sm flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer`}
        >
          {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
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
                }}
                onPointerMove={(e) => {
                  const start = pointerStartRef.current;
                  if (!isFront || !start) return;
                  const dxRaw = e.clientX - start.x;
                  const dyRaw = e.clientY - start.y;
                  if (!start.captured) {
                    if (Math.abs(dyRaw) > Math.abs(dxRaw) && Math.abs(dyRaw) > 10) {
                      pointerStartRef.current = null;
                      return;
                    }
                    if (Math.abs(dxRaw) > 16 && Math.abs(dxRaw) > Math.abs(dyRaw)) {
                      start.captured = true;
                      if (frontCardRef.current) {
                        frontCardRef.current.style.transition = 'none';
                      }
                    } else {
                      return;
                    }
                  }
                  const dx = Math.max(-140, Math.min(140, dxRaw));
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
                  const wasDragged = start.captured;
                  pointerStartRef.current = null;
                  if (wasDragged) {
                    resetFrontCardStyle();
                  }
                  if (Math.abs(dx) > 36) {
                    const goNext = isAr ? dx > 0 : dx < 0;
                    stepGallery(goNext ? 1 : -1);
                  } else {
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
                className={`absolute inset-0 rounded-[24px] overflow-hidden bg-white select-none touch-pan-y cursor-pointer ${
                  isFront
                    ? 'border-2 border-[#C63872]/80 shadow-[0_12px_28px_-12px_rgba(45,27,34,0.28)]'
                    : 'border-2 border-white shadow-xs'
                }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={item.photo}
                    alt={item.title[lang]}
                    fill
                    loading="lazy"
                    quality={75}
                    sizes="240px"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: item.objectPos || 'center' }}
                    className="object-cover pointer-events-none"
                  />
                </div>

                <div
                  dir={isAr ? 'rtl' : 'ltr'}
                  className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none"
                >
                  <span className="px-2.5 py-0.5 rounded-full bg-white/95 text-[10.5px] font-semibold text-[#C63872] shadow-xs">
                    {item.tag[lang]}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/95 text-[10.5px] font-bold text-[#2D1B22] tabular-nums shadow-xs">
                    {String(idx + 1).padStart(2, '0')} / {String(GALLERY_ITEMS.length).padStart(2, '0')}
                  </span>
                </div>

                <div
                  dir={isAr ? 'rtl' : 'ltr'}
                  className={`absolute inset-x-2.5 bottom-2.5 rounded-[16px] bg-white/96 border border-white px-3 py-2.5 shadow-sm pointer-events-none ${
                    isAr ? 'text-right' : 'text-left'
                  }`}
                >
                  <h3 className="font-serif text-[14.5px] font-bold text-[#2D1B22] leading-snug line-clamp-1">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium text-[#5C4750] line-clamp-1">
                    {item.caption[lang]}
                  </p>
                  <div className="mt-1 text-[10.5px] font-bold text-[#C63872]">
                    {isAr ? 'اضغطي للتفاصيل الكاملة والحجز ←' : 'Tap for full details & booking →'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Action Button Under Deck */}
      <div className="relative z-10 mt-3 flex flex-col items-center gap-2.5">
        <div className="flex items-center justify-center gap-1">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.title[lang]}
              onClick={() => setGalleryIdx(idx)}
              className="p-1.5 cursor-pointer flex items-center justify-center"
            >
              <span
                className={`block h-2 rounded-full transition-[width,background-color] duration-200 ${
                  idx === galleryIdx
                    ? 'w-6 bg-[#C63872]'
                    : 'w-2 bg-[#DFBFCF] hover:bg-[#D49EB6]'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActiveGalleryItem(GALLERY_ITEMS[galleryIdx])}
          className="min-h-[40px] px-5 py-2 rounded-full bg-white border border-[#E7CBD7] text-[#2D1B22] text-[12px] font-semibold hover:border-[#C63872] cursor-pointer shadow-xs"
        >
          {isAr ? 'عرض جميع مواصفات البطاقة الحالية' : 'View Full Specs & Book Current Card'}
        </button>
      </div>

      {/* Clean Editorial Gallery Lightbox Modal */}
      {activeGalleryItem && (
        <div
          className="fixed inset-0 z-50 bg-[#2D1B22]/48 flex justify-center items-center p-4"
          onClick={() => setActiveGalleryItem(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeGalleryItem.title[lang]}
            dir={isAr ? 'rtl' : 'ltr'}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-[392px] bg-white rounded-[26px] overflow-hidden border border-[#F0DCE5] shadow-2xl max-h-[90dvh] overflow-y-auto animate-pop-in ${
              isAr ? 'text-right' : 'text-left'
            }`}
          >
            <div className="relative h-[238px] w-full bg-[#FFF2F7] overflow-hidden">
              <Image
                src={activeGalleryItem.photo}
                alt={activeGalleryItem.title[lang]}
                fill
                priority
                quality={82}
                sizes="392px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />

              <button
                type="button"
                onClick={() => setActiveGalleryItem(null)}
                aria-label={isAr ? 'إغلاق المعاينة' : 'Close details'}
                className={`absolute top-3.5 ${
                  isAr ? 'left-3.5' : 'right-3.5'
                } w-9 h-9 rounded-full bg-white text-[#2D1B22] shadow-md flex items-center justify-center active:scale-95 transition-transform cursor-pointer z-10`}
              >
                <X className="w-4 h-4" />
              </button>
              <span
                className={`absolute bottom-3 ${
                  isAr ? 'right-3.5' : 'left-3.5'
                } px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#EE4F8F] to-[#C62B6C] text-white text-[10.5px] font-semibold shadow-xs`}
              >
                {activeGalleryItem.tag[lang]}
              </span>
            </div>

            <div className="p-5">
              <h3 className="font-serif text-[20px] font-bold text-[#2D1B22]">
                {activeGalleryItem.title[lang]}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[#4E3741]">
                {activeGalleryItem.caption[lang]}
              </p>

              {/* Complete Specs Block */}
              <div className="mt-3.5 rounded-2xl bg-[#FDF7F9] border border-[#F4E1E9] p-3.5 space-y-2 text-[11.5px] text-[#3E2831]">
                <div className="flex items-start gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#C63872] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#2D1B22]">
                      {isAr ? 'مدة الجلسة: ' : 'Duration: '}
                    </strong>
                    {activeGalleryItem.durationSpec[lang]}
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Activity className="w-3.5 h-3.5 text-[#C63872] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#2D1B22]">
                      {isAr ? 'الراحة والأمان: ' : 'Comfort & Safety: '}
                    </strong>
                    {activeGalleryItem.comfortSpec[lang]}
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C63872] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#2D1B22]">
                      {isAr ? 'مناسب لـ: ' : 'Ideal For: '}
                    </strong>
                    {activeGalleryItem.idealFor[lang]}
                  </div>
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                {activeGalleryItem.highlights[lang].map((hl) => (
                  <div
                    key={hl}
                    className="flex items-start gap-1.5 text-[11.5px] text-[#4E3741]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#C84E7D] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  const sid = activeGalleryItem.serviceId;
                  const titleNote = activeGalleryItem.title[lang];
                  setActiveGalleryItem(null);
                  onBookAppointment(sid, titleNote);
                }}
                className="mt-5 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>
                  {isAr
                    ? 'احجزي جلسة بهذا الجهاز عبر واتساب'
                    : 'Book This Procedure via WhatsApp'}
                </span>
                <ArrowActionIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});
