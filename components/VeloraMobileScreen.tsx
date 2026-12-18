'use client';

import React, { memo, useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { QRCodeCanvas } from 'qrcode.react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Gem,
  Languages,
  Menu,
  Phone,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Video,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import revealClinicLogo from '@/src/assets/images/reveal_clinic_logo_1797591189135.jpg';
import revealHeroUltraCinema from '@/src/assets/images/reveal_hero_ultracinema_1797600156473.jpg';
import revealDecorHero from '@/src/assets/images/reveal_luxury_decor_hero_1797590002418.jpg';
import revealTreatmentSuite from '@/src/assets/images/reveal_treatment_suite_1797590003136.jpg';
import {
  buildWhatsAppUrl,
  CLINIC_LINKTREE_URL,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_TEL,
  CLINIC_TEXT,
  SERVICES,
  type Lang,
  type ServiceItem,
} from '@/lib/clinic-data';
import VeloraSecondScreen from './VeloraSecondScreen';
import { BookingModal } from './BookingModal';
import { HeroFluidWaves } from './WaveLayers';

const FALLBACK_SHARE_URL = 'https://linktr.ee/reveal.clinics';
const subscribeNoop = () => () => {};
const getClientShareUrl = () => {
  if (typeof window === 'undefined') return FALLBACK_SHARE_URL;
  const { protocol, hostname, origin, pathname, search } = window.location;
  const isHttp = protocol === 'http:' || protocol === 'https:';
  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
  if (!isHttp || isLocal || !origin) return FALLBACK_SHARE_URL;
  return `${origin}${pathname}${search}`;
};
const getServerShareUrl = () => FALLBACK_SHARE_URL;

const HeroAndServicesScreen = memo(function HeroAndServicesScreen({
  lang,
  onToggleLang,
  onOpenBooking,
  onOpenMenu,
  onOpenVideo,
  onOpenAbout,
  onSelectService,
}: {
  lang: Lang;
  onToggleLang: () => void;
  onOpenBooking: (serviceId?: string, prefillNote?: string) => void;
  onOpenMenu: () => void;
  onOpenVideo: () => void;
  onOpenAbout: () => void;
  onSelectService: (service: ServiceItem) => void;
}) {
  const isRtl = lang === 'ar';
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;
  const clinic = CLINIC_TEXT[lang];

  return (
    <>
      {/* ================= STICKY HEADER ================= */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-3.5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2.5 bg-white border-b border-[#F2E2E9]">
        <a
          href="#hero"
          className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83B73] rounded-lg py-0.5"
        >
          <span className="relative w-8 h-8 rounded-full bg-white border border-[#F5D6E3] overflow-hidden shrink-0 shadow-xs">
            <Image
              src={revealClinicLogo}
              alt={clinic.brandName}
              fill
              priority
              sizes="32px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </span>
          <span className={`flex flex-col leading-none ${isRtl ? 'text-right' : 'text-left'}`}>
            <span className="font-serif text-[17px] font-bold text-[#2D1B22] whitespace-nowrap">
              {clinic.brandName}
            </span>
            <span className="text-[9.5px] font-medium tracking-[0.02em] text-[#5C4750] mt-0.5">
              {clinic.brandSub}
            </span>
          </span>
        </a>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={isRtl ? 'Switch to English' : 'التبديل إلى العربية'}
            className="min-h-[34px] px-2.5 py-1 rounded-full bg-[#FDF0F5] border border-[#F0D4E0] hover:border-[#C63872] text-[#7A3D56] hover:text-[#2D1B22] text-[10.5px] font-bold inline-flex items-center gap-1 active:scale-95 transition-transform cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-[#C63872]" />
            <span>{isRtl ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="min-h-[34px] px-3 py-1.5 rounded-full bg-gradient-to-r from-[#E45B90] to-[#C83B73] text-white text-[11px] font-semibold inline-flex items-center gap-1 shadow-xs hover:brightness-105 active:scale-[0.97] transition-transform whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isRtl ? 'احجزي موعدك' : 'Book Now'}</span>
            <DirArrow className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label={isRtl ? 'فتح القائمة' : 'Open menu'}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-[#2D1B22] hover:bg-[#FDF0F5] active:scale-95 transition-transform cursor-pointer"
          >
            <Menu className="w-5 h-5 stroke-[2]" />
          </button>
        </div>
      </header>

      {/* ================= LARGE FLOATING ULTRA-CINEMATIC HERO (ZERO FRAME) ================= */}
      <section
        id="hero"
        className="relative bg-gradient-to-b from-white via-[#FFFDFE] to-[#FDF2F7] overflow-hidden pt-2 pb-4"
      >
        {/* Full-Height Large Unframed Portrait Floating Seamlessly via mix-blend-multiply */}
        <div
          className={`pointer-events-none absolute top-0 ${
            isRtl ? 'left-0' : 'right-0'
          } w-[68%] h-[326px] z-0`}
        >
          <Image
            src={revealHeroUltraCinema}
            alt={
              isRtl
                ? 'إطلالة سينمائية فاخرة لبشرة مشرقة مع بتلات الورد في عيادات ريفيل الرياض'
                : 'Ultra-cinematic glowing skin & rose petal beauty editorial at Reveal Clinics'
            }
            fill
            priority
            quality={88}
            sizes="(max-width: 480px) 300px, 310px"
            referrerPolicy="no-referrer"
            className={`object-cover object-[22%_8%] mix-blend-multiply ${
              isRtl ? '' : '-scale-x-100'
            }`}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-y-0 ${
              isRtl ? 'right-0 bg-gradient-to-l' : 'left-0 bg-gradient-to-r'
            } w-16 from-white via-white/75 to-transparent`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FDF2F7] via-[#FDF2F7]/65 to-transparent"
          />
        </div>

        {/* Subtle Silky Waves After Hero Portrait */}
        <HeroFluidWaves />

        <div
          className={`relative z-10 max-w-[208px] px-4 pt-3 pb-7 min-h-[282px] flex flex-col justify-center ${
            isRtl ? 'text-right' : 'text-left mr-auto'
          }`}
        >
          <div className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#7A3D56] mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D14F82] shrink-0" />
            <span>
              {isRtl ? 'مرخصة من وزارة الصحة · النفل' : 'MOH Licensed · An Nafal'}
            </span>
          </div>

          <h1 className="font-serif text-[25px] leading-[1.16] font-bold text-[#2D1B22]">
            {isRtl ? (
              <>
                نكشف جمالكِ
                <br />
                بأحدث{' '}
                <span className="italic font-bold text-[#C84E7D] text-[27px] leading-none">
                  تقنيات الطب
                </span>
              </>
            ) : (
              <>
                Reveal Your{' '}
                <span className="italic font-bold text-[#C84E7D] text-[27px] leading-none">
                  Natural Beauty
                </span>
              </>
            )}
          </h1>

          <p className="mt-2 text-[11.5px] leading-[1.55] font-medium text-[#3E2831] max-w-[186px]">
            {isRtl
              ? 'استشاريو جلدية وتجميل بالبورد الأمريكي والكندي لنتائج طبيعية وآمنة.'
              : 'US & Canadian board-certified dermatologists for radiant natural results.'}
          </p>

          <div className="mt-3.5 flex flex-col items-start gap-2">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="min-h-[38px] px-4 py-1.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[11.5px] font-semibold inline-flex items-center gap-1.5 shadow-sm hover:brightness-105 active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer"
            >
              <span>{isRtl ? 'احجزي استشارتكِ' : 'Book Appointment'}</span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onOpenVideo}
              className="min-h-[32px] inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2D1B22] hover:text-[#C63872] cursor-pointer"
            >
              <span className="w-6 h-6 rounded-full bg-white border border-[#F2D5E1] shadow-2xs flex items-center justify-center shrink-0">
                <Play className="w-2.5 h-2.5 fill-[#2D1B22] text-[#2D1B22]" />
              </span>
              <span>{isRtl ? 'جولة في الديكور' : 'Clinic Tour'}</span>
            </button>
          </div>
        </div>

        {/* Floating White Verified Clinic Facts Card Overlapping Lower Portrait Edge */}
        <div className="relative z-20 -mt-5 px-4">
          <div
            className={`bg-white rounded-[16px] shadow-[0_10px_28px_-10px_rgba(190,60,110,0.2)] border border-[#F4E0E8] px-2 py-2.5 grid grid-cols-3 divide-x ${
              isRtl ? 'divide-x-reverse' : ''
            } divide-[#EFE0E7]`}
          >
            <div className="flex items-center justify-center gap-1.5 px-1">
              <Gem className="w-4 h-4 text-[#C94B7C] stroke-[1.7] shrink-0" />
              <div className="leading-tight">
                <div className="text-[13.5px] font-bold text-[#2D1B22] tabular-nums" dir="ltr">
                  5+
                </div>
                <div className="text-[9.5px] font-medium leading-[1.2] text-[#4E3741]">
                  {isRtl ? 'أجهزة FDA' : 'FDA Devices'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 px-1">
              <Award className="w-4 h-4 text-[#C94B7C] stroke-[1.7] shrink-0" />
              <div className="leading-tight">
                <div className="text-[12.5px] font-bold text-[#2D1B22]" dir="ltr">
                  US &amp; CA
                </div>
                <div className="text-[9.5px] font-medium leading-[1.2] text-[#4E3741]">
                  {isRtl ? 'بورد استشاري' : 'Board Certified'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 px-1">
              <Star className="w-4 h-4 text-[#C94B7C] stroke-[1.7] shrink-0" />
              <div className="leading-tight">
                <div className="text-[13.5px] font-bold text-[#2D1B22] tabular-nums" dir="ltr">
                  4.7/5
                </div>
                <div className="text-[9.5px] font-medium leading-[1.2] text-[#4E3741]">
                  {isRtl ? 'تقييم جوجل' : 'Google Rating'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OUR SERVICES SECTION (WITH PRICE, DURATION & PAIN LEVEL) ================= */}
      <section id="services" className="bg-[#FDF9FB] border-t border-[#F4E6EC] pt-5 pb-5 px-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#E7D3DC]" aria-hidden="true" />
            <h2 className="font-serif text-[22px] font-bold text-[#2D1B22]">
              {isRtl ? 'خدماتنا — المدة ومستوى الراحة' : 'Treatments, Time & Comfort'}
            </h2>
            <span className="h-[1px] w-7 bg-[#E7D3DC]" aria-hidden="true" />
          </div>
          <p className="mt-0.5 text-[12px] font-medium text-[#4E3741]">
            {isRtl
              ? 'اضغطي على أي إجراء لمعرفة تفاصيل التخدير وفترة النقاهة والأسعار'
              : 'Tap any treatment for numbing protocol, recovery time & pricing'}
          </p>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {SERVICES.map((service) => {
            const IconComponent = service.icon;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className={`w-full rounded-[20px] bg-white hover:bg-[#FFFBFD] border border-[#F2DCE6] shadow-2xs p-2.5 ${
                  isRtl ? 'pl-3.5 text-right' : 'pr-3.5 text-left'
                } flex items-center justify-between active:scale-[0.99] transition-transform cursor-pointer`}
              >
                <span className="flex items-start gap-2.5 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-[#FCEBF1] border border-[#F6D5E2] flex items-center justify-center shrink-0 mt-0.5">
                    <IconComponent className="w-4.5 h-4.5 text-[#B84370] stroke-[1.7]" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-[13px] font-bold text-[#2D1B22] leading-snug">
                        {service.title[lang]}
                      </span>
                      <span className="text-[10.5px] font-bold text-[#C63872] tabular-nums">
                        {service.price[lang]}
                      </span>
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10.5px] font-medium text-[#5C4750]">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3 h-3 text-[#C94B7C]" />
                        {service.duration[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Activity className="w-3 h-3 text-[#C94B7C]" />
                        {service.painLevel[lang]}
                      </span>
                    </span>
                  </span>
                </span>
                <DirArrow
                  className={`w-4 h-4 text-[#2D1B22] shrink-0 ${isRtl ? 'mr-2' : 'ml-2'}`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= CLEAN NORMAL ABOUT REVEAL SECTION (NO PETALS & NO WAVES) ================= */}
      <section
        id="about"
        className={`relative bg-white border-y border-[#F3DCE6] py-6 px-4 ${
          isRtl ? 'text-right' : 'text-left'
        }`}
      >
        <div className="grid grid-cols-2 gap-2.5">
          <div className="relative h-[138px] rounded-[18px] overflow-hidden border border-[#F0D6E1]">
            <Image
              src={revealDecorHero}
              alt={
                isRtl
                  ? 'بهو استقبال عيادات ريفيل في حي النفل الرياض'
                  : 'Reveal Clinics reception lobby in An Nafal, Riyadh'
              }
              fill
              loading="eager"
              quality={78}
              sizes="200px"
              decoding="async"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="relative h-[138px] rounded-[18px] overflow-hidden border border-[#F0D6E1]">
            <Image
              src={revealTreatmentSuite}
              alt={
                isRtl
                  ? 'جناح العلاج الخاص في عيادات ريفيل بالرياض'
                  : 'Private treatment suite at Reveal Clinics Riyadh'
              }
              fill
              loading="eager"
              quality={78}
              sizes="200px"
              decoding="async"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-4">
          <span className="text-[11.5px] font-semibold text-[#C63872]">
            {isRtl ? 'عن عيادات ريفيل · حي النفل، الرياض' : 'About Reveal Clinics · An Nafal'}
          </span>

          <h2 className="mt-1 font-serif text-[23px] leading-[1.2] font-bold text-[#25141B]">
            {isRtl ? (
              <>
                جمالكِ الطبيعي، أولويتنا{' '}
                <span className="italic font-bold text-[#C94B7C]">الطبية.</span>
              </>
            ) : (
              <>
                Authentic Care, Elevated{' '}
                <span className="italic font-bold text-[#C94B7C]">Standards.</span>
              </>
            )}
          </h2>

          <p className="mt-2 text-[12.5px] leading-[1.65] font-medium text-[#3D2730]">
            {isRtl
              ? 'صُممت عيادات ريفيل في شمال الرياض ببيئة معمارية دافئة وأجنحة علاجية خاصة تحفظ خصوصيتكِ التامة، حيث تبدأ كل خطة بتشخيص استشاري أمين وأجهزة عالمية معتمدة بعيداً عن الحلول المبالغ فيها.'
              : 'Located in North Riyadh, Reveal Clinics blends architectural serenity with private treatment suites and honest consultant assessments backed by FDA-cleared dermatology platforms.'}
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-[#4E3741]">
            <div className="rounded-xl bg-[#FDF7F9] border border-[#F4E1E9] p-2.5">
              <div className="font-bold text-[#2D1B22]">
                {isRtl ? 'مواد أصلية ومختومة' : 'Sealed Genuine Vials'}
              </div>
              <div className="mt-0.5 text-[10px]">
                {isRtl
                  ? 'تُفتح أمام المراجع بترخيص SFDA وFDA'
                  : 'Unsealed before you · SFDA & FDA cleared'}
              </div>
            </div>
            <div className="rounded-xl bg-[#FDF7F9] border border-[#F4E1E9] p-2.5">
              <div className="font-bold text-[#2D1B22]">
                {isRtl ? 'خصوصية ومواعيد دقيقة' : 'Private Suites & On-Time'}
              </div>
              <div className="mt-0.5 text-[10px]">
                {isRtl
                  ? 'أجنحة نسائية مستقلة واستقبال سريع'
                  : 'Women-only wings with minimal wait'}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-[#7A3D56]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C63872] shrink-0" />
            <span>
              {isRtl
                ? 'منشأة مرخصة من وزارة الصحة السعودية'
                : 'Licensed by Saudi Ministry of Health'}
            </span>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={onOpenAbout}
              className="min-h-[40px] px-6 py-2 rounded-full bg-gradient-to-r from-[#EA5F94] via-[#DA4780] to-[#C2346C] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-xs hover:brightness-105 active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer"
            >
              <span>{isRtl ? 'اعرفي المزيد عنا' : 'Discover Reveal Standards'}</span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
});

export default function VeloraMobileScreen() {
  const [lang, setLang] = useState<Lang>('ar');
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingInitialServiceId, setBookingInitialServiceId] = useState(SERVICES[0].id);
  const [bookingInitialNotes, setBookingInitialNotes] = useState('');
  const [videoOpen, setVideoOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);
  const shareUrl = useSyncExternalStore(subscribeNoop, getClientShareUrl, getServerShareUrl);

  const isRtl = lang === 'ar';
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;
  const clinic = CLINIC_TEXT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      setLinkCopied(false);
    }
  };

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const openBookingWithService = useCallback(
    (serviceId?: string, prefillNote?: string) => {
      setBookingInitialServiceId(serviceId || SERVICES[0].id);
      setBookingInitialNotes(prefillNote || '');
      setSelectedService(null);
      setMenuOpen(false);
      setBookingOpen(true);
    },
    []
  );

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const openVideo = useCallback(() => setVideoOpen(true), []);
  const openAbout = useCallback(() => setAboutOpen(true), []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  const whatsappDirectUrl = buildWhatsAppUrl(
    isRtl
      ? 'مرحباً عيادات ريفيل (الرياض - حي النفل)، أرغب في حجز موعد أو الاستفسار عن الخدمات والعروض.'
      : 'Hello Reveal Clinics (An Nafal, Riyadh), I would like to book an appointment or ask about treatments.'
  );

  return (
    <div
      className="min-h-[100dvh] w-full bg-white lg:bg-[#FAF4F7] flex justify-center lg:gap-8 lg:px-6"
      dir="ltr"
    >
      <main
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative w-full max-w-[430px] lg:w-[430px] lg:shrink-0 bg-white lg:border-x lg:border-[#EFE0E6] lg:shadow-[0_12px_40px_-18px_rgba(45,27,34,0.14)] overflow-x-clip flex flex-col pb-[env(safe-area-inset-bottom)]"
      >
        <HeroAndServicesScreen
          lang={lang}
          onToggleLang={toggleLang}
          onOpenBooking={openBookingWithService}
          onOpenMenu={openMenu}
          onOpenVideo={openVideo}
          onOpenAbout={openAbout}
          onSelectService={setSelectedService}
        />

        <VeloraSecondScreen lang={lang} onBookAppointment={openBookingWithService} />

        {/* ================= FLOATING ICON-ONLY WHATSAPP BUTTON ================= */}
        <div
          className={`fixed bottom-5 ${
            isRtl ? 'left-4 lg:left-6' : 'right-4 lg:right-6'
          } z-40`}
        >
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              isRtl
                ? `التواصل عبر واتساب (${CLINIC_PHONE_DISPLAY})`
                : `WhatsApp Reveal Clinics (${CLINIC_PHONE_DISPLAY})`
            }
            className="w-12 h-12 rounded-full bg-white border border-[#E7F6EC] ring-1 ring-[#25D366]/25 shadow-md hover:scale-105 flex items-center justify-center active:scale-95 transition-transform"
          >
            <WhatsAppIcon size={30} />
          </a>
        </div>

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
                  <div className="relative w-8 h-8 rounded-full border border-[#F5D6E3] overflow-hidden shrink-0">
                    <Image
                      src={revealClinicLogo}
                      alt={clinic.brandName}
                      fill
                      sizes="32px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <span className="font-serif text-[17px] font-semibold text-[#2D1B22]">
                    {clinic.brandName}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleLang}
                    className="min-h-[34px] px-2.5 py-1 rounded-full bg-[#FDF0F5] border border-[#F0D4E0] text-[#7A3D56] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Languages className="w-3.5 h-3.5 text-[#C63872]" />
                    <span>{isRtl ? 'English' : 'عربي'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label={isRtl ? 'إغلاق القائمة' : 'Close menu'}
                    className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] active:scale-95 transition-transform cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="py-3 flex flex-col gap-1">
                {[
                  { ar: 'الرئيسية', en: 'Home', href: '#hero' },
                  { ar: 'الخدمات والمدد والألم', en: 'Treatments & Comfort', href: '#services' },
                  { ar: 'عن عيادات ريفيل', en: 'About Reveal Clinics', href: '#about' },
                  { ar: 'الاستشاريون والأطباء', en: 'Our Consultants', href: '#specialists' },
                  { ar: 'نتائج قبل وبعد الحقيقية', en: 'Before & After Results', href: '#results' },
                  { ar: 'العروض والباقات الموسمية', en: 'Seasonal Packages', href: '#offers' },
                  { ar: 'معرض الأجهزة والديكور', en: 'Technology & Decor Gallery', href: '#gallery' },
                  { ar: 'الأسئلة الشائعة ومخاوف المراجعين', en: 'Patient FAQ & Concerns', href: '#faq' },
                  { ar: 'الموقع والخريطة', en: 'Clinic Location & Map', href: '#contact' },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="min-h-[38px] px-3 rounded-xl flex items-center justify-between text-[13.5px] font-medium text-[#2D1B22] hover:bg-[#FDF0F5]"
                  >
                    <span>{isRtl ? item.ar : item.en}</span>
                    <DirArrow className="w-4 h-4 text-[#C94B7C]" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => openBookingWithService()}
                className="mt-2 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>{isRtl ? 'احجزي موعدك الآن' : 'Book Your Appointment'}</span>
                <DirArrow className="w-4 h-4" />
              </button>

              <div className="mt-2.5 grid grid-cols-3 gap-2">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] rounded-full bg-white border border-[#F3C8DA] shadow-xs text-[#2D1B22] text-[11.5px] font-semibold flex items-center justify-center gap-1"
                >
                  <WhatsAppIcon size={18} />
                  <span>{isRtl ? 'واتساب' : 'WhatsApp'}</span>
                </a>
                <a
                  href={CLINIC_PHONE_TEL}
                  className="min-h-[40px] rounded-full bg-[#FDF0F5] border border-[#F0D4E0] text-[#2D1B22] text-[11.5px] font-semibold flex items-center justify-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C63872]" />
                  <span>{isRtl ? 'اتصال' : 'Call'}</span>
                </a>
                <a
                  href={CLINIC_LINKTREE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] rounded-full bg-[#FDF0F5] border border-[#F0D4E0] text-[#2D1B22] text-[11.5px] font-semibold flex items-center justify-center gap-1"
                >
                  <Video className="w-3.5 h-3.5 text-[#C63872]" />
                  <span>{isRtl ? 'الروابط' : 'Links'}</span>
                  <ExternalLink className="w-2.5 h-2.5 text-[#7A3D56]" />
                </a>
              </div>
            </nav>
          </div>
        )}

        {/* 2. Detailed Service Sheet */}
        {selectedService && (
          <div
            className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-end"
            onClick={() => setSelectedService(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[412px] bg-white rounded-t-[28px] p-6 shadow-2xl border-t border-[#F5DCE6] animate-sheet-up max-h-[88dvh] overflow-y-auto ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              <div className="w-10 h-1 bg-[#E8CFD9] rounded-full mx-auto mb-4" />
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#FCEBF1] border border-[#F6D5E2] flex items-center justify-center shrink-0">
                    <selectedService.icon className="w-5 h-5 text-[#B84370]" />
                  </span>
                  <div>
                    <h3 className="font-serif text-[19px] font-bold text-[#2D1B22]">
                      {selectedService.title[lang]}
                    </h3>
                    <div className="flex items-center gap-2 text-[12px] text-[#5C4750] mt-0.5 tabular-nums">
                      <span>{selectedService.duration[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#C63872]">
                        {isRtl
                          ? `تبدأ من ${selectedService.price.ar}`
                          : `From ${selectedService.price.en}`}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label={isRtl ? 'إغلاق تفاصيل الخدمة' : 'Close treatment details'}
                  className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-3.5 text-[13px] leading-[1.65] text-[#4E3741]">
                {selectedService.summary[lang]}
              </p>

              <div className="mt-3.5 rounded-2xl bg-[#FDF7F9] border border-[#F4E1E9] p-3.5 space-y-2 text-[12px] text-[#3E2831]">
                <div>
                  <strong className="text-[#2D1B22]">
                    {isRtl ? 'مناسب لـ: ' : 'Ideal For: '}
                  </strong>
                  {selectedService.idealFor[lang]}
                </div>
                <div>
                  <strong className="text-[#2D1B22]">
                    {isRtl ? 'الألم والتخدير: ' : 'Comfort & Numbing: '}
                  </strong>
                  {selectedService.painLevel[lang]} — {selectedService.anesthesia[lang]}
                </div>
                <div>
                  <strong className="text-[#2D1B22]">
                    {isRtl ? 'فترة النقاهة: ' : 'Downtime: '}
                  </strong>
                  {selectedService.downtime[lang]}
                </div>
                <div>
                  <strong className="text-[#2D1B22]">
                    {isRtl ? 'ظهور النتائج: ' : 'Results Timeline: '}
                  </strong>
                  {selectedService.resultsWindow[lang]}
                </div>
              </div>

              <button
                type="button"
                onClick={() => openBookingWithService(selectedService.id)}
                className="mt-5 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>
                  {isRtl ? 'احجزي هذا الإجراء عبر الواتساب' : 'Book This Procedure via WhatsApp'}
                </span>
                <DirArrow className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 3. Book Appointment Bottom Sheet */}
        {bookingOpen && (
          <BookingModal
            key={`${lang}-${bookingInitialServiceId}-${bookingInitialNotes}`}
            lang={lang}
            initialServiceId={bookingInitialServiceId}
            initialNotes={bookingInitialNotes}
            onClose={closeBooking}
          />
        )}

        {/* 4. Clinic Decor Tour Modal */}
        {videoOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#2D1B22]/45 flex justify-center items-center p-4"
            onClick={() => setVideoOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[380px] bg-white rounded-[24px] p-5 shadow-2xl border border-[#F5DCE6] animate-pop-in ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-serif text-[19px] font-semibold text-[#2D1B22]">
                  {isRtl ? 'جولة في ديكور عيادات ريفيل' : 'Reveal Clinics Interior Tour'}
                </h3>
                <button
                  type="button"
                  onClick={() => setVideoOpen(false)}
                  aria-label={isRtl ? 'إغلاق الجولة' : 'Close tour'}
                  className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative h-[195px] rounded-2xl overflow-hidden border border-[#EED3DE]">
                <Image
                  src={revealDecorHero}
                  alt={
                    isRtl
                      ? 'جولة في بهو عيادات ريفيل بحي النفل الرياض'
                      : 'Reveal Clinics interior in An Nafal, Riyadh'
                  }
                  fill
                  quality={80}
                  sizes="340px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B22]/85 via-[#2D1B22]/30 to-transparent flex flex-col justify-end p-4 text-white">
                  <p className="font-serif text-[17px] font-semibold">
                    {isRtl
                      ? 'تصميم هادئ وخصوصية كاملة في حي النفل'
                      : 'Calm Architecture & Private Suites in An Nafal'}
                  </p>
                  <p className="text-[11.5px] text-white/90 mt-0.5">
                    {isRtl
                      ? 'أجنحة علاج خاصة · أجهزة Ultherapy و PicoWay و Fraxel'
                      : 'Women-only wings · Ultherapy, PicoWay & Fraxel suites'}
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
                <span>
                  {isRtl ? 'احجزي استشارة تقييم بشرة' : 'Book Skin Consultation'}
                </span>
                <DirArrow className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 5. About Reveal Modal */}
        {aboutOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-end"
            onClick={() => setAboutOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[412px] bg-white rounded-t-[28px] p-6 shadow-2xl border-t border-[#F5DCE6] animate-sheet-up ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              <div className="w-10 h-1 bg-[#E8CFD9] rounded-full mx-auto mb-4" />
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="relative w-9 h-9 rounded-full border border-[#F5D6E3] overflow-hidden shrink-0">
                    <Image
                      src={revealClinicLogo}
                      alt={clinic.brandName}
                      fill
                      sizes="36px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-serif text-[20px] font-semibold text-[#2D1B22]">
                    {isRtl ? 'عن عيادات ريفيل · حي النفل' : 'About Reveal Clinics · Riyadh'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAboutOpen(false)}
                  aria-label={isRtl ? 'إغلاق نبذة العيادة' : 'Close clinic info'}
                  className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative h-[135px] rounded-2xl overflow-hidden border border-[#F0D6E1] mb-3.5">
                <Image
                  src={revealTreatmentSuite}
                  alt={
                    isRtl
                      ? 'جناح العلاج الخاص في عيادات ريفيل الرياض'
                      : 'Private treatment room at Reveal Clinics'
                  }
                  fill
                  quality={78}
                  sizes="360px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <p className="text-[13px] leading-[1.65] text-[#4E3741]">
                {isRtl
                  ? 'عيادات ريفيل للتجميل والجلدية والليزر في شمال الرياض (حي النفل)، تجمع بين خبرة نخبة من استشاريي الجلدية المعتمدين بالبورد الأمريكي والكندي وأحدث تقنيات الليزر والشد غير الجراحي، مع التزام تام بخصوصية المراجعين ومعايير وزارة الصحة السعودية.'
                  : 'Reveal Clinics in An Nafal, North Riyadh pairs US and Canadian board-certified consultant dermatologists with FDA-cleared laser and lifting systems—focused on complete patient privacy and Ministry of Health clinical standards.'}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center bg-[#FDF7F9] rounded-2xl p-3 border border-[#F4E1E9]">
                <div>
                  <div className="text-[14.5px] font-bold text-[#2D1B22] tabular-nums" dir="ltr">
                    5+
                  </div>
                  <div className="text-[10.5px] text-[#5C4750]">
                    {isRtl ? 'أجهزة FDA' : 'FDA Devices'}
                  </div>
                </div>
                <div>
                  <div className="text-[14px] font-bold text-[#2D1B22]" dir="ltr">
                    US &amp; CA
                  </div>
                  <div className="text-[10.5px] text-[#5C4750]">
                    {isRtl ? 'بورد استشاري' : 'Board Consultants'}
                  </div>
                </div>
                <div>
                  <div className="text-[14.5px] font-bold text-[#2D1B22] tabular-nums" dir="ltr">
                    4.7/5
                  </div>
                  <div className="text-[10.5px] text-[#5C4750]">
                    {isRtl ? 'تقييم جوجل' : 'Google Rating'}
                  </div>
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
                <span>{isRtl ? 'احجزي موعدك الآن' : 'Book Your Appointment'}</span>
                <DirArrow className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* ================= DESKTOP SIDE QR CODE PANEL (TIKTOK-STYLE VERTICAL VIEW) ================= */}
      <aside
        dir={isRtl ? 'rtl' : 'ltr'}
        aria-label={isRtl ? 'مسح الرمز لفتح الموقع على الجوال' : 'Scan QR code for mobile'}
        className="hidden lg:flex lg:w-[272px] lg:shrink-0 lg:sticky lg:top-8 lg:self-start pt-4"
      >
        <div
          className={`w-full rounded-[26px] bg-white border border-[#EFE0E6] shadow-[0_14px_34px_-16px_rgba(45,27,34,0.14)] p-5 ${
            isRtl ? 'text-right' : 'text-left'
          }`}
        >
          <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#F4E6EC]">
            <div className="flex items-center gap-2 min-w-0">
              <div className="relative w-8 h-8 rounded-full border border-[#F2D5E1] overflow-hidden shrink-0">
                <Image
                  src={revealClinicLogo}
                  alt={clinic.brandName}
                  fill
                  sizes="32px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="font-serif text-[14px] font-bold text-[#2D1B22] truncate">
                  {clinic.brandName}
                </div>
                <div className="text-[10px] text-[#5C4750] truncate">{clinic.brandSub}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleLang}
              className="px-2.5 py-1 rounded-full bg-[#FDF0F5] border border-[#F0D4E0] text-[#7A3D56] text-[10.5px] font-bold cursor-pointer shrink-0"
            >
              {isRtl ? 'EN' : 'عربي'}
            </button>
          </div>

          <div className="mt-4 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#C63872] mb-2.5">
              <Smartphone className="w-3.5 h-3.5" />
              <span>
                {isRtl ? 'تصفح أسهل عبر جوالك' : 'Open on Your Mobile'}
              </span>
            </div>

            <div className="p-2.5 rounded-2xl bg-white border-2 border-[#F2D5E1] shadow-[0_0_20px_-4px_rgba(224,61,130,0.22)]">
              <QRCodeCanvas
                value={shareUrl}
                size={168}
                bgColor="#FFFFFF"
                fgColor="#1D0E14"
                level="H"
                marginSize={2}
                title={isRtl ? 'رمز الاستجابة السريع لعيادات ريفيل' : 'Reveal Clinics QR Code'}
                imageSettings={{
                  src: revealClinicLogo.src,
                  height: 32,
                  width: 32,
                  excavate: true,
                }}
              />
            </div>

            <p className="mt-3 text-[12px] font-bold text-[#2D1B22]">
              {isRtl
                ? 'امسح الكود بكاميرا الهاتف'
                : 'Scan QR Code with Camera'}
            </p>
            <p className="mt-1 text-[11px] leading-[1.55] text-[#5C4750]">
              {isRtl
                ? 'لفتح نسخة الهاتف السريعة وحجز موعدك مباشرة عبر واتساب العيادة.'
                : 'Launch the mobile view on your phone for instant WhatsApp booking.'}
            </p>

            <button
              type="button"
              onClick={handleCopyShareUrl}
              className="mt-3.5 w-full min-h-[36px] rounded-full bg-[#FDF7F9] border border-[#ECCAD8] hover:border-[#C63872] text-[#2D1B22] text-[11px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              {linkCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1B9E4B]" />
                  <span>{isRtl ? 'تم نسخ الرابط' : 'Link Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#C63872]" />
                  <span>{isRtl ? 'نسخ رابط الموقع' : 'Copy Clinic Link'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
