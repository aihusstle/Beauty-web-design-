'use client';

import React, { memo, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Phone,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  buildWhatsAppUrl,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_TEL,
  SERVICES,
} from '@/lib/clinic-data';

interface BookingModalProps {
  initialServiceId: string;
  onClose: () => void;
}

export const BookingModal = memo(function BookingModal({
  initialServiceId,
  onClose,
}: BookingModalProps) {
  const [bookingServiceId, setBookingServiceId] = useState(
    initialServiceId || SERVICES[0].id
  );
  const [bookingDate, setBookingDate] = useState('2026-12-20');
  const [bookingTime, setBookingTime] = useState('11:00 AM');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedService =
    SERVICES.find((s) => s.id === bookingServiceId) || SERVICES[0];

  const cleanName = patientName.trim();
  const cleanPhone = patientPhone.trim();
  const cleanNotes = notes.trim();
  const isFormValid = cleanName.length > 0 && cleanPhone.length > 0;

  const bookingMessage = useMemo(() => {
    const lines = [
      'Hello Velora Aesthetic Clinic,',
      'I would like to book an appointment:',
      '',
      `• Treatment: ${selectedService.title} (${selectedService.price})`,
      `• Date: ${bookingDate}`,
      `• Time: ${bookingTime}`,
      `• Full Name: ${cleanName}`,
      `• Phone Number: ${cleanPhone}`,
    ];
    if (cleanNotes) {
      lines.push(`• Notes: ${cleanNotes}`);
    }
    return lines.join('\n');
  }, [
    selectedService.title,
    selectedService.price,
    bookingDate,
    bookingTime,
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
  };

  const handleCopyDetails = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2D1B22]/38 flex justify-center items-end"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] bg-white rounded-t-[28px] p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-lg border-t border-[#F5DCE6] max-h-[90dvh] overflow-y-auto animate-sheet-up"
      >
        <div className="w-10 h-1 bg-[#E8CFD9] rounded-full mx-auto mb-3.5" />

        <div className="flex items-center justify-between mb-3.5">
          <div>
            <h3 className="font-serif text-[21px] font-semibold text-[#2D1B22]">
              Book Appointment
            </h3>
            <p className="text-[12px] text-[#5C4750]" dir="ltr">
              Direct WhatsApp transfer to {CLINIC_PHONE_DISPLAY}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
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
              Booking Prepared for WhatsApp
            </h4>
            <p className="mt-1 text-[12.5px] text-[#4E3741] max-w-[320px] mx-auto">
              Your details for{' '}
              <span className="font-semibold text-[#2D1B22]">
                {selectedService.title}
              </span>{' '}
              are pre-filled for{' '}
              <span className="font-semibold text-[#2D1B22] tabular-nums" dir="ltr">
                {CLINIC_PHONE_DISPLAY}
              </span>
              .
            </p>

            <div className="mt-3 rounded-2xl bg-[#FDF8FA] border border-[#F2DCE5] p-3 text-left text-[11.5px] leading-[1.5] text-[#3E2831] whitespace-pre-line">
              {bookingMessage}
            </div>

            <a
              href={liveWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full min-h-[46px] rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
            >
              <WhatsAppIcon size={22} />
              <span>Send Now on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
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
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#C63872]" />
                    <span>Copy Details</span>
                  </>
                )}
              </button>
              <a
                href={CLINIC_PHONE_TEL}
                className="min-h-[40px] rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[12px] font-semibold flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Clinic</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleIncompleteSubmit} className="space-y-3">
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
                placeholder="+213 6XX XX XX XX"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                className="w-full h-11 rounded-xl border border-[#EAD4DD] bg-[#FDF9FB] px-3 text-[13.5px] text-[#2D1B22] tabular-nums focus:outline-none focus:border-[#C83B73]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#4E3741] mb-1">
                Notes (Optional)
              </label>
              <input
                type="text"
                placeholder="Skin concerns or preferred specialist..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full h-11 rounded-xl border border-[#EAD4DD] bg-[#FDF9FB] px-3 text-[13.5px] text-[#2D1B22] focus:outline-none focus:border-[#C83B73]"
              />
            </div>

            {isFormValid ? (
              <a
                href={liveWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setBookingConfirmed(true)}
                className="mt-2 w-full min-h-[46px] rounded-full bg-white border border-[#25D366]/45 ring-1 ring-[#25D366]/15 text-[#2D1B22] hover:bg-[#F7FDF9] text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
              >
                <WhatsAppIcon size={22} />
                <span>Send Appointment via WhatsApp</span>
                <ArrowRight className="w-4 h-4 text-[#1B9E4B]" />
              </a>
            ) : (
              <button
                type="submit"
                className="mt-2 w-full min-h-[46px] rounded-full bg-white border border-[#F0BDD2] text-[#2D1B22] hover:bg-[#FFF8FB] text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
              >
                <WhatsAppIcon size={22} />
                <span>Send Appointment via WhatsApp</span>
                <ArrowRight className="w-4 h-4 text-[#C63872]" />
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  );
});
