export type Lang = 'ar' | 'en';

export interface LocalizedValue {
  ar: string;
  en: string;
}

const DEFAULT_SITE_URL = 'https://reveal-clinics.example';

function resolveSiteUrl(raw?: string): string {
  const candidate = raw?.trim();
  if (!candidate) return DEFAULT_SITE_URL;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin;
    }
  } catch {
    // Ignore invalid environment URL and fall back safely
  }
  return DEFAULT_SITE_URL;
}

/**
 * ملف الإعدادات الموحّد (White-Label Config)
 * -------------------------------------------------
 * لتخصيص الصفحة لأي عيادة جديدة، عدّل القيم في هذا الملف
 * (وملف البيانات lib/clinic-data.ts للخدمات والأطباء والعروض فقط).
 * رموز قياس الإعلانات (Pixel IDs) مخفية في الخلفية ولا يراها الزائر؛
 * اتركها فارغة إذا لم تكن العيادة تشغّل إعلانات حالياً.
 */
export const CLINIC_CONFIG = {
  siteUrl: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  timezone: 'Asia/Riyadh',
  defaultLang: 'ar' as Lang,

  brand: {
    ar: {
      name: 'عيادات ريفيل',
      sub: 'Reveal Clinics · الرياض',
      city: 'الرياض',
      district: 'حي النفل',
      address: '2484 شارع محمد المقديمي، حي النفل، الرياض 13312',
      hours: 'السبت – الخميس · 1:30 ظ – 10:00 م (الجمعة مغلق)',
      country: 'SA',
    },
    en: {
      name: 'Reveal Clinics',
      sub: 'An Nafal · Riyadh',
      city: 'Riyadh',
      district: 'An Nafal',
      address: '2484 Muhammad Al Maqdimi St, An Nafal, Riyadh 13312',
      hours: 'Sat – Thu · 1:30 PM – 10:00 PM (Fri Closed)',
      country: 'SA',
    },
  },

  contact: {
    whatsappNumber: '966562624285',
    phoneDisplay: '+966 56 262 4285',
    phoneTel: 'tel:+966562624285',
    secondaryPhoneDisplay: '+966 53 333 4643',
    secondaryPhoneTel: 'tel:+966533334643',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Reveal+Clinics+An+Nafal+Riyadh',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Reveal+Clinics+An+Nafal+Riyadh&t=&z=15&ie=UTF8&iwloc=&output=embed',
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Reveal+Clinics+An+Nafal+Riyadh',
    googleRating: '4.7',
    linktreeUrl: 'https://linktr.ee/reveal.clinics',
  },

  /**
   * ضع روابط الحسابات المباشرة لكل عيادة جديدة.
   */
  social: {
    tiktokClinic: 'https://www.tiktok.com/@halgzlan',
    tiktokDoctor: 'https://www.tiktok.com/@halgzlan',
    instagram: 'https://www.instagram.com/haithamalgzlan/',
    snapchat: 'https://linktr.ee/reveal.clinics',
  },

  /**
   * بيانات الترخيص الرسمي والضريبة.
   * املأ الأرقام الرسمية الخاصة بكل عيادة عند التسليم؛
   * أي حقل فارغ يُخفى تلقائياً دون ترك فراغ أو نص تجريبي.
   */
  legal: {
    mohLicenseNumber: '',
    crNumber: '',
    vatNumber: '',
    taxNote: {
      ar: 'الأسعار المعروضة تقديرية وقد تختلف حسب التقييم الطبي (تُؤكد شمولية الضريبة عند الحجز).',
      en: 'Displayed prices are starting estimates confirmed after clinical evaluation (VAT details confirmed at booking).',
    },
    medicalDisclaimer: {
      ar: 'تختلف النتائج من شخص لآخر حسب طبيعة البشرة والتقييم الطبي.',
      en: 'Individual results vary based on skin type and physician assessment.',
    },
    privacyUpdated: {
      ar: 'ديسمبر 2026',
      en: 'December 2026',
    },
  },

  /**
   * رموز قياس الإعلانات المخفية (Pixel IDs) — الصق الرقم فقط بين علامتي التنصيص.
   * ملاحظة: metaPixelId يغطي إعلانات فيسبوك وإنستغرام معاً (رمز واحد من Meta).
   * أمثلة:
   *   tiktokPixelId: 'C8XXXXXXXXXX'            // تيك توك
   *   snapPixelId: 'xxxx-xxxx-xxxx-xxxx'       // سناب شات
   *   metaPixelId: '123456789012345'           // فيسبوك + إنستغرام (Meta)
   *   ga4MeasurementId: 'G-XXXXXXXXXX'         // جوجل (Google Analytics)
   */
  tracking: {
    tiktokPixelId: '',
    snapPixelId: '',
    metaPixelId: '',
    ga4MeasurementId: '',
  },

  /**
   * أوقات الحجز المتاحة في نموذج الواتساب (توقيت الرياض).
   */
  booking: {
    daysAheadCount: 10,
    closedWeekdays: [5], // 5 = الجمعة
    timeSlots: {
      ar: ['02:30 م', '04:30 م', '07:00 م', '09:00 م'],
      en: ['02:30 PM', '04:30 PM', '07:00 PM', '09:00 PM'],
    },
  },
} as const;
