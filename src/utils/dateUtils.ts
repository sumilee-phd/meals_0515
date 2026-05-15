/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * 한국 표준시(KST) 기준 오늘 날짜 가져오기
 */
export const getTodayKST = (): Date => {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const kstOffset = 9 * 60 * 60000;
  return new Date(utc + kstOffset);
};

/**
 * M월 D일 요일 형식으로 포맷팅
 */
export const formatKoreanDate = (date: Date): string => {
  const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${days[date.getDay()]}`;
};

/**
 * YYYYMMDD 형식의 키 생성
 */
export const formatDateKey = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
};

/**
 * 이번 주의 월요일부터 금요일까지의 날짜 배열 생성
 */
export const getWeekDates = (baseDate: Date): Date[] => {
  const currentDay = baseDate.getDay(); // 0: 일, 1: 월, ...
  const diff = baseDate.getDate() - currentDay + (currentDay === 0 ? -6 : 1); // 월요일 기준
  
  const monday = new Date(baseDate);
  monday.setDate(diff);
  
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
};

/**
 * 오늘이 몇 월 몇 주차인지 계산
 */
export const getWeekOfMonth = (date: Date): string => {
  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
  const dayOffset = firstDay.getDay();
  const adjustedDate = date.getDate() + dayOffset - 1;
  const week = Math.ceil(adjustedDate / 7);
  return `${date.getMonth() + 1}월 ${week}주차`;
};

/**
 * 기본 선택 날짜 결정 (주말인 경우 다음 월요일)
 */
export const getDefaultSelectedDate = (today: Date): Date => {
  const day = today.getDay();
  if (day === 0) { // 일요일 -> 다음 월요일
    const nextMon = new Date(today);
    nextMon.setDate(today.getDate() + 1);
    return nextMon;
  }
  if (day === 6) { // 토요일 -> 다음 월요일
    const nextMon = new Date(today);
    nextMon.setDate(today.getDate() + 2);
    return nextMon;
  }
  return today;
};
