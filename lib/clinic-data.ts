import type { LucideIcon } from 'lucide-react';
import { Flower2, Heart, ShieldCheck, Sparkles, Syringe, Zap } from 'lucide-react';
import { CLINIC_CONFIG, type Lang, type LocalizedValue } from './clinic-config';

export type { Lang, LocalizedValue };

export const WHATSAPP_NUMBER = CLINIC_CONFIG.contact.whatsappNumber;
export const CLINIC_PHONE_DISPLAY = CLINIC_CONFIG.contact.phoneDisplay;
export const CLINIC_PHONE_TEL = CLINIC_CONFIG.contact.phoneTel;
export const CLINIC_SECONDARY_PHONE = CLINIC_CONFIG.contact.secondaryPhoneDisplay;
export const CLINIC_SECONDARY_PHONE_TEL = CLINIC_CONFIG.contact.secondaryPhoneTel;
export const CLINIC_MAPS_URL = CLINIC_CONFIG.contact.mapsUrl;
export const CLINIC_MAPS_EMBED_URL = CLINIC_CONFIG.contact.mapsEmbedUrl;
export const CLINIC_GOOGLE_REVIEWS_URL = CLINIC_CONFIG.contact.googleReviewsUrl;
export const CLINIC_GOOGLE_RATING = CLINIC_CONFIG.contact.googleRating;
export const CLINIC_LINKTREE_URL = CLINIC_CONFIG.contact.linktreeUrl;

export const CLINIC_TEXT = {
  ar: {
    brandName: CLINIC_CONFIG.brand.ar.name,
    brandSub: CLINIC_CONFIG.brand.ar.sub,
    address: CLINIC_CONFIG.brand.ar.address,
    hours: CLINIC_CONFIG.brand.ar.hours,
  },
  en: {
    brandName: CLINIC_CONFIG.brand.en.name,
    brandSub: CLINIC_CONFIG.brand.en.sub,
    address: CLINIC_CONFIG.brand.en.address,
    hours: CLINIC_CONFIG.brand.en.hours,
  },
} as const;

export const SOCIAL_ICON_LINKS = [
  {
    id: 'whatsapp',
    labelAr: `واتساب ${CLINIC_CONFIG.brand.ar.name}`,
    labelEn: `${CLINIC_CONFIG.brand.en.name} WhatsApp`,
    href: `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`,
  },
  {
    id: 'tiktok-clinic',
    labelAr: `تيك توك ${CLINIC_CONFIG.brand.ar.name}`,
    labelEn: `${CLINIC_CONFIG.brand.en.name} TikTok`,
    href: CLINIC_CONFIG.social.tiktokClinic,
  },
  {
    id: 'tiktok-doctor',
    labelAr: 'تيك توك د. هيثم القزلان (@halgzlan)',
    labelEn: 'Dr. Haitham Al-Gzlan TikTok (@halgzlan)',
    href: CLINIC_CONFIG.social.tiktokDoctor,
  },
  {
    id: 'instagram',
    labelAr: 'إنستغرام (@haithamalgzlan)',
    labelEn: 'Instagram (@haithamalgzlan)',
    href: CLINIC_CONFIG.social.instagram,
  },
  {
    id: 'snapchat',
    labelAr: `سناب شات ${CLINIC_CONFIG.brand.ar.name}`,
    labelEn: `${CLINIC_CONFIG.brand.en.name} Snapchat`,
    href: CLINIC_CONFIG.social.snapchat,
  },
  {
    id: 'phone',
    labelAr: 'اتصال مباشر',
    labelEn: 'Call Clinic',
    href: CLINIC_PHONE_TEL,
  },
  {
    id: 'linktree',
    labelAr: `جميع روابط ${CLINIC_CONFIG.brand.ar.name}`,
    labelEn: 'All Official Links',
    href: CLINIC_LINKTREE_URL,
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  title: LocalizedValue;
  subtitle: LocalizedValue;
  duration: LocalizedValue;
  painLevel: LocalizedValue;
  anesthesia: LocalizedValue;
  downtime: LocalizedValue;
  resultsWindow: LocalizedValue;
  price: LocalizedValue;
  summary: LocalizedValue;
  idealFor: LocalizedValue;
  icon: LucideIcon;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ultherapy-lift',
    title: {
      ar: 'شد الوجه والرقبة بالـ Ultherapy',
      en: 'Ultherapy Non-Surgical Lift',
    },
    subtitle: {
      ar: 'الموجات فوق الصوتية المركزة دون جراحة',
      en: 'Micro-focused ultrasound lifting',
    },
    duration: { ar: '45 – 60 دقيقة', en: '45 – 60 mins' },
    painLevel: { ar: 'انزعاج خفيف محتمل', en: 'Mild tolerable sensation' },
    anesthesia: {
      ar: 'كريم تخدير موضعي مسبق + مسكن عند الحاجة',
      en: 'Pre-session topical numbing + comfort protocol',
    },
    downtime: {
      ar: 'لا توجد نقاهة · عودة فورية للدوام',
      en: 'Zero downtime · immediate return',
    },
    resultsWindow: {
      ar: 'تبدأ خلال 4–8 أسابيع وتدوم حتى 18 شهراً',
      en: 'Develops over 4–8 weeks, lasts up to 18 mos',
    },
    price: { ar: '3,500 ر.س', en: 'SAR 3,500' },
    summary: {
      ar: 'الإجراء المعتمد من FDA للشد العميق لخط الفك والرقبة ورفع الحاجب عبر تحفيز الكولاجين الطبيعي بدون جراحة أو ندبات.',
      en: 'FDA-cleared ultrasound energy targeting deep foundational tissue along the jawline, neck, and brow to stimulate natural collagen without surgery.',
    },
    idealFor: {
      ar: 'ترهل خط الفك، ارتخاء الرقبة، وهبوط الحاجبين.',
      en: 'Jawline laxity, neck softening, and mild brow descent.',
    },
    icon: Sparkles,
  },
  {
    id: 'botox-fillers',
    title: {
      ar: 'الفيلر والبوتوكس ومحفزات الكولاجين',
      en: 'Botox, Fillers & Biostimulators',
    },
    subtitle: {
      ar: 'راديس وسكولبترا بتناسق ملامح طبيعي',
      en: 'Radiesse, Sculptra & balanced injectables',
    },
    duration: { ar: '20 – 35 دقيقة', en: '20 – 35 mins' },
    painLevel: { ar: 'وخز طفيف جداً', en: 'Minimal pinch (2/10)' },
    anesthesia: {
      ar: 'إبر فائقة الدقة + مخدر موضعي وليدوكايين',
      en: 'Micro-needles + topical numbing & lidocaine',
    },
    downtime: {
      ar: 'تورم خفيف يزول خلال 24 – 48 ساعة',
      en: 'Mild swelling resolving in 24–48 hrs',
    },
    resultsWindow: {
      ar: 'فورية للفيلر · خلال 5–10 أيام للبوتوكس',
      en: 'Immediate for fillers · 5–10 days for Botox',
    },
    price: { ar: '1,200 ر.س', en: 'SAR 1,200' },
    summary: {
      ar: 'حقن طبي متوازن بإشراف استشاريي الجلدية لتنعيم الخطوط التعبيرية واستعادة الامتلاء بمحفزات الكولاجين (راديس وسكولبترا) دون مظهر مبالغ فيه.',
      en: 'Anatomically balanced injectables including Radiesse and Sculptra to smooth expression lines and restore youthful structure with zero overfilled look.',
    },
    idealFor: {
      ar: 'خطوط الجبهة، نحت الفك، وتجويف الخدين.',
      en: 'Forehead lines, jawline contour, and mid-face support.',
    },
    icon: Syringe,
  },
  {
    id: 'picoway-laser',
    title: {
      ar: 'تصفية التصبغات بليزر PicoWay',
      en: 'PicoWay Pigmentation & Melasma',
    },
    subtitle: {
      ar: 'نبضات بيكوسكند آمنة للبشرة الخليجية',
      en: 'Picosecond clarity safe for Gulf skin tones',
    },
    duration: { ar: '25 – 35 دقيقة', en: '25 – 35 mins' },
    painLevel: { ar: 'خفيف جداً مع التبريد', en: 'Gentle snap with cooling' },
    anesthesia: {
      ar: 'تبريد هوائي مستمر · تخدير اختياري',
      en: 'Continuous cryo-air cooling',
    },
    downtime: {
      ar: 'احمرار بسيط يزول خلال ساعات',
      en: 'Light redness fading in hours',
    },
    resultsWindow: {
      ar: 'تحسن ملحوظ بعد 2–4 جلسات',
      en: 'Noticeable clarity across 2–4 sessions',
    },
    price: { ar: '950 ر.س', en: 'SAR 950' },
    summary: {
      ar: 'تفتيت صبغة الميلانين والكلف وآثار الحبوب بضربات صوتية ضوئية دون حرارة عالية لحماية البشرة الحنطية والسمراء من التصبغ العكسي.',
      en: 'Photoacoustic picosecond pulses shatter stubborn melasma and post-acne pigment without excess thermal heat, protecting medium-to-deep skin tones.',
    },
    idealFor: {
      ar: 'الكلف، البقع الشمسية، وآثار التصبغات.',
      en: 'Melasma, sunspots, and post-inflammatory dark marks.',
    },
    icon: Zap,
  },
  {
    id: 'fraxel-renewal',
    title: {
      ar: 'تجديد البشرة والندبات بليزر Fraxel',
      en: 'Fraxel Scar & Texture Resurfacing',
    },
    subtitle: {
      ar: 'ترميم الندبات والمسام الواسعة بدقة',
      en: 'Fractional laser dermal renewal',
    },
    duration: { ar: '35 – 45 دقيقة', en: '35 – 45 mins' },
    painLevel: { ar: 'دفء محتمل بالتخدير', en: 'Tolerable warmth with numbing' },
    anesthesia: {
      ar: 'كريم تخدير موضعي 30 دقيقة قبل الجلسة',
      en: '30-min strong topical anesthetic cream',
    },
    downtime: {
      ar: 'احمرار وتقشر ناعم لمدة 3 – 5 أيام',
      en: 'Mild redness & micro-peeling for 3–5 days',
    },
    resultsWindow: {
      ar: 'تتجدد البشرة تدريجياً خلال 3–6 أسابيع',
      en: 'Progressive smoothing over 3–6 weeks',
    },
    price: { ar: '1,400 ر.س', en: 'SAR 1,400' },
    summary: {
      ar: 'تقنية ليزر مجزأة تحفز إعادة بناء الكولاجين تحت الندبات الحفرية والمسام الواسعة لتحسين ملمس البشرة وإشراقتها.',
      en: 'Fractional resurfacing laser targeting deep dermal collagen to visibly soften acne scars, enlarged pores, and uneven skin texture.',
    },
    idealFor: {
      ar: 'ندبات حب الشباب والمسام الواسعة.',
      en: 'Post-acne scarring and enlarged pores.',
    },
    icon: Heart,
  },
  {
    id: 'hair-facial-care',
    title: {
      ar: 'علاج تساقط الشعر والفروة',
      en: 'Hair Loss & Scalp Restoration',
    },
    subtitle: {
      ar: 'فحص سريري لفروة الرأس + ميزوثيرابي',
      en: 'Medical scalp diagnostics & mesotherapy',
    },
    duration: { ar: '30 – 45 دقيقة', en: '30 – 45 mins' },
    painLevel: { ar: 'وخز خفيف مريح', en: 'Mild comfortable prickle' },
    anesthesia: {
      ar: 'رذاذ مبرد وتخدير موضعي لفروة الرأس',
      en: 'Cryo spray & localized scalp comfort',
    },
    downtime: {
      ar: 'لا يوجد · غسل الشعر بعد 12 ساعة',
      en: 'None · wash hair after 12 hours',
    },
    resultsWindow: {
      ar: 'يقل التساقط خلال 4–6 أسابيع',
      en: 'Shedding slows in 4–6 weeks',
    },
    price: { ar: '850 ر.س', en: 'SAR 850' },
    summary: {
      ar: 'تقييم طبي دقيق لأسباب التساقط (مع طلب التحاليل عند الحاجة بتكلفة منفصلة) وخطة دوائية وحقن محفزات البصيلات لإعادة إنبات الشعر وتقويته.',
      en: 'Clinical scalp evaluation (lab tests ordered separately if needed) paired with targeted follicle biostimulators and evidence-based medical protocols to curb shedding and boost density.',
    },
    idealFor: {
      ar: 'فراغات مقدمة الرأس وضعف الشعرة.',
      en: 'Thinning hairlines and stress or hereditary shedding.',
    },
    icon: Flower2,
  },
  {
    id: 'splendor-m22',
    title: {
      ar: 'ليزر Splendor X و M22 المتطور',
      en: 'Splendor X & M22 Laser Care',
    },
    subtitle: {
      ar: 'إزالة الشعر بالتبريد المزدوج وعلاج الوردية',
      en: 'Dual-wavelength hair & redness care',
    },
    duration: { ar: '20 – 50 دقيقة', en: '20 – 50 mins' },
    painLevel: { ar: 'شبه معدوم بالتبريد المزدوج', en: 'Virtually painless dual cooling' },
    anesthesia: {
      ar: 'تبريد مزدوج مدمج لا يحتاج تخدير',
      en: 'Integrated DCS dual-cooling system',
    },
    downtime: {
      ar: 'لا يوجد · عودة فورية للروتين اليومي',
      en: 'Zero downtime · immediate resume',
    },
    resultsWindow: {
      ar: 'نعومة فورية وتناقص من الجلسة الأولى',
      en: 'Smoothness & reduction from session 1',
    },
    price: { ar: '650 ر.س', en: 'SAR 650' },
    summary: {
      ar: 'يجمع Splendor X موجتي الألكسندريت والإن دي ياج لإزالة الشعر لجميع درجات البشرة، بينما يعالج M22 الوردية والأوعية الدموية السطحية.',
      en: 'Blended Alexandrite & Nd:YAG laser for safe hair removal across skin tones, alongside M22 IPL for rosacea and facial redness.',
    },
    idealFor: {
      ar: 'إزالة الشعر السريعة والوردية والشعيرات.',
      en: 'Pain-free hair removal and rosacea care.',
    },
    icon: ShieldCheck,
  },
];

export interface OfferPackage {
  id: string;
  serviceId: string;
  title: LocalizedValue;
  tag: LocalizedValue;
  originalPrice: LocalizedValue;
  offerPrice: LocalizedValue;
  savingsText: LocalizedValue;
  installmentNote: LocalizedValue;
  duration: LocalizedValue;
  includes: { ar: string[]; en: string[] };
}

export const OFFERS: OfferPackage[] = [
  {
    id: 'offer-sculptra-radiance',
    serviceId: 'botox-fillers',
    title: {
      ar: 'باقة الشد الحيوي والنضارة',
      en: 'Biostimulator & Glow Package',
    },
    tag: { ar: 'الأكثر طلباً', en: 'Most Requested' },
    originalPrice: { ar: '4,200 ر.س', en: 'SAR 4,200' },
    offerPrice: { ar: '3,350 ر.س', en: 'SAR 3,350' },
    savingsText: { ar: 'وفر 850 ر.س', en: 'Save SAR 850' },
    installmentNote: {
      ar: 'تقسيط 4 دفعات × 837.5 ر.س (تابي/تمارا)',
      en: '4× SAR 837.5 via Tabby / Tamara',
    },
    duration: { ar: '45 دقيقة · بدون نقاهة', en: '45 mins · No downtime' },
    includes: {
      ar: ['جلسة راديس أو سكولبترا مع الاستشاري', 'إبرة نضارة ومراجعة بعد 14 يوماً'],
      en: ['Radiesse or Sculptra session', 'Skin booster + 14-day review'],
    },
  },
  {
    id: 'offer-melasma-clear',
    serviceId: 'picoway-laser',
    title: {
      ar: 'برنامج تصفية الكلف (3 جلسات)',
      en: 'PicoWay Melasma Clarity (3×)',
    },
    tag: { ar: 'برنامج متكامل', en: 'Complete Plan' },
    originalPrice: { ar: '2,850 ر.س', en: 'SAR 2,850' },
    offerPrice: { ar: '2,250 ر.س', en: 'SAR 2,250' },
    savingsText: { ar: 'وفر 600 ر.س', en: 'Save SAR 600' },
    installmentNote: {
      ar: 'تقسيط 4 دفعات × 562.5 ر.س بدون فوائد',
      en: '4× SAR 562.5 interest-free',
    },
    duration: { ar: '30 دقيقة / جلسة', en: '30 mins / session' },
    includes: {
      ar: ['3 جلسات ليزر PicoWay للتصبغات', 'ماسك طبي مهدئ وخطة عناية منزلية'],
      en: ['3 PicoWay pigment laser sessions', 'Soothing mask + home care plan'],
    },
  },
  {
    id: 'offer-ultherapy-jawline',
    serviceId: 'ultherapy-lift',
    title: {
      ar: 'عرض شد الفك والرقبة — Ultherapy',
      en: 'Ultherapy Jawline & Neck Lift',
    },
    tag: { ar: 'تقنية VIP', en: 'VIP Non-Surgical' },
    originalPrice: { ar: '4,500 ر.س', en: 'SAR 4,500' },
    offerPrice: { ar: '3,500 ر.س', en: 'SAR 3,500' },
    savingsText: { ar: 'وفر 1,000 ر.س', en: 'Save SAR 1,000' },
    installmentNote: {
      ar: 'تقسيط 4 دفعات × 875 ر.س (تابي/تمارا)',
      en: '4× SAR 875 via Tabby / Tamara',
    },
    duration: { ar: '60 دقيقة · تخدير موضعي', en: '60 mins · Topical comfort' },
    includes: {
      ar: ['جلسة Ultherapy أصلية للوجه والرقبة', 'جلسة نضارة هدية بعد الإجراء'],
      en: ['Full Ultherapy face & neck lines', 'Complimentary hydration booster'],
    },
  },
  {
    id: 'offer-hair-protocol',
    serviceId: 'hair-facial-care',
    title: {
      ar: 'باقة تكثيف الشعر وإيقاف التساقط',
      en: 'Hair Density Restoration (3×)',
    },
    tag: { ar: 'عناية طبية', en: 'Medical Hair Care' },
    originalPrice: { ar: '2,600 ر.س', en: 'SAR 2,600' },
    offerPrice: { ar: '1,990 ر.س', en: 'SAR 1,990' },
    savingsText: { ar: 'وفر 610 ر.س', en: 'Save SAR 610' },
    installmentNote: {
      ar: 'تقسيط 4 دفعات × 497.5 ر.س بدون فوائد',
      en: '4× SAR 497.5 interest-free',
    },
    duration: { ar: '35 دقيقة / جلسة', en: '35 mins / session' },
    includes: {
      ar: ['تقييم سريري للفروة + 3 جلسات تحفيز', 'متابعة دوائية لمدة 12 أسبوعاً'],
      en: ['Scalp diagnosis + 3 growth sessions', '12-week medical follow-up plan'],
    },
  },
];

export interface Specialist {
  id: string;
  name: LocalizedValue;
  role: LocalizedValue;
  credentials: LocalizedValue;
  experience: LocalizedValue;
  proceduresFocus: { ar: string[]; en: string[] };
  bio: LocalizedValue;
  approachQuote: LocalizedValue;
  photoKey: 'haitham' | 'saud' | 'marwan' | 'sarah';
  tiktokHandle?: string;
  tiktokUrl?: string;
  instagramUrl?: string;
}

export const SPECIALISTS: Specialist[] = [
  {
    id: 'haitham',
    name: { ar: 'د. هيثم القزلان', en: 'Dr. Haitham Al-Gzlan' },
    role: {
      ar: 'استشاري الأمراض الجلدية وطب التجميل والليزر',
      en: 'Consultant Dermatologist & Aesthetic Physician',
    },
    credentials: {
      ar: 'البورد الأمريكي في الجلدية والتجميل · خبرة بين الرياض وأمريكا',
      en: 'American Board Certified · Practiced in Riyadh & USA',
    },
    experience: { ar: '+10 سنوات خبرة', en: '10+ Yrs Exp' },
    proceduresFocus: {
      ar: [
        'شد الوجه بـ Ultherapy',
        'محفزات الكولاجين (راديس/سكولبترا)',
        'تشخيص وعلاج تساقط الشعر',
        'الجلدية العلاجية والتصبغات',
      ],
      en: [
        'Ultherapy Non-Surgical Lift',
        'Radiesse & Sculptra Collagen',
        'Hair Loss Diagnostics & Growth',
        'Medical Acne & Pigment Care',
      ],
    },
    bio: {
      ar: 'استشاري جلدية وتجميل بخبرة تتجاوز 10 سنوات بين الرياض والولايات المتحدة، يتميز بالتشخيص الدقيق للحالات الجلدية وتصميم حقن تجميلي يحفظ ملامحكِ الطبيعية.',
      en: 'US-trained consultant dermatologist with 10+ years across Riyadh and America, specializing in natural cosmetic enhancements, biostimulators, and hair restoration.',
    },
    approachQuote: {
      ar: '«الهدف أن تبدي بأفضل نسخة طبيعية منكِ، دون مبالغة أو تغيير في ملامحكِ الأصلية.»',
      en: '“Our goal is a refreshed, naturally balanced version of you—never overdone.”',
    },
    photoKey: 'haitham',
    tiktokHandle: '@halgzlan',
    tiktokUrl: 'https://www.tiktok.com/@halgzlan',
    instagramUrl: 'https://www.instagram.com/haithamalgzlan/',
  },
  {
    id: 'saud',
    name: { ar: 'د. سعود العبيدة', en: 'Dr. Saud Al-Obaida' },
    role: {
      ar: 'استشاري الأمراض الجلدية وجراحة الليزر',
      en: 'Consultant Dermatologist & Laser Specialist',
    },
    credentials: {
      ar: 'البورد الكندي والبورد الأمريكي في الأمراض الجلدية',
      en: 'Canadian & American Board Certified in Dermatology',
    },
    experience: { ar: '+11 سنة خبرة', en: '11+ Yrs Exp' },
    proceduresFocus: {
      ar: [
        'علاج الكلف بليزر PicoWay',
        'ترميم الندبات بليزر Fraxel',
        'تحديد الفك والرقبة غير الجراحي',
        'بروتوكولات النضارة الحنطية',
      ],
      en: [
        'PicoWay Melasma & Pigment',
        'Fraxel Acne Scar Resurfacing',
        'Non-Surgical Jawline Tightening',
        'Medium-to-Deep Skin Protocols',
      ],
    },
    bio: {
      ar: 'استشاري جلدية وجراحة ليزر حاصل على البورد الكندي والأمريكي، متخصص في تفتيح الكلف المستعصي وتجديد الندبات بأمان تام للبشرة الخليجية.',
      en: 'Dual Canadian and American board-certified dermatologist focused on stubborn melasma clearance, Fraxel scar remodeling, and safe laser parameters.',
    },
    approachQuote: {
      ar: '«نجاح الليزر يبدأ بضبط الموجة المناسبة لدرجة بشرتكِ دون أي تهيج.»',
      en: '“Safe laser outcomes start with calibrating the exact wavelength for your skin tone.”',
    },
    photoKey: 'saud',
  },
  {
    id: 'marwan',
    name: { ar: 'د. مروان الحداد', en: 'Dr. Marwan Al-Haddad' },
    role: {
      ar: 'أخصائي الجلدية والتجميل والحقن الدقيق',
      en: 'Dermatology & Aesthetic Injectables Specialist',
    },
    credentials: {
      ar: 'تصنيف الهيئة السعودية للتخصصات الصحية · حقن تشريحي دقيق',
      en: 'SCFHS Licensed Specialist · Anatomical Micro-Injections',
    },
    experience: { ar: '+8 سنوات خبرة', en: '8+ Yrs Exp' },
    proceduresFocus: {
      ar: [
        'الفيلر المتوازن والشفاه الطبيعية',
        'البوتوكس الطبي للتجاعيد',
        'إبر النضارة وتجديد تحت العين',
        'بروتوكولات التجميل الوقائي',
      ],
      en: [
        'Natural Lip & Cheek Fillers',
        'Precision Expression Botox',
        'Under-Eye & Skin Boosters',
        'Preventative Aesthetic Care',
      ],
    },
    bio: {
      ar: 'أخصائي جلدية وتجميل يعتمد تقنيات الحقن التشريحي الدقيق لاستعادة النضارة وتخفيف التجاعيد مع الحفاظ على تعبيرات الوجه الطبيعية.',
      en: 'Specialist focusing on gentle anatomical micro-droplet filler and Botox placement to restore freshness while maintaining natural facial expressions.',
    },
    approachQuote: {
      ar: '«أقل كمية مدروسة في الموضع الصحيح تمنح النتيجة الأجمل والأكثر أماناً.»',
      en: '“Conservative placement in the exact anatomical plane achieves the safest harmony.”',
    },
    photoKey: 'marwan',
  },
  {
    id: 'sarah',
    name: { ar: 'د. سارة المنصور', en: 'Dr. Sarah Al-Mansour' },
    role: {
      ar: 'أخصائية الجلدية والليزر والعناية النسائية',
      en: 'Female Dermatology & Laser Specialist',
    },
    credentials: {
      ar: 'ماجستير الأمراض الجلدية والليزر · رعاية نسائية خاصة',
      en: 'MSc Dermatology & Laser · Women-Only Care Suite',
    },
    experience: { ar: '+9 سنوات خبرة', en: '9+ Yrs Exp' },
    proceduresFocus: {
      ar: [
        'ليزر Splendor X و M22',
        'علاج الوردية والبشرة الحساسة',
        'إبر التفتيح والتقشير اللطيف',
        'تجهيز العرائس قبل المناسبات',
      ],
      en: [
        'Splendor X & M22 Laser',
        'Rosacea & Sensitive Skin Care',
        'Brightening Peels & Boosters',
        'Pre-Event & Bridal Radiance',
      ],
    },
    bio: {
      ar: 'أخصائية جلدية متخصصة في العناية النسائية بخصوصية تامة، وتصميم برامج النضارة السريعة والليزر المريح قبل المناسبات.',
      en: 'Dedicated female specialist providing complete privacy for women-only laser care, sensitive skin barrier healing, and low-downtime glow prep.',
    },
    approachQuote: {
      ar: '«بناء صحة الحاجز الجلدي هو الأساس لنتيجة تجميلية مشرقة ومستقرة.»',
      en: '“A resilient skin barrier is the true foundation for radiant clinical results.”',
    },
    photoKey: 'sarah',
  },
];

export interface FaqItem {
  id: string;
  category: 'pain-time' | 'safety-results' | 'booking-payment';
  q: LocalizedValue;
  a: LocalizedValue;
}

export const FAQS: FaqItem[] = [
  {
    id: 'pain-ultherapy',
    category: 'pain-time',
    q: {
      ar: 'هل جلسات الشد (Ultherapy) أو الليزر مؤلمة؟ وكيف تخففون الألم؟',
      en: 'Are Ultherapy or laser sessions painful? How do you manage comfort?',
    },
    a: {
      ar: 'مستوى الألم بسيط ومحتمل جداً؛ نضع كريم تخدير موضعي عالي التركيز قبل الجلسة بـ 30 دقيقة، ونستخدم في أجهزة الليزر (مثل Splendor X و PicoWay) تقنية التبريد الهوائي والملامسة المزدوجة التي تجعل الجلسة مريحة وهادئة.',
      en: 'Discomfort is mild and carefully managed. We apply high-strength numbing cream 30 minutes prior, and lasers like Splendor X and PicoWay feature dual cryo-air cooling for a comfortable session.',
    },
  },
  {
    id: 'duration-downtime',
    category: 'pain-time',
    q: {
      ar: 'كم تستغرق العملية وهل أحتاج إجازة من العمل أو المناسبات؟',
      en: 'How long does each procedure take, and is there recovery downtime?',
    },
    a: {
      ar: 'معظم جلسات الحقن والليزر تستغرق بين 20 إلى 45 دقيقة فقط. الفيلر والبوتوكس والـ PicoWay و Ultherapy لا تتطلب فترة نقاهة ويمكنكِ العودة للعمل فوراً، باستثناء Fraxel الذي يترك احمراراً وتقشراً خفيفاً لـ 3–5 أيام.',
      en: 'Most sessions take only 20 to 45 minutes. Botox, fillers, PicoWay, and Ultherapy have zero downtime so you can return to work right away; Fraxel involves mild redness/peeling for 3–5 days.',
    },
  },
  {
    id: 'natural-results',
    category: 'safety-results',
    q: {
      ar: 'أخشى من المبالغة أو تجميد الملامح، كيف تضمنون نتيجة طبيعية؟',
      en: 'I worry about looking overdone or frozen—how do you ensure natural results?',
    },
    a: {
      ar: 'تعتمد عيادات ريفيل مبدأ التشخيص الاستشاري المتدرج؛ نبدأ بكميات مدروسة تحفظ حركة الوجه الطبيعية مع مراجعة متابعة بعد 14 يوماً لإجراء أي لمسة دقيقة.',
      en: 'Our consultants follow a conservative, anatomy-first philosophy—starting with measured micro-doses that preserve expression, followed by a 14-day review.',
    },
  },
  {
    id: 'gulf-skin',
    category: 'safety-results',
    q: {
      ar: 'هل أجهزة الليزر لديكم آمنة للبشرة الحنطية والسمراء (الخليجية)؟',
      en: 'Are your lasers safe for medium-to-olive Arab and Gulf skin tones?',
    },
    a: {
      ar: 'نعم بالتأكيد. أجهزة مثل PicoWay و Splendor X مضبوطة بموجات متخصصة (1064nm و البيكوسكند) تعالج التصبغات والشعر دون تسخين مفرط للطبقات السطحية.',
      en: 'Yes. Both PicoWay and Splendor X utilize calibrated picosecond and 1064nm Nd:YAG wavelengths to avoid surface overheating and rebound pigmentation.',
    },
  },
  {
    id: 'results-longevity',
    category: 'safety-results',
    q: {
      ar: 'متى تظهر النتائج وكم تدوم؟',
      en: 'When do results appear and how long do they last?',
    },
    a: {
      ar: 'البوتوكس يبدأ خلال 5–10 أيام ويدوم 4–6 أشهر؛ الفيلر فوري ويدوم 9–18 شهراً؛ محفزات الكولاجين (راديس وسكولبترا) و Ultherapy تتزايد نتائجها خلال 4–12 أسبوعاً وتدوم حتى سنتين.',
      en: 'Botox settles in 5–10 days (lasts 4–6 months); fillers are immediate (9–18 months); Sculptra/Radiesse and Ultherapy build collagen over 4–12 weeks and last up to 18–24 months.',
    },
  },
  {
    id: 'authenticity-moh',
    category: 'booking-payment',
    q: {
      ar: 'كيف أتأكد أن العيادة مرخصة وأن المواد والأجهزة أصلية؟',
      en: 'How can I verify MOH licensing and authentic sealed injectables?',
    },
    a: {
      ar: 'عيادات ريفيل منشأة طبية مرخصة رسمياً من وزارة الصحة السعودية، وجميع الأجهزة ومستحضرات الحقن مرخصة من هيئة الغذاء والدواء السعودية (SFDA) والأمريكية (FDA)، وتُفتح العبوات أمامكِ أثناء الجلسة.',
      en: 'Reveal Clinics is officially licensed by the Saudi Ministry of Health. All devices and injectables carry SFDA/FDA clearance, and syringes are unsealed directly in front of you.',
    },
  },
  {
    id: 'installments',
    category: 'booking-payment',
    q: {
      ar: 'هل يوجد تقسيط عبر تابي أو تمارا على الباقات والعروض؟',
      en: 'Do you accept Tabby or Tamara installment plans?',
    },
    a: {
      ar: 'نعم، نقبل الدفع عبر مدى والبطاقات الائتمانية وApple Pay، كما نوفر تقسيط تابي وتمارا على 4 دفعات شهرية بدون فوائد أو رسوم إضافية.',
      en: 'Yes. We accept Mada, Visa/Mastercard, Apple Pay, plus 4 interest-free monthly installments through Tabby and Tamara.',
    },
  },
  {
    id: 'consultation-choose',
    category: 'booking-payment',
    q: {
      ar: 'لا أعرف أي إجراء يناسب حالتي، هل يمكن حجز استشارة تشخيصية فقط؟',
      en: 'Not sure what procedure I need—can I book a diagnostic consultation first?',
    },
    a: {
      ar: 'بالتأكيد. خلال استشارة مدتها 20–30 دقيقة يفحص الاستشاري البشرة أو فروة الرأس ويوضح لكِ الخيارات المناسبة والتكلفة بدقة دون أي إلزام.',
      en: 'Of course. During a 20–30 minute consultation, our specialist evaluates your skin or scalp and outlines clear treatment options and pricing with zero obligation.',
    },
  },
];
