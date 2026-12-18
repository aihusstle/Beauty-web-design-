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

export const TestimonialsWaveBackdrop = memo(function TestimonialsWaveBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[26px] select-none bg-[#FDF2F7]"
    />
  );
});

export const FooterSilkWaves = memo(function FooterSilkWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden bg-[#2B1920]"
    >
      {/* Clean curved transition from the light blush contact section (#FDF6F9) into deep plum */}
      <svg
        viewBox="0 0 430 34"
        preserveAspectRatio="none"
        className="absolute -top-[1px] left-0 w-full h-[35px] block"
      >
        <path
          d="M0,0 L430,0 L430,10 Q215,38 0,10 Z"
          fill="#FDF6F9"
        />
      </svg>

      {/* Zero-cost smooth radial ambient rose highlights inside dark plum */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(320px 180px at 50% 0%, rgba(198,56,114,0.22) 0%, rgba(43,25,32,0) 75%), radial-gradient(240px 150px at 90% 95%, rgba(159,61,102,0.18) 0%, rgba(43,25,32,0) 75%)',
        }}
      />
    </div>
  );
});
