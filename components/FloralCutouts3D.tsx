'use client';

import React from 'react';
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

/**
 * Real transparent PNG cutout of a 3D studio-photographed pink Stargazer Lily.
 */
export function CutoutLily3D({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <Image
        src={lilyMain}
        alt="Pink stargazer lily flower"
        quality={95}
        sizes="240px"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(155,35,85,0.32)]"
      />
    </div>
  );
}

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

/**
 * Real transparent PNG cutout of studio-photographed 3D pink rose petals.
 */
export function CutoutPetal3D({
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
        quality={95}
        sizes="180px"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(155,35,85,0.28)]"
      />
    </div>
  );
}
