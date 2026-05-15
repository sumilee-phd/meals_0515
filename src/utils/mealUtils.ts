/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MealData, MenuItem } from "../types";

/**
 * NEIS 원본 메뉴의 특수기호 및 알레르기 코드를 제거하는 함수
 */
export const cleanDishName = (name: string): string => {
  // 알레르기 코드 (1.2.3. 등) 제거
  let cleaned = name.replace(/[0-9]+\./g, '');
  // 특수문자 및 불필요한 공백 제거
  cleaned = cleaned.replace(/[*ㆍ.·]/g, '').trim();
  // 괄호 속 숫자 코드 제거
  cleaned = cleaned.replace(/\([0-9,]+\)/g, '');
  return cleaned;
};

/**
 * 임의의 급식 데이터 생성
 */
export const generateMockMealData = (date: Date, mealType: '중식' | '석식'): MealData => {
  const day = date.getDay();
  const dateKey = date.toISOString().slice(0, 10).replace(/-/g, '');
  
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const dayOfWeek = days[day];

  const isLunch = mealType === '중식';

  // 가상의 메뉴 데이터
  const lunchMenus = [
    { title: "치즈돈까스 정식", dishes: ["친환경현미밥", "쇠고기미역국", "매콤돈육강정", "숙주미나리무침", "배추김치"], kcal: 845, allergens: ["대두", "밀", "쇠고기", "돼지고기"] },
    { title: "수제함박스테이크", dishes: ["혼합잡곡밥", "돈육김치찌개", "수제함박스테이크", "숙주미나리무침", "깍두기", "콘드레싱"], kcal: 850, allergens: ["돼지고기", "쇠고기", "대두", "밀"] },
    { title: "안동찜닭 비빔밥", dishes: ["안동찜닭비빔밥", "팽이버섯된장국", "칠리새우", "연두부양념장", "배추김치"], kcal: 820, allergens: ["대두", "밀", "닭고기", "새우"] },
    { title: "고등어구이 정식", dishes: ["현미밥", "냉이된장국", "고등어구이", "시금치무침", "배추김치", "딸기"], kcal: 780, allergens: ["고등어", "대두", "밀"] },
    { title: "해물파스타 세트", dishes: ["해물크림파스타", "마리네이드샐러드", "마늘바게트", "수제피클", "오렌지주스"], kcal: 890, allergens: ["난류", "우유", "대두", "밀", "토마토", "새우"] },
  ];

  const dinnerMenus = [
    { title: "참치마요덮밥", dishes: ["참치마요덮밥", "유부장국", "매콤떡볶이", "깍두기", "요구르트"], kcal: 720, allergens: ["난류", "우유", "대두", "밀"] },
    { title: "미니우동과 볶음밥", dishes: ["햄야채볶음밥", "미니우동", "단무지무침", "배추김치", "사과"], kcal: 710, allergens: ["대두", "밀", "돼지고기"] },
    { title: "짜장면 데이", dishes: ["수제짜장면", "탕수육", "단무지", "배추김치", "포도주스"], kcal: 950, allergens: ["대두", "밀", "돼지고기"] },
  ];

  const menuIdx = parseInt(dateKey) % (isLunch ? lunchMenus.length : dinnerMenus.length);
  const selected = isLunch ? lunchMenus[menuIdx] : dinnerMenus[menuIdx];

  return {
    id: `${dateKey}-${mealType}`,
    schoolName: "씨마스고등학교",
    date: `${date.getMonth() + 1}월 ${date.getDate()}일`,
    dateKey,
    dayOfWeek,
    mealType,
    title: selected.title,
    dishes: selected.dishes,
    totalCalories: selected.kcal,
    nutrition: {
      calories: selected.kcal,
      protein: Math.floor(selected.kcal * 0.15 / 4),
      carbs: Math.floor(selected.kcal * 0.6 / 4),
      fat: Math.floor(selected.kcal * 0.25 / 9),
    },
    allergens: selected.allergens,
  };
};

/**
 * 영양 계산용 모의 메뉴 항목
 */
export const getCalculatorItems = (): MenuItem[] => [
  { id: '1', name: '현미밥', category: '밥류', description: '식이섬유가 풍부한 건강한 밥', calories: 300, protein: 5, carbs: 65, fat: 1, allergens: [] },
  { id: '2', name: '돼지고기 김치찌개', category: '국/찌개', description: '국산 김치와 한돈으로 끓인 찌개', calories: 250, protein: 15, carbs: 10, fat: 12, allergens: ['돼지고기'] },
  { id: '3', name: '시금치 나물', category: '반찬', description: '참기름으로 고소하게 무친 시금치', calories: 45, protein: 3, carbs: 5, fat: 2, allergens: [] },
  { id: '4', name: '고등어 구이', category: '반찬', description: '직화로 구워 담백한 고등어', calories: 250, protein: 20, carbs: 0, fat: 15, allergens: ['고등어'] },
  { id: '5', name: '요구르트', category: '디저트', description: '상큼한 유산균 음료', calories: 80, protein: 1, carbs: 15, fat: 0, allergens: ['우유'] },
];
