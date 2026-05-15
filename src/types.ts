/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: '밥류' | '국/찌개' | '반찬' | '디저트';
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  allergens: string[];
  selected?: boolean;
}

export interface MealData {
  id: string;
  schoolName: string;
  date: string; // ISO format or M월 D일
  dateKey: string; // YYYYMMDD
  dayOfWeek: string; // 월, 화, 수, 목, 금
  mealType: '중식' | '석식';
  title: string;
  dishes: string[];
  totalCalories: number;
  nutrition: Nutrition;
  allergens: string[];
}

export type ScreenType = 'HOME' | 'WEEKLY' | 'CALCULATOR' | 'PROFILE';
