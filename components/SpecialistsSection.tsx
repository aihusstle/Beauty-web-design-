'use client';

import React, { memo, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Instagram,
  Stethoscope,
  Video,
  X,
} from 'lucide-react';
import { SPECIALISTS, type Lang, type Specialist } from '@/lib/clinic-data';
import { useModalBehavior } from '@/lib/use-modal-behavior';
import revealDoctorConsultant from '@/src/assets/images/reveal_doctor_consultant_1797589220305.jpg';
import specialistMale from '@/src/assets/images/specialist_male_lead_1797516754303.jpg';
import specialistJames from '@/src/assets/images/specialist_james_laser_1797517326623.jpg';
import specialistFemale from '@/src/assets/images/specialist_female_lead_1797516754007.jpg';

const DOCTOR_PHOTOS: Record<Specialist['photoKey'], StaticImageData> = {
  haitham: revealDoctorConsultant,
  saud: specialistMale,
  marwan: specialistJames,
  sarah: specialistFemale,
};

export const SpecialistsSection = memo(function SpecialistsSection({
  lang,
  onBookAppointment,
}: {
  lang: Lang;
  onBookAppointment: (serviceId?: string, prefillNote?: string) => void;
}) {
  const [selectedSpecialist, setSelectedSpecialist] = useState<Specialist | null>(null);
  const [activeDocId, setActiveDocId] = useState<string>('haitham');
  const isAr = lang === 'ar';
  const ArrowActionIcon = isAr ? ArrowLeft : ArrowRight;

  useModalBehavior(Boolean(selectedSpecialist), () => setSelectedSpecialist(null));

  const handleOpenDoctor = (doc: Specialist) => {
    setActiveDocId(doc.id);
    setSelectedSpecialist(doc);
  };

  return (
    <section id="specialists" className="pt-5 pb-6 px-3.5 bg-white scroll-mt-16">
      <div className="text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
          <h2 className="font-serif text-[22px] font-bold text-[#2D1B22]">
            {isAr ? (
              <>
                استشاريو <span className="text-[#C63872]">عيادات ريفيل</span>
              </>
            ) : (
              <>
                Meet Our <span className="italic text-[#C63872]">Consultants</span>
              </>
            )}
          </h2>
          <span className="h-[1px] w-7 bg-[#DFC3CF]" aria-hidden="true" />
        </div>
        <p className="mt-1 text-[12.5px] font-medium text-[#4E3741]">
          {isAr
            ? 'نخبة من أطباء الجلدية والليزر الحاصلين على البورد الأمريكي والكندي'
            : 'US & Canadian board-certified dermatologists and aesthetic specialists'}
        </p>
      </div>

      <div className="mt-4 space-y-3">
        {SPECIALISTS.map((doc) => {
          const photo = DOCTOR_PHOTOS[doc.photoKey];
          const isHighlighted = activeDocId === doc.id;
          return (
            <article
              key={doc.id}
              onClick={() => handleOpenDoctor(doc)}
              className={`rounded-[22px] p-3.5 cursor-pointer select-none group active:scale-[0.99] transition-[border-color,background-color,box-shadow] duration-150 ${
                isHighlighted
                  ? 'bg-[#FFFAFC] border border-[#C63872]/60 shadow-[0_8px_22px_-12px_rgba(198,56,114,0.22)]'
                  : 'bg-white border border-[#F0DCE5] shadow-2xs hover:border-[#D99AB4]'
              } ${isAr ? 'text-right' : 'text-left'}`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`relative w-16 h-16 rounded-2xl overflow-hidden border shrink-0 transition-transform duration-150 group-hover:scale-[1.02] ${
                    isHighlighted
                      ? 'border-[#C63872]/60'
                      : 'border-[#F2D5E1]'
                  }`}
                >
                  <Image
                    src={photo}
                    alt={doc.name[lang]}
                    fill
                    loading="lazy"
                    quality={80}
                    sizes="72px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="font-serif text-[17.5px] font-bold text-[#2D1B22] group-hover:text-[#C63872] transition-colors leading-snug">
                      {doc.name[lang]}
                    </h3>
                    <span
                      className={`text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0 transition-colors ${
                        isHighlighted
                          ? 'text-[#C63872] bg-[#FCEBF1] border border-[#EBC0D2]'
                          : 'text-[#7A3D56] bg-[#FDF5F8] border border-[#F2DCE6]'
                      }`}
                    >
                      {doc.experience[lang]}
                    </span>
                  </div>
                  <p className="text-[12px] font-semibold text-[#4E3741] mt-0.5 leading-snug">
                    {doc.role[lang]}
                  </p>
                  <div className="mt-1 flex items-start gap-1 text-[11.5px] text-[#7A3D56]">
                    <Award className="w-3.5 h-3.5 text-[#C94B7C] shrink-0 mt-0.5" />
                    <span className="leading-snug">{doc.credentials[lang]}</span>
                  </div>
                </div>
              </div>

              <p className="mt-2.5 text-[12px] leading-[1.6] text-[#4E3741]">
                {doc.bio[lang]}
              </p>

              <div className="mt-2.5 pt-2.5 border-t border-[#F4DCE6] grid grid-cols-2 gap-1.5 text-[11px] text-[#3E2831]">
                {doc.proceduresFocus[lang].map((focus) => (
                  <div key={focus} className="flex items-start gap-1">
                    <Check className="w-3.5 h-3.5 text-[#C84E7D] shrink-0 mt-0.5" />
                    <span className="leading-snug">{focus}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#F4DCE6] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDocId(doc.id);
                      onBookAppointment(
                        undefined,
                        isAr ? `أرغب في الحجز مع ${doc.name.ar}` : `Booking with ${doc.name.en}`
                      );
                    }}
                    className="min-h-[38px] px-4 py-1.5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[11.5px] font-semibold inline-flex items-center gap-1 shadow-xs cursor-pointer whitespace-nowrap"
                  >
                    <span>{isAr ? 'احجزي مع الطبيب' : 'Book Doctor'}</span>
                    <ArrowActionIcon className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenDoctor(doc);
                    }}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-white border border-[#E7CBD7] text-[#2D1B22] text-[11.5px] font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {isAr ? 'السيرة الكاملة' : 'Full Bio'}
                  </button>
                </div>

                {(doc.tiktokUrl || doc.instagramUrl) && (
                  <div className="flex items-center gap-1.5">
                    {doc.tiktokUrl && (
                      <a
                        href={doc.tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="min-h-[36px] px-3 rounded-full bg-white border border-[#EED2DE] text-[11px] font-semibold text-[#2D1B22] inline-flex items-center gap-1"
                      >
                        <Video className="w-3.5 h-3.5 text-[#C63872]" />
                        <span dir="ltr">{doc.tiktokHandle}</span>
                      </a>
                    )}
                    {doc.instagramUrl && (
                      <a
                        href={doc.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Instagram ${doc.name[lang]}`}
                        className="w-9 h-9 rounded-full bg-white border border-[#EED2DE] flex items-center justify-center text-[#C63872]"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Clean Editorial Doctor Profile Modal */}
      {selectedSpecialist && (
        <div
          className="fixed inset-0 z-50 bg-[#2D1B22]/45 flex justify-center items-center p-4"
          onClick={() => setSelectedSpecialist(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedSpecialist.name[lang]}
            dir={isAr ? 'rtl' : 'ltr'}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-[392px] bg-white rounded-[26px] overflow-hidden border border-[#F0DCE5] shadow-2xl max-h-[90dvh] overflow-y-auto animate-pop-in ${
              isAr ? 'text-right' : 'text-left'
            }`}
          >
            {/* Luminous Portrait Header */}
            <div className="relative w-full h-[225px] bg-[#FFF2F7] overflow-hidden">
              <Image
                src={DOCTOR_PHOTOS[selectedSpecialist.photoKey]}
                alt={selectedSpecialist.name[lang]}
                fill
                priority
                quality={82}
                sizes="390px"
                referrerPolicy="no-referrer"
                className="object-cover object-top"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/75 to-transparent"
              />

              <button
                type="button"
                onClick={() => setSelectedSpecialist(null)}
                aria-label={isAr ? 'إغلاق ملف الطبيب' : 'Close doctor profile'}
                className={`absolute top-3.5 ${
                  isAr ? 'left-3.5' : 'right-3.5'
                } w-9 h-9 rounded-full bg-white text-[#2D1B22] shadow-md flex items-center justify-center active:scale-95 transition-transform cursor-pointer z-10`}
              >
                <X className="w-4 h-4" />
              </button>

              <span
                className={`absolute top-3.5 ${
                  isAr ? 'right-3.5' : 'left-3.5'
                } px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#EE4F8F] to-[#C62B6C] text-white text-[10.5px] font-bold shadow-xs`}
              >
                {selectedSpecialist.experience[lang]}
              </span>
            </div>

            <div className="px-5 pb-5 -mt-2 relative z-10">
              <h3 className="font-serif text-[21px] font-bold text-[#2D1B22]">
                {selectedSpecialist.name[lang]}
              </h3>
              <div className="text-[12px] font-semibold text-[#C63872] mt-0.5">
                {selectedSpecialist.role[lang]}
              </div>

              <div className="mt-3 rounded-2xl bg-[#FDF7F9] border border-[#F4E1E9] p-3 text-[11.5px] text-[#4E3741]">
                <strong className="text-[#2D1B22]">
                  {isAr ? 'الاعتمادات الطبية: ' : 'Credentials: '}
                </strong>
                {selectedSpecialist.credentials[lang]}
              </div>

              <p className="mt-3 text-[12.5px] leading-[1.6] text-[#4E3741]">
                {selectedSpecialist.bio[lang]}
              </p>

              <blockquote
                className={`mt-3 rounded-2xl bg-[#FCEBF1]/60 border border-[#F2DCE6] p-3 text-[12px] text-[#2D1B22] leading-relaxed ${
                  isAr ? '' : 'italic'
                }`}
              >
                {selectedSpecialist.approachQuote[lang]}
              </blockquote>

              <div className="mt-3.5 space-y-1.5">
                <div className="text-[12px] font-bold text-[#2D1B22] flex items-center gap-1.5">
                  <Stethoscope className="w-3.5 h-3.5 text-[#C63872]" />
                  <span>{isAr ? 'الإجراءات والتخصصات:' : 'Clinical Focus:'}</span>
                </div>
                {selectedSpecialist.proceduresFocus[lang].map((focus) => (
                  <div
                    key={focus}
                    className="flex items-center gap-1.5 text-[11.5px] text-[#4E3741]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#C84E7D] shrink-0" />
                    <span>{focus}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  const name = selectedSpecialist.name[lang];
                  setSelectedSpecialist(null);
                  onBookAppointment(
                    undefined,
                    isAr ? `أرغب في الحجز مع ${name}` : `Booking with ${name}`
                  );
                }}
                className="mt-5 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>
                  {isAr
                    ? `احجزي مع ${selectedSpecialist.name.ar}`
                    : `Book with ${selectedSpecialist.name.en}`}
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
