import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { CLINIC_CONFIG } from '@/lib/clinic-config';

export const metadata: Metadata = {
  title: `سياسة الخصوصية | ${CLINIC_CONFIG.brand.ar.name}`,
  description: `سياسة الخصوصية وسرية بيانات المراجعين في ${CLINIC_CONFIG.brand.ar.name}.`,
};

export default function PrivacyPolicyPage() {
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
            <ShieldCheck className="w-4.5 h-4.5 text-[#C63872]" />
          </span>
          <div>
            <h1 className="font-serif text-[23px] font-bold text-[#2D1B22] leading-tight">
              سياسة الخصوصية
            </h1>
            <p className="text-[11.5px] text-[#5C4750]">
              آخر تحديث: {legal.privacyUpdated.ar}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4 text-[13px] leading-[1.75] text-[#3E2831]">
          <section className="rounded-2xl bg-[#FDF8FA] border border-[#F0DCE5] p-4">
            <h2 className="font-bold text-[#2D1B22] mb-1">1. البيانات التي يتم إدخالها</h2>
            <p>
              عند تعبئة نموذج الحجز (الاسم، رقم الجوال، الخدمة، الوقت المفضل والملاحظات)، تُجهّز
              هذه البيانات محلياً على جهازك لإرسالها مباشرة عبر تطبيق واتساب إلى رقم العيادة
              الرسمي، ولا يتم تخزينها في قاعدة بيانات عامة داخل هذا الموقع.
            </p>
          </section>

          <section className="rounded-2xl bg-[#FDF8FA] border border-[#F0DCE5] p-4">
            <h2 className="font-bold text-[#2D1B22] mb-1">2. سرية المعلومات الطبية</h2>
            <p>
              تخضع جميع المراسلات والملفات الطبية الخاصة بالمراجعين للسرية التامة وفق أنظمة وزارة
              الصحة السعودية ولوائح حماية البيانات الشخصية. لا تتم مشاركة رقمك أو استفساراتك مع
              أي طرف ثالث لأغراض تسويقية.
            </p>
          </section>

          <section className="rounded-2xl bg-[#FDF8FA] border border-[#F0DCE5] p-4">
            <h2 className="font-bold text-[#2D1B22] mb-1">3. قياس الأداء والإعلانات</h2>
            <p>
              قد تستخدم العيادة أدوات قياس إحصائية مجهولة الهوية (مثل Google Analytics أو رموز
              منصات الإعلانات عند تفعيلها) لتحسين جودة الصفحة وقياس فعالية الحملات دون كشف هويتك
              الشخصية.
            </p>
          </section>

          <section className="rounded-2xl bg-[#FDF8FA] border border-[#F0DCE5] p-4">
            <h2 className="font-bold text-[#2D1B22] mb-1">4. التواصل بشأن الخصوصية</h2>
            <p>
              لأي استفسار حول بياناتك أو طلب حذفها، يمكنك التواصل مباشرة عبر الرقم:{' '}
              <a
                href={contact.phoneTel}
                dir="ltr"
                className="font-bold text-[#C63872] tabular-nums"
              >
                {contact.phoneDisplay}
              </a>
            </p>
            {(legal.mohLicenseNumber || legal.crNumber) && (
              <p className="mt-2 text-[11.5px] text-[#5C4750]">
                {legal.mohLicenseNumber ? `ترخيص وزارة الصحة: ${legal.mohLicenseNumber}` : ''}
                {legal.mohLicenseNumber && legal.crNumber ? ' · ' : ''}
                {legal.crNumber ? `السجل التجاري: ${legal.crNumber}` : ''}
              </p>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
