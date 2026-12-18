import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';
import { CLINIC_CONFIG } from '@/lib/clinic-config';

export const metadata: Metadata = {
  title: `الشروط والأحكام | ${CLINIC_CONFIG.brand.ar.name}`,
  description: `الشروط والأحكام وسياسة المواعيد والإلغاء في ${CLINIC_CONFIG.brand.ar.name}.`,
};

export default function TermsPage() {
  const clinic = CLINIC_CONFIG.brand.ar;
  const { legal, contact } = CLINIC_CONFIG;

  return (
    <div className="min-h-[100dvh] w-full bg-[#FAF4F7] flex justify-center">
      <main
        dir="rtl"
        className="w-full max-w-[430px] bg-white min-h-[100dvh] border-x border-[#EFE0E6] px-5 py-6 text-right"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#C63872] hover:underline mb-5"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة إلى {clinic.name}</span>
        </Link>

        <div className="flex items-center gap-2 mb-2">
          <span className="w-9 h-9 rounded-full bg-[#FCEBF1] border border-[#F6D5E2] flex items-center justify-center shrink-0">
            <FileText className="w-4.5 h-4.5 text-[#C63872]" />
          </span>
          <div>
            <h1 className="font-serif text-[23px] font-bold text-[#2D1B22] leading-tight">
              الشروط والأحكام
            </h1>
            <p className="text-[11.5px] text-[#5C4750]">
              آخر تحديث: {legal.privacyUpdated.ar}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4 text-[13px] leading-[1.75] text-[#3E2831]">
          <section className="rounded-2xl bg-[#FDF8FA] border border-[#F0DCE5] p-4">
            <h2 className="font-bold text-[#2D1B22] mb-1">1. تأكيد المواعيد</h2>
            <p>
              إرسال طلب عبر نموذج الصفحة أو الواتساب لا يُعد تأكيداً نهائياً للموعد إلا بعد رد فريق
              الاستقبال وتأكيد الوقت المتاح مع الطبيب المختار.
            </p>
          </section>

          <section className="rounded-2xl bg-[#FDF8FA] border border-[#F0DCE5] p-4">
            <h2 className="font-bold text-[#2D1B22] mb-1">2. الأسعار والعروض والضريبة</h2>
            <p>
              {legal.taxNote.ar} تخضع الباقات والعروض الموسمية لتوفر المواعيد وصلاحية العرض وتقييم
              الطبيب لملاءمة الإجراء للحالة.
            </p>
          </section>

          <section className="rounded-2xl bg-[#FDF8FA] border border-[#F0DCE5] p-4">
            <h2 className="font-bold text-[#2D1B22] mb-1">3. إخلاء المسؤولية الطبية</h2>
            <p>
              {legal.medicalDisclaimer.ar} المعلومات والصور المعروضة في الصفحة لأغراض تعريفية فقط
              ولا تغني عن الاستشارة الطبية المباشرة داخل العيادة.
            </p>
          </section>

          <section className="rounded-2xl bg-[#FDF8FA] border border-[#F0DCE5] p-4">
            <h2 className="font-bold text-[#2D1B22] mb-1">4. الإلغاء وإعادة الجدولة</h2>
            <p>
              نرحب بتعديل أو إلغاء الموعد عبر التواصل مع الاستقبال قبل الموعد بوقت كافٍ عبر الرقم{' '}
              <a
                href={contact.phoneTel}
                dir="ltr"
                className="font-bold text-[#C63872] tabular-nums"
              >
                {contact.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
