'use client';

import React, { memo, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Columns2,
  MoveHorizontal,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { Lang, LocalizedValue } from '@/lib/clinic-data';
import baMelasma from '@/src/assets/images/reveal_ba_melasma_1797590005628.jpg';
import baJawline from '@/src/assets/images/reveal_ba_jawline_1797590002876.jpg';
import baAcneScars from '@/src/assets/images/reveal_ba_acne_scars_1797590004283.jpg';
import baHairDensity from '@/src/assets/images/reveal_ba_hair_density_1797590005264.jpg';
import baLipBalance from '@/src/assets/images/reveal_ba_lip_balance_1797606800152.jpg';
import baBotoxLines from '@/src/assets/images/reveal_ba_botox_lines_1797606801845.jpg';
import baUnderEye from '@/src/assets/images/reveal_ba_undereye_1797606800538.jpg';
import baRosaceaM22 from '@/src/assets/images/reveal_ba_rosacea_m22_1797606801374.jpg';
import baBiostimulator from '@/src/assets/images/reveal_ba_biostimulator_1797606802390.jpg';

interface ClinicalCase {
  id: string;
  title: LocalizedValue;
  shortTitle: LocalizedValue;
  deviceOrProtocol: LocalizedValue;
  doctorName: LocalizedValue;
  sessions: LocalizedValue;
  duration: LocalizedValue;
  painLevel: LocalizedValue;
  timeframe: LocalizedValue;
  serviceId: string;
  summary: LocalizedValue;
  photo: StaticImageData;
  cropBottomStrip?: boolean;
}

const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case-melasma',
    title: {
      ar: 'تصفية الكلف والتصبغات بليزر PicoWay',
      en: 'Melasma & Sunspot Clearance via PicoWay',
    },
    shortTitle: { ar: 'الكلف والتصبغات', en: 'Melasma Clarity' },
    deviceOrProtocol: { ar: 'PicoWay بيكوسكند', en: 'PicoWay Picosecond' },
    doctorName: { ar: 'د. سعود العبيدة', en: 'Dr. Saud Al-Obaida' },
    sessions: { ar: '3 جلسات', en: '3 Sessions' },
    duration: { ar: '30 دقيقة/جلسة', en: '30 min/session' },
    painLevel: { ar: 'خفيف جداً بالتبريد', en: 'Gentle + cooling' },
    timeframe: { ar: 'بعد 6 أسابيع', en: 'After 6 Weeks' },
    serviceId: 'picoway-laser',
    summary: {
      ar: 'تفتيت صبغة الميلانين وتوحيد لون البشرة الحنطية بأمان تام دون تهيج أو تصبغ عكسي.',
      en: 'Shattered accumulated cheek melasma with zero surface overheating or rebound hyperpigmentation.',
    },
    photo: baMelasma,
  },
  {
    id: 'case-jawline',
    title: {
      ar: 'شد وتحديد خط الفك بجهاز Ultherapy',
      en: 'Non-Surgical Jawline Lift via Ultherapy',
    },
    shortTitle: { ar: 'شد الفك', en: 'Jawline Lift' },
    deviceOrProtocol: { ar: 'Ultherapy FDA', en: 'Ultherapy FDA' },
    doctorName: { ar: 'د. هيثم القزلان', en: 'Dr. Haitham Al-Gzlan' },
    sessions: { ar: 'جلسة واحدة', en: '1 Session' },
    duration: { ar: '50 دقيقة', en: '50 mins' },
    painLevel: { ar: 'محتمل بالتخدير الموضعي', en: 'Numbing comfort' },
    timeframe: { ar: 'بعد 10 أسابيع', en: 'After 10 Weeks' },
    serviceId: 'ultherapy-lift',
    summary: {
      ar: 'تحفيز الكولاجين العميق لرفع الترهل الخفيف وتحديد خط الفك والرقبة دون جراحة.',
      en: 'Deep ultrasound stimulation lifted lower-face laxity and sharpened jawline contour naturally.',
    },
    photo: baJawline,
    cropBottomStrip: true,
  },
  {
    id: 'case-acne-scars',
    title: {
      ar: 'ترميم ندبات حب الشباب بليزر Fraxel',
      en: 'Acne Scar & Pore Resurfacing via Fraxel',
    },
    shortTitle: { ar: 'ندبات الحبوب', en: 'Acne Scars' },
    deviceOrProtocol: { ar: 'Fraxel المجزأ', en: 'Fractional Fraxel' },
    doctorName: { ar: 'د. سعود العبيدة', en: 'Dr. Saud Al-Obaida' },
    sessions: { ar: '3 جلسات', en: '3 Sessions' },
    duration: { ar: '40 دقيقة/جلسة', en: '40 min/session' },
    painLevel: { ar: 'تخدير موضعي 30 د', en: '30-min numbing' },
    timeframe: { ar: 'بعد 8 أسابيع', en: 'After 8 Weeks' },
    serviceId: 'fraxel-renewal',
    summary: {
      ar: 'تحفيز تجديد الأدمة لتنعيم الندبات الحفرية وتقليص المسام الواسعة واستعادة صفاء الخدين.',
      en: 'Stimulated deep dermal collagen remodeling to smooth indented scars and minimize pores.',
    },
    photo: baAcneScars,
  },
  {
    id: 'case-hair-density',
    title: {
      ar: 'تكثيف الشعر وعلاج فراغات الفروة',
      en: 'Medical Hair Part Density Restoration',
    },
    shortTitle: { ar: 'تكثيف الشعر', en: 'Hair Density' },
    deviceOrProtocol: { ar: 'ميزوثيرابي ومحفزات', en: 'Scalp Protocol' },
    doctorName: { ar: 'د. هيثم القزلان', en: 'Dr. Haitham Al-Gzlan' },
    sessions: { ar: '4 جلسات', en: '4 Sessions' },
    duration: { ar: '35 دقيقة/جلسة', en: '35 min/session' },
    painLevel: { ar: 'وخز خفيف مريح', en: 'Mild cryo comfort' },
    timeframe: { ar: 'بعد 12 أسبوعاً', en: 'After 12 Weeks' },
    serviceId: 'hair-facial-care',
    summary: {
      ar: 'تقوية البصيلات الخاملة وتقليل التساقط النشط لزيادة الكثافة في خط منتصف الشعر.',
      en: 'Reactivated thinning central part follicles with clinical scalp diagnostics and growth therapy.',
    },
    photo: baHairDensity,
  },
  {
    id: 'case-lip-balance',
    title: {
      ar: 'تحديد وترطيب الشفاه بالفيلر الطبيعي',
      en: 'Natural Lip Hydration & Contour Filler',
    },
    shortTitle: { ar: 'فيلر الشفاه', en: 'Lip Contour' },
    deviceOrProtocol: { ar: 'فيلر حمض الهيالورونيك', en: 'Hyaluronic Micro-Filler' },
    doctorName: { ar: 'د. مروان الحداد', en: 'Dr. Marwan Al-Haddad' },
    sessions: { ar: 'جلسة واحدة', en: '1 Session' },
    duration: { ar: '25 دقيقة', en: '25 mins' },
    painLevel: { ar: 'وخز خفيف جداً', en: 'Minimal pinch' },
    timeframe: { ar: 'نتيجة فورية', en: 'Immediate Result' },
    serviceId: 'botox-fillers',
    summary: {
      ar: 'حقن متوازن لتحديد حواف الشفاه ومنحها امتلاءً ناعماً وترطيباً طبيعياً دون مظهر مبالغ فيه.',
      en: 'Conservative micro-droplet filler to define lip border symmetry and restore soft hydration naturally.',
    },
    photo: baLipBalance,
  },
  {
    id: 'case-botox-lines',
    title: {
      ar: 'تنعيم خطوط الجبهة والعبوس بالبوتوكس',
      en: 'Forehead & Frown Lines Precision Botox',
    },
    shortTitle: { ar: 'بوتوكس الجبهة', en: 'Forehead Botox' },
    deviceOrProtocol: { ar: 'بوتوكس طبي دقيق', en: 'Precision Botox' },
    doctorName: { ar: 'د. هيثم القزلان', en: 'Dr. Haitham Al-Gzlan' },
    sessions: { ar: 'جلسة واحدة', en: '1 Session' },
    duration: { ar: '15 – 20 دقيقة', en: '15 – 20 mins' },
    painLevel: { ar: 'إبر فائقة النعومة', en: 'Ultra-fine comfort' },
    timeframe: { ar: 'بعد 10 أيام', en: 'After 10 Days' },
    serviceId: 'botox-fillers',
    summary: {
      ar: 'إرخاء مدروس لعضلات التعبير لإزالة تجاعيد الجبهة وما بين الحاجبين مع بقاء حركة الحاجب طبيعية.',
      en: 'Targeted micro-units relax horizontal forehead and glabella creases while preserving natural expression.',
    },
    photo: baBotoxLines,
  },
  {
    id: 'case-undereye',
    title: {
      ar: 'تفتيح الهالات وتجديد محيط العين',
      en: 'Under-Eye Dark Circle & Hollow Refresh',
    },
    shortTitle: { ar: 'تحت العين', en: 'Under-Eye Care' },
    deviceOrProtocol: { ar: 'إبر نضارة وتجديد العين', en: 'Under-Eye Biorevitalization' },
    doctorName: { ar: 'د. مروان الحداد', en: 'Dr. Marwan Al-Haddad' },
    sessions: { ar: 'جلستان', en: '2 Sessions' },
    duration: { ar: '25 دقيقة', en: '25 mins' },
    painLevel: { ar: 'كانيولا لطيفة آمنة', en: 'Gentle micro-cannula' },
    timeframe: { ar: 'بعد 3 أسابيع', en: 'After 3 Weeks' },
    serviceId: 'botox-fillers',
    summary: {
      ar: 'تخفيف الإرهاق والتجويف تحت العين بتركيبات مخصصة آمنة تمنح إشراقة ناعمة ومظهراً مرتاحاً.',
      en: 'Refreshes tired under-eye shadows and hollowness with gentle tissue-safe boosters and light support.',
    },
    photo: baUnderEye,
  },
  {
    id: 'case-rosacea-m22',
    title: {
      ar: 'تهدئة الوردية واحمرار الخدود بليزر M22',
      en: 'Rosacea & Facial Redness Clearance via M22',
    },
    shortTitle: { ar: 'علاج الوردية', en: 'M22 Rosacea' },
    deviceOrProtocol: { ar: 'تقنية M22 IPL', en: 'M22 Vascular IPL' },
    doctorName: { ar: 'د. سارة المنصور', en: 'Dr. Sarah Al-Mansour' },
    sessions: { ar: '3 جلسات', en: '3 Sessions' },
    duration: { ar: '25 دقيقة/جلسة', en: '25 min/session' },
    painLevel: { ar: 'تبريد ملامس مريح', en: 'Chilled sapphire tip' },
    timeframe: { ar: 'بعد 6 أسابيع', en: 'After 6 Weeks' },
    serviceId: 'splendor-m22',
    summary: {
      ar: 'معالجة الشعيرات الدموية السطحية وتقليل نوبات الاحمرار والوردية لتبدو البشرة هادئة ومتجانسة.',
      en: 'Calms dilated facial vessels and persistent cheek flushing for visibly even, comfortable skin.',
    },
    photo: baRosaceaM22,
  },
  {
    id: 'case-biostimulator',
    title: {
      ar: 'شد النضارة ومحفزات الكولاجين سكولبترا وراديس',
      en: 'Sculptra & Radiesse Collagen Biostimulation',
    },
    shortTitle: { ar: 'سكولبترا وراديس', en: 'Biostimulators' },
    deviceOrProtocol: { ar: 'محفزات الكولاجين', en: 'Sculptra / Radiesse' },
    doctorName: { ar: 'د. هيثم القزلان', en: 'Dr. Haitham Al-Gzlan' },
    sessions: { ar: 'جلسة – جلستان', en: '1–2 Sessions' },
    duration: { ar: '35 دقيقة', en: '35 mins' },
    painLevel: { ar: 'مخدر موضعي مدمج', en: 'Lidocaine comfort' },
    timeframe: { ar: 'بعد 8 أسابيع', en: 'After 8 Weeks' },
    serviceId: 'botox-fillers',
    summary: {
      ar: 'تحفيز إنتاج الكولاجين الذاتي لشد الوجنتين وتحسين جودة البشرة ومرونتها دون امتلاء مصطنع.',
      en: 'Restores natural dermal collagen density, lifts mid-face contour, and boosts glow without bulk.',
    },
    photo: baBiostimulator,
  },
];

export const BeforeAfterSection = memo(function BeforeAfterSection({
  lang,
  onBookAppointment,
}: {
  lang: Lang;
  onBookAppointment: (serviceId?: string, prefillNote?: string) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'slider' | 'split'>('slider');
  const [sliderPct, setSliderPct] = useState(50);
  const isAr = lang === 'ar';

  const stageRef = useRef<HTMLDivElement | null>(null);
  const afterLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const splitSwipeRef = useRef<{ x: number; y: number } | null>(null);
  const infoSwipeRef = useRef<{ x: number; y: number } | null>(null);
  const thumbsStripRef = useRef<HTMLDivElement | null>(null);

  const currentCase = CLINICAL_CASES[activeIdx];
  const imageHeightClass = currentCase.cropBottomStrip ? 'h-[115%]' : 'h-full';

  const applySliderPercent = (pct: number, syncState = false) => {
    const clamped = Math.max(6, Math.min(94, pct));
    if (afterLayerRef.current) {
      afterLayerRef.current.style.clipPath = `inset(0 0 0 ${clamped}%)`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${clamped}%`;
    }
    if (syncState) setSliderPct(Math.round(clamped));
  };

  const updateFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => applySliderPercent(pct));
  };

  const selectCase = (idx: number) => {
    const wrapped = (idx + CLINICAL_CASES.length) % CLINICAL_CASES.length;
    setActiveIdx(wrapped);
    applySliderPercent(50, true);

    const strip = thumbsStripRef.current;
    if (strip) {
      const btn = strip.children[wrapped] as HTMLElement | undefined;
      if (btn) {
        const stripRect = strip.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        const delta =
          btnRect.left + btnRect.width / 2 - (stripRect.left + stripRect.width / 2);
        strip.scrollLeft += delta;
      }
    }
  };

  const ArrowActionIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <section
      id="results"
      className="relative py-6 px-4 bg-[#FDF8FA] overflow-hidden scroll-mt-16"
    >
      <div className="relative z-10 text-center">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7A3D56] mb-1">
          <Sparkles className="w-3.5 h-3.5 text-[#D14F82]" />
          <span>
            {isAr
              ? '9 حالات موثقة سريرياً بإشراف استشاريي ريفيل'
              : '9 Documented Clinical Cases · Reveal Consultants'}
          </span>
        </div>

        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          <h2 className="font-serif text-[22px] font-bold text-[#2D1B22]">
            {isAr ? (
              <>
                نتائج <span className="text-[#C63872]">قبل وبعد</span> الحقيقية
              </>
            ) : (
              <>
                Real <span className="italic text-[#C63872]">Before & After</span> Results
              </>
            )}
          </h2>
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
        </div>
        <p className="mt-1 text-[12.5px] font-medium text-[#4E3741]">
          {isAr
            ? 'اسحبي الفاصل للمقارنة، أو اختاري أي حالة من الشريط بالأسفل'
            : 'Drag the handle to compare, or jump straight to any case below'}
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="relative z-10 mt-3.5 flex justify-center">
        <div className="inline-flex rounded-full bg-[#FDF0F5] border border-[#F0D4E0] p-1">
          <button
            type="button"
            onClick={() => setViewMode('slider')}
            className={`min-h-[34px] px-4 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'slider'
                ? 'bg-[#C63872] text-white shadow-xs'
                : 'text-[#5C4750] hover:text-[#2D1B22]'
            }`}
          >
            <MoveHorizontal className="w-3.5 h-3.5" />
            <span>{isAr ? 'مقارنة بالسحب' : 'Interactive Slider'}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`min-h-[34px] px-4 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'split'
                ? 'bg-[#C63872] text-white shadow-xs'
                : 'text-[#5C4750] hover:text-[#2D1B22]'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>{isAr ? 'عرض مزدوج' : 'Side by Side'}</span>
          </button>
        </div>
      </div>

      {/* Main Comparison Card */}
      <div className="relative z-10 mt-3 rounded-[24px] bg-white border border-[#F0DCE5] shadow-sm overflow-hidden">
        {viewMode === 'slider' ? (
          <>
            <div
              ref={stageRef}
              dir="ltr"
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLDivElement).setPointerCapture?.(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                updateFromClientX(e.clientX);
              }}
              onPointerUp={(e) => {
                draggingRef.current = false;
                const rect = e.currentTarget.getBoundingClientRect();
                if (rect.width > 0) {
                  setSliderPct(Math.round(Math.max(6, Math.min(94, ((e.clientX - rect.left) / rect.width) * 100))));
                }
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
              className="relative w-full h-[288px] select-none touch-none cursor-ew-resize overflow-hidden bg-[#F9EDF2]"
            >
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <Image
                  src={currentCase.photo}
                  alt={`${currentCase.title[lang]} Before`}
                  width={900}
                  height={675}
                  loading="eager"
                  quality={78}
                  sizes="400px"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`absolute top-0 left-0 w-[200%] max-w-none ${imageHeightClass} object-cover object-left-top`}
                />
              </div>

              <div
                ref={afterLayerRef}
                style={{ clipPath: 'inset(0 0 0 50%)' }}
                className="absolute inset-0 overflow-hidden pointer-events-none"
              >
                <Image
                  src={currentCase.photo}
                  alt={`${currentCase.title[lang]} After`}
                  width={900}
                  height={675}
                  loading="eager"
                  quality={78}
                  sizes="400px"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`absolute top-0 right-0 w-[200%] max-w-none ${imageHeightClass} object-cover object-right-top`}
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#2D1B22]/25 to-transparent"
              />

              <div
                ref={dividerRef}
                style={{ left: '50%' }}
                className="pointer-events-none absolute inset-y-0 -translate-x-1/2 z-20 flex flex-col items-center justify-center"
              >
                <div className="w-[2px] h-full bg-white shadow-sm" />
                <div className="absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border-2 border-[#C63872] shadow-md flex items-center justify-center text-[#C63872]">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>

              <div className="pointer-events-none absolute top-3 inset-x-3 z-20 flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-[#2D1B22]/75 text-white text-[11px] font-semibold">
                  {isAr ? 'قبل' : 'Before'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#C63872] text-white text-[11px] font-semibold shadow-xs">
                  {isAr ? 'بعد' : 'After'} · {currentCase.timeframe[lang]}
                </span>
              </div>
            </div>

            {/* Clean Quick Preset Row Underneath Photo */}
            <div
              dir={isAr ? 'rtl' : 'ltr'}
              className="px-3 py-2 bg-[#FDF9FB] border-t border-[#F3E2EA] flex items-center justify-center gap-2"
            >
              {[
                { label: isAr ? 'عرض قبل' : 'Show Before', pct: 92 },
                { label: '50 / 50', pct: 50 },
                { label: isAr ? 'عرض بعد' : 'Show After', pct: 8 },
              ].map((preset) => {
                const isActive = Math.abs(sliderPct - preset.pct) <= 10;
                return (
                  <button
                    key={preset.pct}
                    type="button"
                    onClick={() => applySliderPercent(preset.pct, true)}
                    className={`min-h-[32px] px-3.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer tabular-nums ${
                      isActive
                        ? 'bg-[#FCEBF1] text-[#C63872] border border-[#EBC0D2]'
                        : 'bg-white text-[#5C4750] border border-[#EFE0E7] hover:text-[#2D1B22]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div
            dir="ltr"
            onPointerDown={(e) => {
              splitSwipeRef.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={(e) => {
              const start = splitSwipeRef.current;
              splitSwipeRef.current = null;
              if (!start) return;
              const dx = e.clientX - start.x;
              const dy = e.clientY - start.y;
              if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
                const goNext = isAr ? dx > 0 : dx < 0;
                selectCase(goNext ? activeIdx + 1 : activeIdx - 1);
              }
            }}
            className="relative w-full aspect-[4/3] bg-[#F9EDF2] overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
          >
            <Image
              src={currentCase.photo}
              alt={`${currentCase.title[lang]} comparison`}
              fill
              loading="eager"
              quality={78}
              sizes="400px"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`object-cover pointer-events-none ${
                currentCase.cropBottomStrip ? 'object-top scale-[1.08] origin-top' : 'object-center'
              }`}
            />

            <div className="pointer-events-none absolute top-3 inset-x-3 flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-[#2D1B22]/75 text-white text-[11px] font-semibold">
                {isAr ? 'قبل' : 'Before'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C63872] text-white text-[11px] font-semibold shadow-xs">
                {isAr ? 'بعد' : 'After'} · {currentCase.timeframe[lang]}
              </span>
            </div>
          </div>
        )}

        {/* Swipeable Case Details Panel (ignores button taps, zero vertical scroll lock) */}
        <div
          key={currentCase.id}
          dir={isAr ? 'rtl' : 'ltr'}
          onPointerDown={(e) => {
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            const target = e.target as HTMLElement | null;
            if (target?.closest('button, a')) return;
            infoSwipeRef.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            const start = infoSwipeRef.current;
            infoSwipeRef.current = null;
            if (!start) return;
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
              const goNext = isAr ? dx > 0 : dx < 0;
              selectCase(goNext ? activeIdx + 1 : activeIdx - 1);
            }
          }}
          onPointerCancel={() => {
            infoSwipeRef.current = null;
          }}
          className={`p-4 bg-white border-t border-[#F4E3EB] touch-pan-y select-none cursor-grab active:cursor-grabbing animate-pop-in ${
            isAr ? 'text-right' : 'text-left'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[11px] font-semibold text-[#C63872]">
                {currentCase.deviceOrProtocol[lang]}
              </span>
              <h3 className="font-serif text-[17px] font-bold text-[#2D1B22] leading-snug mt-0.5">
                {currentCase.title[lang]}
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                onBookAppointment(currentCase.serviceId, `${currentCase.title[lang]}`)
              }
              className="shrink-0 min-h-[38px] px-4 py-1.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[11.5px] font-semibold inline-flex items-center gap-1 shadow-xs hover:brightness-105 active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
            >
              <span>{isAr ? 'احجزي' : 'Book'}</span>
              <ArrowActionIcon className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="mt-2 text-[12px] leading-[1.6] text-[#4E3741]">
            {currentCase.summary[lang]}
          </p>

          <div className="mt-3 pt-2.5 border-t border-[#F5E7EE] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-[#4E3741]">
            <div className="flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-[#C63872] shrink-0" />
              <span className="font-semibold text-[#2D1B22]">
                {currentCase.doctorName[lang]}
              </span>
            </div>
            <div className="flex items-center gap-1.5 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#C63872] shrink-0" />
              <span>
                {currentCase.sessions[lang]} · {currentCase.duration[lang]}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C63872] shrink-0" />
              <span>{currentCase.painLevel[lang]}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Arrows + Counter (RTL-aware) */}
      <div className="relative z-10 mt-3 flex items-center justify-between gap-2" dir={isAr ? 'rtl' : 'ltr'}>
        <button
          type="button"
          onClick={() => selectCase(activeIdx - 1)}
          aria-label={isAr ? 'الحالة السابقة' : 'Previous case'}
          className="w-10 h-10 rounded-full bg-white border border-[#EED2DE] shadow-xs flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer shrink-0"
        >
          {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[12px] font-bold text-[#2D1B22] tabular-nums" dir="ltr">
            {String(activeIdx + 1).padStart(2, '0')} / {String(CLINICAL_CASES.length).padStart(2, '0')}
          </span>
          <span className="text-[12px] font-medium text-[#5C4750]">
            · {currentCase.shortTitle[lang]}
          </span>
        </div>

        <button
          type="button"
          onClick={() => selectCase(activeIdx + 1)}
          aria-label={isAr ? 'الحالة التالية' : 'Next case'}
          className="w-10 h-10 rounded-full bg-white border border-[#EED2DE] shadow-xs flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer shrink-0"
        >
          {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Scrollable 9-Case Thumbnail Selector Strip (RTL-aware) */}
      <div
        ref={thumbsStripRef}
        dir={isAr ? 'rtl' : 'ltr'}
        className="relative z-10 mt-2.5 flex gap-2 overflow-x-auto no-scrollbar px-0.5 py-1 touch-pan-x"
      >
        {CLINICAL_CASES.map((item, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectCase(idx)}
              className={`shrink-0 w-[94px] rounded-2xl p-1 text-center cursor-pointer transition-[border-color,background-color] duration-150 ${
                isSelected
                  ? 'bg-[#FFF7FA] border-2 border-[#C63872]'
                  : 'bg-white border border-[#F0DCE5] hover:border-[#D99AB4]'
              }`}
            >
              <div className="relative h-12 w-full rounded-xl overflow-hidden">
                <Image
                  src={item.photo}
                  alt={item.shortTitle[lang]}
                  fill
                  loading="lazy"
                  quality={70}
                  sizes="94px"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`object-cover ${
                    item.cropBottomStrip ? 'object-top' : 'object-center'
                  }`}
                />
              </div>
              <span
                className={`mt-1 block text-[10.5px] leading-snug font-semibold line-clamp-1 ${
                  isSelected ? 'text-[#C63872]' : 'text-[#4E3741]'
                }`}
              >
                {item.shortTitle[lang]}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
});
