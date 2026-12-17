'use client';

import React, { memo, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ArrowRight, X } from 'lucide-react';
import specialistFemale from '@/src/assets/images/specialist_female_lead_1797516754007.jpg';
import specialistMale from '@/src/assets/images/specialist_male_lead_1797516754303.jpg';
import specialistEmma from '@/src/assets/images/specialist_emma_cosmetic_1797517323645.jpg';
import specialistJames from '@/src/assets/images/specialist_james_laser_1797517326623.jpg';

interface Specialist {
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

export const SpecialistsSection = memo(function SpecialistsSection({
  onBookAppointment,
}: {
  onBookAppointment: (serviceId?: string) => void;
}) {
  const [selectedSpecialist, setSelectedSpecialist] = useState<Specialist | null>(null);

  return (
    <section id="specialists" className="perf-section pt-2 pb-5 px-3.5 bg-white">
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
            className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83B73] rounded-xl py-1 active:scale-95 transition-transform cursor-pointer"
          >
            <span className="relative w-[70px] h-[70px] rounded-full overflow-hidden border-2 border-[#F8DCE7] shadow-sm">
              <Image
                src={doc.photo}
                alt={doc.name}
                fill
                loading="lazy"
                quality={82}
                sizes="72px"
                decoding="async"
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

      {selectedSpecialist && (
        <div
          className="fixed inset-0 z-50 bg-[#2D1B22]/40 flex justify-center items-end"
          onClick={() => setSelectedSpecialist(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[412px] bg-white rounded-t-[28px] p-6 shadow-2xl border-t border-[#F5DCE6] animate-sheet-up"
          >
            <div className="w-10 h-1 bg-[#E8CFD9] rounded-full mx-auto mb-4" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#F5D6E3] shrink-0">
                  <Image
                    src={selectedSpecialist.photo}
                    alt={selectedSpecialist.name}
                    fill
                    quality={70}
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
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] active:scale-95 transition-transform cursor-pointer"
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
              className="mt-5 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
            >
              <span>Book with {selectedSpecialist.name.split(' ').slice(0, 2).join(' ')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
});
