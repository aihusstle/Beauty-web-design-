'use client';

type EventPayload = Record<string, string | number | boolean | undefined>;

export type ClinicEventName =
  | 'view_service'
  | 'open_booking'
  | 'submit_booking'
  | 'whatsapp_click'
  | 'call_click'
  | 'maps_click'
  | 'reviews_click';

declare global {
  interface Window {
    ttq?: {
      track?: (event: string, data?: EventPayload) => void;
    };
    snaptr?: (action: string, event: string, data?: EventPayload) => void;
    fbq?: (action: string, event: string, data?: EventPayload) => void;
    gtag?: (action: string, event: string, data?: EventPayload) => void;
  }
}

export function trackClinicEvent(name: ClinicEventName, payload: EventPayload = {}): void {
  if (typeof window === 'undefined') return;

  try {
    // Google Analytics 4
    window.gtag?.('event', name, payload);

    // Meta Pixel (Instagram / Facebook)
    if (name === 'submit_booking') {
      window.fbq?.('track', 'Lead', payload);
    } else if (name === 'whatsapp_click' || name === 'call_click') {
      window.fbq?.('track', 'Contact', payload);
    } else if (name === 'view_service') {
      window.fbq?.('track', 'ViewContent', payload);
    } else {
      window.fbq?.('trackCustom', name, payload);
    }

    // TikTok Pixel
    if (name === 'submit_booking') {
      window.ttq?.track?.('SubmitForm', payload);
    } else if (name === 'whatsapp_click' || name === 'call_click') {
      window.ttq?.track?.('Contact', payload);
    } else if (name === 'view_service') {
      window.ttq?.track?.('ViewContent', payload);
    }

    // Snapchat Pixel
    if (name === 'submit_booking') {
      window.snaptr?.('track', 'SIGN_UP', payload);
    } else if (name === 'whatsapp_click' || name === 'call_click') {
      window.snaptr?.('track', 'START_CHECKOUT', payload);
    } else if (name === 'view_service') {
      window.snaptr?.('track', 'VIEW_CONTENT', payload);
    }
  } catch {
    // Fail silently if ad blockers block third-party trackers
  }
}
