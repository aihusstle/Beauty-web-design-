import type { LucideIcon } from 'lucide-react';
import { Flower2, Heart, Sparkles, Syringe, Zap } from 'lucide-react';

export const WHATSAPP_NUMBER = '213674361675';
export const CLINIC_PHONE_DISPLAY = '+213 674 36 16 75';
export const CLINIC_PHONE_TEL = 'tel:+213674361675';

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  title: string;
  duration: string;
  price: string;
  summary: string;
  icon: LucideIcon;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'skin-rejuvenation',
    title: 'Skin Rejuvenation & Glow',
    duration: '45 min',
    price: '$180',
    summary:
      'Gentle resurfacing and brightening therapy designed to restore natural luminosity, refine texture, and boost collagen renewal.',
    icon: Sparkles,
  },
  {
    id: 'botox-fillers',
    title: 'Botox & Fillers',
    duration: '30 min',
    price: '$350',
    summary:
      'Precision micro-injections tailored to soften expression lines and restore subtle facial harmony with natural movement.',
    icon: Syringe,
  },
  {
    id: 'laser-hair-removal',
    title: 'Laser Hair Removal',
    duration: '40 min',
    price: '$160',
    summary:
      'Dual-wavelength cooling laser technology for comfortable, long-lasting smoothness across all skin tones.',
    icon: Zap,
  },
  {
    id: 'body-contouring',
    title: 'Body Contouring & Sculpting',
    duration: '60 min',
    price: '$290',
    summary:
      'Non-invasive sculpting and skin tightening protocols that tone contours with zero downtime.',
    icon: Heart,
  },
  {
    id: 'facial-hydration',
    title: 'Facial Treatments & Hydration',
    duration: '50 min',
    price: '$140',
    summary:
      'Deep botanical infusion and lymphatic facial massage to deeply hydrate, calm sensitivity, and replenish the skin barrier.',
    icon: Flower2,
  },
];
