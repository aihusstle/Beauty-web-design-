'use client';

import React, { memo } from 'react';
import Image from 'next/image';
import whatsappIcon from '@/public/icons/whatsapp.png';

export const WhatsAppIcon = memo(function WhatsAppIcon({
  size = 24,
  className = '',
  imgClassName = '',
}: {
  size?: number;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={whatsappIcon}
        alt="WhatsApp"
        fill
        sizes={`${size * 2}px`}
        quality={95}
        referrerPolicy="no-referrer"
        className={`object-contain pointer-events-none select-none ${imgClassName}`}
      />
    </span>
  );
});
