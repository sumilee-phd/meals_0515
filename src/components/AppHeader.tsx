/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Bell, Utensils } from 'lucide-react';

export default function AppHeader() {
  return (
    <header className="fixed top-0 w-full max-w-[420px] left-1/2 -translate-x-1/2 h-16 bg-bg-cream/80 backdrop-blur-md z-50 flex items-center justify-between px-5">
      <div className="flex items-center gap-2 text-primary">
        <Utensils size={24} strokeWidth={2.5} />
        <h1 className="text-[16px] font-bold tracking-[-0.035em]">
          씨마스고등학교 급식
        </h1>
      </div>
      <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
        <Bell size={22} />
      </button>
    </header>
  );
}
