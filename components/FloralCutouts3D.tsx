'use client';

import React, { memo } from 'react';
import Image, { type StaticImageData } from 'next/image';
import lilyMain from '@/src/assets/images/florals/lily_main.png';
import petalTopLeft from '@/src/assets/images/florals/petal_top_left.png';
import petalTopCenter from '@/src/assets/images/florals/petal_top_center.png';
import petalTopRight from '@/src/assets/images/florals/petal_top_right.png';
import petalMidLeft from '@/src/assets/images/florals/petal_mid_left.png';
import petalMidRight from '@/src/assets/images/florals/petal_mid_right.png';
import petalBottomLeft from '@/src/assets/images/florals/petal_bottom_left.png';
import petalBottomCenter from '@/src/assets/images/florals/petal_bottom_center.png';
import petalBottomRight from '@/src/assets/images/florals/petal_bottom_right.png';

export const CutoutLily3D = memo(function CutoutLily3D({
  className = '',
}: {
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <Image
        src={lilyMain}
        alt="Pink stargazer lily flower"
        quality={75}
        sizes="96px"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
      />
    </div>
  );
});

export type PetalVariant =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'mid-left'
  | 'mid-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

const PETAL_ASSETS: Record<PetalVariant, StaticImageData> = {
  'top-left': petalTopLeft,
  'top-center': petalTopCenter,
  'top-right': petalTopRight,
  'mid-left': petalMidLeft,
  'mid-right': petalMidRight,
  'bottom-left': petalBottomLeft,
  'bottom-center': petalBottomCenter,
  'bottom-right': petalBottomRight,
};

export const CutoutPetal3D = memo(function CutoutPetal3D({
  variant = 'top-left',
  className = '',
}: {
  variant?: PetalVariant;
  className?: string;
}) {
  const src = PETAL_ASSETS[variant] || petalTopLeft;

  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <Image
        src={src}
        alt="Pink rose petal"
        quality={75}
        sizes="64px"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
      />
    </div>
  );
});
