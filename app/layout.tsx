import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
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
  title: 'Velora Aesthetic Clinic',
  description:
    'Mobile-first aesthetic clinic app featuring layered blush waves, refined editorial typography, and instant WhatsApp booking.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Velora',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Velora Aesthetic Clinic',
    description:
      'Mobile-first aesthetic clinic app featuring layered blush waves, refined editorial typography, and instant WhatsApp booking.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Velora Aesthetic Clinic',
    description:
      'Mobile-first aesthetic clinic app featuring layered blush waves, refined editorial typography, and instant WhatsApp booking.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-white text-[#2D1B22]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
