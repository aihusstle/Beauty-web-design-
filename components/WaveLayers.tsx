'use client';

import React, { memo } from 'react';

export const HeroFluidWaves = memo(function HeroFluidWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[152px] overflow-hidden select-none z-[1]"
    >
      {/* Subtle lower-right silk sweep */}
      <div className="absolute -left-[22%] -right-[14%] -bottom-10 h-[140px] rounded-[100%] bg-gradient-to-tr from-[#FCEAF2]/55 via-[#FBE2EE]/35 to-transparent border-t border-[#F3CBD9]/55" />
      {/* Counter pearl satin curve */}
      <div className="absolute -left-[10%] -right-[24%] -bottom-14 h-[130px] rounded-[100%] bg-gradient-to-tl from-[#F9D9E7]/50 via-[#FDF2F7]/40 to-transparent border-t border-white/85" />
      {/* Top whisper highlight wave */}
      <div className="absolute left-[8%] -right-[20%] bottom-4 h-[76px] rounded-[100%] bg-gradient-to-l from-[#F7D7E5]/28 via-[#FDEFF5]/18 to-transparent border-t border-[#F4CEDD]/40" />
    </div>
  );
});

export const ServicesFluidWaves = memo(function ServicesFluidWaves() {
  return null;
});

export const TestimonialsWaveBackdrop = memo(function TestimonialsWaveBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[26px] select-none bg-[#FDF2F7]"
    />
  );
});

export const TransformBannerWave = memo(function TransformBannerWave() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none bg-gradient-to-r from-[#FBEAF1] via-[#F8DCE7] to-[#F4C7D9]"
    />
  );
});

export const FooterSilkWaves = memo(function FooterSilkWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      {/* Top Seamless Blush Match (#FDF6F9) Above Wave */}
      <div className="h-[34px] w-full bg-[#FDF6F9]" />

      {/* Main Slightly Darker Rose Footer Surface */}
      <div className="h-[calc(100%-34px)] w-full bg-gradient-to-b from-[#F1C3D8] via-[#F6D7E5] to-[#FBEAF2]" />

      {/* Subtle Wavy Slightly Darker Rose Divider Between Map Card & Footer */}
      <svg
        viewBox="0 0 430 38"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-[38px]"
      >
        <path
          d="M0,20 C75,6 145,32 225,18 C305,4 365,28 430,14 L430,38 L0,38 Z"
          fill="#E3A5C2"
          fillOpacity="0.65"
        />
        <path
          d="M0,24 C85,10 155,34 240,20 C320,7 375,28 430,18 L430,38 L0,38 Z"
          fill="#F1C3D8"
        />
      </svg>
    </div>
  );
});
