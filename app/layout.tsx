import type { Metadata, Viewport } from 'next';
import { Amiri, Cairo } from 'next/font/google';
import './globals.css';

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'عيادات ريفيل | Reveal Clinics — الجلدية والتجميل والليزر بالرياض',
  description:
    'عيادات ريفيل للتجميل والجلدية والليزر في حي النفل بالرياض. استشاريون معتمدون وأحدث تقنيات Ultherapy وPicoWay وFraxel مع حجز فوري عبر الواتساب.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'عيادات ريفيل',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'عيادات ريفيل | Reveal Clinics — الجلدية والتجميل والليزر بالرياض',
    description:
      'استشاريو جلدية وتجميل في حي النفل بالرياض مع أحدث أجهزة الليزر والنضارة وحجز فوري عبر الواتساب.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'عيادات ريفيل | Reveal Clinics — الرياض',
    description:
      'عناية طبية متقدمة بالبشرة والشعر والليزر في حي النفل بالرياض مع حجز فوري عبر الواتساب.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${amiri.variable} ${cairo.variable}`}>
      <body className="font-sans antialiased bg-white text-[#2D1B22]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
