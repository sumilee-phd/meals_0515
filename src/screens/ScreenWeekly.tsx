/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  getTodayKST, 
  getWeekDates, 
  getWeekOfMonth, 
  getDefaultSelectedDate,
  formatDateKey
} from '../utils/dateUtils';
import { generateMockMealData } from '../utils/mealUtils';

export default function ScreenWeekly() {
  const today = useMemo(() => getTodayKST(), []);
  const weekDates = useMemo(() => getWeekDates(today), [today]);
  const [selectedDate, setSelectedDate] = useState(() => getDefaultSelectedDate(today));

  const lunch = generateMockMealData(selectedDate, '중식');
  const dinner = generateMockMealData(selectedDate, '석식');

  const days = ['월', '화', '수', '목', '금'];
  const isWeekend = today.getDay() === 0 || today.getDay() === 6;

  return (
    <div className="flex flex-col gap-6 pt-2 pb-6 px-5">
      <section>
        <p className="text-secondary text-[12px] font-bold mb-1">주간 식단</p>
        <h2 className="text-[24px] font-bold text-primary">{getWeekOfMonth(selectedDate)}</h2>
      </section>

      {/* Date Selector */}
      <div className="flex justify-between items-center bg-white rounded-2xl p-2 shadow-soft">
        {weekDates.map((date, idx) => {
          const isSelected = formatDateKey(date) === formatDateKey(selectedDate);
          const isToday = formatDateKey(date) === formatDateKey(today);
          
          return (
            <button
              key={idx}
              onClick={() => setSelectedDate(date)}
              className={`relative flex flex-col items-center justify-center w-[60px] h-[75px] rounded-xl transition-all ${
                isSelected ? 'text-white' : 'text-primary-dark/40'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="date-bg"
                  className="absolute inset-0 bg-primary rounded-xl shadow-lg"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <div className="relative z-10 flex flex-col items-center">
                <span className="text-[12px] font-bold mb-1">{days[idx]}</span>
                <span className="text-[18px] font-bold">{date.getDate()}</span>
                {isToday && !isSelected && (
                  <div className="absolute -bottom-2 w-1 h-1 bg-primary rounded-full" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={formatDateKey(selectedDate)}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="flex flex-col gap-4"
        >
          {isWeekend && (
            <div className="flex justify-center">
              <span className="bg-primary text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                다음 급식일
              </span>
            </div>
          )}

          {/* Lunch Detail */}
          <div className="bg-white rounded-xl p-6 shadow-soft relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-10 rounded-full -mr-10 -mt-10 blur-2xl" />
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[18px] font-bold text-primary">중식</h3>
              <span className="bg-accent text-primary font-bold px-3 py-1 rounded-full text-[12px]">
                {lunch.totalCalories} kcal
              </span>
            </div>
            <div className="flex flex-col gap-4 mb-6">
              {lunch.dishes.map((dish, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-gray-soft/50 overflow-hidden flex-shrink-0">
                    <img 
                      src={`https://source.unsplash.com/featured/?food,${encodeURIComponent(dish)}`}
                      alt={dish}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=100";
                      }}
                    />
                  </div>
                  <p className={`text-[15px] ${i === 2 ? 'font-bold text-primary' : 'text-primary-dark/80'}`}>
                    {dish}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-soft">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[11px] font-bold text-primary-dark/40">단백질 달성률</span>
                <span className="text-[11px] font-bold text-primary">85%</span>
              </div>
              <div className="h-2 bg-gray-soft rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[85%] rounded-full shadow-sm" />
              </div>
            </div>
          </div>

          {/* Dinner Detail */}
          <div className="bg-white rounded-xl p-6 shadow-soft">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[18px] font-bold text-primary">석식</h3>
              <span className="bg-accent text-primary font-bold px-3 py-1 rounded-full text-[12px]">
                {dinner.totalCalories} kcal
              </span>
            </div>
            <div className="flex flex-col gap-4 mb-6">
              {dinner.dishes.map((dish, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-gray-soft/50 overflow-hidden flex-shrink-0">
                    <img 
                      src={`https://source.unsplash.com/featured/?food,${encodeURIComponent(dish)}`}
                      alt={dish}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=100";
                      }}
                    />
                  </div>
                  <p className="text-[15px] text-primary-dark/80">
                    {dish}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-soft">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[11px] font-bold text-primary-dark/40">단백질 달성률</span>
                <span className="text-[11px] font-bold text-primary">60%</span>
              </div>
              <div className="h-2 bg-gray-soft rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[60%] rounded-full opacity-60" />
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
