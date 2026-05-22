// src/utils/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { QuizScores } from '../types';

const STORAGE_KEYS = {
  PROGRESS: '@language_progress',
  COMPLETED_LESSONS: '@completed_lessons',
  QUIZ_SCORES: '@quiz_scores',
  STREAK: '@learning_streak',
  LAST_DATE: '@last_study_date',
} as const;

type StorageKey = keyof typeof STORAGE_KEYS;

export async function saveData<T>(key: StorageKey, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS[key], JSON.stringify(value));
  } catch (error) {
    console.error('Save error:', error);
    throw error;
  }
}

export async function loadData<T>(key: StorageKey, defaultValue: T): Promise<T> {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEYS[key]);
    return json !== null ? (JSON.parse(json) as T) : defaultValue;
  } catch (error) {
    console.error('Load error:', error);
    return defaultValue;
  }
}

export const saveCompletedLesson = async (lessonId: string): Promise<void> => {
  const existing = await loadData<string[]>('COMPLETED_LESSONS', []);
  if (!existing.includes(lessonId)) {
    await saveData('COMPLETED_LESSONS', [...existing, lessonId]);
  }
};

export const loadCompletedLessons = (): Promise<string[]> => 
  loadData('COMPLETED_LESSONS', []);

export const saveQuizScore = async (lessonId: string, score: number): Promise<void> => {
  const existing = await loadData<QuizScores>('QUIZ_SCORES', {});
  await saveData('QUIZ_SCORES', { ...existing, [lessonId]: score });
};

export const loadQuizScores = (): Promise<QuizScores> => 
  loadData('QUIZ_SCORES', {});

export const updateStreak = async (): Promise<number> => {
  const today = new Date().toISOString().split('T')[0];
  const lastDate = await loadData<string>('LAST_DATE', '');
  const currentStreak = await loadData<number>('STREAK', 0);
  
  let newStreak: number;
  if (lastDate === today) {
    newStreak = currentStreak;
  } else if (lastDate === getYesterday()) {
    newStreak = currentStreak + 1;
  } else {
    newStreak = 1;
  }
  
  await saveData('STREAK', newStreak);
  await saveData('LAST_DATE', today);
  return newStreak;
};

export const loadStreak = (): Promise<number> => 
  loadData('STREAK', 0);

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}