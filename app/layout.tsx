import type { Metadata, Viewport } from 'next';
import { Amiri, Cairo } from 'next/font/google';
import { AdTrackingPixels } from '@/components/AdTrackingPixels';
import { CLINIC_CONFIG } from '@/lib/clinic-config';
import './globals.css';

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-amiri',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
});

const arBrand = CLINIC_CONFIG.brand.ar;
const enBrand = CLINIC_CONFIG.brand.en;

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC_CONFIG.siteUrl),
  title: `${arBrand.name} | ${enBrand.name} — الجلدية والتجميل والليزر بالرياض`,
  description:
    'عيادات ريفيل للتجميل والجلدية والليزر في حي النفل بالرياض. استشاريون معتمدون وأحدث تقنيات Ultherapy وPicoWay وFraxel مع حجز فوري عبر الواتساب.',
  alternates: {
    canonical: '/',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: arBrand.name,
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: `${arBrand.name} | ${enBrand.name} — الجلدية والتجميل والليزر بالرياض`,
    description:
      'استشاريو جلدية وتجميل في حي النفل بالرياض مع أحدث أجهزة الليزر والنضارة وحجز فوري عبر الواتساب.',
    type: 'website',
    locale: 'ar_SA',
    url: '/',
    siteName: arBrand.name,
    images: [
      {
        url: '/pwa-512x512.png',
        width: 512,
        height: 512,
        alt: `${arBrand.name} — ${enBrand.name}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${arBrand.name} | ${enBrand.name} — الرياض`,
    description:
      'عناية طبية متقدمة بالبشرة والشعر والليزر في حي النفل بالرياض مع حجز فوري عبر الواتساب.',
    images: ['/pwa-512x512.png'],
  },
};

const clinicJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: arBrand.name,
  alternateName: enBrand.name,
  url: CLINIC_CONFIG.siteUrl,
  telephone: CLINIC_CONFIG.contact.phoneDisplay,
  address: {
    '@type': 'PostalAddress',
    streetAddress: arBrand.address,
    addressLocality: arBrand.city,
    addressCountry: arBrand.country,
  },
  sameAs: [
    CLINIC_CONFIG.social.tiktokClinic,
    CLINIC_CONFIG.social.instagram,
    CLINIC_CONFIG.contact.linktreeUrl,
  ].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${amiri.variable} ${cairo.variable}`}>
      <body className="font-sans antialiased bg-white text-[#2D1B22]" suppressHydrationWarning>
        {children}
        <AdTrackingPixels />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
        />
      </body>
    </html>
  );
}
