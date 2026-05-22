// app/lesson/[id].tsx
import React, { useState, useCallback, type ReactElement } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import type { Lesson } from '../../src/types';
//import Flashcard from '../../src/components/Flashcard';
import QuizQuestion from '../../src/components/QuizQuestions';
import { getLessonById } from '../../src/data/spanishLessons';
import { saveCompletedLesson, saveQuizScore, updateStreak } from '../../src/utils/storage';
import { COLORS, SIZES, SPACING } from '../../src/constants/theme';
import Flashcard from '../../src/components/Flashcard';

type LessonMode = 'flashcards' | 'quiz' | 'complete';

export default function LessonDetailScreen(): ReactElement {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  
  const lesson: Lesson | undefined = getLessonById(id);

  // Guard: invalid lesson ID
  if (!lesson) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Lesson "{id}" not found</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.errorButton}>← Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [mode, setMode] = useState<LessonMode>('flashcards');
  const [quizScore, setQuizScore] = useState<number>(0);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);

  const flashcardProgress = ((currentCardIndex + 1) / lesson.flashcards.length) * 100;
  const quizProgress = ((currentQuestion + 1) / lesson.quiz.length) * 100;

  const handleNextCard = useCallback((): void => {
    if (currentCardIndex < lesson.flashcards.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      setMode('quiz');
    }
  }, [currentCardIndex, lesson.flashcards.length]);

  const handleQuizAnswer = useCallback((isCorrect: boolean): void => {
    if (isCorrect) setQuizScore((prev) => prev + 1);
    
    if (currentQuestion < lesson.quiz.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      finishLesson();
    }
  }, [currentQuestion, lesson.quiz.length]);

  const finishLesson = useCallback(async (): Promise<void> => {
    const percentage = Math.round((quizScore / lesson.quiz.length) * 100);
    
    await Promise.all([
      saveCompletedLesson(id),
      saveQuizScore(id, percentage),
      updateStreak(),
    ]);
    
    setMode('complete');
  }, [quizScore, lesson.quiz.length, id]);

  const handleRetry = useCallback((): void => {
    setCurrentCardIndex(0);
    setCurrentQuestion(0);
    setQuizScore(0);
    setMode('flashcards');
  }, []);

  // COMPLETE SCREEN
  if (mode === 'complete') {
    const percentage = Math.round((quizScore / lesson.quiz.length) * 100);
    const passed = percentage >= 70;
    
    return (
      <View style={styles.completeContainer}>
        <Ionicons 
          name={passed ? "trophy" : "checkmark-circle"} 
          size={80} 
          color={passed ? COLORS.accent : COLORS.primary} 
        />
        <Text style={styles.completeTitle}>Lesson Complete!</Text>
        <Text style={styles.completeScore}>
          Score: {quizScore}/{lesson.quiz.length} ({percentage}%)
        </Text>
        
        <TouchableOpacity style={styles.homeButton} onPress={() => router.push('/')}>
          <Text style={styles.homeButtonText}>Back to Home</Text>
        </TouchableOpacity>
        
        {!passed && (
          <TouchableOpacity 
            style={[styles.homeButton, styles.retryButton]}
            onPress={handleRetry}
          >
            <Text style={styles.homeButtonText}>Retry Lesson</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  // MAIN LESSON SCREEN
  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.lessonTitle}>{lesson.title}</Text>
        <View style={styles.spacer} />
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[
            styles.progressFill, 
            { width: `${mode === 'flashcards' ? flashcardProgress : 100}%` }
          ]} />
        </View>
        <Text style={styles.progressText}>
          {mode === 'flashcards' 
            ? `Card ${currentCardIndex + 1} of ${lesson.flashcards.length}`
            : `Question ${currentQuestion + 1} of ${lesson.quiz.length}`
          }
        </Text>
      </View>

      {mode === 'flashcards' ? (
        <Flashcard
          data={lesson.flashcards[currentCardIndex]} 
          onNext={handleNextCard}
        />
      ) : (
        <QuizQuestion
          data={lesson.quiz[currentQuestion]}
          onAnswer={handleQuizAnswer}
          questionNumber={currentQuestion + 1}
          totalQuestions={lesson.quiz.length}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  errorText: { fontSize: SIZES.xlarge, color: COLORS.danger, marginBottom: SPACING.md },
  errorButton: { color: COLORS.secondary, fontSize: SIZES.large },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.lg, paddingTop: SPACING.xl, paddingBottom: SPACING.md },
  lessonTitle: { fontSize: SIZES.large, fontWeight: '600', color: COLORS.text },
  spacer: { width: 28 },
  progressContainer: { paddingHorizontal: SPACING.lg, marginBottom: SPACING.md },
  progressBar: { height: 4, backgroundColor: COLORS.border, borderRadius: 2 },
  progressFill: { height: '100%', backgroundColor: COLORS.secondary, borderRadius: 2 },
  progressText: { fontSize: SIZES.small, color: COLORS.textLight, textAlign: 'center', marginTop: SPACING.xs },
  completeContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background, padding: SPACING.xl },
  completeTitle: { fontSize: SIZES.xxlarge, fontWeight: 'bold', color: COLORS.text, marginTop: SPACING.lg },
  completeScore: { fontSize: SIZES.large, color: COLORS.textLight, marginTop: SPACING.sm, marginBottom: SPACING.xl },
  homeButton: { backgroundColor: COLORS.primary, paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md, borderRadius: 30, width: '100%', alignItems: 'center', marginBottom: SPACING.md },
  retryButton: { backgroundColor: COLORS.secondary },
  homeButtonText: { color: 'white', fontSize: SIZES.large, fontWeight: '600' },
});