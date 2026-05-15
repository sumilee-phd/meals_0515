/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Save, CheckCircle2, Circle } from 'lucide-react';
import { getCalculatorItems } from '../utils/mealUtils';

export default function ScreenCalculator() {
  const [items, setItems] = useState(() => getCalculatorItems().map(item => ({ ...item, selected: item.id === '1' })));
  const [filter, setFilter] = useState('전체');

  const selectedItems = items.filter(i => i.selected);
  const total = selectedItems.reduce((acc, curr) => ({
    calories: acc.calories + curr.calories,
    protein: acc.protein + curr.protein,
    carbs: acc.carbs + curr.carbs,
    fat: acc.fat + curr.fat,
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const categories = ['전체', '밥류', '국/찌개', '반찬', '디저트'];
  const filteredItems = filter === '전체' ? items : items.filter(i => i.category === filter);

  return (
    <div className="flex flex-col gap-6 pt-2 pb-6 px-5">
      {/* Result Card */}
      <section className="bg-white rounded-xl p-6 shadow-soft">
        <h2 className="text-[18px] font-bold mb-1">오늘의 선택 영양</h2>
        <p className="text-[13px] text-primary-dark/40 mb-4">선택한 메뉴의 총 영양성분입니다.</p>
        
        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-[32px] font-bold text-primary">{total.calories}</span>
          <span className="text-[14px] font-bold text-primary-dark/30">kcal</span>
        </div>

        <div className="flex flex-col gap-4 pt-4 border-t border-gray-soft">
          <div className="space-y-1.5">
            <div className="flex justify-between text-[12px] font-bold">
              <span>단백질 {total.protein}g</span>
            </div>
            <div className="h-1.5 bg-gray-soft rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: `${Math.min(100, (total.protein/50)*100)}%` }}
                className="h-full bg-primary"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-[12px] font-bold">
              <span>탄수화물 {total.carbs}g</span>
            </div>
            <div className="h-1.5 bg-gray-soft rounded-full overflow-hidden">
              <motion.div 
                 animate={{ width: `${Math.min(100, (total.carbs/300)*100)}%` }}
                className="h-full bg-primary"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-[12px] font-bold">
              <span>지방 {total.fat}g</span>
            </div>
            <div className="h-1.5 bg-gray-soft rounded-full overflow-hidden">
              <motion.div 
                 animate={{ width: `${Math.min(100, (total.fat/100)*100)}%` }}
                className="h-full bg-primary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-[13px] font-bold transition-all ${
              filter === c ? 'bg-primary text-white shadow-md' : 'bg-white text-primary-dark/40 border border-gray-soft'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Meal List */}
      <div className="flex flex-col gap-3">
        {filteredItems.map(item => (
          <button
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className={`flex items-center justify-between p-5 rounded-2xl transition-all text-left ${
              item.selected 
                ? 'bg-white border-2 border-primary shadow-lg scale-[1.02]' 
                : 'bg-white/60 border border-gray-soft shadow-soft'
            }`}
          >
            <div>
              <p className="text-[16px] font-bold mb-1">{item.name}</p>
              <div className="flex items-center gap-2 text-[12px] font-medium text-primary-dark/40">
                <span>{item.calories} kcal</span>
                {item.allergens.length > 0 && (
                  <>
                    <span className="w-0.5 h-0.5 rounded-full bg-gray-soft" />
                    <span className="text-peach-dark text-primary font-bold bg-peach px-1.5 rounded">
                      {item.allergens.join(', ')} 함유
                    </span>
                  </>
                )}
              </div>
            </div>
            {item.selected ? (
              <CheckCircle2 className="text-primary" size={24} fill="white" />
            ) : (
              <Circle className="text-gray-soft" size={24} />
            )}
          </button>
        ))}
      </div>

      <button className="flex items-center justify-center gap-2 w-full h-14 bg-primary text-white rounded-2xl font-bold shadow-lg active:scale-95 transition-all mt-4">
        <Save size={18} />
        계산 결과 저장하기
      </button>
    </div>
  );
}
