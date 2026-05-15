/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  UserCircle2, 
  Edit2, 
  BellRing, 
  MessageCircleQuestion, 
  FileText, 
  LogOut,
  ChevronRight,
  X
} from 'lucide-react';

export default function ScreenProfile() {
  const [allergyAlert, setAllergyAlert] = useState(true);
  const [dailyAlert, setDailyAlert] = useState(true);
  const [myAllergens, setMyAllergens] = useState(['우유', '땅콩']);

  const removeAllergen = (name: string) => {
    setMyAllergens(prev => prev.filter(a => a !== name));
  };

  return (
    <div className="flex flex-col gap-6 pt-2 pb-6 px-5">
      {/* Profile Card */}
      <section className="relative overflow-hidden bg-gradient-to-br from-accent to-secondary/30 rounded-xl p-6 shadow-soft flex items-center justify-between">
        <div className="flex items-center gap-4 relative z-10">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200" 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <h2 className="text-[20px] font-bold text-primary-dark">김학생</h2>
            <p className="text-[13px] text-primary-dark/60">2학년 3반 15번</p>
          </div>
        </div>
        <button className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-sm hover:bg-white transition-all active:scale-95">
          <Edit2 size={16} />
        </button>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
      </section>

      {/* Alerts */}
      <div className="flex flex-col gap-3">
        <div className="bg-white rounded-xl p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent/30 flex items-center justify-center text-primary">
                <BellRing size={16} />
              </div>
              <span className="text-[15px] font-bold">알레르기 경고 알림</span>
            </div>
            <button 
              onClick={() => setAllergyAlert(!allergyAlert)}
              className={`w-11 h-6 rounded-full transition-all relative ${allergyAlert ? 'bg-primary' : 'bg-gray-soft'}`}
            >
              <motion.div 
                animate={{ x: allergyAlert ? 22 : 2 }}
                className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
              />
            </button>
          </div>
          <p className="text-[12px] text-primary-dark/40 leading-relaxed mb-4">
            식단에 등록된 알레르기 유발 물질 포함 시 푸시 알림을 보내드립니다.
          </p>
          <div className="flex flex-wrap gap-2">
            {myAllergens.map(a => (
              <span key={a} className="flex items-center gap-1.5 bg-peach text-primary-dark text-[11px] font-bold py-1.5 px-3 rounded-full">
                {a}
                <X size={12} className="cursor-pointer" onClick={() => removeAllergen(a)} />
              </span>
            ))}
            <button className="text-primary-dark/30 text-[11px] font-bold py-1.5 px-3 rounded-full border border-dashed border-gray-soft">
              + 추가
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-soft flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/30 flex items-center justify-center text-primary">
              <BellRing size={16} />
            </div>
            <div>
              <p className="text-[15px] font-bold">일일 식단 알림</p>
              <p className="text-[11px] text-primary-dark/40">매일 아침 8시에 오늘의 메뉴 알림</p>
            </div>
          </div>
          <button 
            onClick={() => setDailyAlert(!dailyAlert)}
            className={`w-11 h-6 rounded-full transition-all relative ${dailyAlert ? 'bg-primary' : 'bg-gray-soft'}`}
          >
            <motion.div 
              animate={{ x: dailyAlert ? 22 : 2 }}
              className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
            />
          </button>
        </div>
      </div>

      {/* Menu List */}
      <div className="bg-white rounded-xl shadow-soft overflow-hidden">
        <button className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-soft/30 transition-colors">
          <div className="flex items-center gap-3">
             <MessageCircleQuestion size={18} className="text-primary-dark/30" />
             <span className="text-[14px] font-medium">고객센터 / 문의하기</span>
          </div>
          <ChevronRight size={16} className="text-primary-dark/20" />
        </button>
        <button className="w-full flex items-center justify-between px-5 py-4 border-t border-gray-soft hover:bg-gray-soft/30 transition-colors">
          <div className="flex items-center gap-3">
             <FileText size={18} className="text-primary-dark/30" />
             <span className="text-[14px] font-medium">이용약관</span>
          </div>
           <ChevronRight size={16} className="text-primary-dark/20" />
        </button>
        <button className="w-full flex items-center px-5 py-4 border-t border-gray-soft hover:bg-peach/30 transition-colors text-error">
          <div className="flex items-center gap-3">
             <LogOut size={18} />
             <span className="text-[14px] font-bold">로그아웃</span>
          </div>
        </button>
      </div>

      <p className="text-center text-[11px] text-primary-dark/20 mt-4 leading-relaxed">
        © 2026 씨마스고등학교 급식.<br />
        건강하고 맛있는 학교 식단을 지원합니다.
      </p>
    </div>
  );
}
