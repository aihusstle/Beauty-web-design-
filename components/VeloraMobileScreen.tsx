'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { LazyMotion, domAnimation, m, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Flower2,
  Gem,
  Heart,
  Menu,
  Play,
  Sparkles,
  Star,
  Syringe,
  Users,
  X,
  Zap,
} from 'lucide-react';
import heroPortrait from '@/src/assets/images/hero_beauty_portrait_1797516752043.jpg';
import clinicLobby from '@/src/assets/images/clinic_luxury_lobby_1797516751957.jpg';
import { CutoutLily3D, CutoutPetal3D } from './FloralCutouts3D';
import {
  AboutSectionDomeAndWaves,
  HeroFluidWaves,
  ScreenConnectorWave,
  ServicesFluidWaves,
} from './WaveLayers';
import VeloraSecondScreen from './VeloraSecondScreen';

interface ServiceItem {
  id: string;
  title: string;
  duration: string;
  price: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'skin-rejuvenation',
    title: 'Skin Rejuvenation & Glow',
    duration: '45 min',
    price: '$180',
    summary:
      'Gentle resurfacing and brightening therapy designed to restore natural luminosity, refine texture, and boost collagen renewal.',
    icon: Sparkles,
  },
  {
    id: 'botox-fillers',
    title: 'Botox & Fillers',
    duration: '30 min',
    price: '$350',
    summary:
      'Precision micro-injections tailored to soften expression lines and restore subtle facial harmony with natural movement.',
    icon: Syringe,
  },
  {
    id: 'laser-hair-removal',
    title: 'Laser Hair Removal',
    duration: '40 min',
    price: '$160',
    summary:
      'Dual-wavelength cooling laser technology for comfortable, long-lasting smoothness across all skin tones.',
    icon: Zap,
  },
  {
    id: 'body-contouring',
    title: 'Body Contouring & Sculpting',
    duration: '60 min',
    price: '$290',
    summary:
      'Non-invasive sculpting and skin tightening protocols that tone contours with zero downtime.',
    icon: Heart,
  },
  {
    id: 'facial-hydration',
    title: 'Facial Treatments & Hydration',
    duration: '50 min',
    price: '$140',
    summary:
      'Deep botanical infusion and lymphatic facial massage to deeply hydrate, calm sensitivity, and replenish the skin barrier.',
    icon: Flower2,
  },
];

export default function VeloraMobileScreen() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const [bookingServiceId, setBookingServiceId] = useState(SERVICES[0].id);
  const [bookingDate, setBookingDate] = useState('2026-12-20');
  const [bookingTime, setBookingTime] = useState('11:00 AM');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const openBookingWithService = (serviceId?: string) => {
    if (serviceId) setBookingServiceId(serviceId);
    setBookingConfirmed(false);
    setSelectedService(null);
    setMenuOpen(false);
    setBookingOpen(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed(true);
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen w-full bg-[#FDE6EE] flex justify-center sm:py-6 sm:px-4">
        <main className="relative w-full max-w-[412px] bg-white sm:rounded-[36px] shadow-[0_20px_50px_-14px_rgba(160,50,95,0.2)] overflow-hidden flex flex-col">
          {/* ================= SCREEN 1: HEADER + TEMPLATE-EXACT HERO + SWEEPING WAVES ================= */}
          <div className="relative bg-white">
            <HeroFluidWaves />

            {/* Header */}
            <header className="relative z-30 flex items-center justify-between px-4 pt-3.5 pb-1.5">
              <a
                href="#hero"
                className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83B73] rounded-lg py-0.5"
              >
                <span className="w-8 h-8 rounded-full bg-[#FDF0F5] border border-[#F5D6E3] flex items-center justify-center">
                  <Flower2 className="w-5 h-5 text-[#C94B7C] stroke-[1.7]" />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-serif text-[18px] font-bold tracking-[-0.01em] text-[#2D1B22]">
                    Velora
                  </span>
                  <span className="text-[9.5px] font-medium tracking-[0.02em] text-[#5C4750] mt-0.5">
                    Aesthetic Clinic
                  </span>
                </span>
              </a>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openBookingWithService()}
                  className="min-h-[34px] px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#E45B90] to-[#C83B73] text-white text-[11px] font-semibold inline-flex items-center gap-1 shadow-[0_4px_12px_-3px_rgba(200,59,115,0.38)] hover:brightness-105 active:scale-[0.97] transition-transform whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-3 h-3" />
                </button>

                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open navigation menu"
                  className="min-w-[38px] min-h-[38px] -mr-1 flex items-center justify-center rounded-full text-[#2D1B22] hover:bg-[#FDF0F5] cursor-pointer"
                >
                  <Menu className="w-5 h-5 stroke-[2]" />
                </button>
              </div>
            </header>

            {/* Hero Content (Template-Matched Seamless Right Arch Portrait + Left Copy) */}
            <section id="hero" className="relative z-10 px-4 pt-2 pb-3">
              {/* Seamless Borderless Portrait anchored flush-right inside the organic blush arch */}
              <div className="pointer-events-none absolute -top-1 right-0 w-[51%] h-[242px] z-0">
                <div className="relative w-full h-full overflow-hidden rounded-tl-[95px] [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.88)_28%,#000_100%)]">
                  <Image
                    src={heroPortrait}
                    alt="Radiant skincare beauty portrait at Velora Aesthetic Clinic"
                    fill
                    priority
                    quality={75}
                    sizes="210px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-[45%_14%]"
                  />
                  {/* Soft lower fade blending into the sweeping wave */}
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FBEBF2] via-[#FBEBF2]/45 to-transparent" />
                </div>

                {/* Template-matched 3D Pink Lily & Single Floating Petal at lower right */}
                <CutoutPetal3D
                  variant="top-left"
                  className="absolute left-5 bottom-[40px] w-7 h-7 -rotate-12 z-20"
                />
                <CutoutLily3D className="absolute -right-1 bottom-[2px] w-[74px] h-[74px] -rotate-6 z-20" />
              </div>

              {/* Left Column Copy (Cleanly contained left of portrait with zero overlap) */}
              <div className="relative z-10 max-w-[198px]">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FDF0F5] border border-[#F5D6E3] mb-2">
                  <Sparkles className="w-3 h-3 text-[#D14F82]" />
                  <span className="text-[10.5px] font-semibold text-[#7A3D56] whitespace-nowrap">
                    Premium Beauty Care
                  </span>
                </div>

                <h1 className="font-serif text-[27px] leading-[1.1] font-bold tracking-[-0.015em] text-[#2D1B22]">
                  Reveal Your
                  <br />
                  Natural{' '}
                  <span className="italic font-semibold text-[#C84E7D] text-[30px] leading-none">
                    Beauty
                  </span>
                </h1>

                <p className="mt-2 text-[12px] leading-[1.45] font-medium text-[#3E2831] max-w-[184px]">
                  Advanced aesthetic treatments for a fresher, healthier and more radiant you.
                </p>

                <div className="mt-3.5">
                  <button
                    type="button"
                    onClick={() => openBookingWithService()}
                    className="min-h-[40px] px-4 py-2 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 shadow-[0_6px_16px_-4px_rgba(198,56,114,0.42)] hover:brightness-105 active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="mt-2">
                  <button
                    type="button"
                    onClick={() => setVideoOpen(true)}
                    className="min-h-[36px] inline-flex items-center gap-2 text-[12px] font-semibold text-[#2D1B22] hover:text-[#C63872] transition-colors cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-full bg-white shadow-sm border border-[#F4DEE7] flex items-center justify-center">
                      <Play className="w-3 h-3 fill-[#2D1B22] text-[#2D1B22] ml-0.5" />
                    </span>
                    <span>Watch Video</span>
                  </button>
                </div>
              </div>

              {/* Floating 3-Column Stats Bar Card straddling the sweeping Hero S-wave */}
              <div className="relative z-20 mt-4">
                <div className="bg-white rounded-[16px] shadow-[0_10px_24px_-8px_rgba(170,70,110,0.16)] border border-[#F6E4EC] px-2 py-3 grid grid-cols-3 divide-x divide-[#F2E0E7]">
                  <div className="flex items-center justify-center gap-2 px-1">
                    <Gem className="w-5 h-5 text-[#C94B7C] stroke-[1.7] shrink-0" />
                    <div className="leading-tight">
                      <div className="text-[15px] font-bold text-[#2D1B22] tabular-nums">10+</div>
                      <div className="text-[10px] font-medium leading-[1.2] text-[#4E3741]">
                        Years Experience
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 px-1">
                    <Users className="w-5 h-5 text-[#C94B7C] stroke-[1.7] shrink-0" />
                    <div className="leading-tight">
                      <div className="text-[15px] font-bold text-[#2D1B22] tabular-nums">25k+</div>
                      <div className="text-[10px] font-medium leading-[1.2] text-[#4E3741]">
                        Happy Clients
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 px-1">
                    <Star className="w-5 h-5 text-[#C94B7C] stroke-[1.7] shrink-0" />
                    <div className="leading-tight">
                      <div className="text-[15px] font-bold text-[#2D1B22] tabular-nums">4.9/5</div>
                      <div className="text-[10px] font-medium leading-[1.2] text-[#4E3741]">
                        Rating
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ================= OUR SERVICES SECTION ================= */}
          <section
            id="services"
            className="relative bg-gradient-to-b from-[#F9DFEA] via-[#FDF4F8] to-[#FBE4EE] pt-4 pb-5 px-4"
          >
            <ServicesFluidWaves />

            <div className="relative z-10 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
                <h2 className="font-serif text-[22px] font-bold text-[#2D1B22] tracking-[-0.01em]">
                  Our Services
                </h2>
                <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
              </div>
              <p className="mt-0.5 text-[12.5px] font-medium text-[#4E3741]">
                Tailored treatments for your unique needs
              </p>
            </div>

            <div className="relative z-10 mt-3.5 space-y-2.5">
              {SERVICES.map((service) => {
                const IconComponent = service.icon;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="w-full min-h-[54px] rounded-full bg-white hover:bg-[#FFFBFD] shadow-[0_6px_16px_-6px_rgba(170,70,110,0.14)] border border-[#F6E4EC] p-1.5 pr-4 flex items-center justify-between transition-transform active:scale-[0.99] text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span className="w-10 h-10 rounded-full bg-[#FCEBF1] border border-[#F6D5E2] flex items-center justify-center shrink-0">
                        <IconComponent className="w-5 h-5 text-[#B84370] stroke-[1.7]" />
                      </span>
                      <span className="text-[13.5px] font-semibold text-[#2D1B22] truncate">
                        {service.title}
                      </span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#2D1B22] shrink-0 ml-2" />
                  </button>
                );
              })}
            </div>
          </section>

          {/* ================= LOWER CLINIC SHOWCASE + DOME WAVE ("ABOUT VELORA") ================= */}
          <section id="about" className="relative bg-[#FBE4EE]">
            <div className="px-4 pt-1">
              <div className="relative h-[176px] rounded-t-[24px] rounded-b-[16px] overflow-hidden border border-[#F0D6E1]">
                <Image
                  src={clinicLobby}
                  alt="Velora Aesthetic Clinic sunlit luxury reception interior"
                  fill
                  loading="lazy"
                  quality={72}
                  sizes="380px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-[35%_55%]"
                />
                <div className="absolute right-4 top-4 px-3 py-1.5 rounded-2xl bg-[#FFFDFB]/95 border border-[#F1DCE4] shadow-sm flex items-center gap-1.5">
                  <Flower2 className="w-4 h-4 text-[#B4537A] stroke-[1.7]" />
                  <div className="leading-none">
                    <div className="font-serif text-[12px] font-bold text-[#2D1B22]">
                      Velora
                    </div>
                    <div className="text-[7.5px] font-medium text-[#5C4750] tracking-[0.04em]">
                      Aesthetic Clinic
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative -mt-14 z-20 pt-9 pb-7 px-5 text-center overflow-hidden">
              <AboutSectionDomeAndWaves />

              {/* Left cluster of real transparent photographic rose petals matching template scale & scatter */}
              <CutoutPetal3D
                variant="mid-left"
                className="absolute left-2 top-[96px] w-[24px] h-[24px] -rotate-[18deg] z-10"
              />
              <CutoutPetal3D
                variant="top-center"
                className="absolute left-7 bottom-[58px] w-[22px] h-[22px] rotate-[28deg] opacity-95 z-10"
              />
              <CutoutPetal3D
                variant="bottom-left"
                className="absolute left-1 bottom-[14px] w-[42px] h-[42px] -rotate-[12deg] z-10"
              />
              <CutoutPetal3D
                variant="bottom-center"
                className="absolute left-11 bottom-[4px] w-[20px] h-[20px] rotate-[16deg] opacity-90 z-10"
              />

              {/* Right cluster of real transparent photographic rose petals */}
              <CutoutPetal3D
                variant="mid-right"
                className="absolute right-2 top-[98px] w-[24px] h-[24px] rotate-[22deg] z-10"
              />
              <CutoutPetal3D
                variant="bottom-right"
                className="absolute right-5 bottom-[14px] w-[44px] h-[44px] -rotate-[14deg] z-10"
              />
              <CutoutPetal3D
                variant="top-right"
                className="absolute -right-1 bottom-[4px] w-[28px] h-[28px] rotate-[34deg] opacity-90 z-10"
              />

              <div className="relative z-20">
                <div className="flex items-center justify-center gap-2.5">
                  <span className="h-[1px] w-6 bg-[#DFC5D0]" aria-hidden="true" />
                  <span className="text-[12px] font-semibold tracking-[0.02em] text-[#5D4650]">
                    About Velora
                  </span>
                  <span className="h-[1px] w-6 bg-[#DFC5D0]" aria-hidden="true" />
                </div>

                <h2 className="mt-1.5 font-serif text-[26px] leading-[1.1] font-bold tracking-[-0.01em] text-[#25141B]">
                  Your Beauty,
                  <br />
                  Our{' '}
                  <span className="italic font-semibold text-[#C94B7C] text-[30px] leading-none">
                    Priority.
                  </span>
                </h2>

                <p className="mt-2.5 text-[12.5px] leading-[1.48] font-medium text-[#3D2730] max-w-[266px] mx-auto">
                  We combine expertise, advanced technology and personalized care to bring out your
                  best.
                </p>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setAboutOpen(true)}
                    className="min-h-[40px] px-6 py-2 rounded-full bg-gradient-to-r from-[#EA5F94] via-[#DA4780] to-[#C2346C] border-t border-white/30 text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-[0_10px_22px_-6px_rgba(198,56,114,0.48)] hover:brightness-105 active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ================= SLEEK REFINED WAVY DIVIDER ================= */}
          <ScreenConnectorWave />

          {/* ================= SCREEN 2 ================= */}
          <VeloraSecondScreen onBookAppointment={openBookingWithService} />

          {/* ================= INTERACTIVE OVERLAYS ================= */}

          {/* 1. Navigation Drawer */}
          <AnimatePresence>
            {menuOpen && (
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-start"
                onClick={() => setMenuOpen(false)}
              >
                <m.nav
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-[412px] bg-white rounded-b-[28px] shadow-xl p-5 border-b border-[#F5DCE6]"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-[#F6E6ED]">
                    <div className="flex items-center gap-2">
                      <Flower2 className="w-5 h-5 text-[#C94B7C]" />
                      <span className="font-serif text-[18px] font-semibold text-[#2D1B22]">
                        Velora Aesthetic Clinic
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMenuOpen(false)}
                      aria-label="Close menu"
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="py-3 flex flex-col gap-1">
                    {[
                      { label: 'Home', href: '#hero' },
                      { label: 'Our Services', href: '#services' },
                      { label: 'About Velora', href: '#about' },
                      { label: 'Our Specialists', href: '#specialists' },
                      { label: 'Pricing', href: '#pricing' },
                      { label: 'Our Gallery', href: '#gallery' },
                      { label: 'FAQ', href: '#faq' },
                      { label: 'Visit Our Clinic', href: '#contact' },
                    ].map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="min-h-[42px] px-3 rounded-xl flex items-center justify-between text-[14px] font-medium text-[#2D1B22] hover:bg-[#FDF0F5]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-4 h-4 text-[#C94B7C]" />
                      </a>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openBookingWithService()}
                    className="mt-2 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </m.nav>
              </m.div>
            )}
          </AnimatePresence>

          {/* 2. Service Details Bottom Sheet */}
          <AnimatePresence>
            {selectedService && (
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-end"
                onClick={() => setSelectedService(null)}
              >
                <m.div
                  initial={{ y: 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 32, opacity: 0 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-[412px] bg-white rounded-t-[28px] p-6 shadow-2xl border-t border-[#F5DCE6]"
                >
                  <div className="w-10 h-1 bg-[#E8CFD9] rounded-full mx-auto mb-4" />
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-full bg-[#FCEBF1] border border-[#F6D5E2] flex items-center justify-center shrink-0">
                        <selectedService.icon className="w-5 h-5 text-[#B84370]" />
                      </span>
                      <div>
                        <h3 className="font-serif text-[20px] font-semibold text-[#2D1B22]">
                          {selectedService.title}
                        </h3>
                        <div className="flex items-center gap-2 text-[12.5px] text-[#5C4750] mt-0.5 tabular-nums">
                          <span>{selectedService.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#C63872]">
                            From {selectedService.price}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedService(null)}
                      aria-label="Close service details"
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4E3741]">
                    {selectedService.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => openBookingWithService(selectedService.id)}
                    className="mt-5 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-[0_8px_20px_-4px_rgba(198,56,114,0.4)] cursor-pointer"
                  >
                    <span>Book This Treatment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>

          {/* 3. Book Appointment Bottom Sheet */}
          <AnimatePresence>
            {bookingOpen && (
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-end"
                onClick={() => setBookingOpen(false)}
              >
                <m.div
                  initial={{ y: 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 32, opacity: 0 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-[412px] bg-white rounded-t-[28px] p-6 shadow-2xl border-t border-[#F5DCE6] max-h-[90vh] overflow-y-auto"
                >
                  <div className="w-10 h-1 bg-[#E8CFD9] rounded-full mx-auto mb-4" />

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-serif text-[21px] font-semibold text-[#2D1B22]">
                        Book Appointment
                      </h3>
                      <p className="text-[12.5px] text-[#5C4750]">
                        Personalized aesthetic consultation at Velora
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookingOpen(false)}
                      aria-label="Close booking form"
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {bookingConfirmed ? (
                    <div className="py-6 text-center">
                      <div className="w-12 h-12 rounded-full bg-[#FCEBF1] flex items-center justify-center mx-auto mb-3">
                        <CheckCircle2 className="w-6 h-6 text-[#C63872]" />
                      </div>
                      <h4 className="font-serif text-[20px] font-semibold text-[#2D1B22]">
                        Appointment Requested
                      </h4>
                      <p className="mt-1.5 text-[13px] text-[#4E3741] max-w-[290px] mx-auto">
                        Thank you{patientName ? `, ${patientName}` : ''}. Your request for{' '}
                        <span className="font-semibold text-[#2D1B22]">
                          {SERVICES.find((s) => s.id === bookingServiceId)?.title || 'Treatment'}
                        </span>{' '}
                        on <span className="tabular-nums">{bookingDate}</span> at{' '}
                        <span className="tabular-nums">{bookingTime}</span> is received.
                      </p>
                      <button
                        type="button"
                        onClick={() => setBookingOpen(false)}
                        className="mt-5 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleBookingSubmit} className="space-y-3.5">
                      <div>
                        <label className="block text-[12px] font-medium text-[#4E3741] mb-1">
                          Treatment
                        </label>
                        <select
                          value={bookingServiceId}
                          onChange={(e) => setBookingServiceId(e.target.value)}
                          className="w-full h-11 rounded-xl border border-[#EAD4DD] bg-[#FDF9FB] px-3 text-[13.5px] text-[#2D1B22] focus:outline-none focus:border-[#C83B73]"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.title} ({s.price})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="flex items-center gap-1 text-[12px] font-medium text-[#4E3741] mb-1">
                            <Calendar className="w-3.5 h-3.5 text-[#C94B7C]" />
                            <span>Date</span>
                          </label>
                          <input
                            type="date"
                            required
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            className="w-full h-11 rounded-xl border border-[#EAD4DD] bg-[#FDF9FB] px-3 text-[13px] text-[#2D1B22] tabular-nums focus:outline-none focus:border-[#C83B73]"
                          />
                        </div>
                        <div>
                          <label className="flex items-center gap-1 text-[12px] font-medium text-[#4E3741] mb-1">
                            <Clock className="w-3.5 h-3.5 text-[#C94B7C]" />
                            <span>Time</span>
                          </label>
                          <select
                            value={bookingTime}
                            onChange={(e) => setBookingTime(e.target.value)}
                            className="w-full h-11 rounded-xl border border-[#EAD4DD] bg-[#FDF9FB] px-3 text-[13px] text-[#2D1B22] tabular-nums focus:outline-none focus:border-[#C83B73]"
                          >
                            <option>10:00 AM</option>
                            <option>11:00 AM</option>
                            <option>01:30 PM</option>
                            <option>04:00 PM</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[12px] font-medium text-[#4E3741] mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Sarah Mitchell"
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          className="w-full h-11 rounded-xl border border-[#EAD4DD] bg-[#FDF9FB] px-3 text-[13.5px] text-[#2D1B22] focus:outline-none focus:border-[#C83B73]"
                        />
                      </div>

                      <div>
                        <label className="block text-[12px] font-medium text-[#4E3741] mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+971 50 123 4567"
                          value={patientPhone}
                          onChange={(e) => setPatientPhone(e.target.value)}
                          className="w-full h-11 rounded-xl border border-[#EAD4DD] bg-[#FDF9FB] px-3 text-[13.5px] text-[#2D1B22] tabular-nums focus:outline-none focus:border-[#C83B73]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="mt-2 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-[0_8px_20px_-4px_rgba(198,56,114,0.45)] cursor-pointer"
                      >
                        <span>Confirm Appointment</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </m.div>
              </m.div>
            )}
          </AnimatePresence>

          {/* 4. Clinic Story / Watch Video Modal */}
          <AnimatePresence>
            {videoOpen && (
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="fixed inset-0 z-50 bg-[#2D1B22]/45 flex justify-center items-center p-4"
                onClick={() => setVideoOpen(false)}
              >
                <m.div
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-[380px] bg-white rounded-[24px] p-5 shadow-2xl border border-[#F5DCE6]"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-serif text-[19px] font-semibold text-[#2D1B22]">
                      Inside Velora Clinic
                    </h3>
                    <button
                      type="button"
                      onClick={() => setVideoOpen(false)}
                      aria-label="Close clinic overview"
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="relative h-[180px] rounded-2xl overflow-hidden border border-[#EED3DE]">
                    <Image
                      src={clinicLobby}
                      alt="Velora Clinic suite tour"
                      fill
                      loading="lazy"
                      quality={72}
                      sizes="340px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B22]/80 via-[#2D1B22]/25 to-transparent flex flex-col justify-end p-4 text-white">
                      <p className="font-serif text-[17px] font-semibold">
                        Personalized Aesthetic Care
                      </p>
                      <p className="text-[12px] text-white/90 mt-0.5">
                        Dermatologist-led protocols & FDA-cleared technology.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setVideoOpen(false);
                      openBookingWithService();
                    }}
                    className="mt-4 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Schedule a Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>

          {/* 5. About Velora Modal */}
          <AnimatePresence>
            {aboutOpen && (
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-end"
                onClick={() => setAboutOpen(false)}
              >
                <m.div
                  initial={{ y: 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 32, opacity: 0 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-[412px] bg-white rounded-t-[28px] p-6 shadow-2xl border-t border-[#F5DCE6]"
                >
                  <div className="w-10 h-1 bg-[#E8CFD9] rounded-full mx-auto mb-4" />
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-serif text-[21px] font-semibold text-[#2D1B22]">
                      About Velora Aesthetic Clinic
                    </h3>
                    <button
                      type="button"
                      onClick={() => setAboutOpen(false)}
                      aria-label="Close about dialog"
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[13.5px] leading-[1.6] text-[#4E3741]">
                    With over 10 years of clinical excellence and 25,000+ satisfied clients, Velora
                    blends medical-grade dermatology with tranquil spa hospitality so every visit
                    feels restorative and unhurried.
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center bg-[#FDF7F9] rounded-2xl p-3 border border-[#F4E1E9]">
                    <div>
                      <div className="text-[15px] font-bold text-[#2D1B22] tabular-nums">10+</div>
                      <div className="text-[11px] text-[#5C4750]">Years</div>
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-[#2D1B22] tabular-nums">25k+</div>
                      <div className="text-[11px] text-[#5C4750]">Clients</div>
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-[#2D1B22] tabular-nums">4.9/5</div>
                      <div className="text-[11px] text-[#5C4750]">Rating</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAboutOpen(false);
                      openBookingWithService();
                    }}
                    className="mt-5 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </LazyMotion>
  );
}
