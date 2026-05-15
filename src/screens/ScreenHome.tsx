/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Heart, Sun, Moon, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { generateMockMealData } from '../utils/mealUtils';
import { formatKoreanDate } from '../utils/dateUtils';

export default function ScreenHome() {
  const [liked, setLiked] = useState(false);
  const today = new Date();
  const lunch = generateMockMealData(today, '중식');
  const dinner = generateMockMealData(today, '석식');

  return (
    <div className="flex flex-col gap-6 pt-2 pb-6 px-5">
      {/* Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-soft overflow-hidden"
      >
        <div className="relative h-[200px]">
          <img
            src="https://images.unsplash.com/photo-1590515152864-ec3a27798363?auto=format&fit=crop&q=80&w=800"
            alt="Delicious Cheese Tonkatsu"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-primary text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-lg">
            오늘의 추천 급식
          </div>
          <button
            onClick={() => setLiked(!liked)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-lg active:scale-90 transition-all font-bold"
          >
            <Heart size={20} fill={liked ? '#4F6F00' : 'none'} strokeWidth={2.5} />
          </button>
        </div>
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1">
              <p className="text-secondary text-[12px] font-bold mb-1">
                {formatKoreanDate(today)}
              </p>
              <h2 className="text-[24px] font-bold tracking-tight text-primary-dark">
                치즈돈까스 정식
              </h2>
            </div>
            <div className="bg-peach/50 border border-peach text-primary-dark px-3 py-2 rounded-2xl flex flex-col items-center">
              <span className="text-[14px] font-bold">845</span>
              <span className="text-[10px] opacity-60">kcal</span>
            </div>
          </div>
          <p className="text-primary-dark/60 text-[14px] leading-relaxed">
            국내산 통등심과 고소한 모짜렐라 치즈가 어우러진 씨마스고등학교 최고 인기 메뉴입니다.
          </p>
        </div>
      </motion.div>

      {/* Today's Summary */}
      <section>
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-[18px] font-bold">오늘의 급식</h3>
          <span className="text-[12px] text-primary/60 font-medium">씨마스고등학교</span>
        </div>
        <div className="flex flex-col gap-5">
          {/* Lunch Card */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white rounded-2xl p-5 shadow-soft border border-gray-soft/50"
          >
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-gray-soft/50">
              <div className="flex items-center gap-2 text-primary font-bold">
                <div className="w-8 h-8 rounded-lg bg-accent/30 flex items-center justify-center">
                  <Sun size={20} />
                </div>
                <span className="text-[18px]">중식</span>
              </div>
              <span className="text-[13px] font-bold text-secondary bg-accent px-3 py-1 rounded-full">
                {lunch.totalCalories} kcal
              </span>
            </div>
            
            <div className="flex flex-col gap-4">
              {lunch.dishes.map((dish, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gray-soft/50 overflow-hidden flex-shrink-0">
                    <img 
                      src={`https://source.unsplash.com/featured/?food,${encodeURIComponent(dish)}`}
                      alt={dish}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=100";
                      }}
                    />
                  </div>
                  <span className={`text-[15px] font-medium ${i === 2 ? 'text-primary font-bold' : 'text-primary-dark/80'}`}>
                    {dish}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-soft/50 flex flex-wrap gap-1.5">
              {lunch.allergens.map(a => (
                <span key={a} className="text-[11px] bg-peach/30 text-primary-dark/60 px-2.5 py-1 rounded-lg border border-peach/50">
                  {a}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Dinner Card */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white rounded-2xl p-5 shadow-soft border border-gray-soft/50"
          >
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-gray-soft/50">
              <div className="flex items-center gap-2 text-secondary font-bold">
                <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Moon size={20} />
                </div>
                <span className="text-[18px]">석식</span>
              </div>
              <span className="text-[13px] font-bold text-secondary bg-accent px-3 py-1 rounded-full">
                {dinner.totalCalories} kcal
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {dinner.dishes.map((dish, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gray-soft/50 overflow-hidden flex-shrink-0">
                    <img 
                      src={`https://source.unsplash.com/featured/?food,${encodeURIComponent(dish)}`}
                      alt={dish}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=100";
                      }}
                    />
                  </div>
                  <span className="text-[15px] font-medium text-primary-dark/80">
                    {dish}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-soft/50 flex flex-wrap gap-1.5">
              {dinner.allergens.map(a => (
                <span key={a} className="text-[11px] bg-peach/30 text-primary-dark/60 px-2.5 py-1 rounded-lg border border-peach/50">
                  {a}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
