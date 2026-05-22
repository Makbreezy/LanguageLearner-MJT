// src/types/index.ts

// ==================== DATA TYPES ====================
import type { ReactElement } from "react";
export interface FlashcardData {
  id: number;
  word: string;
  translation: string;
  pronunciation: string;
  example: string;
}

export interface QuizQuestionData {
  id: number;
  question: string;
  options: string[];
  correct: number;        // Index 0-3
}

export interface Lesson {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  flashcards: FlashcardData[];
  quiz: QuizQuestionData[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;             // Ionicons name
  color: string;            // Hex color
}

// ==================== EXPO ROUTER PARAMS ====================

/** Route params for /lesson/[id] */
export interface LessonRouteParams {
  id: string;               // The lesson ID (e.g., "basics-1")
}

/** Route params for /category/[id] */
export interface CategoryRouteParams {
  id: string;               // The category ID (e.g., "food")
}

// ==================== STORAGE TYPES ====================

export interface QuizScores {
  [lessonId: string]: number;  // Score percentage
}

export interface LearningProgress {
  completedLessons: string[];
  quizScores: QuizScores;
  streak: number;
  lastStudyDate: string;     // ISO date
}

// ==================== COMPONENT PROPS ====================

export interface FlashcardProps {
  data: FlashcardData;
  onNext: () => void;
}

export interface QuizQuestionProps {
  data: QuizQuestionData;
  onAnswer: (isCorrect: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
}