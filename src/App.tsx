/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ScreenType } from './types';
import AppHeader from './components/AppHeader';
import BottomNav from './components/BottomNav';
import ScreenHome from './screens/ScreenHome';
import ScreenWeekly from './screens/ScreenWeekly';
import ScreenCalculator from './screens/ScreenCalculator';
import ScreenProfile from './screens/ScreenProfile';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('HOME');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'HOME':
        return <ScreenHome />;
      case 'WEEKLY':
        return <ScreenWeekly />;
      case 'CALCULATOR':
        return <ScreenCalculator />;
      case 'PROFILE':
        return <ScreenProfile />;
      default:
        return <ScreenHome />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      {/* Mobile Frame */}
      <div className="w-full max-w-[420px] bg-bg-cream min-h-screen relative shadow-2xl overflow-hidden flex flex-col">
        <AppHeader />
        
        <main className="flex-1 pt-16 pb-24 overflow-y-auto scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </main>

        <BottomNav currentScreen={currentScreen} setScreen={setCurrentScreen} />
      </div>
    </div>
  );
}
