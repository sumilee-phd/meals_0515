/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, Calendar, Calculator, User } from 'lucide-react';
import { ScreenType } from '../types';
import { motion } from 'motion/react';

interface BottomNavProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
}

export default function BottomNav({ currentScreen, setScreen }: BottomNavProps) {
  const tabs = [
    { id: 'HOME', label: '홈', icon: Home },
    { id: 'WEEKLY', label: '식단표', icon: Calendar },
    { id: 'CALCULATOR', label: '영양계산', icon: Calculator },
    { id: 'PROFILE', label: '프로필', icon: User },
  ] as const;

  return (
    <nav className="fixed bottom-0 w-full max-w-[420px] left-1/2 -translate-x-1/2 bg-white border-t border-gray-soft h-20 pb-safe z-50 flex items-center justify-around px-2">
      {tabs.map((tab) => {
        const isActive = currentScreen === tab.id;
        const Icon = tab.icon;
        
        return (
          <button
            key={tab.id}
            onClick={() => setScreen(tab.id)}
            className={`relative flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all ${
              isActive ? 'text-white' : 'text-primary/40'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="nav-bg"
                className="absolute inset-0 bg-primary rounded-2xl"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <div className="relative z-10 flex flex-col items-center">
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[11px] mt-1 font-bold ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                {tab.label}
              </span>
            </div>
          </button>
        );
      })}
    </nav>
  );
}
