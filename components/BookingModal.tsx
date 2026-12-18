'use client';

import React, { memo, useMemo, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Phone,
  Stethoscope,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CLINIC_CONFIG } from '@/lib/clinic-config';
import { trackClinicEvent } from '@/lib/tracking';
import { useModalBehavior } from '@/lib/use-modal-behavior';
import {
  buildWhatsAppUrl,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_TEL,
  SERVICES,
  SPECIALISTS,
  type Lang,
  type Specialist,
} from '@/lib/clinic-data';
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

interface BookingModalProps {
  lang: Lang;
  initialServiceId: string;
  initialNotes?: string;
  onClose: () => void;
}

const TIME_SLOTS = CLINIC_CONFIG.booking.timeSlots;

interface DateOption {
  iso: string;
  dayAr: string;
  dayEn: string;
  dateAr: string;
  dateEn: string;
}

const AR_DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const EN_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const AR_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];
const EN_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function getClinicTodayUtcAnchor(): Date {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: CLINIC_CONFIG.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = Number(parts.find((p) => p.type === 'year')?.value ?? '2026');
  const m = Number(parts.find((p) => p.type === 'month')?.value ?? '1');
  const d = Number(parts.find((p) => p.type === 'day')?.value ?? '1');
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
}

function buildUpcomingClinicDates(): DateOption[] {
  const result: DateOption[] = [];
  const base = getClinicTodayUtcAnchor();
  const closed = CLINIC_CONFIG.booking.closedWeekdays as readonly number[];
  const targetCount = CLINIC_CONFIG.booking.daysAheadCount;
  let offset = 0;

  while (result.length < targetCount && offset < 30) {
    const d = new Date(base);
    d.setUTCDate(base.getUTCDate() + offset);
    offset += 1;
    const dow = d.getUTCDay();
    if (closed.includes(dow)) continue;

    const y = d.getUTCFullYear();
    const m = d.getUTCMonth();
    const day = d.getUTCDate();
    result.push({
      iso: `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      dayAr: AR_DAYS[dow],
      dayEn: EN_DAYS[dow],
      dateAr: `${day} ${AR_MONTHS[m]}`,
      dateEn: `${EN_MONTHS[m]} ${day}`,
    });
  }
  return result;
}

function resolveInitialDoctorAndNotes(initialNotes: string): {
  doctorId: string;
  cleanInitialNotes: string;
} {
  const trimmed = initialNotes.trim();
  if (!trimmed) return { doctorId: 'any', cleanInitialNotes: '' };

  const matchedDoctor = SPECIALISTS.find(
    (doc) => trimmed.includes(doc.name.ar) || trimmed.includes(doc.name.en)
  );
  if (matchedDoctor) {
    return { doctorId: matchedDoctor.id, cleanInitialNotes: '' };
  }
  return { doctorId: 'any', cleanInitialNotes: trimmed };
}

export const BookingModal = memo(function BookingModal({
  lang,
  initialServiceId,
  initialNotes = '',
  onClose,
}: BookingModalProps) {
  const isRtl = lang === 'ar';
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;

  const initialResolved = resolveInitialDoctorAndNotes(initialNotes);
  const upcomingDates = useMemo(() => buildUpcomingClinicDates(), []);

  const [bookingServiceId, setBookingServiceId] = useState(
    initialServiceId || SERVICES[0].id
  );
  const [selectedDoctorId, setSelectedDoctorId] = useState(initialResolved.doctorId);
  const [bookingDate, setBookingDate] = useState(upcomingDates[0].iso);
  const [timeSlotIdx, setTimeSlotIdx] = useState(1);
  const [openDropdown, setOpenDropdown] = useState<'service' | 'doctor' | null>(null);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState(initialResolved.cleanInitialNotes);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  useModalBehavior(true, onClose);

  const selectedService =
    SERVICES.find((s) => s.id === bookingServiceId) || SERVICES[0];
  const selectedDoctor = SPECIALISTS.find((d) => d.id === selectedDoctorId);
  const selectedDateObj =
    upcomingDates.find((d) => d.iso === bookingDate) || upcomingDates[0];
  const activeTimeLabel = TIME_SLOTS[lang][timeSlotIdx] || TIME_SLOTS[lang][1];

  const cleanName = patientName.trim();
  const cleanPhone = patientPhone.trim();
  const phoneDigits = cleanPhone.replace(/\D/g, '');
  const cleanNotes = notes.trim();
  const isNameMissing = cleanName.length === 0;
  const isPhoneInvalid = phoneDigits.length < 9;
  const isFormValid = !isNameMissing && !isPhoneInvalid;

  const bookingMessage = useMemo(() => {
    const doctorLabel = selectedDoctor
      ? selectedDoctor.name[lang]
      : isRtl
        ? 'أي طبيب متاح'
        : 'Any Available Specialist';
    const dateLabel = isRtl
      ? `${selectedDateObj.dayAr} ${selectedDateObj.dateAr} (${selectedDateObj.iso})`
      : `${selectedDateObj.dayEn}, ${selectedDateObj.dateEn} (${selectedDateObj.iso})`;

    if (isRtl) {
      const lines = [
        'مرحباً عيادات ريفيل،',
        'أرغب في حجز موعد جديد بالتفاصيل التالية:',
        '',
        `• الإجراء المطلوب: ${selectedService.title.ar} (${selectedService.price.ar})`,
        `• الطبيب المختار: ${doctorLabel}`,
        `• التاريخ المفضل: ${dateLabel}`,
        `• الوقت المفضل: ${activeTimeLabel}`,
        `• الاسم الكامل: ${cleanName}`,
        `• رقم الجوال: ${cleanPhone}`,
      ];
      if (cleanNotes) {
        lines.push(`• ملاحظات إضافية: ${cleanNotes}`);
      }
      return lines.join('\n');
    }

    const lines = [
      'Hello Reveal Clinics,',
      'I would like to book an appointment with the following details:',
      '',
      `• Procedure: ${selectedService.title.en} (${selectedService.price.en})`,
      `• Preferred Doctor: ${doctorLabel}`,
      `• Preferred Date: ${dateLabel}`,
      `• Preferred Time: ${activeTimeLabel}`,
      `• Full Name: ${cleanName}`,
      `• Mobile Number: ${cleanPhone}`,
    ];
    if (cleanNotes) {
      lines.push(`• Additional Notes: ${cleanNotes}`);
    }
    return lines.join('\n');
  }, [
    isRtl,
    lang,
    selectedService.title,
    selectedService.price,
    selectedDoctor,
    selectedDateObj,
    activeTimeLabel,
    cleanName,
    cleanPhone,
    cleanNotes,
  ]);

  const liveWhatsappUrl = useMemo(
    () => buildWhatsAppUrl(bookingMessage),
    [bookingMessage]
  );

  const handleIncompleteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
  };

  const handleCopyDetails = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopyFailed(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setCopyFailed(true);
      setTimeout(() => setCopyFailed(false), 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2D1B22]/38 flex justify-center items-end"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isRtl ? 'حجز موعد في العيادة' : 'Book clinic appointment'}
        dir={isRtl ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[430px] bg-white rounded-t-[28px] p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-lg border-t border-[#F5DCE6] max-h-[92dvh] overflow-y-auto animate-sheet-up ${
          isRtl ? 'text-right' : 'text-left'
        }`}
      >
        <div className="w-10 h-1 bg-[#E8CFD9] rounded-full mx-auto mb-3.5" />

        <div className="flex items-center justify-between mb-3.5">
          <div>
            <h3 className="font-serif text-[21px] font-semibold text-[#2D1B22]">
              {isRtl ? 'حجز موعد في عيادات ريفيل' : 'Book at Reveal Clinics'}
            </h3>
            <p className="text-[12px] text-[#5C4750]">
              {isRtl ? 'إرسال مباشر عبر واتساب إلى ' : 'Direct WhatsApp booking to '}
              <span dir="ltr" className="tabular-nums font-medium">
                {CLINIC_PHONE_DISPLAY}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isRtl ? 'إغلاق نافذة الحجز' : 'Close booking modal'}
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full bg-[#FDF0F5] text-[#2D1B22] active:scale-95 transition-transform cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {bookingConfirmed ? (
          <div className="py-3 text-center">
            <div className="w-11 h-11 rounded-full bg-[#E8FAEF] flex items-center justify-center mx-auto mb-2.5">
              <CheckCircle2 className="w-6 h-6 text-[#1B9E4B]" />
            </div>
            <h4 className="font-serif text-[19px] font-semibold text-[#2D1B22]">
              {isRtl ? 'تم فتح الواتساب بتفاصيل حجزك' : 'Booking Sent to WhatsApp'}
            </h4>
            <p className="mt-1 text-[12.5px] text-[#4E3741] max-w-[320px] mx-auto">
              {isRtl ? 'تم تضمين كامل معلومات الحجز لـ ' : 'Complete details for '}
              <span className="font-semibold text-[#2D1B22]">
                {selectedService.title[lang]}
              </span>{' '}
              {isRtl ? 'لإرسالها مباشرة عبر واتساب.' : 'are pre-filled in WhatsApp.'}
            </p>

            <div
              className={`mt-3 rounded-2xl bg-[#FDF8FA] border border-[#F2DCE5] p-3 text-[11.5px] leading-[1.6] text-[#3E2831] whitespace-pre-line ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              {bookingMessage}
            </div>

            <a
              href={liveWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full min-h-[46px] rounded-full bg-white border-2 border-[#25D366] text-[#146C35] hover:bg-[#F3FCF6] text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
            >
              <WhatsAppIcon size={22} />
              <span>{isRtl ? 'إعادة فتح المحادثة في واتساب' : 'Open WhatsApp Again'}</span>
              <DirArrow className="w-4 h-4 text-[#25D366]" />
            </a>

            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyDetails}
                className="min-h-[40px] rounded-full bg-[#FDF0F5] border border-[#F0D4E0] text-[#2D1B22] text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1B9E4B]" />
                    <span>{isRtl ? 'تم النسخ' : 'Copied'}</span>
                  </>
                ) : copyFailed ? (
                  <span className="text-[#C63872]">
                    {isRtl ? 'تعذّر النسخ، انسخ يدوياً' : 'Copy failed'}
                  </span>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#C63872]" />
                    <span>{isRtl ? 'نسخ التفاصيل' : 'Copy Details'}</span>
                  </>
                )}
              </button>
              <a
                href={CLINIC_PHONE_TEL}
                onClick={() => trackClinicEvent('call_click', { location: 'booking_confirmed' })}
                className="min-h-[40px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{isRtl ? 'اتصال بالعيادة' : 'Call Clinic'}</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleIncompleteSubmit} noValidate className="space-y-3.5">
            {/* 1. Custom Light Rose-Pink Procedure Picker */}
            <div>
              <label className="block text-[12px] font-semibold text-[#4E3741] mb-1.5">
                {isRtl ? 'الإجراء أو الجهاز المطلوب' : 'Desired Procedure or Device'}
              </label>
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'service' ? null : 'service'))
                }
                aria-expanded={openDropdown === 'service'}
                className={`w-full rounded-2xl bg-white px-3 py-2.5 flex items-center justify-between gap-2.5 cursor-pointer transition-[border-color,box-shadow] duration-150 ${
                  openDropdown === 'service'
                    ? 'border-2 border-[#C63872] shadow-[0_4px_14px_rgba(198,56,114,0.14)]'
                    : 'border border-[#EAD4DD] hover:border-[#D99AB4]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-[#FCEBF1] border border-[#F6D5E2] flex items-center justify-center shrink-0">
                    <selectedService.icon className="w-4 h-4 text-[#C63872]" />
                  </span>
                  <span className={`min-w-0 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <span className="block text-[13px] font-bold text-[#2D1B22] truncate">
                      {selectedService.title[lang]}
                    </span>
                    <span className="block text-[11px] font-medium text-[#7A3D56] tabular-nums">
                      {selectedService.duration[lang]} ·{' '}
                      <strong className="text-[#C63872]">{selectedService.price[lang]}</strong>
                    </span>
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#C63872] shrink-0 transition-transform duration-150 ${
                    openDropdown === 'service' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'service' && (
                <div
                  role="listbox"
                  aria-label={isRtl ? 'قائمة الإجراءات' : 'Procedures list'}
                  className="mt-1.5 rounded-2xl bg-white border border-[#C63872]/60 shadow-[0_8px_22px_-8px_rgba(45,27,34,0.18)] p-1.5 space-y-1 animate-pop-in"
                >
                  {SERVICES.map((s) => {
                    const isSelected = s.id === bookingServiceId;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setBookingServiceId(s.id);
                          setOpenDropdown(null);
                        }}
                        className={`w-full rounded-xl px-2.5 py-2 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#FFF3F8] border border-[#C63872]/60 text-[#2D1B22]'
                            : 'bg-white border border-transparent hover:bg-[#FDF7FA] text-[#2D1B22]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-[#C63872] text-white'
                                : 'bg-[#FCEBF1] text-[#C63872]'
                            }`}
                          >
                            <s.icon className="w-3.5 h-3.5" />
                          </span>
                          <span className={`min-w-0 ${isRtl ? 'text-right' : 'text-left'}`}>
                            <span className="block text-[12px] font-bold truncate">
                              {s.title[lang]}
                            </span>
                            <span className="block text-[11px] text-[#5C4750]">
                              {s.duration[lang]}
                            </span>
                          </span>
                        </span>
                        <span className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[11.5px] font-bold text-[#C63872] tabular-nums">
                            {s.price[lang]}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#C63872]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 2. Custom Light Rose-Pink Specialist Picker (With Doctor Avatars) */}
            <div>
              <label className="block text-[12px] font-semibold text-[#4E3741] mb-1.5">
                {isRtl ? 'اختيار الطبيب' : 'Select Specialist'}
              </label>
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'doctor' ? null : 'doctor'))
                }
                aria-expanded={openDropdown === 'doctor'}
                className={`w-full rounded-2xl bg-white px-3 py-2.5 flex items-center justify-between gap-2.5 cursor-pointer transition-[border-color,box-shadow] duration-150 ${
                  openDropdown === 'doctor'
                    ? 'border-2 border-[#C63872] shadow-[0_4px_14px_rgba(198,56,114,0.14)]'
                    : 'border border-[#EAD4DD] hover:border-[#D99AB4]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {selectedDoctor ? (
                    <span className="relative w-9 h-9 rounded-full overflow-hidden border border-[#C63872]/60 shrink-0">
                      <Image
                        src={DOCTOR_PHOTOS[selectedDoctor.photoKey]}
                        alt={selectedDoctor.name[lang]}
                        fill
                        sizes="36px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-top"
                      />
                    </span>
                  ) : (
                    <span className="w-9 h-9 rounded-full bg-[#FCEBF1] border border-[#F6D5E2] flex items-center justify-center shrink-0">
                      <Stethoscope className="w-4 h-4 text-[#C63872]" />
                    </span>
                  )}
                  <span className={`min-w-0 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <span className="block text-[13px] font-bold text-[#2D1B22] truncate">
                      {selectedDoctor
                        ? selectedDoctor.name[lang]
                        : isRtl
                          ? 'أي طبيب متاح (حسب الموعد)'
                          : 'Any Available Specialist'}
                    </span>
                    <span className="block text-[11px] font-medium text-[#7A3D56] truncate">
                      {selectedDoctor
                        ? selectedDoctor.role[lang]
                        : isRtl
                          ? 'اختاري الاستشاري أو دعي العيادة ترشح الأنسب'
                          : 'Pick a consultant or let our desk assign'}
                    </span>
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#C63872] shrink-0 transition-transform duration-150 ${
                    openDropdown === 'doctor' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'doctor' && (
                <div
                  role="listbox"
                  aria-label={isRtl ? 'قائمة الأطباء' : 'Specialists list'}
                  className="mt-1.5 rounded-2xl bg-white border border-[#C63872]/60 shadow-[0_8px_22px_-8px_rgba(45,27,34,0.18)] p-1.5 space-y-1 animate-pop-in"
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={selectedDoctorId === 'any'}
                    onClick={() => {
                      setSelectedDoctorId('any');
                      setOpenDropdown(null);
                    }}
                    className={`w-full rounded-xl px-2.5 py-2 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      selectedDoctorId === 'any'
                        ? 'bg-[#FFF3F8] border border-[#C63872]/60'
                        : 'bg-white border border-transparent hover:bg-[#FDF7FA]'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="w-8 h-8 rounded-full bg-[#FCEBF1] border border-[#F5D6E3] flex items-center justify-center shrink-0">
                        <Stethoscope className="w-3.5 h-3.5 text-[#C63872]" />
                      </span>
                      <span className={`min-w-0 ${isRtl ? 'text-right' : 'text-left'}`}>
                        <span className="block text-[12px] font-bold text-[#2D1B22]">
                          {isRtl ? 'أي طبيب متاح (حسب الموعد)' : 'Any Available Specialist'}
                        </span>
                        <span className="block text-[11px] text-[#5C4750]">
                          {isRtl ? 'تحديد أسرع استشاري مناسب لحالتك' : 'Earliest matching consultant'}
                        </span>
                      </span>
                    </span>
                    {selectedDoctorId === 'any' && (
                      <Check className="w-3.5 h-3.5 text-[#C63872] shrink-0" />
                    )}
                  </button>

                  {SPECIALISTS.map((doc) => {
                    const isSelected = doc.id === selectedDoctorId;
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => {
                          setSelectedDoctorId(doc.id);
                          setOpenDropdown(null);
                        }}
                        className={`w-full rounded-xl px-2.5 py-2 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#FFF3F8] border border-[#C63872]/60'
                            : 'bg-white border border-transparent hover:bg-[#FDF7FA]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="relative w-8 h-8 rounded-full overflow-hidden border border-[#F0C8D9] shrink-0">
                            <Image
                              src={DOCTOR_PHOTOS[doc.photoKey]}
                              alt={doc.name[lang]}
                              fill
                              sizes="32px"
                              referrerPolicy="no-referrer"
                              className="object-cover object-top"
                            />
                          </span>
                          <span className={`min-w-0 ${isRtl ? 'text-right' : 'text-left'}`}>
                            <span className="block text-[12px] font-bold text-[#2D1B22] truncate">
                              {doc.name[lang]}
                            </span>
                            <span className="block text-[11px] text-[#5C4750] truncate">
                              {doc.role[lang]}
                            </span>
                          </span>
                        </span>
                        <span className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-[#FCEBF1] text-[#C63872]">
                            {doc.experience[lang]}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#C63872]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. Custom Light Date Strip */}
            <div>
              <label className="flex items-center gap-1 text-[12px] font-semibold text-[#4E3741] mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#C94B7C]" />
                <span>{isRtl ? 'التاريخ المفضل (السبت – الخميس)' : 'Preferred Date (Sat – Thu)'}</span>
              </label>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                {upcomingDates.map((d) => {
                  const isSelected = d.iso === bookingDate;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setBookingDate(d.iso)}
                      className={`shrink-0 min-w-[82px] rounded-xl px-2.5 py-2 text-center cursor-pointer transition-[border-color,background-color] duration-150 ${
                        isSelected
                          ? 'bg-[#FFF3F8] border-2 border-[#C63872] text-[#C63872]'
                          : 'bg-[#FDF9FB] border border-[#EAD4DD] text-[#2D1B22] hover:border-[#D99AB4]'
                      }`}
                    >
                      <span className="block text-[11px] font-semibold text-[#7A3D56]">
                        {isRtl ? d.dayAr : d.dayEn}
                      </span>
                      <span className="block text-[12px] font-bold mt-0.5 tabular-nums">
                        {isRtl ? d.dateAr : d.dateEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Custom Light Time Slot Pills */}
            <div>
              <label className="flex items-center gap-1 text-[12px] font-semibold text-[#4E3741] mb-1.5">
                <Clock className="w-3.5 h-3.5 text-[#C94B7C]" />
                <span>{isRtl ? 'الوقت المفضل' : 'Preferred Time'}</span>
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {TIME_SLOTS[lang].map((slot, idx) => {
                  const isSelected = idx === timeSlotIdx;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlotIdx(idx)}
                      className={`h-10 rounded-xl text-[12px] font-bold tabular-nums cursor-pointer transition-[border-color,background-color] duration-150 ${
                        isSelected
                          ? 'bg-[#FFF3F8] border-2 border-[#C63872] text-[#C63872]'
                          : 'bg-[#FDF9FB] border border-[#EAD4DD] text-[#2D1B22] hover:border-[#D99AB4]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="booking-patient-name"
                  className="block text-[12px] font-semibold text-[#4E3741] mb-1"
                >
                  {isRtl ? 'الاسم الكامل' : 'Full Name'}
                </label>
                <input
                  id="booking-patient-name"
                  type="text"
                  required
                  placeholder={isRtl ? 'مثال: سارة العتيبي' : 'e.g., Sarah Al-Otaibi'}
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  aria-invalid={submitAttempted && isNameMissing}
                  className={`w-full h-11 rounded-xl border bg-[#FDF9FB] px-3 text-[13px] text-[#2D1B22] focus:outline-none focus:border-[#C63872] ${
                    submitAttempted && isNameMissing
                      ? 'border-[#C63872] ring-2 ring-[#FAD3E4]/65'
                      : 'border-[#EAD4DD]'
                  }`}
                />
                {submitAttempted && isNameMissing && (
                  <p className="mt-1 text-[11px] font-semibold text-[#C63872]">
                    {isRtl ? 'يرجى إدخال الاسم الكامل' : 'Please enter your full name'}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-patient-phone"
                  className="block text-[12px] font-semibold text-[#4E3741] mb-1"
                >
                  {isRtl ? 'رقم الجوال' : 'Mobile Number'}
                </label>
                <input
                  id="booking-patient-phone"
                  type="tel"
                  required
                  dir="ltr"
                  placeholder="05X XXX XXXX"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  aria-invalid={submitAttempted && isPhoneInvalid}
                  className={`w-full h-11 rounded-xl border bg-[#FDF9FB] px-3 text-[13px] text-[#2D1B22] tabular-nums focus:outline-none focus:border-[#C63872] ${
                    submitAttempted && isPhoneInvalid
                      ? 'border-[#C63872] ring-2 ring-[#FAD3E4]/65'
                      : 'border-[#EAD4DD]'
                  } ${isRtl ? 'text-right' : 'text-left'}`}
                />
                {submitAttempted && isPhoneInvalid && (
                  <p className="mt-1 text-[11px] font-semibold text-[#C63872]">
                    {isRtl
                      ? 'يرجى إدخال رقم جوال صحيح (9 أرقام على الأقل)'
                      : 'Enter a valid mobile number (at least 9 digits)'}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-[12px] font-semibold text-[#4E3741] mb-1"
              >
                {isRtl ? 'إضافة ملاحظة للارسال (اختياري)' : 'Additional Note (Optional)'}
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                placeholder={
                  isRtl
                    ? 'اكتبي أي ملاحظة، عرض مفضل، أو استفسار ليصل مع الطلب للواتساب...'
                    : 'Write any note, preferred offer, or question to include in WhatsApp...'
                }
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl border border-[#EAD4DD] bg-[#FDF9FB] px-3 py-2 text-[12.5px] text-[#2D1B22] focus:outline-none focus:border-[#C63872] resize-none"
              />
            </div>

            {isFormValid ? (
              <a
                href={liveWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackClinicEvent('submit_booking', {
                    serviceId: selectedService.id,
                    doctorId: selectedDoctorId,
                  });
                  setBookingConfirmed(true);
                }}
                className="mt-1 w-full min-h-[46px] rounded-full bg-white border-2 border-[#25D366] text-[#146C35] hover:bg-[#F3FCF6] text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-[0_6px_18px_-4px_rgba(37,211,102,0.28)] active:scale-[0.98] transition-transform"
              >
                <WhatsAppIcon size={22} />
                <span>
                  {isRtl ? 'إرسال الحجز مباشرة عبر واتساب' : 'Send Directly via WhatsApp'}
                </span>
                <DirArrow className="w-4 h-4 text-[#25D366]" />
              </a>
            ) : (
              <button
                type="submit"
                className="mt-1 w-full min-h-[46px] rounded-full bg-white border border-[#F0BDD2] text-[#2D1B22] hover:bg-[#FFF8FB] text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
              >
                <WhatsAppIcon size={22} />
                <span>
                  {isRtl ? 'إرسال الحجز مباشرة عبر واتساب' : 'Send Directly via WhatsApp'}
                </span>
                <DirArrow className="w-4 h-4 text-[#C63872]" />
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  );
});
