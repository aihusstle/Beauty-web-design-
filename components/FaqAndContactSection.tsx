'use client';

import React, { memo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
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
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Video,
} from 'lucide-react';
import revealClinicLogo from '@/src/assets/images/reveal_clinic_logo_1797591189135.jpg';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CLINIC_CONFIG } from '@/lib/clinic-config';
import { trackClinicEvent } from '@/lib/tracking';
import {
  buildWhatsAppUrl,
  CLINIC_LINKTREE_URL,
  CLINIC_MAPS_EMBED_URL,
  CLINIC_MAPS_URL,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_TEL,
  CLINIC_SECONDARY_PHONE,
  CLINIC_SECONDARY_PHONE_TEL,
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
  const { legal } = CLINIC_CONFIG;
  const licenseParts = [
    legal.mohLicenseNumber
      ? isRtl
        ? `ترخيص الصحة: ${legal.mohLicenseNumber}`
        : `MOH: ${legal.mohLicenseNumber}`
      : '',
    legal.crNumber
      ? isRtl
        ? `س.ت: ${legal.crNumber}`
        : `CR: ${legal.crNumber}`
      : '',
    legal.vatNumber
      ? isRtl
        ? `الرقم الضريبي: ${legal.vatNumber}`
        : `VAT: ${legal.vatNumber}`
      : '',
  ].filter(Boolean);

  const filteredFaqs =
    faqFilter === 'all' ? FAQS : FAQS.filter((f) => f.category === faqFilter);
  const visibleFaqs = showAllFaqs ? filteredFaqs : filteredFaqs.slice(0, 4);

  const whatsappChatUrl = buildWhatsAppUrl(
    isRtl
      ? 'مرحباً عيادات ريفيل (الرياض - حي النفل)، أود الاستفسار عن المواعيد والخدمات.'
      : 'Hello Reveal Clinics (An Nafal, Riyadh), I would like to inquire about appointments and services.'
  );

  const renderFooterSocialIcon = (id: string) => {
    const iconCls = 'w-[17px] h-[17px] stroke-[1.75] text-[#FCEAF1]';
    if (id === 'whatsapp') return <MessageCircle className={iconCls} />;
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
        className="bg-gradient-to-b from-[#FDF5F8] via-[#FCF8FA] to-[#FDF6F9] pt-6 pb-6 px-4 scroll-mt-16"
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
              className={`min-h-[34px] px-3.5 py-1 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                faqFilter === tab.id
                  ? 'bg-[#C63872] text-white shadow-xs'
                  : 'bg-white border border-[#EED2DE] text-[#5C4750] hover:text-[#2D1B22]'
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
                    ? 'border border-[#C63872]/60 shadow-[0_6px_18px_-10px_rgba(198,56,114,0.2)]'
                    : 'border border-[#F0DCE5] shadow-2xs hover:border-[#D99AB4]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className={`w-full min-h-[48px] px-4 py-3 flex items-center justify-between text-[13px] font-semibold cursor-pointer gap-2 transition-colors ${
                    isOpen ? 'text-[#C63872]' : 'text-[#2D1B22] hover:text-[#C63872]'
                  } ${isRtl ? 'text-right' : 'text-left'}`}
                >
                  <span className="leading-snug">{faq.q[lang]}</span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#FCEBF1] border border-[#EBC0D2] text-[#C63872]'
                        : 'bg-[#FDF6F9] border border-[#EFE0E7] text-[#2D1B22]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
                {isOpen && (
                  <div
                    className={`px-4 pb-3.5 text-[12.5px] leading-[1.68] text-[#4E3741] border-t border-[#F4E3EB] pt-2.5 ${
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

      {/* ================= 6. VISIT OUR CLINIC & REAL GOOGLE MAPS ================= */}
      <section
        id="contact"
        className="relative px-4 pt-3 pb-6 bg-[#FDF6F9] overflow-hidden scroll-mt-16"
      >
        <div className="relative rounded-[24px] bg-white border border-[#F0DCE5] p-4 shadow-sm space-y-3.5">
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <h2 className="font-serif text-[21px] font-bold text-[#2D1B22] leading-tight">
              {isRtl ? 'زيارة عيادات ريفيل' : 'Visit Reveal Clinics'}
            </h2>
            <p className="text-[12px] font-medium text-[#4E3741] mt-0.5">
              {isRtl
                ? 'موقعنا في شمال الرياض · حي النفل.'
                : 'Located in An Nafal, North Riyadh.'}
            </p>

            <div className="mt-3 space-y-2 text-[12px] font-medium text-[#2D1B22]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C63872] shrink-0 mt-0.5" />
                <span className="leading-[1.5]">{clinic.address}</span>
              </div>
              <div className="flex items-start gap-2 text-[#5C4750]">
                <Clock className="w-4 h-4 text-[#C63872] shrink-0 mt-0.5" />
                <span className="leading-[1.45]">{clinic.hours}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href={CLINIC_PHONE_TEL}
                  onClick={() => trackClinicEvent('call_click', { location: 'contact' })}
                  className="flex items-center gap-2 hover:text-[#C63872] tabular-nums py-0.5 w-fit"
                >
                  <Phone className="w-4 h-4 text-[#C63872] shrink-0" />
                  <span dir="ltr">{CLINIC_PHONE_DISPLAY}</span>
                </a>
                <a
                  href={CLINIC_SECONDARY_PHONE_TEL}
                  onClick={() => trackClinicEvent('call_click', { location: 'contact_secondary' })}
                  className="flex items-center gap-1.5 text-[11.5px] text-[#5C4750] hover:text-[#C63872] tabular-nums py-0.5 w-fit"
                >
                  <span dir="ltr">{CLINIC_SECONDARY_PHONE}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="relative w-full h-[200px] rounded-2xl overflow-hidden border border-[#F0DCE5] bg-[#F4EFEA]">
            <iframe
              title={isRtl ? 'موقع عيادات ريفيل على خرائط جوجل' : 'Reveal Clinics on Google Maps'}
              src={CLINIC_MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={CLINIC_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClinicEvent('maps_click', { location: 'contact' })}
              className="min-h-[42px] px-3 py-2 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] transition-transform whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span>{isRtl ? 'فتح في خرائط جوجل' : 'Open Maps'}</span>
            </a>
            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClinicEvent('whatsapp_click', { location: 'contact' })}
              className="min-h-[42px] px-3 py-2 rounded-full bg-white border border-[#EBC0D2] text-[#2D1B22] hover:bg-[#FFF8FB] text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform whitespace-nowrap"
            >
              <WhatsAppIcon size={18} />
              <span>{isRtl ? 'تواصل واتساب' : 'WhatsApp'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= 7. FOOTER (DEEP PLUM EDITORIAL FINISH) ================= */}
      <footer className="relative pt-14 pb-14 px-4 overflow-hidden bg-[#2B1920] text-[#F2E3E9]">
        <FooterSilkWaves />

        <div className="relative z-20">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="relative w-10 h-10 rounded-full bg-white ring-2 ring-white/20 overflow-hidden shadow-sm shrink-0">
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
                <div className="font-serif text-[20px] font-bold text-white">
                  {clinic.brandName}
                </div>
                <div className="text-[10.5px] font-medium text-[#E4C9D5] mt-0.5">
                  {clinic.brandSub}
                </div>
              </div>
            </div>

            {onBookAppointment && (
              <button
                type="button"
                onClick={onBookAppointment}
                className="min-h-[38px] px-4 py-1.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[11.5px] font-semibold inline-flex items-center gap-1 shadow-sm hover:brightness-110 active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
              >
                <span>{isRtl ? 'احجزي الآن' : 'Book Now'}</span>
                <DirArrow className="w-3.5 h-3.5 shrink-0" />
              </button>
            )}
          </div>

          <p
            className={`mt-4 text-[12px] leading-[1.65] text-[#E9D7DF] max-w-[340px] ${
              isRtl ? 'text-right' : 'text-left'
            }`}
          >
            {isRtl
              ? 'عيادات الجلدية والتجميل والليزر في حي النفل بالرياض، بإشراف استشاريين سعوديين وترخيص وزارة الصحة السعودية.'
              : 'Consultant dermatology, aesthetic medicine, and FDA-cleared laser clinic in An Nafal, Riyadh—licensed by the Saudi Ministry of Health.'}
          </p>

          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-[#F6C8DA]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F08CB3] shrink-0" />
            <span>
              {isRtl
                ? 'منشأة مرخصة من وزارة الصحة · متاح مدى، Apple Pay، تابي وتمارا'
                : 'Saudi MOH Licensed · Mada, Apple Pay, Tabby & Tamara accepted'}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-white/[0.07] border border-white/[0.14] px-3.5 py-3 text-[11.5px] text-[#E9D7DF]">
            <div className={isRtl ? 'text-right' : 'text-left'}>
              <span className="block font-bold text-white mb-0.5">
                {isRtl ? 'ساعات العمل' : 'Working Hours'}
              </span>
              <span className="text-[#E6CFD9] leading-snug block">{clinic.hours}</span>
            </div>
            <div className={isRtl ? 'text-left' : 'text-right'}>
              <span className="block font-bold text-white mb-0.5">
                {isRtl ? 'الحجز المباشر' : 'Direct Line'}
              </span>
              <a
                href={CLINIC_PHONE_TEL}
                dir="ltr"
                className="text-[#F9B9D1] hover:text-white font-semibold tabular-nums block transition-colors"
              >
                {CLINIC_PHONE_DISPLAY}
              </a>
              <a
                href={`tel:${CLINIC_SECONDARY_PHONE.replace(/\s+/g, '')}`}
                dir="ltr"
                className="text-[10.5px] text-[#DFC3CF] hover:text-white tabular-nums block transition-colors"
              >
                {CLINIC_SECONDARY_PHONE}
              </a>
            </div>
          </div>

          {/* Refined Translucent Single-Row Social Icons Bar */}
          <div className="mt-5">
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
                    className="w-9 h-9 rounded-full bg-white/[0.09] border border-white/[0.16] hover:bg-[#C63872] hover:border-[#C63872] flex items-center justify-center active:scale-95 transition-colors"
                  >
                    {renderFooterSocialIcon(channel.id)}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="border-t border-white/[0.12] my-5" />

          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12px] font-semibold text-[#F2E3E9]">
            <a href="#hero" className="hover:text-[#F9B9D1] transition-colors whitespace-nowrap">
              {isRtl ? 'الرئيسية' : 'Home'}
            </a>
            <a href="#services" className="hover:text-[#F9B9D1] transition-colors whitespace-nowrap">
              {isRtl ? 'الخدمات' : 'Treatments'}
            </a>
            <a href="#about" className="hover:text-[#F9B9D1] transition-colors whitespace-nowrap">
              {isRtl ? 'عن ريفيل' : 'About'}
            </a>
            <a href="#specialists" className="hover:text-[#F9B9D1] transition-colors whitespace-nowrap">
              {isRtl ? 'الأطباء' : 'Doctors'}
            </a>
            <a href="#results" className="hover:text-[#F9B9D1] transition-colors whitespace-nowrap">
              {isRtl ? 'قبل وبعد' : 'Results'}
            </a>
            <a href="#offers" className="hover:text-[#F9B9D1] transition-colors whitespace-nowrap">
              {isRtl ? 'العروض' : 'Offers'}
            </a>
            <a href="#gallery" className="hover:text-[#F9B9D1] transition-colors whitespace-nowrap">
              {isRtl ? 'الأجهزة' : 'Devices'}
            </a>
            <a href="#faq" className="hover:text-[#F9B9D1] transition-colors whitespace-nowrap">
              {isRtl ? 'الأسئلة' : 'FAQ'}
            </a>
            <a
              href={CLINIC_LINKTREE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F69DC0] hover:underline whitespace-nowrap"
            >
              Linktree
            </a>
          </nav>

          <div className="mt-5 text-center text-[11px] font-medium text-[#D9BFC9] leading-[1.7]">
            <p>
              {clinic.address} · <span dir="ltr">{CLINIC_PHONE_DISPLAY}</span>
            </p>
            {licenseParts.length > 0 && (
              <p className="mt-0.5 text-[#F6C8DA] tabular-nums">{licenseParts.join(' · ')}</p>
            )}
            <p className="mt-1 text-[10.5px] text-[#CEB0BD] leading-[1.55]">
              {legal.medicalDisclaimer[lang]} {legal.taxNote[lang]}
            </p>
            <p className="mt-1.5">
              {isRtl
                ? `© 2026 ${clinic.brandName}. جميع الحقوق محفوظة.`
                : `© 2026 ${clinic.brandName}. All rights reserved.`}
            </p>
            <div className="mt-1.5 flex items-center justify-center gap-2.5">
              <Link
                href="/privacy"
                className="hover:text-white transition-colors underline-offset-2 hover:underline"
              >
                {isRtl ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </Link>
              <span aria-hidden="true" className="text-white/30">|</span>
              <Link
                href="/terms"
                className="hover:text-white transition-colors underline-offset-2 hover:underline"
              >
                {isRtl ? 'الشروط والأحكام' : 'Terms & Conditions'}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
});
