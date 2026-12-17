import type { Metadata } from 'next';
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

export const metadata: Metadata = {
  title: 'Velora Aesthetic Clinic',
  description:
    'Mobile-first aesthetic clinic interface featuring layered blush waves, refined editorial typography, and interactive treatment booking.',
  openGraph: {
    title: 'Velora Aesthetic Clinic',
    description:
      'Mobile-first aesthetic clinic interface featuring layered blush waves, refined editorial typography, and interactive treatment booking.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Velora Aesthetic Clinic',
    description:
      'Mobile-first aesthetic clinic interface featuring layered blush waves, refined editorial typography, and interactive treatment booking.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-[#FDE6EE] text-[#2D1B22]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
