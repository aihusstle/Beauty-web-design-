'use client';

import React from 'react';

/**
 * Template-matched Hero background:
 * Soft pale blush organic arch on the right half blending seamlessly into
 * a sweeping horizontal S-wave behind the floating Stats Card.
 */
export function HeroFluidWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[355px] overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 412 355"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <linearGradient id="heroArchGrad" x1="220" y1="10" x2="405" y2="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FCF3F7" />
            <stop offset="55%" stopColor="#F7E4EC" />
            <stop offset="100%" stopColor="#F3D2DF" />
          </linearGradient>
          <linearGradient id="heroWaveGrad" x1="0" y1="225" x2="412" y2="355" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBEBF2" />
            <stop offset="50%" stopColor="#FDF5F8" />
            <stop offset="100%" stopColor="#F9DFEA" />
          </linearGradient>
        </defs>

        {/* Soft organic arch behind the borderless right-side Hero portrait */}
        <path
          d="M270 16C342 6 398 34 412 82V265C360 274 282 266 232 246C192 230 186 190 202 150C216 114 228 96 234 62C240 32 248 20 270 16Z"
          fill="url(#heroArchGrad)"
        />

        {/* Upper translucent ribbon wave */}
        <path
          d="M0 240C78 214 156 254 236 256C312 258 368 228 412 224V355H0V240Z"
          fill="#F8D5E4"
          fillOpacity="0.55"
        />

        {/* Main sweeping Hero-to-Services S-wave behind the Stats Card */}
        <path
          d="M0 252C82 228 158 266 240 266C314 266 370 238 412 234V355H0V252Z"
          fill="url(#heroWaveGrad)"
        />

        {/* Subtle crisp white wave crest */}
        <path
          d="M0 252C82 228 158 266 240 266C314 266 370 238 412 234"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity="0.88"
        />
      </svg>
    </div>
  );
}

/**
 * Lightweight flowing waves across the "Our Services" canvas.
 */
export function ServicesFluidWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 412 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M0 72C98 40 196 108 296 92C346 82 384 58 412 50V268C334 298 244 252 154 272C88 288 38 316 0 302V72Z"
          fill="#FCE7F0"
          fillOpacity="0.5"
        />
        <path
          d="M0 218C96 254 196 194 292 214C346 226 384 252 412 242V460H0V218Z"
          fill="#F8D2E2"
          fillOpacity="0.4"
        />
      </svg>
    </div>
  );
}

/**
 * Clean white dome overlapping the clinic card with subtle pink corner waves
 * positioned cleanly at the bottom-left and bottom-right edges (matching the template).
 */
export function AboutSectionDomeAndWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 412 248"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <linearGradient id="aboutCleanDome" x1="206" y1="0" x2="206" y2="248" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="78%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FDF4F8" />
          </linearGradient>
          <linearGradient id="leftCornerWave" x1="0" y1="184" x2="178" y2="248" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5C0D6" stopOpacity="0.88" />
            <stop offset="65%" stopColor="#FADCE8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rightCornerWave" x1="412" y1="184" x2="234" y2="248" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5C0D6" stopOpacity="0.88" />
            <stop offset="65%" stopColor="#FADCE8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Smooth pure white dome rising cleanly over the clinic reception card */}
        <path d="M0 44C112 -2 300 -2 412 44V248H0V44Z" fill="url(#aboutCleanDome)" />

        {/* Soft bottom-left side wave */}
        <path
          d="M0 164C42 186 92 214 166 238C188 245 204 247 216 248H0V164Z"
          fill="url(#leftCornerWave)"
        />
        <path
          d="M0 198C46 212 96 230 158 248H0V198Z"
          fill="#F4B7D0"
          fillOpacity="0.55"
        />

        {/* Soft bottom-right side wave */}
        <path
          d="M412 164C370 186 320 214 246 238C224 245 208 247 196 248H412V164Z"
          fill="url(#rightCornerWave)"
        />
        <path
          d="M412 198C366 212 316 230 254 248H412V198Z"
          fill="#F4B7D0"
          fillOpacity="0.55"
        />
      </svg>
    </div>
  );
}

/**
 * Clean minimal transition between Screen 1 and Screen 2.
 */
export function ScreenConnectorWave() {
  return (
    <div className="relative w-full bg-[#FDF4F8] overflow-hidden select-none">
      <svg
        viewBox="0 0 412 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
      >
        <path d="M0 6C116 20 296 20 412 6V24H0V6Z" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export function TestimonialsWaveBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px] select-none bg-gradient-to-br from-[#FDF1F6] via-[#FCE6EE] to-[#FADCE8]"
    >
      <svg
        viewBox="0 0 380 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 44C96 14 198 66 296 36C334 24 360 16 380 22V240H0V44Z"
          fill="#FFFFFF"
          fillOpacity="0.32"
        />
        <path
          d="M0 190C90 160 194 214 290 184C334 170 362 162 380 168V240H0V190Z"
          fill="#F7C7DA"
          fillOpacity="0.35"
        />
      </svg>
    </div>
  );
}

export function TransformBannerWave() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-gradient-to-r from-[#FBEAF1] via-[#F8DCE7] to-[#F4C7D9]"
    />
  );
}

export function FooterSilkWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-white"
    >
      <svg
        viewBox="0 0 412 248"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="footerTopCanvas" x1="206" y1="0" x2="206" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDF4F8" />
            <stop offset="65%" stopColor="#FCECF3" />
            <stop offset="100%" stopColor="#FADCE8" />
          </linearGradient>
          <linearGradient id="footerBackRibbon" x1="0" y1="168" x2="412" y2="248" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5BFD6" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#F9D8E6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F4B7D1" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="footerFrontRibbon" x1="0" y1="196" x2="412" y2="248" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EE9EC0" stopOpacity="0.86" />
            <stop offset="50%" stopColor="#F5C3D8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#EC97BC" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {/* Soft organic upper wave transitioning gently from white section above */}
        <path
          d="M0 18C104 2 206 24 312 14C356 10 388 4 412 8V248H0V18Z"
          fill="url(#footerTopCanvas)"
        />
        <path
          d="M0 18C104 2 206 24 312 14C356 10 388 4 412 8"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity="0.85"
        />

        {/* Continuous bottom silk wave layer 1 (lifting subtly at left & right edges like the template) */}
        <path
          d="M0 170C68 192 138 214 206 212C276 210 344 188 412 168V248H0V170Z"
          fill="url(#footerBackRibbon)"
        />

        {/* Continuous foreground satin wave layer 2 with luminous white crest */}
        <path
          d="M0 198C82 224 152 206 226 216C302 226 358 216 412 194V248H0V198Z"
          fill="url(#footerFrontRibbon)"
        />
        <path
          d="M0 198C82 224 152 206 226 216C302 226 358 216 412 194"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeOpacity="0.78"
        />
      </svg>
    </div>
  );
}
