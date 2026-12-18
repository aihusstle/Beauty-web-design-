'use client';

import React, { memo } from 'react';
import { Home, MapPin, Sparkles, Users, Wand2 } from 'lucide-react';
import { LayoutGroup, motion } from 'motion/react';

export type AppTab = 'home' | 'services' | 'results' | 'experts' | 'clinic';

export const TAB_ORDER: AppTab[] = ['home', 'services', 'results', 'experts', 'clinic'];

const TABS: { id: AppTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'الرئيسية', icon: Home },
  { id: 'services', label: 'الخدمات', icon: Sparkles },
  { id: 'results', label: 'النتائج', icon: Wand2 },
  { id: 'experts', label: 'الأطباء', icon: Users },
  { id: 'clinic', label: 'العيادة', icon: MapPin },
];

export const MobileTabBar = memo(function MobileTabBar({
  activeTab,
  onSelectTab,
}: {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}) {
  return (
    <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-0 z-40 lg:hidden flex justify-center px-3 pointer-events-none">
      <LayoutGroup id="reveal-ios-3d-glass-dock">
        <nav
          aria-label="التنقل السريع في الجوال"
          className="pointer-events-auto relative w-full max-w-[404px] md:max-w-[480px] rounded-full bg-gradient-to-b from-white/88 via-white/64 to-[#F8E2EE]/76 backdrop-blur-2xl backdrop-saturate-[200%] border-t-[1.5px] border-x border-b-[3px] border-t-white border-x-white/85 border-b-[#D5B1C2]/85 ring-1 ring-[#E4C2D2]/50 shadow-[0_18px_38px_-8px_rgba(65,24,42,0.34),0_6px_14px_-4px_rgba(198,56,114,0.22),inset_0_2px_4px_rgba(255,255,255,0.98),inset_0_-3px_6px_rgba(196,138,166,0.26)] p-1.5 grid grid-cols-5 items-center overflow-hidden"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-[2px] h-[44%] rounded-full bg-gradient-to-b from-white/75 via-white/20 to-transparent"
          />

          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                whileTap={{ scale: 0.92 }}
                aria-current={isActive ? 'page' : undefined}
                className="relative flex flex-col items-center justify-center py-1.5 rounded-full cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83B73]"
              >
                {isActive && (
                  <motion.span
                    layoutId="ios-capsule-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 31,
                      mass: 0.72,
                    }}
                    className="absolute inset-0 rounded-full bg-gradient-to-b from-white/98 via-[#FFEBF4]/92 to-[#F6CEE0]/88 border-t border-x border-b-[2px] border-t-white border-x-white/95 border-b-[#DB9BB8]/80 shadow-[0_6px_16px_-3px_rgba(216,58,126,0.42),0_2px_5px_rgba(45,27,34,0.12),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-2px_5px_rgba(205,72,128,0.22)]"
                  />
                )}

                <span className="relative z-10 flex flex-col items-center justify-center gap-0.5">
                  <motion.span
                    animate={{
                      scale: isActive ? 1.07 : 1,
                      y: isActive ? -0.5 : 0,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 480,
                      damping: 28,
                    }}
                  >
                    <Icon
                      className={`w-[19px] h-[19px] transition-colors duration-200 ${
                        isActive ? 'text-[#C63872] stroke-[2.2]' : 'text-[#4E3741] stroke-[1.8]'
                      }`}
                    />
                  </motion.span>
                  <span
                    className={`text-[10.5px] leading-none tracking-tight transition-colors duration-200 whitespace-nowrap ${
                      isActive ? 'font-bold text-[#C63872]' : 'font-medium text-[#4E3741]'
                    }`}
                  >
                    {tab.label}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </nav>
      </LayoutGroup>
    </div>
  );
});
