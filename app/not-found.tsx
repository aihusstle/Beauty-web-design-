import Link from 'next/link';
import { CLINIC_CONFIG } from '@/lib/clinic-config';

export default function NotFoundPage() {
  return (
    <div className="min-h-[100dvh] w-full bg-[#FAF4F7] flex items-center justify-center p-5">
      <main
        dir="rtl"
        className="w-full max-w-[390px] rounded-[24px] bg-white border border-[#F0DCE5] p-6 text-center shadow-sm"
      >
        <p className="text-[12px] font-bold text-[#C63872] tabular-nums">404</p>
        <h1 className="mt-1 font-serif text-[22px] font-bold text-[#2D1B22]">
          الصفحة غير موجودة
        </h1>
        <p className="mt-2 text-[13px] leading-[1.6] text-[#5C4750]">
          يبدو أن الرابط غير صحيح أو تم نقله. يمكنك العودة إلى صفحة {CLINIC_CONFIG.brand.ar.name}.
        </p>
        <Link
          href="/"
          className="mt-5 min-h-[42px] px-6 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13px] font-semibold inline-flex items-center"
        >
          العودة للرئيسية
        </Link>
      </main>
    </div>
  );
}
