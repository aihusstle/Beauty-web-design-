'use client';

import React, { useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { m, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Facebook,
  Flower2,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Star,
  X,
  Youtube,
} from 'lucide-react';
import specialistFemale from '@/src/assets/images/specialist_female_lead_1797516754007.jpg';
import specialistMale from '@/src/assets/images/specialist_male_lead_1797516754303.jpg';
import specialistEmma from '@/src/assets/images/specialist_emma_cosmetic_1797517323645.jpg';
import specialistJames from '@/src/assets/images/specialist_james_laser_1797517326623.jpg';
import clientSarah from '@/src/assets/images/client_testimonial_sarah_1797517325595.jpg';
import heroPortrait from '@/src/assets/images/hero_beauty_portrait_1797516752043.jpg';
import transformPortrait from '@/src/assets/images/transform_beauty_closeup_1797516753181.jpg';
import clinicLobby from '@/src/assets/images/clinic_luxury_lobby_1797516751957.jpg';
import serviceGlowFacial from '@/src/assets/images/service_glow_facial_1797517325917.jpg';
import serviceBotoxFillers from '@/src/assets/images/service_botox_fillers_1797517327903.jpg';
import serviceLaserCare from '@/src/assets/images/service_laser_care_1797517327483.jpg';
import { CutoutPetal3D } from './FloralCutouts3D';
import {
  FooterSilkWaves,
  TestimonialsWaveBackdrop,
  TransformBannerWave,
} from './WaveLayers';

export interface Specialist {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  photo: StaticImageData;
}

const ALL_SPECIALISTS: Specialist[] = [
  {
    id: 'sarah',
    name: 'Dr. Sarah Mitchell',
    role: 'Dermatologist',
    experience: '12 years clinical dermatology',
    bio: 'Board-certified dermatologist specializing in barrier restoration, pigmentation therapy, and gentle laser resurfacing.',
    photo: specialistFemale,
  },
  {
    id: 'david',
    name: 'Dr. David Thompson',
    role: 'Aesthetic Surgeon',
    experience: '14 years facial aesthetics',
    bio: 'Renowned for subtle, natural facial balancing, micro-cannula filler artistry, and non-surgical lifting protocols.',
    photo: specialistMale,
  },
  {
    id: 'emma',
    name: 'Dr. Emma Wilson',
    role: 'Cosmetic Specialist',
    experience: '9 years cosmetic medicine',
    bio: 'Focused on customized skin rejuvenation plans, biostimulators, and holistic glow maintenance.',
    photo: specialistEmma,
  },
  {
    id: 'james',
    name: 'Dr. James Carter',
    role: 'Laser Specialist',
    experience: '11 years medical laser care',
    bio: 'Expert in multi-wavelength hair removal, vascular clarity, and zero-downtime collagen remodeling.',
    photo: specialistJames,
  },
];

const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Sarah M.',
    treatment: 'Glow Facial',
    photo: clientSarah,
    quote: '"Velora gave me back my confidence. The results are amazing!"',
  },
  {
    id: 't2',
    name: 'Layla K.',
    treatment: 'Skin Rejuvenation',
    photo: heroPortrait,
    quote: '"Calm atmosphere, attentive doctors, and my skin looks luminous."',
  },
  {
    id: 't3',
    name: 'Nadia R.',
    treatment: 'Hydra & Laser Care',
    photo: transformPortrait,
    quote: '"Every visit feels thoughtful and tailored. Truly natural results."',
  },
];

interface PricingTier {
  id: string;
  serviceId: string;
  name: string;
  price: string;
  period: string;
  duration: string;
  highlights: string[];
  badge?: string;
  photo: StaticImageData;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'glow-facial',
    serviceId: 'facial-hydration',
    name: 'Glow Facial',
    price: '$120',
    period: '/ session',
    duration: '45 min',
    highlights: ['Hyaluronic infusion', 'LED radiance therapy'],
    photo: serviceGlowFacial,
  },
  {
    id: 'botox-fillers',
    serviceId: 'botox-fillers',
    name: 'Botox & Fillers',
    price: '$350',
    period: '/ session',
    duration: '30 min',
    highlights: ['Precision contouring', 'Natural expression'],
    badge: 'Popular',
    photo: serviceBotoxFillers,
  },
  {
    id: 'laser-care',
    serviceId: 'laser-hair-removal',
    name: 'Laser Care',
    price: '$180',
    period: '/ session',
    duration: '40 min',
    highlights: ['Dual cooling tip', 'All skin tones'],
    photo: serviceLaserCare,
  },
  {
    id: 'skin-rejuvenation',
    serviceId: 'skin-rejuvenation',
    name: 'Skin Rejuvenation',
    price: '$240',
    period: '/ session',
    duration: '50 min',
    highlights: ['Collagen renewal', 'Texture refinement'],
    photo: heroPortrait,
  },
  {
    id: 'body-sculpting',
    serviceId: 'body-contouring',
    name: 'Body Sculpting',
    price: '$290',
    period: '/ session',
    duration: '60 min',
    highlights: ['Firming lift', 'Zero downtime'],
    badge: 'VIP',
    photo: clinicLobby,
  },
  {
    id: 'radiance-peel',
    serviceId: 'facial-hydration',
    name: 'Radiance Peel',
    price: '$150',
    period: '/ session',
    duration: '35 min',
    highlights: ['Botanical polish', 'Instant glass glow'],
    photo: transformPortrait,
  },
];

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

interface GalleryItem {
  id: string;
  title: string;
  tag: string;
  serviceId: string;
  caption: string;
  photo: StaticImageData;
  objectPos?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-glow',
    title: 'Botanical Serum Glow',
    tag: 'Radiance Ritual',
    serviceId: 'facial-hydration',
    caption: 'Golden-hour botanical hydration droplets for mirror-smooth luminosity.',
    photo: serviceGlowFacial,
    objectPos: 'center',
  },
  {
    id: 'g-lobby',
    title: 'Velora Marble Lounge',
    tag: 'Clinic Sanctuary',
    serviceId: 'facial-hydration',
    caption: 'Sunlit marble architecture designed for calm, unhurried care.',
    photo: clinicLobby,
    objectPos: '40% 50%',
  },
  {
    id: 'g-elixirs',
    title: 'Rose-Gold Elixirs',
    tag: 'Precision Care',
    serviceId: 'botox-fillers',
    caption: 'Medical-grade bio-serums and bespoke facial artistry.',
    photo: serviceBotoxFillers,
    objectPos: 'center',
  },
  {
    id: 'g-laser',
    title: 'Luminous Laser Suite',
    tag: 'Advanced Tech',
    serviceId: 'laser-hair-removal',
    caption: 'Cooling rose-light wavelengths tailored gently for every tone.',
    photo: serviceLaserCare,
    objectPos: 'center',
  },
  {
    id: 'g-transform',
    title: 'Silk Facial Ritual',
    tag: 'Skin Renewal',
    serviceId: 'skin-rejuvenation',
    caption: 'Restorative touch wrapped in serene botanical comfort.',
    photo: transformPortrait,
    objectPos: '55% 25%',
  },
  {
    id: 'g-radiance',
    title: 'Sunlit Skin Radiance',
    tag: 'Natural Results',
    serviceId: 'skin-rejuvenation',
    caption: 'Fresh, healthy skin luminosity with zero downtime.',
    photo: heroPortrait,
    objectPos: '45% 20%',
  },
  {
    id: 'g-confidence',
    title: 'Confidence Restored',
    tag: 'Client Glow',
    serviceId: 'facial-hydration',
    caption: 'Timeless elegance and effortless radiance after every visit.',
    photo: clientSarah,
    objectPos: 'top',
  },
];

interface VeloraSecondScreenProps {
  onBookAppointment: (serviceId?: string) => void;
}

export default function VeloraSecondScreen({ onBookAppointment }: VeloraSecondScreenProps) {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [selectedPricingId, setSelectedPricingId] = useState<string>('botox-fillers');
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [galleryDir, setGalleryDir] = useState<1 | -1>(1);
  const [galleryDragX, setGalleryDragX] = useState(0);
  const [isDraggingGallery, setIsDraggingGallery] = useState(false);
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [selectedSpecialist, setSelectedSpecialist] = useState<Specialist | null>(null);
  const [legalNotice, setLegalNotice] = useState<string | null>(null);
  const [mapZoom, setMapZoom] = useState<number>(1);

  const testimonialScrollRef = useRef<HTMLDivElement | null>(null);
  const pricingScrollRef = useRef<HTMLDivElement | null>(null);
  const galleryPointerStartRef = useRef<number | null>(null);
  const galleryMovedRef = useRef(false);

  const visibleFaqs = showAllFaqs ? FAQS : FAQS.slice(0, 3);

  const stepGallery = (dir: 1 | -1) => {
    setGalleryDir(dir);
    setGalleryIdx((prev) => (prev + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const jumpToGallery = (targetIdx: number) => {
    if (targetIdx === galleryIdx) return;
    setGalleryDir(targetIdx > galleryIdx ? 1 : -1);
    setGalleryIdx(targetIdx);
  };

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

  const scrollPricing = (direction: 'prev' | 'next') => {
    const el = pricingScrollRef.current;
    if (!el) return;
    const offset = direction === 'next' ? 185 : -185;
    el.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* ================= 1. OUR SPECIALISTS ================= */}
      <section id="specialists" className="pt-2 pb-5 px-3.5 bg-white">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
            <h2 className="font-serif text-[22px] font-bold text-[#2D1B22] tracking-[-0.01em]">
              Our Specialists
            </h2>
            <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          </div>
          <p className="mt-1 text-[12.5px] font-medium text-[#4E3741]">
            A team of experts dedicated to your care.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {ALL_SPECIALISTS.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setSelectedSpecialist(doc)}
              className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83B73] rounded-xl py-1 cursor-pointer"
            >
              <span className="relative w-[70px] h-[70px] rounded-full overflow-hidden border-2 border-[#F8DCE7] shadow-sm">
                <Image
                  src={doc.photo}
                  alt={doc.name}
                  fill
                  loading="lazy"
                  quality={72}
                  sizes="80px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </span>
              <span className="mt-2 text-[11px] font-semibold leading-[1.2] text-[#2D1B22]">
                {doc.name}
              </span>
              <span className="mt-0.5 text-[9.5px] leading-[1.2] text-[#5C4750]">
                {doc.role}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ================= 2. WHAT OUR CLIENTS SAY ================= */}
      <section className="px-3.5 mt-1">
        <div className="relative rounded-[26px] px-2.5 pt-5 pb-4 overflow-hidden">
          <TestimonialsWaveBackdrop />

          <div className="relative z-10 text-center">
            <div className="flex items-center justify-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#DFC3CF]" aria-hidden="true" />
              <h2 className="font-serif text-[20px] font-bold text-[#2D1B22] tracking-[-0.01em]">
                What Our Clients Say
              </h2>
              <span className="h-[1px] w-6 bg-[#DFC3CF]" aria-hidden="true" />
            </div>
            <p className="mt-0.5 text-[12px] font-medium text-[#4E3741]">
              Real stories. Real confidence.
            </p>
          </div>

          <div className="relative z-10 mt-3.5 flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToTestimonial(testimonialIdx - 1)}
              aria-label="Previous testimonial"
              className="w-7 h-7 rounded-full bg-white border border-[#F2DCE5] shadow-sm flex items-center justify-center text-[#4E3741] hover:text-[#C63872] shrink-0 cursor-pointer z-20"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              ref={testimonialScrollRef}
              onScroll={handleTestimonialScroll}
              className="flex-1 flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth touch-pan-x"
            >
              {TESTIMONIALS.map((item) => (
                <div key={item.id} className="w-full shrink-0 snap-center px-1">
                  <div className="bg-white rounded-[18px] shadow-[0_8px_20px_-8px_rgba(170,70,110,0.16)] border border-[#F8E9EF] p-3 flex items-center gap-3 min-h-[96px]">
                    <div className="relative w-15 h-15 rounded-2xl overflow-hidden border border-[#F5DCE6] shrink-0">
                      <Image
                        src={item.photo}
                        alt={item.name}
                        fill
                        loading="lazy"
                        quality={70}
                        sizes="64px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="min-w-0 flex-1 text-left">
                      <div className="flex items-center gap-0.5 mb-1">
                        {[0, 1, 2, 3, 4].map((idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-[#D45084] text-[#D45084]"
                          />
                        ))}
                      </div>
                      <p className="text-[12px] leading-[1.38] font-medium text-[#2D1B22]">
                        {item.quote}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold text-[#5C4750]">
                        {item.name} · <span className="text-[#C84E7D]">{item.treatment}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToTestimonial(testimonialIdx + 1)}
              aria-label="Next testimonial"
              className="w-7 h-7 rounded-full bg-white border border-[#F2DCE5] shadow-sm flex items-center justify-center text-[#4E3741] hover:text-[#C63872] shrink-0 cursor-pointer z-20"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="relative z-10 mt-3 flex items-center justify-center gap-1.5">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View testimonial ${idx + 1}`}
                onClick={() => scrollToTestimonial(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === testimonialIdx ? 'w-5 bg-[#C94B7C]' : 'w-2 bg-[#E2C2D0]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. DYNAMIC GLOWING PRICING SLIDER (6 CARDS + SERVICE PHOTOS) ================= */}
      <section id="pricing" className="pt-6 pb-4 bg-white">
        <div className="px-4 text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
            <h2 className="font-serif text-[22px] font-bold text-[#2D1B22] tracking-[-0.01em]">
              Our Pricing
            </h2>
            <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          </div>
          <p className="mt-0.5 text-[12.5px] font-medium text-[#4E3741]">
            Tap to select · Swipe for more packages
          </p>
        </div>

        <div className="relative mt-2">
          <button
            type="button"
            onClick={() => scrollPricing('prev')}
            aria-label="Scroll pricing left"
            className="absolute left-1.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 border border-[#F0D4E0] shadow-[0_6px_14px_-4px_rgba(160,50,95,0.26)] flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] hover:bg-[#FFF8FB] active:scale-95 transition-transform cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollPricing('next')}
            aria-label="Scroll pricing right"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 border border-[#F0D4E0] shadow-[0_6px_14px_-4px_rgba(160,50,95,0.26)] flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] hover:bg-[#FFF8FB] active:scale-95 transition-transform cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div
            ref={pricingScrollRef}
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 py-3 touch-pan-x"
          >
          {PRICING_TIERS.map((tier) => {
            const isSelected = selectedPricingId === tier.id;
            return (
              <div
                key={tier.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPricingId(tier.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPricingId(tier.id);
                  }
                }}
                className={`relative w-[166px] shrink-0 snap-center rounded-[20px] p-2.5 flex flex-col justify-between transition-all duration-200 cursor-pointer select-none ${
                  isSelected
                    ? 'border-2 border-[#E03D82] bg-gradient-to-b from-[#FFF6FA] via-[#FFEBF3] to-[#FAD3E4] shadow-[0_0_22px_rgba(224,61,130,0.45)] scale-[1.02]'
                    : 'border border-[#F2DCE5] bg-white shadow-[0_6px_16px_-8px_rgba(170,70,110,0.14)] hover:border-[#E7B6CB]'
                }`}
              >
                {(isSelected || tier.badge) && (
                  <span
                    className={`absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap z-10 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#EE4F8F] to-[#C62B6C] text-white'
                        : 'bg-[#FCE8F0] text-[#B83B6E] border border-[#F3C5D8]'
                    }`}
                  >
                    {isSelected ? 'Selected' : tier.badge}
                  </span>
                )}

                <div>
                  <div className="relative h-[82px] w-full rounded-[14px] overflow-hidden border border-[#F4DEE7]">
                    <Image
                      src={tier.photo}
                      alt={tier.name}
                      fill
                      loading="lazy"
                      quality={70}
                      sizes="166px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-2.5 text-center">
                    <h3 className="text-[13.5px] font-bold text-[#2D1B22] leading-tight">
                      {tier.name}
                    </h3>
                    <div className="mt-1 flex items-baseline justify-center gap-1">
                      <span
                        className={`text-[22px] font-extrabold leading-none tabular-nums ${
                          isSelected ? 'text-[#C62B6C]' : 'text-[#2D1B22]'
                        }`}
                      >
                        {tier.price}
                      </span>
                      <span className="text-[10.5px] font-medium text-[#5C4750]">
                        {tier.period}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-[#F3DDE6] space-y-1 text-[10.5px] text-[#4E3741]">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Clock className="w-3 h-3 text-[#C84E7D] shrink-0" />
                      <span>{tier.duration} session</span>
                    </div>
                    {tier.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-[#C84E7D] shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPricingId(tier.id);
                    onBookAppointment(tier.serviceId);
                  }}
                  className={`mt-3 w-full min-h-[36px] rounded-full text-[11.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#EE4F8F] to-[#C62B6C] text-white'
                      : 'bg-[#FDF6F9] border border-[#E7C6D4] text-[#2D1B22] hover:bg-[#FCEBF1]'
                  }`}
                >
                  Book Now
                </button>
              </div>
            );
          })}
          </div>
        </div>
      </section>

      {/* ================= 4. READY TO TRANSFORM BANNER (BORDERLESS SEAMLESS PORTRAIT) ================= */}
      <section className="px-4 pb-5 pt-1 bg-white">
        <div className="relative rounded-[22px] border border-[#F2D5E1] shadow-[0_8px_20px_-10px_rgba(170,70,110,0.16)] overflow-hidden min-h-[186px] flex items-center">
          <TransformBannerWave />

          {/* Seamless full-bleed right portrait merged directly into the pink card without any frame */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[58%] z-0">
            <div className="relative w-full h-full [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.72)_30%,#000_68%)]">
              <Image
                src={transformPortrait}
                alt="Serene glowing beauty treatment close-up"
                fill
                loading="lazy"
                quality={75}
                sizes="240px"
                referrerPolicy="no-referrer"
                className="object-cover object-[56%_22%]"
              />
            </div>

            <CutoutPetal3D
              variant="mid-left"
              className="absolute left-6 bottom-3 w-7 h-7 -rotate-12 z-10"
            />
            <CutoutPetal3D
              variant="bottom-right"
              className="absolute right-2 bottom-2 w-8 h-8 rotate-[16deg] z-10"
            />
          </div>

          <div className="relative z-10 max-w-[205px] px-4 py-4">
            <h3 className="font-serif text-[20px] leading-[1.12] font-bold text-[#2D1B22]">
              Ready to Transform
              <br />
              Your Look?
            </h3>
            <p className="mt-1.5 text-[12px] leading-[1.42] font-medium text-[#3E2831]">
              Book your appointment today and take the first step towards a more confident you.
            </p>
            <button
              type="button"
              onClick={() => onBookAppointment()}
              className="mt-3 min-h-[38px] px-4 py-1.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 shadow-[0_6px_14px_-4px_rgba(198,56,114,0.4)] hover:brightness-105 cursor-pointer whitespace-nowrap"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= 4B. OUR GALLERY (7 UNIFORM LUMINOUS TILTED STACKED CARDS) ================= */}
      <section
        id="gallery"
        className="relative bg-gradient-to-b from-white via-[#FDF2F7] to-[#FDF5F8] pt-3 pb-6 px-4 overflow-hidden"
      >
        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
            <h2 className="font-serif text-[22px] font-bold text-[#2D1B22] tracking-[-0.01em]">
              Our Gallery
            </h2>
            <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          </div>
          <p className="mt-0.5 text-[12.5px] font-medium text-[#4E3741]">
            Swipe to reveal · Luminous moments & cinematic care
          </p>
        </div>

        {/* Stacked Tilted Luminous Card Stage */}
        <div className="relative mt-4 h-[312px] flex items-center justify-center">
          {/* Soft Backlit Luminous Rose-Pearl Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[260px] h-[260px] rounded-full bg-[#FFCAE0]/70 blur-2xl"
          />

          {/* Side Controls */}
          <button
            type="button"
            onClick={() => stepGallery(-1)}
            aria-label="Previous gallery photo"
            className="absolute left-0.5 top-1/2 -translate-y-1/2 z-40 w-8 h-8 rounded-full bg-white/95 border border-[#F0D4E0] shadow-[0_6px_16px_-4px_rgba(180,55,105,0.28)] flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => stepGallery(1)}
            aria-label="Next gallery photo"
            className="absolute right-0.5 top-1/2 -translate-y-1/2 z-40 w-8 h-8 rounded-full bg-white/95 border border-[#F0D4E0] shadow-[0_6px_16px_-4px_rgba(180,55,105,0.28)] flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] active:scale-95 transition-transform cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* 3D Tilted Card Deck (shows top card + 3 peeking tilted cards behind) */}
          <div className="relative w-[240px] h-[288px]">
            <AnimatePresence initial={false} custom={galleryDir}>
              {[3, 2, 1, 0].map((depth) => {
                const idx = (galleryIdx + depth) % GALLERY_ITEMS.length;
                const item = GALLERY_ITEMS[idx];
                const isFront = depth === 0;

                const restingPose =
                  depth === 0
                    ? {
                        x: isFront ? galleryDragX : 0,
                        y: isFront && isDraggingGallery ? -4 : 0,
                        rotate: isFront ? galleryDragX * 0.055 : 0,
                        scale: isFront && isDraggingGallery ? 1.02 : 1,
                        opacity: 1,
                      }
                    : depth === 1
                      ? { x: 22, y: 8, rotate: 6.5, scale: 0.94, opacity: 0.96 }
                      : depth === 2
                        ? { x: -20, y: 14, rotate: -6, scale: 0.89, opacity: 0.9 }
                        : { x: 14, y: 20, rotate: 9.5, scale: 0.84, opacity: 0.78 };

                return (
                  <m.div
                    key={item.id}
                    custom={galleryDir}
                    style={{
                      zIndex: 30 - depth * 7,
                      transformOrigin: 'center bottom',
                    }}
                    initial={{
                      x: depth === 0 ? galleryDir * 56 : 16,
                      y: 26,
                      rotate: depth === 0 ? galleryDir * 8 : 11,
                      scale: 0.82,
                      opacity: 0,
                    }}
                    animate={restingPose}
                    exit={{
                      x: -galleryDir * 250,
                      y: -14,
                      rotate: -galleryDir * 15,
                      scale: 1.04,
                      opacity: 0,
                      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    }}
                    transition={
                      isDraggingGallery && isFront
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 320, damping: 26, mass: 0.8 }
                    }
                    onPointerDown={(e) => {
                      if (!isFront) return;
                      galleryPointerStartRef.current = e.clientX;
                      galleryMovedRef.current = false;
                      setIsDraggingGallery(true);
                      e.currentTarget.setPointerCapture(e.pointerId);
                    }}
                    onPointerMove={(e) => {
                      if (!isFront || galleryPointerStartRef.current === null) return;
                      const dx = e.clientX - galleryPointerStartRef.current;
                      if (Math.abs(dx) > 6) galleryMovedRef.current = true;
                      setGalleryDragX(Math.max(-135, Math.min(135, dx)));
                    }}
                    onPointerUp={(e) => {
                      if (!isFront || galleryPointerStartRef.current === null) return;
                      const dx = e.clientX - galleryPointerStartRef.current;
                      galleryPointerStartRef.current = null;
                      setIsDraggingGallery(false);
                      setGalleryDragX(0);
                      if (Math.abs(dx) > 40) {
                        stepGallery(dx < 0 ? 1 : -1);
                      } else if (!galleryMovedRef.current) {
                        setActiveGalleryItem(item);
                      }
                    }}
                    onPointerCancel={() => {
                      galleryPointerStartRef.current = null;
                      setIsDraggingGallery(false);
                      setGalleryDragX(0);
                    }}
                    onClick={() => {
                      if (!isFront) {
                        stepGallery(1);
                      }
                    }}
                    className={`absolute inset-0 rounded-[24px] overflow-hidden border-2 border-white bg-white select-none touch-pan-y cursor-pointer ${
                      isFront
                        ? 'shadow-[0_20px_42px_-12px_rgba(224,61,130,0.44),0_0_24px_rgba(255,190,222,0.7)]'
                        : 'shadow-[0_14px_28px_-10px_rgba(160,65,105,0.28)]'
                    }`}
                  >
                    <Image
                      src={item.photo}
                      alt={item.title}
                      fill
                      loading="lazy"
                      quality={82}
                      sizes="240px"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: item.objectPos || 'center' }}
                      className="object-cover brightness-[1.06] contrast-[1.03] saturate-[1.08] pointer-events-none"
                    />

                    {/* Subtle sunlit cinematic top-left glow flare */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-[#FFF0F6]/15"
                    />

                    {/* Top luminous index & category pill */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/88 backdrop-blur-md text-[10px] font-semibold text-[#C63872] shadow-xs">
                        {item.tag}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white/88 backdrop-blur-md text-[10px] font-bold text-[#2D1B22] tabular-nums shadow-xs">
                        {String(idx + 1).padStart(2, '0')} / {String(GALLERY_ITEMS.length).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Luminous Frosted-Pearl Bottom Caption Bar */}
                    <div className="absolute inset-x-2.5 bottom-2.5 rounded-[16px] bg-white/88 backdrop-blur-md border border-white/95 px-3 py-2 shadow-[0_8px_20px_-8px_rgba(160,50,95,0.22)] pointer-events-none">
                      <h3 className="font-serif text-[14.5px] font-bold text-[#2D1B22] leading-tight truncate">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[10.5px] font-medium text-[#5C4750] truncate">
                        {item.caption}
                      </p>
                    </div>
                  </m.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* 7 Luminous Dot Indicators */}
        <div className="relative z-10 mt-3 flex items-center justify-center gap-1.5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={`View gallery card ${idx + 1}: ${item.title}`}
              onClick={() => jumpToGallery(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === galleryIdx
                  ? 'w-6 bg-gradient-to-r from-[#E45C91] to-[#C63872] shadow-[0_2px_8px_rgba(224,61,130,0.45)]'
                  : 'w-2 bg-[#E5C6D4] hover:bg-[#D49EB6]'
              }`}
            />
          ))}
        </div>
      </section>

      {/* ================= 5. FREQUENTLY ASKED QUESTIONS ================= */}
      <section id="faq" className="bg-gradient-to-b from-[#FDF5F8] via-[#FCF8FA] to-[#FDF6F9] pt-5 pb-5 px-4">
        <h2 className="text-center font-serif text-[21px] font-bold text-[#2D1B22] tracking-[-0.01em]">
          Frequently Asked Questions
        </h2>

        <div className="mt-4 space-y-2.5">
          {visibleFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl bg-white border border-[#F2E0E7] shadow-[0_4px_10px_-6px_rgba(170,70,110,0.12)] overflow-hidden"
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
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.15 }}
                      className="px-4 pb-3 text-[12.5px] leading-[1.55] text-[#4E3741] border-t border-[#F7EBF0] pt-2"
                    >
                      {faq.a}
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setShowAllFaqs((prev) => !prev)}
            className="min-h-[40px] px-5 py-2 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-[0_6px_14px_-4px_rgba(198,56,114,0.4)] hover:brightness-105 cursor-pointer whitespace-nowrap"
          >
            <span>{showAllFaqs ? 'Show Fewer FAQs' : 'View All FAQs'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ================= 6. VISIT OUR CLINIC + 3D WHITE CARD MAP ================= */}
      <section id="contact" className="relative px-4 pt-2 pb-6 bg-gradient-to-b from-[#FDF6F9] to-[#FDF7F9] overflow-hidden">
        <div className="relative rounded-[24px] bg-white border border-[#F3DCE6] p-3.5 shadow-[0_18px_34px_-12px_rgba(160,50,95,0.24),0_8px_14px_-6px_rgba(160,50,95,0.12)]">
          <div className="grid grid-cols-[0.95fr_1.05fr] gap-3 items-stretch">
            <div className="flex flex-col justify-center pl-0.5">
              <h2 className="font-serif text-[20px] font-bold text-[#2D1B22] leading-tight">
                Visit Our Clinic
              </h2>
              <p className="text-[12px] font-medium text-[#4E3741] mt-1">
                Book your visit or get in touch.
              </p>

              <div className="mt-3.5 space-y-2.5 text-[11.5px] font-medium text-[#2D1B22]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C94B7C] shrink-0 mt-0.5" />
                  <span className="leading-[1.35]">123 Wellness Avenue, Dubai, UAE</span>
                </div>
                <a
                  href="tel:+97141234567"
                  className="flex items-center gap-2 hover:text-[#C63872] tabular-nums py-0.5"
                >
                  <Phone className="w-4 h-4 text-[#C94B7C] shrink-0" />
                  <span>+971 4 123 4567</span>
                </a>
                <a
                  href="mailto:hello@velora.ae"
                  className="flex items-center gap-2 hover:text-[#C63872] py-0.5"
                >
                  <Mail className="w-4 h-4 text-[#C94B7C] shrink-0" />
                  <span>hello@velora.ae</span>
                </a>
              </div>
            </div>

            <div className="relative min-h-[168px] rounded-2xl bg-white p-1 border border-[#F1DBE5] shadow-[0_10px_22px_-8px_rgba(155,55,95,0.24)]">
              <div className="relative w-full h-full min-h-[160px] rounded-[12px] bg-[#F4EFEA] overflow-hidden">
                <div
                  className="w-full h-full transition-transform duration-200 origin-center"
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
                  Al Wasl Rd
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
                  Jumeirah Park
                </text>
              </svg>
            </div>

            <button
              type="button"
              onClick={() =>
                setLegalNotice('123 Wellness Avenue, Jumeirah, Dubai, UAE · Open Daily 9 AM – 9 PM')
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

              {/* Template-matched photographic rose petals framing the map corners */}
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

      {/* ================= 7. FOOTER ================= */}
      <footer className="relative pt-7 pb-11 px-4 overflow-hidden">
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
              <span className="w-9 h-9 rounded-full bg-white border border-[#F5D6E3] flex items-center justify-center shadow-xs">
                <Flower2 className="w-5 h-5 text-[#C94B7C] stroke-[1.7]" />
              </span>
              <div className="leading-none">
                <div className="font-serif text-[20px] font-bold text-[#2D1B22]">
                  Velora
                </div>
                <div className="text-[11px] font-medium text-[#4E3741] mt-0.5">
                  Aesthetic Clinic
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {[
                { label: 'Instagram', icon: Instagram },
                { label: 'Facebook', icon: Facebook },
                { label: 'YouTube', icon: Youtube },
                { label: 'Website', icon: Globe },
              ].map((social) => {
                const SocialIcon = social.icon;
                return (
                  <button
                    key={social.label}
                    type="button"
                    aria-label={social.label}
                    onClick={() => setLegalNotice(`Follow Velora on ${social.label}`)}
                    className="w-9 h-9 rounded-full bg-white border border-[#F0D4E0] shadow-xs flex items-center justify-center text-[#2D1B22] hover:text-[#C63872] transition-colors cursor-pointer"
                  >
                    <SocialIcon className="w-[18px] h-[18px]" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#EED3DF] my-4" />

          <nav className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-[12px] font-semibold text-[#2D1B22]">
            <a href="#hero" className="hover:text-[#C63872] whitespace-nowrap">
              Home
            </a>
            <a href="#services" className="hover:text-[#C63872] whitespace-nowrap">
              Services
            </a>
            <a href="#about" className="hover:text-[#C63872] whitespace-nowrap">
              About
            </a>
            <a href="#specialists" className="hover:text-[#C63872] whitespace-nowrap">
              Specialists
            </a>
            <a href="#pricing" className="hover:text-[#C63872] whitespace-nowrap">
              Pricing
            </a>
            <a href="#gallery" className="hover:text-[#C63872] whitespace-nowrap">
              Gallery
            </a>
            <a href="#faq" className="hover:text-[#C63872] whitespace-nowrap">
              FAQ
            </a>
            <a href="#contact" className="hover:text-[#C63872] whitespace-nowrap">
              Contact
            </a>
          </nav>

          <div className="mt-3.5 text-center text-[11.5px] font-medium text-[#4E3741] leading-[1.55]">
            <p>© 2026 Velora Aesthetic Clinic. All rights reserved.</p>
            <div className="mt-1 flex items-center justify-center gap-2.5">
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

      {/* ================= SPECIALIST QUICK VIEW SHEET ================= */}
      <AnimatePresence>
        {selectedSpecialist && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-end"
            onClick={() => setSelectedSpecialist(null)}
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
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#F5D6E3] shrink-0">
                    <Image
                      src={selectedSpecialist.photo}
                      alt={selectedSpecialist.name}
                      fill
                      loading="lazy"
                      quality={72}
                      sizes="64px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-[20px] font-semibold text-[#2D1B22]">
                      {selectedSpecialist.name}
                    </h3>
                    <div className="text-[12px] text-[#5C4750] flex items-center gap-1.5">
                      <span>{selectedSpecialist.role}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedSpecialist.experience}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSpecialist(null)}
                  aria-label="Close specialist bio"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4E3741]">
                {selectedSpecialist.bio}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSelectedSpecialist(null);
                  onBookAppointment();
                }}
                className="mt-5 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book with {selectedSpecialist.name.split(' ').slice(0, 2).join(' ')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      {/* ================= INFO / MAP DETAILS MODAL ================= */}
      <AnimatePresence>
        {legalNotice && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 bg-[#2D1B22]/35 flex justify-center items-center p-4"
            onClick={() => setLegalNotice(null)}
          >
            <m.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[340px] bg-white rounded-2xl p-5 shadow-xl border border-[#F5DCE6] text-center"
            >
              <p className="text-[13px] leading-[1.5] text-[#2D1B22]">{legalNotice}</p>
              <button
                type="button"
                onClick={() => setLegalNotice(null)}
                className="mt-4 px-5 py-2 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold cursor-pointer"
              >
                Close
              </button>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      {/* ================= GALLERY LIGHTBOX MODAL ================= */}
      <AnimatePresence>
        {activeGalleryItem && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 bg-[#2D1B22]/55 flex justify-center items-center p-4"
            onClick={() => setActiveGalleryItem(null)}
          >
            <m.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[360px] bg-white rounded-[24px] overflow-hidden shadow-2xl border border-[#F5DCE6]"
            >
              <div className="relative h-[220px] w-full">
                <Image
                  src={activeGalleryItem.photo}
                  alt={activeGalleryItem.title}
                  fill
                  quality={85}
                  sizes="360px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveGalleryItem(null)}
                  aria-label="Close gallery preview"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#2D1B22] shadow-md flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="absolute left-3 bottom-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[10.5px] font-semibold text-[#C63872]">
                  {activeGalleryItem.tag}
                </span>
              </div>

              <div className="p-4 text-left">
                <h3 className="font-serif text-[20px] font-semibold text-[#2D1B22]">
                  {activeGalleryItem.title}
                </h3>
                <p className="mt-1 text-[13px] leading-[1.5] text-[#4E3741]">
                  {activeGalleryItem.caption}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const sid = activeGalleryItem.serviceId;
                    setActiveGalleryItem(null);
                    onBookAppointment(sid);
                  }}
                  className="mt-4 w-full min-h-[42px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Book This Experience</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
