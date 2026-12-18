'use client';

import React, { memo, useState } from 'react';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Clapperboard,
  Clock,
  ExternalLink,
  Globe,
  Instagram,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Video,
} from 'lucide-react';
import revealClinicLogo from '@/src/assets/images/reveal_clinic_logo_1797591189135.jpg';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  buildWhatsAppUrl,
  CLINIC_LINKTREE_URL,
  CLINIC_MAPS_URL,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_TEL,
  CLINIC_SECONDARY_PHONE,
  CLINIC_TEXT,
  FAQS,
  SOCIAL_ICON_LINKS,
  type FaqItem,
  type Lang,
} from '@/lib/clinic-data';
import { FooterSilkWaves } from './WaveLayers';

type FaqFilter = 'all' | FaqItem['category'];

const FAQ_TABS: { id: FaqFilter; ar: string; en: string }[] = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'pain-time', ar: 'الألم والمدة', en: 'Pain & Time' },
  { id: 'safety-results', ar: 'الأمان والنتائج', en: 'Safety & Results' },
  { id: 'booking-payment', ar: 'الترخيص والتقسيط', en: 'MOH & Payments' },
];

export const FaqAndContactSection = memo(function FaqAndContactSection({
  lang,
  onBookAppointment,
}: {
  lang: Lang;
  onBookAppointment?: () => void;
}) {
  const isRtl = lang === 'ar';
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;
  const clinic = CLINIC_TEXT[lang];

  const [faqFilter, setFaqFilter] = useState<FaqFilter>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const [showAllFaqs, setShowAllFaqs] = useState(true);
  const [legalNotice, setLegalNotice] = useState<string | null>(null);
  const [mapZoom, setMapZoom] = useState<number>(1);

  const filteredFaqs =
    faqFilter === 'all' ? FAQS : FAQS.filter((f) => f.category === faqFilter);
  const visibleFaqs = showAllFaqs ? filteredFaqs : filteredFaqs.slice(0, 4);

  const whatsappChatUrl = buildWhatsAppUrl(
    isRtl
      ? 'مرحباً عيادات ريفيل (الرياض - حي النفل)، أود الاستفسار عن المواعيد والخدمات.'
      : 'Hello Reveal Clinics (An Nafal, Riyadh), I would like to inquire about appointments and services.'
  );

  const renderFooterSocialIcon = (id: string) => {
    const iconCls = 'w-[17px] h-[17px] stroke-[1.75] text-[#C63872]';
    if (id === 'whatsapp') {
      return (
        <WhatsAppIcon
          size={20}
          imgClassName="[filter:hue-rotate(196deg)_saturate(0.95)_brightness(1.04)]"
        />
      );
    }
    if (id === 'tiktok-clinic') return <Clapperboard className={iconCls} />;
    if (id === 'tiktok-doctor') return <Video className={iconCls} />;
    if (id === 'instagram') return <Instagram className={iconCls} />;
    if (id === 'snapchat') return <Camera className={iconCls} />;
    if (id === 'phone') return <Phone className={iconCls} />;
    return <Globe className={iconCls} />;
  };

  return (
    <>
      {/* ================= 5. COMPREHENSIVE PATIENT-CONCERNS FAQ ================= */}
      <section
        id="faq"
        className="bg-gradient-to-b from-[#FDF5F8] via-[#FCF8FA] to-[#FDF6F9] pt-6 pb-6 px-4"
      >
        <div className="text-center">
          <h2 className="font-serif text-[22px] font-bold text-[#2D1B22]">
            {isRtl ? 'الأسئلة الشائعة ومخاوف المراجعين' : 'Frequently Asked Questions'}
          </h2>
          <p className="mt-0.5 text-[12px] font-medium text-[#4E3741]">
            {isRtl
              ? 'إجابات صريحة حول الألم، مدة الجلسة، فترة النقاهة، والتقسيط'
              : 'Clear answers on comfort, procedure times, recovery & Tabby/Tamara'}
          </p>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5">
          {FAQ_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFaqFilter(tab.id);
                setShowAllFaqs(true);
                const first =
                  tab.id === 'all' ? FAQS[0] : FAQS.find((f) => f.category === tab.id);
                if (first) setOpenFaqId(first.id);
              }}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                faqFilter === tab.id
                  ? 'bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white shadow-xs'
                  : 'bg-white border border-[#F0D4E0] text-[#5C4750] hover:text-[#2D1B22]'
              }`}
            >
              {tab[lang]}
            </button>
          ))}
        </div>

        <div className="mt-3.5 space-y-2.5">
          {visibleFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl bg-white overflow-hidden transition-[border-color,box-shadow] duration-150 ${
                  isOpen
                    ? 'border-2 border-[#E03D82] shadow-[0_4px_14px_rgba(224,61,130,0.22)] ring-1 ring-[#FAD3E4]/80'
                    : 'border border-[#F2E0E7] shadow-2xs hover:border-[#E86699]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className={`w-full min-h-[46px] px-4 py-3 flex items-center justify-between text-[13px] font-semibold cursor-pointer gap-2 transition-colors ${
                    isOpen ? 'text-[#C62B6C]' : 'text-[#2D1B22] hover:text-[#C63872]'
                  } ${isRtl ? 'text-right' : 'text-left'}`}
                >
                  <span>{faq.q[lang]}</span>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${
                      isOpen
                        ? 'bg-[#FCEBF1] border border-[#E86699] text-[#C62B6C] shadow-[0_0_10px_rgba(224,61,130,0.25)]'
                        : 'bg-[#FDF6F9] border border-[#F2DCE6] text-[#2D1B22]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
                {isOpen && (
                  <div
                    className={`px-4 pb-3.5 text-[12px] leading-[1.65] text-[#4E3741] border-t border-[#F6E2EC] pt-2.5 ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  >
                    {faq.a[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredFaqs.length > 4 && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setShowAllFaqs((prev) => !prev)}
              className="min-h-[38px] px-5 py-1.5 rounded-full bg-white border border-[#ECCAD8] text-[#2D1B22] text-[12px] font-semibold inline-flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap"
            >
              <span>
                {showAllFaqs
                  ? isRtl
                    ? 'طي الأسئلة'
                    : 'Show Fewer'
                  : isRtl
                    ? 'عرض جميع الأسئلة'
                    : 'View All FAQs'}
              </span>
              <DirArrow className="w-3.5 h-3.5 text-[#C63872]" />
            </button>
          </div>
        )}
      </section>

      {/* ================= 6. VISIT OUR CLINIC & GOOGLE MAPS ================= */}
      <section
        id="contact"
        className="relative px-4 pt-3 pb-6 bg-[#FDF6F9] overflow-hidden"
      >
        <div className="relative rounded-[24px] bg-white border border-[#F3DCE6] p-3.5 shadow-sm">
          <div className="grid grid-cols-[0.98fr_1.02fr] gap-3 items-stretch">
            <div
              className={`flex flex-col justify-center ${
                isRtl ? 'pr-0.5 text-right' : 'pl-0.5 text-left'
              }`}
            >
              <h2 className="font-serif text-[20px] font-bold text-[#2D1B22] leading-tight">
                {isRtl ? 'زيارة عيادات ريفيل' : 'Visit Reveal Clinics'}
              </h2>
              <p className="text-[11px] font-medium text-[#4E3741] mt-1">
                {isRtl
                  ? 'موقعنا في شمال الرياض · حي النفل.'
                  : 'Located in An Nafal, North Riyadh.'}
              </p>

              <div className="mt-2.5 space-y-1.5 text-[10.5px] font-medium text-[#2D1B22]">
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C94B7C] shrink-0 mt-0.5" />
                  <span className="leading-[1.45]">{clinic.address}</span>
                </div>
                <div className="flex items-start gap-1.5 text-[#5C4750]">
                  <Clock className="w-3.5 h-3.5 text-[#C94B7C] shrink-0 mt-0.5" />
                  <span className="leading-[1.35]">{clinic.hours}</span>
                </div>
                <a
                  href={CLINIC_PHONE_TEL}
                  className="flex items-center gap-1.5 hover:text-[#C63872] tabular-nums py-0.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C94B7C] shrink-0" />
                  <span dir="ltr">{CLINIC_PHONE_DISPLAY}</span>
                </a>
                <a
                  href={CLINIC_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[#C63872] font-semibold hover:underline py-0.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>{isRtl ? 'فتح في خرائط جوجل' : 'Open in Google Maps'}</span>
                </a>
              </div>

              <a
                href={whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 min-h-[36px] px-3 py-1.5 rounded-full bg-white border border-[#F0BBD0] text-[#2D1B22] hover:bg-[#FFF8FB] text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform whitespace-nowrap"
              >
                <WhatsAppIcon size={18} />
                <span>{isRtl ? 'تواصل واتساب' : 'WhatsApp Chat'}</span>
              </a>
            </div>

            <div className="relative min-h-[186px] rounded-2xl bg-white p-1 border border-[#F1DBE5] shadow-xs">
              <div className="relative w-full h-full min-h-[178px] rounded-[12px] bg-[#F4EFEA] overflow-hidden">
                <div
                  className="w-full h-full transition-transform duration-150 origin-center"
                  style={{ transform: `scale(${mapZoom})` }}
                >
                  <svg
                    viewBox="0 0 220 180"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full object-cover"
                  >
                    <rect width="220" height="180" fill="#F2EFEA" />
                    <path
                      d="M-10 142C36 128 66 154 114 146C150 140 184 156 230 148V190H-10V142Z"
                      fill="#CFE5F5"
                    />
                    <path d="M12 16C44 12 68 20 74 44C62 56 32 60 12 50Z" fill="#D9EAD3" />
                    <rect x="148" y="88" width="54" height="36" rx="8" fill="#D9EAD3" />

                    <g fill="#E5DFD7" stroke="#D5CDC3" strokeWidth="0.8">
                      <rect x="24" y="72" width="28" height="22" rx="3" />
                      <rect x="60" y="74" width="22" height="18" rx="3" />
                      <rect x="92" y="22" width="32" height="20" rx="3" />
                      <rect x="136" y="24" width="36" height="24" rx="3" />
                      <rect x="146" y="56" width="26" height="20" rx="3" />
                      <rect x="22" y="108" width="34" height="20" rx="3" />
                      <rect x="88" y="108" width="30" height="22" rx="3" />
                    </g>

                    <rect
                      x="96"
                      y="68"
                      width="32"
                      height="26"
                      rx="4"
                      fill="#FCE6EE"
                      stroke="#D96B96"
                      strokeWidth="1.4"
                    />

                    <path d="M0 100L220 82" stroke="#DCD5CC" strokeWidth="7" />
                    <path d="M0 100L220 82" stroke="#FFFFFF" strokeWidth="5" />
                    <path d="M78 0L84 180" stroke="#DCD5CC" strokeWidth="7" />
                    <path d="M78 0L84 180" stroke="#FFFFFF" strokeWidth="5" />
                    <path d="M138 0L132 140" stroke="#DCD5CC" strokeWidth="5.5" />
                    <path d="M138 0L132 140" stroke="#FFFFFF" strokeWidth="3.8" />

                    <path d="M-8 62L228 48" stroke="#E0B97A" strokeWidth="10" />
                    <path d="M-8 62L228 48" stroke="#FFF4D8" strokeWidth="7.5" />
                    <path d="M-8 62L228 48" stroke="#E7C286" strokeWidth="0.9" strokeDasharray="4 4" />

                    <circle cx="80" cy="57" r="9.5" fill="#FFF4D8" stroke="#E0B97A" strokeWidth="1.6" />
                    <circle cx="80" cy="57" r="4" fill="#D9EAD3" />

                    <text
                      x="138"
                      y="45"
                      fill="#7A6B5C"
                      fontSize="6.4"
                      fontWeight="600"
                      transform="rotate(-3.5 138 45)"
                    >
                      {isRtl ? 'حي النفل · الرياض' : 'An Nafal · Riyadh'}
                    </text>
                    <text
                      x="12"
                      y="95"
                      fill="#7A6B5C"
                      fontSize="6.2"
                      fontWeight="600"
                      transform="rotate(-4.5 12 95)"
                    >
                      {isRtl ? 'ش. محمد المقديمي' : 'Al Maqdimi St'}
                    </text>
                  </svg>
                </div>

                <a
                  href={CLINIC_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group z-10"
                >
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#EBC7D6] shadow-xs text-[9px] font-bold text-[#2D1B22] mb-1 whitespace-nowrap">
                    {isRtl ? 'عيادات ريفيل · النفل' : 'Reveal Clinics · An Nafal'}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#C63872] text-white shadow-sm border-2 border-white flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MapPin className="w-4 h-4 fill-white text-[#C63872]" />
                  </span>
                </a>

                <div className="absolute right-2 bottom-2 z-20 flex flex-col gap-1">
                  <button
                    type="button"
                    aria-label={isRtl ? 'تكبير الخريطة' : 'Zoom in'}
                    onClick={() => setMapZoom((z) => Math.min(1.4, +(z + 0.15).toFixed(2)))}
                    className="w-7 h-7 rounded-lg bg-white border border-[#E5D7DE] shadow-xs flex items-center justify-center text-[#2D1B22] hover:bg-[#FDF0F5] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={isRtl ? 'تصغير الخريطة' : 'Zoom out'}
                    onClick={() => setMapZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))}
                    className="w-7 h-7 rounded-lg bg-white border border-[#E5D7DE] shadow-xs flex items-center justify-center text-[#2D1B22] hover:bg-[#FDF0F5] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. FOOTER (NEAT MONOCHROME ICON BAR + REAL MONOGRAM LOGO) ================= */}
      <footer className="relative pt-13 pb-14 px-4 overflow-hidden">
        <FooterSilkWaves />

        <div className="relative z-20">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="relative w-10 h-10 rounded-full bg-white border border-[#F5D6E3] overflow-hidden shadow-xs shrink-0">
                <Image
                  src={revealClinicLogo}
                  alt={clinic.brandName}
                  fill
                  sizes="40px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className={`leading-none ${isRtl ? 'text-right' : 'text-left'}`}>
                <div className="font-serif text-[20px] font-bold text-[#2D1B22]">
                  {clinic.brandName}
                </div>
                <div className="text-[10.5px] font-medium text-[#4E3741] mt-0.5">
                  {clinic.brandSub}
                </div>
              </div>
            </div>

            {onBookAppointment && (
              <button
                type="button"
                onClick={onBookAppointment}
                className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[11px] font-semibold inline-flex items-center gap-1 shadow-xs cursor-pointer whitespace-nowrap"
              >
                <span>{isRtl ? 'احجزي الآن' : 'Book Now'}</span>
                <DirArrow className="w-3 h-3" />
              </button>
            )}
          </div>

          <p
            className={`mt-3.5 text-[12px] leading-[1.6] text-[#4E3741] max-w-[340px] ${
              isRtl ? 'text-right' : 'text-left'
            }`}
          >
            {isRtl
              ? 'عيادات الجلدية والتجميل والليزر في حي النفل بالرياض، بإشراف استشاريين سعوديين وترخيص وزارة الصحة السعودية.'
              : 'Consultant dermatology, aesthetic medicine, and FDA-cleared laser clinic in An Nafal, Riyadh—licensed by the Saudi Ministry of Health.'}
          </p>

          <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#7A3D56]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C63872] shrink-0" />
            <span>
              {isRtl
                ? 'منشأة مرخصة من وزارة الصحة · متاح مدى، Apple Pay، تابي وتمارا'
                : 'Saudi MOH Licensed · Mada, Apple Pay, Tabby & Tamara accepted'}
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-2xl bg-white/90 border border-[#F1D8E3] px-3.5 py-2.5 text-[11px] text-[#3E2831]">
            <div className={isRtl ? 'text-right' : 'text-left'}>
              <span className="block font-bold text-[#2D1B22]">
                {isRtl ? 'ساعات العمل' : 'Working Hours'}
              </span>
              <span className="text-[#5C4750]">{clinic.hours}</span>
            </div>
            <div className={isRtl ? 'text-left' : 'text-right'}>
              <span className="block font-bold text-[#2D1B22]">
                {isRtl ? 'الحجز المباشر' : 'Direct Line'}
              </span>
              <a
                href={CLINIC_PHONE_TEL}
                dir="ltr"
                className="text-[#C63872] font-semibold tabular-nums block"
              >
                {CLINIC_PHONE_DISPLAY}
              </a>
              <a
                href={`tel:${CLINIC_SECONDARY_PHONE.replace(/\s+/g, '')}`}
                dir="ltr"
                className="text-[10px] text-[#5C4750] hover:text-[#2D1B22] tabular-nums block"
              >
                {CLINIC_SECONDARY_PHONE}
              </a>
            </div>
          </div>

          {/* Uniform Monochrome Single-Row Social Icons Bar */}
          <div className="mt-4">
            <div className="grid grid-cols-7 gap-2 max-w-[308px] mx-auto place-items-center">
              {SOCIAL_ICON_LINKS.map((channel) => {
                const titleText = isRtl ? channel.labelAr : channel.labelEn;
                const isExternal = !channel.href.startsWith('tel:');
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={titleText}
                    title={titleText}
                    className="w-9 h-9 rounded-full bg-white border border-[#F2D5E1] text-[#C63872] hover:border-[#C63872] hover:shadow-[0_0_12px_rgba(224,61,130,0.22)] flex items-center justify-center shadow-2xs active:scale-95 transition-all"
                  >
                    {renderFooterSocialIcon(channel.id)}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#EED3DF] my-4" />

          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12px] font-semibold text-[#2D1B22]">
            <a href="#hero" className="hover:text-[#C63872] whitespace-nowrap">
              {isRtl ? 'الرئيسية' : 'Home'}
            </a>
            <a href="#services" className="hover:text-[#C63872] whitespace-nowrap">
              {isRtl ? 'الخدمات' : 'Treatments'}
            </a>
            <a href="#about" className="hover:text-[#C63872] whitespace-nowrap">
              {isRtl ? 'عن ريفيل' : 'About'}
            </a>
            <a href="#specialists" className="hover:text-[#C63872] whitespace-nowrap">
              {isRtl ? 'الأطباء' : 'Doctors'}
            </a>
            <a href="#results" className="hover:text-[#C63872] whitespace-nowrap">
              {isRtl ? 'قبل وبعد' : 'Results'}
            </a>
            <a href="#offers" className="hover:text-[#C63872] whitespace-nowrap">
              {isRtl ? 'العروض' : 'Offers'}
            </a>
            <a href="#gallery" className="hover:text-[#C63872] whitespace-nowrap">
              {isRtl ? 'الأجهزة' : 'Devices'}
            </a>
            <a href="#faq" className="hover:text-[#C63872] whitespace-nowrap">
              {isRtl ? 'الأسئلة' : 'FAQ'}
            </a>
            <a
              href={CLINIC_LINKTREE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C63872] hover:underline whitespace-nowrap"
            >
              Linktree
            </a>
          </nav>

          <div className="mt-5 text-center text-[11px] font-medium text-[#4E3741] leading-[1.7]">
            <p>
              {clinic.address} · <span dir="ltr">{CLINIC_PHONE_DISPLAY}</span>
            </p>
            <p className="mt-0.5">
              {isRtl
                ? '© 2026 عيادات ريفيل (Reveal Clinics). جميع الحقوق محفوظة.'
                : '© 2026 Reveal Clinics Riyadh. All rights reserved.'}
            </p>
            <div className="mt-1.5 flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setLegalNotice(
                    isRtl
                      ? 'سياسة الخصوصية: جميع بيانات المراجعين والملفات الطبية سرية تماماً وفق أنظمة وزارة الصحة.'
                      : 'Privacy Policy: All patient inquiries and medical records are kept strictly confidential under MOH regulations.'
                  )
                }
                className="hover:text-[#2D1B22] cursor-pointer"
              >
                {isRtl ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() =>
                  setLegalNotice(
                    isRtl
                      ? 'الشروط والأحكام: يتم تأكيد المواعيد والعروض حسب تقييم الطبيب وتوفر المواعيد.'
                      : 'Terms & Conditions: Treatment suitability and seasonal packages are confirmed following physician evaluation.'
                  )
                }
                className="hover:text-[#2D1B22] cursor-pointer"
              >
                {isRtl ? 'الشروط والأحكام' : 'Terms & Conditions'}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalNotice && (
        <div
          className="fixed inset-0 z-50 bg-[#2D1B22]/35 flex justify-center items-center p-4"
          onClick={() => setLegalNotice(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] bg-white rounded-2xl p-5 shadow-xl border border-[#F5DCE6] text-center animate-pop-in"
          >
            <p className="text-[13px] leading-[1.6] text-[#2D1B22]">{legalNotice}</p>
            <button
              type="button"
              onClick={() => setLegalNotice(null)}
              className="mt-4 px-5 py-2 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold cursor-pointer"
            >
              {isRtl ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </>
  );
});
