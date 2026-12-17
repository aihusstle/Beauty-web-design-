'use client';

import React, { memo } from 'react';
import Image, { type StaticImageData } from 'next/image';
import instagramIcon from '@/public/icons/instagram.png';
import facebookIcon from '@/public/icons/facebook.png';
import youtubeIcon from '@/public/icons/youtube.png';
import phoneIcon from '@/public/icons/phone.png';
import websiteIcon from '@/public/icons/website.png';

export type SocialGlossVariant =
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'phone'
  | 'website';

const ICON_MAP: Record<SocialGlossVariant, { src: StaticImageData; alt: string }> = {
  instagram: { src: instagramIcon, alt: 'Instagram' },
  facebook: { src: facebookIcon, alt: 'Facebook' },
  youtube: { src: youtubeIcon, alt: 'YouTube' },
  phone: { src: phoneIcon, alt: 'Phone' },
  website: { src: websiteIcon, alt: 'Website' },
};

export const SocialGlossIcon = memo(function SocialGlossIcon({
  variant,
  size = 24,
  className = '',
  imgClassName = '',
}: {
  variant: SocialGlossVariant;
  size?: number;
  className?: string;
  imgClassName?: string;
}) {
  const item = ICON_MAP[variant];
  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={`${size * 2}px`}
        quality={95}
        decoding="async"
        referrerPolicy="no-referrer"
        className={`object-contain pointer-events-none select-none ${imgClassName}`}
      />
    </span>
  );
});
