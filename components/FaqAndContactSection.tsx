'use client';

import React, { memo, useState } from 'react';
import {
  ArrowRight,
  Flower2,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SocialGlossIcon, type SocialGlossVariant } from './SocialGlossIcons';
import {
  buildWhatsAppUrl,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_TEL,
} from '@/lib/clinic-data';
import { CutoutPetal3D } from './FloralCutouts3D';
import { FooterSilkWaves } from './WaveLayers';

import type { AppTab } from './MobileTabBar';

const FAQS = [
  {
    id: 'safe',
    q: 'Is the treatment safe?',
    a: 'Yes. Every procedure at Velora uses FDA-cleared technology and medical-grade formulations administered exclusively by licensed dermatologists and specialists.',
  },
  {
    id: 'duration',
    q: 'How long do the results last?',
    a: 'Depending on the treatment, glow facials refresh skin for 4–6 weeks while injectables and laser protocols deliver results lasting 4–12 months.',
  },
  {
    id: 'recovery',
    q: 'What is the recovery time?',
    a: 'Most treatments require zero to minimal downtime—you can comfortably return to your daily routine immediately after your appointment.',
  },
  {
    id: 'consult',
    q: 'Do I need a consultation first?',
    a: 'Every new guest receives a personalized 15-minute skin assessment before any procedure so your plan matches your exact goals.',
  },
  {
    id: 'sensitive',
    q: 'Are treatments suitable for sensitive skin?',
    a: 'Yes. We calibrate wavelengths and botanical actives specifically for reactive or sensitive skin types.',
  },
];

export const FaqAndContactSection = memo(function FaqAndContactSection({
  activeTab,
  onSelectTab,
}: {
  activeTab: AppTab;
  onSelectTab?: (tab: AppTab) => void;
}) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [legalNotice, setLegalNotice] = useState<string | null>(null);
  const [mapZoom, setMapZoom] = useState<number>(1);

  const visibleFaqs = showAllFaqs ? FAQS : FAQS.slice(0, 3);
  const whatsappChatUrl = buildWhatsAppUrl(
    'Hello Velora Aesthetic Clinic, I would like to inquire about an appointment.'
  );

  const handleFooterNav = (tab: AppTab) => {
    if (onSelectTab) {
      onSelectTab(tab);
    }
  };

  return (
    <>
      {/* ================= 5. FREQUENTLY ASKED QUESTIONS ================= */}
      <section
        id="faq"
        className={`perf-section bg-gradient-to-b from-[#FDF5F8] via-[#FCF8FA] to-[#FDF6F9] pt-5 pb-5 px-4 ${
          activeTab === 'experts' ? 'block ios-tab-pane' : 'hidden lg:block'
        }`}
      >
        <h2 className="text-center font-serif text-[21px] font-bold text-[#2D1B22] tracking-[-0.01em]">
          Frequently Asked Questions
        </h2>

        <div className="mt-4 space-y-2.5">
          {visibleFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl bg-white border border-[#F2E0E7] shadow-xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full min-h-[46px] px-4 py-3 flex items-center justify-between text-left text-[13.5px] font-semibold text-[#2D1B22] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <Minus className="w-4 h-4 text-[#C94B7C] shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#2D1B22] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 pb-3 text-[12.5px] leading-[1.55] text-[#4E3741] border-t border-[#F7EBF0] pt-2">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setShowAllFaqs((prev) => !prev)}
            className="min-h-[40px] px-5 py-2 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-sm active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
          >
            <span>{showAllFaqs ? 'Show Fewer FAQs' : 'View All FAQs'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ================= 6. VISIT OUR CLINIC + WHATSAPP + MAP ================= */}
      <section
        id="contact"
        className={`perf-section relative px-4 pt-3 pb-6 bg-gradient-to-b from-[#FDF6F9] to-[#FDF7F9] overflow-hidden ${
          activeTab === 'clinic' ? 'block ios-tab-pane' : 'hidden lg:block'
        }`}
      >
        <div className="relative rounded-[24px] bg-white border border-[#F3DCE6] p-3.5 shadow-[0_12px_24px_-12px_rgba(160,50,95,0.2)]">
          <div className="grid grid-cols-[0.95fr_1.05fr] gap-3 items-stretch">
            <div className="flex flex-col justify-center pl-0.5">
              <h2 className="font-serif text-[20px] font-bold text-[#2D1B22] leading-tight">
                Visit Our Clinic
              </h2>
              <p className="text-[12px] font-medium text-[#4E3741] mt-1">
                Book your visit or message us directly.
              </p>

              <div className="mt-3 space-y-2 text-[11.5px] font-medium text-[#2D1B22]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C94B7C] shrink-0 mt-0.5" />
                  <span className="leading-[1.35]">123 Wellness Avenue, Algiers</span>
                </div>
                <a
                  href={CLINIC_PHONE_TEL}
                  className="flex items-center gap-2 hover:text-[#C63872] tabular-nums py-0.5"
                >
                  <Phone className="w-4 h-4 text-[#C94B7C] shrink-0" />
                  <span dir="ltr">{CLINIC_PHONE_DISPLAY}</span>
                </a>
                <a
                  href="mailto:hello@velora.clinic"
                  className="flex items-center gap-2 hover:text-[#C63872] py-0.5"
                >
                  <Mail className="w-4 h-4 text-[#C94B7C] shrink-0" />
                  <span>hello@velora.clinic</span>
                </a>
              </div>

              <a
                href={whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 min-h-[36px] px-3 py-1.5 rounded-full bg-white border border-[#F0BBD0] shadow-[0_6px_16px_-6px_rgba(37,211,102,0.3)] text-[#2D1B22] hover:bg-[#FFF8FB] text-[11.5px] font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform whitespace-nowrap"
              >
                <WhatsAppIcon size={18} />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <div className="relative min-h-[168px] rounded-2xl bg-white p-1 border border-[#F1DBE5] shadow-sm">
              <div className="relative w-full h-full min-h-[160px] rounded-[12px] bg-[#F4EFEA] overflow-hidden">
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
                    <path
                      d="M-10 142C36 128 66 154 114 146C150 140 184 156 230 148"
                      stroke="#B4D4EC"
                      strokeWidth="1.5"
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
                      fontSize="6.8"
                      fontWeight="600"
                      transform="rotate(-3.5 138 45)"
                    >
                      Wellness Blvd
                    </text>
                    <text
                      x="12"
                      y="95"
                      fill="#7A6B5C"
                      fontSize="6.5"
                      fontWeight="600"
                      transform="rotate(-4.5 12 95)"
                    >
                      Wellness Ave
                    </text>
                    <text x="155" y="109" fill="#5B7B54" fontSize="6" fontWeight="600">
                      Velora Garden
                    </text>
                  </svg>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setLegalNotice(
                      `Velora Aesthetic Clinic · Phone / WhatsApp: ${CLINIC_PHONE_DISPLAY} · Open Daily 9 AM – 9 PM`
                    )
                  }
                  className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group z-10"
                >
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#EBC7D6] shadow-sm text-[9px] font-bold text-[#2D1B22] mb-1 whitespace-nowrap">
                    Velora Clinic
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#C63872] text-white shadow-md border-2 border-white flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MapPin className="w-4 h-4 fill-white text-[#C63872]" />
                  </span>
                </button>

                <div className="absolute right-2 bottom-2 z-20 flex flex-col gap-1">
                  <button
                    type="button"
                    aria-label="Zoom in map"
                    onClick={() => setMapZoom((z) => Math.min(1.4, +(z + 0.15).toFixed(2)))}
                    className="w-7 h-7 rounded-lg bg-white border border-[#E5D7DE] shadow-sm flex items-center justify-center text-[#2D1B22] hover:bg-[#FDF0F5] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom out map"
                    onClick={() => setMapZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))}
                    className="w-7 h-7 rounded-lg bg-white border border-[#E5D7DE] shadow-sm flex items-center justify-center text-[#2D1B22] hover:bg-[#FDF0F5] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <CutoutPetal3D
                variant="top-right"
                className="absolute -right-2 -top-2 w-8 h-8 rotate-[24deg] z-20"
              />
              <CutoutPetal3D
                variant="bottom-center"
                className="absolute left-5 -bottom-2.5 w-9 h-9 -rotate-[8deg] z-20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. FOOTER (TALLER EDITORIAL LAYOUT + SOFT DISTINCT BRAND ICONS) ================= */}
      <footer className="perf-section relative pt-11 pb-28 lg:pb-16 px-4 overflow-hidden">
        <FooterSilkWaves />

        <CutoutPetal3D
          variant="mid-left"
          className="absolute left-1 bottom-4 w-7 h-7 -rotate-12 z-10"
        />
        <CutoutPetal3D
          variant="bottom-center"
          className="absolute left-10 bottom-1 w-6 h-6 rotate-[16deg] opacity-90 z-10"
        />
        <CutoutPetal3D
          variant="bottom-right"
          className="absolute right-3 bottom-3 w-9 h-9 -rotate-[14deg] z-10"
        />
        <CutoutPetal3D
          variant="top-right"
          className="absolute right-14 bottom-1 w-6 h-6 rotate-[28deg] opacity-90 z-10"
        />

        <div className="relative z-20">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-full bg-white border border-[#F5D6E3] flex items-center justify-center shadow-xs">
                <Flower2 className="w-5 h-5 text-[#C94B7C] stroke-[1.7]" />
              </span>
              <div className="leading-none">
                <div className="font-serif text-[21px] font-bold text-[#2D1B22]">
                  Velora
                </div>
                <div className="text-[11px] font-medium text-[#4E3741] mt-0.5">
                  Aesthetic Clinic
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <a
                href={whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Chat"
                className="w-9 h-9 rounded-full bg-white/90 border border-[#EED7E2] shadow-xs flex items-center justify-center hover:scale-105 transition-transform active:scale-95"
              >
                <WhatsAppIcon
                  size={20}
                  imgClassName="opacity-85 saturate-[0.78]"
                />
              </a>
              <a
                href={CLINIC_PHONE_TEL}
                aria-label="Call Clinic"
                className="w-9 h-9 rounded-full bg-white/90 border border-[#EED7E2] shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
              >
                <SocialGlossIcon
                  variant="phone"
                  size={20}
                  imgClassName="opacity-82 saturate-[0.78]"
                />
              </a>
              {(
                [
                  { label: 'Instagram', variant: 'instagram' },
                  { label: 'Facebook', variant: 'facebook' },
                  { label: 'YouTube', variant: 'youtube' },
                  { label: 'Website', variant: 'website' },
                ] as { label: string; variant: SocialGlossVariant }[]
              ).map((social) => (
                <button
                  key={social.label}
                  type="button"
                  aria-label={social.label}
                  onClick={() => setLegalNotice(`Follow Velora on ${social.label}`)}
                  className="w-9 h-9 rounded-full bg-white/90 border border-[#EED7E2] shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                >
                  <SocialGlossIcon
                    variant={social.variant}
                    size={20}
                    imgClassName="opacity-80 saturate-[0.72]"
                  />
                </button>
              ))}
            </div>
          </div>

          <p className="mt-4 text-[12px] leading-[1.55] text-[#4E3741] max-w-[310px]">
            Personalized dermatology, gentle laser technology, and bespoke facial care designed for natural radiance.
          </p>

          <div className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-2xl bg-white/80 border border-[#F1D8E3] px-3.5 py-2.5 text-[11px] text-[#3E2831]">
            <div>
              <span className="block font-bold text-[#2D1B22]">Opening Hours</span>
              <span className="text-[#5C4750]">Daily · 9:00 AM – 9:00 PM</span>
            </div>
            <div className="text-right">
              <span className="block font-bold text-[#2D1B22]">Direct Desk</span>
              <a
                href={CLINIC_PHONE_TEL}
                dir="ltr"
                className="text-[#C63872] font-semibold tabular-nums"
              >
                {CLINIC_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div className="border-t border-[#EED3DF] my-5" />

          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 text-[12px] font-semibold text-[#2D1B22]">
            <a href="#hero" onClick={() => handleFooterNav('home')} className="hover:text-[#C63872] whitespace-nowrap">
              Home
            </a>
            <a href="#services" onClick={() => handleFooterNav('services')} className="hover:text-[#C63872] whitespace-nowrap">
              Services
            </a>
            <a href="#about" onClick={() => handleFooterNav('home')} className="hover:text-[#C63872] whitespace-nowrap">
              About
            </a>
            <a href="#specialists" onClick={() => handleFooterNav('experts')} className="hover:text-[#C63872] whitespace-nowrap">
              Specialists
            </a>
            <a href="#results" onClick={() => handleFooterNav('results')} className="hover:text-[#C63872] whitespace-nowrap">
              Results
            </a>
            <a href="#pricing" onClick={() => handleFooterNav('services')} className="hover:text-[#C63872] whitespace-nowrap">
              Pricing
            </a>
            <a href="#gallery" onClick={() => handleFooterNav('results')} className="hover:text-[#C63872] whitespace-nowrap">
              Gallery
            </a>
            <a href="#faq" onClick={() => handleFooterNav('experts')} className="hover:text-[#C63872] whitespace-nowrap">
              FAQ
            </a>
            <a href="#contact" onClick={() => handleFooterNav('clinic')} className="hover:text-[#C63872] whitespace-nowrap">
              Contact
            </a>
          </nav>

          <div className="mt-5 text-center text-[11.5px] font-medium text-[#4E3741] leading-[1.6]">
            <p>123 Wellness Avenue, Algiers · {CLINIC_PHONE_DISPLAY}</p>
            <p className="mt-0.5">© 2026 Velora Aesthetic Clinic. All rights reserved.</p>
            <div className="mt-1.5 flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setLegalNotice(
                    'Privacy Policy: Client medical & appointment details are strictly confidential.'
                  )
                }
                className="hover:text-[#2D1B22] cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() =>
                  setLegalNotice(
                    'Terms of Service: Consultations and bookings are subject to specialist availability.'
                  )
                }
                className="hover:text-[#2D1B22] cursor-pointer"
              >
                Terms of Service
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
            <p className="text-[13px] leading-[1.5] text-[#2D1B22]">{legalNotice}</p>
            <button
              type="button"
              onClick={() => setLegalNotice(null)}
              className="mt-4 px-5 py-2 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
});
