'use client';

import React, { memo, useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Flower2,
  Gem,
  Menu,
  Phone,
  Play,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import heroPortrait from '@/src/assets/images/hero_beauty_portrait_1797516752043.jpg';
import clinicLobby from '@/src/assets/images/clinic_luxury_lobby_1797516751957.jpg';
import {
  buildWhatsAppUrl,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_TEL,
  SERVICES,
  type ServiceItem,
} from '@/lib/clinic-data';
import { CutoutLily3D, CutoutPetal3D } from './FloralCutouts3D';
import {
  AboutSectionDomeAndWaves,
  HeroFluidWaves,
  ScreenConnectorWave,
  ServicesFluidWaves,
} from './WaveLayers';
import VeloraSecondScreen from './VeloraSecondScreen';
import { BookingModal } from './BookingModal';
import { MobileTabBar, TAB_ORDER, type AppTab } from './MobileTabBar';

const HeroAndServicesScreen = memo(function HeroAndServicesScreen({
  activeTab,
  onSelectTab,
  onOpenBooking,
  onOpenMenu,
  onOpenVideo,
  onOpenAbout,
  onSelectService,
}: {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenBooking: (serviceId?: string) => void;
  onOpenMenu: () => void;
  onOpenVideo: () => void;
  onOpenAbout: () => void;
  onSelectService: (service: ServiceItem) => void;
}) {
  return (
    <>
      {/* ================= STICKY HEADER (VISIBLE ACROSS ALL APP TABS) ================= */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2.5 bg-white/96 border-b border-[#F4E3EB]/80">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('home');
          }}
          className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83B73] rounded-lg py-0.5"
        >
          <span className="w-8 h-8 rounded-full bg-[#FDF0F5] border border-[#F5D6E3] flex items-center justify-center shrink-0">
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
            onClick={() => onOpenBooking()}
            className="min-h-[34px] px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#E45B90] to-[#C83B73] text-white text-[11px] font-semibold inline-flex items-center gap-1 shadow-sm hover:brightness-105 active:scale-[0.97] transition-transform whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="min-w-[38px] min-h-[38px] -mr-1 flex items-center justify-center rounded-full text-[#2D1B22] hover:bg-[#FDF0F5] active:scale-95 transition-transform cursor-pointer"
          >
            <Menu className="w-5 h-5 stroke-[2]" />
          </button>
        </div>
      </header>

      {/* ================= SCREEN 1: HERO + SWEEPING WAVES ================= */}
      <div
        className={`relative bg-white ${
          activeTab === 'home' ? 'block ios-tab-pane' : 'hidden lg:block'
        }`}
      >
        <HeroFluidWaves />

        <section id="hero" className="relative z-10 px-4 pt-2.5 pb-3">
          <div className="pointer-events-none absolute -top-1 right-0 w-[51%] h-[242px] z-0">
            <div className="relative w-full h-full overflow-hidden rounded-tl-[95px]">
              <Image
                src={heroPortrait}
                alt="Radiant skincare beauty portrait at Velora Aesthetic Clinic"
                fill
                priority
                quality={78}
                sizes="220px"
                referrerPolicy="no-referrer"
                className="object-cover object-[45%_14%]"
              />
              <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white via-white/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FDF6F9] via-[#FDF6F9]/55 to-transparent" />
            </div>

            <CutoutPetal3D
              variant="top-left"
              className="absolute left-5 bottom-[40px] w-7 h-7 -rotate-12 z-20"
            />
            <CutoutLily3D className="absolute -right-1 bottom-[2px] w-[74px] h-[74px] -rotate-6 z-20" />
          </div>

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
                onClick={() => onOpenBooking()}
                className="min-h-[40px] px-4 py-2 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 shadow-sm hover:brightness-105 active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-2">
              <button
                type="button"
                onClick={onOpenVideo}
                className="min-h-[36px] inline-flex items-center gap-2 text-[12px] font-semibold text-[#2D1B22] hover:text-[#C63872] active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-white shadow-sm border border-[#F4DEE7] flex items-center justify-center">
                  <Play className="w-3 h-3 fill-[#2D1B22] text-[#2D1B22] ml-0.5" />
                </span>
                <span>Watch Video</span>
              </button>
            </div>
          </div>

          <div className="relative z-20 mt-4">
            <div className="bg-white rounded-[16px] shadow-[0_8px_20px_-8px_rgba(170,70,110,0.16)] border border-[#F6E4EC] px-2 py-3 grid grid-cols-3 divide-x divide-[#F2E0E7]">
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

      {/* ================= OUR SERVICES SECTION (NEAR-WHITE) ================= */}
      <section
        id="services"
        className={`relative bg-gradient-to-b from-[#FCF7FA] via-[#FFFFFF] to-[#FDF9FB] pt-4 pb-5 px-4 ${
          activeTab === 'services' ? 'block ios-tab-pane' : 'hidden lg:block'
        }`}
      >
        <ServicesFluidWaves />

        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#E7D3DC]" aria-hidden="true" />
            <h2 className="font-serif text-[22px] font-bold text-[#2D1B22] tracking-[-0.01em]">
              Our Services
            </h2>
            <span className="h-[1px] w-7 bg-[#E7D3DC]" aria-hidden="true" />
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
                onClick={() => onSelectService(service)}
                className="w-full min-h-[54px] rounded-full bg-white hover:bg-[#FFFBFD] shadow-[0_4px_14px_-6px_rgba(180,95,130,0.18)] border border-[#F3E2EA] p-1.5 pr-4 flex items-center justify-between active:scale-[0.98] transition-transform text-left cursor-pointer"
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
      <section
        id="about"
        className={`relative bg-gradient-to-b from-[#FDF9FB] via-[#FBEBF2] to-[#FBE4EE] ${
          activeTab === 'home' ? 'block ios-tab-pane' : 'hidden lg:block'
        }`}
      >
        <div className="px-4 pt-1">
          <div className="relative h-[176px] rounded-t-[24px] rounded-b-[16px] overflow-hidden border border-[#F0D6E1]">
            <Image
              src={clinicLobby}
              alt="Velora Aesthetic Clinic sunlit luxury reception interior"
              fill
              loading="lazy"
              quality={85}
              sizes="380px"
              decoding="async"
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
                onClick={onOpenAbout}
                className="min-h-[40px] px-6 py-2 rounded-full bg-gradient-to-r from-[#EA5F94] via-[#DA4780] to-[#C2346C] border-t border-white/30 text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-sm hover:brightness-105 active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className={activeTab === 'home' ? 'block ios-tab-pane' : 'hidden lg:block'}>
        <ScreenConnectorWave />
      </div>
    </>
  );
});

export default function VeloraMobileScreen() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [tabDirection, setTabDirection] = useState<'none' | 'forward' | 'backward'>('none');
  const [tabSwitchTick, setTabSwitchTick] = useState(0);
  const [veilVisible, setVeilVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingInitialServiceId, setBookingInitialServiceId] = useState(SERVICES[0].id);
  const [videoOpen, setVideoOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (tabSwitchTick === 0) return;
    const timer = window.setTimeout(() => setVeilVisible(false), 310);
    return () => window.clearTimeout(timer);
  }, [tabSwitchTick]);

  const selectTab = useCallback(
    (nextTab: AppTab) => {
      if (nextTab === activeTab) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const prevIdx = TAB_ORDER.indexOf(activeTab);
      const nextIdx = TAB_ORDER.indexOf(nextTab);
      setTabDirection(nextIdx >= prevIdx ? 'forward' : 'backward');
      setVeilVisible(true);
      setTabSwitchTick((t) => t + 1);
      setActiveTab(nextTab);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeTab]
  );

  const openBookingWithService = useCallback((serviceId?: string) => {
    setBookingInitialServiceId(serviceId || SERVICES[0].id);
    setSelectedService(null);
    setMenuOpen(false);
    setBookingOpen(true);
  }, []);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const openVideo = useCallback(() => setVideoOpen(true), []);
  const openAbout = useCallback(() => setAboutOpen(true), []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  const whatsappDirectUrl = buildWhatsAppUrl(
    'Hello Velora Aesthetic Clinic, I would like to book an appointment or ask a question.'
  );

  return (
    <div className="min-h-[100dvh] w-full bg-white flex justify-center">
      <main
        data-tab-dir={tabDirection}
        className="relative w-full max-w-[430px] md:max-w-[540px] lg:max-w-[430px] bg-white overflow-x-clip flex flex-col pb-[env(safe-area-inset-bottom)]"
      >
        <HeroAndServicesScreen
          activeTab={activeTab}
          onSelectTab={selectTab}
          onOpenBooking={openBookingWithService}
          onOpenMenu={openMenu}
          onOpenVideo={openVideo}
          onOpenAbout={openAbout}
          onSelectService={setSelectedService}
        />

        <VeloraSecondScreen
          activeTab={activeTab}
          onSelectTab={selectTab}
          onBookAppointment={openBookingWithService}
        />

        {/* Transient iPhone 12/13 Frosted-Glass Transition Veil (Mobile/Tablet Only) */}
        {veilVisible && (
          <div
            key={tabSwitchTick}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-20 lg:hidden bg-gradient-to-b from-white/50 via-[#FDF3F7]/30 to-white/40 animate-ios-veil"
          />
        )}

        {/* ================= FLOATING ICON-ONLY WHATSAPP BUTTON ================= */}
        <div className="fixed bottom-[calc(5.65rem+env(safe-area-inset-bottom))] lg:bottom-6 right-4 sm:right-6 z-40">
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat on WhatsApp (${CLINIC_PHONE_DISPLAY})`}
            className="w-13 h-13 rounded-full bg-white border border-[#E7F6EC] ring-1 ring-[#25D366]/25 shadow-[0_8px_18px_-4px_rgba(37,211,102,0.34)] hover:scale-105 flex items-center justify-center active:scale-95 transition-transform"
          >
            <WhatsAppIcon size={34} />
          </a>
        </div>

        {/* ================= MOBILE & TABLET APP TAB BAR ================= */}
        <MobileTabBar activeTab={activeTab} onSelectTab={selectTab} />

        {/* 1. Navigation Drawer */}
        {menuOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-start"
            onClick={() => setMenuOpen(false)}
          >
            <nav
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[412px] md:max-w-[520px] lg:max-w-[412px] bg-white rounded-b-[28px] shadow-xl p-5 border-b border-[#F5DCE6] animate-drawer-down"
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
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] active:scale-95 transition-transform cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-3 flex flex-col gap-1">
                {(
                  [
                    { label: 'Home', href: '#hero', tab: 'home' },
                    { label: 'Our Services', href: '#services', tab: 'services' },
                    { label: 'About Velora', href: '#about', tab: 'home' },
                    { label: 'Our Specialists', href: '#specialists', tab: 'experts' },
                    { label: 'Before & After', href: '#results', tab: 'results' },
                    { label: 'Pricing', href: '#pricing', tab: 'services' },
                    { label: 'Our Gallery', href: '#gallery', tab: 'results' },
                    { label: 'FAQ', href: '#faq', tab: 'experts' },
                    { label: 'Visit Our Clinic', href: '#contact', tab: 'clinic' },
                  ] as { label: string; href: string; tab: AppTab }[]
                ).map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      selectTab(item.tab);
                      setMenuOpen(false);
                    }}
                    className="min-h-[40px] px-3 rounded-xl flex items-center justify-between text-[14px] font-medium text-[#2D1B22] hover:bg-[#FDF0F5]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#C94B7C]" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => openBookingWithService()}
                className="mt-2 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] rounded-full bg-white border border-[#F3C8DA] shadow-sm text-[#2D1B22] hover:bg-[#FFF8FB] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                >
                  <WhatsAppIcon size={22} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={CLINIC_PHONE_TEL}
                  className="min-h-[42px] rounded-full bg-[#FDF0F5] border border-[#F0D4E0] text-[#2D1B22] text-[12px] font-semibold flex items-center justify-center gap-1.5 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C63872]" />
                  <span dir="ltr">{CLINIC_PHONE_DISPLAY}</span>
                </a>
              </div>
            </nav>
          </div>
        )}

        {/* 2. Service Details Bottom Sheet */}
        {selectedService && (
          <div
            className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-end"
            onClick={() => setSelectedService(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[412px] bg-white rounded-t-[28px] p-6 shadow-2xl border-t border-[#F5DCE6] animate-sheet-up"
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
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] active:scale-95 transition-transform cursor-pointer"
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
                className="mt-5 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>Book This Treatment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 3. Book Appointment Bottom Sheet (Instant Mount + Direct WhatsApp Transfer) */}
        {bookingOpen && (
          <BookingModal
            key={bookingInitialServiceId}
            initialServiceId={bookingInitialServiceId}
            onClose={closeBooking}
          />
        )}

        {/* 4. Clinic Story / Watch Video Modal */}
        {videoOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#2D1B22]/45 flex justify-center items-center p-4"
            onClick={() => setVideoOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[380px] bg-white rounded-[24px] p-5 shadow-2xl border border-[#F5DCE6] animate-pop-in"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-serif text-[19px] font-semibold text-[#2D1B22]">
                  Inside Velora Clinic
                </h3>
                <button
                  type="button"
                  onClick={() => setVideoOpen(false)}
                  aria-label="Close clinic overview"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] active:scale-95 transition-transform cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative h-[180px] rounded-2xl overflow-hidden border border-[#EED3DE]">
                <Image
                  src={clinicLobby}
                  alt="Velora Clinic suite tour"
                  fill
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
                className="mt-4 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 5. About Velora Modal */}
        {aboutOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-end"
            onClick={() => setAboutOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[412px] bg-white rounded-t-[28px] p-6 shadow-2xl border-t border-[#F5DCE6] animate-sheet-up"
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
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] active:scale-95 transition-transform cursor-pointer"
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
                className="mt-5 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
