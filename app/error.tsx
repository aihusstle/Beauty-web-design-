'use client';

import Link from 'next/link';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[100dvh] w-full bg-[#FAF4F7] flex items-center justify-center p-5">
      <main
        dir="rtl"
        className="w-full max-w-[390px] rounded-[24px] bg-white border border-[#F0DCE5] p-6 text-center shadow-sm"
      >
        <h1 className="font-serif text-[22px] font-bold text-[#2D1B22]">
          حدث خطأ غير متوقع
        </h1>
        <p className="mt-2 text-[13px] leading-[1.6] text-[#5C4750]">
          نعتذر عن هذا الخلل المؤقت. يمكنك إعادة المحاولة أو العودة للصفحة الرئيسية.
        </p>
        <div className="mt-5 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={reset}
            className="min-h-[42px] px-5 rounded-full bg-gradient-to-r from-[#E45C91] to-[#C63872] text-white text-[13px] font-semibold cursor-pointer"
          >
            إعادة المحاولة
          </button>
          <Link
            href="/"
            className="min-h-[42px] px-5 rounded-full bg-[#FDF0F5] border border-[#EED2DE] text-[#2D1B22] text-[13px] font-semibold inline-flex items-center"
          >
            الرئيسية
          </Link>
        </div>
      </main>
    </div>
  );
}
