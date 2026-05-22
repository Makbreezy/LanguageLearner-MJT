// app/(tabs)/progress.tsx
import React, { useState, useEffect, type ReactElement } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import type { Lesson } from '../src/types';
import { LESSONS, CATEGORIES } from '../src/data/spanishLessons';
import { loadCompletedLessons, loadQuizScores } from '../src/utils/storage';
import { COLORS, SIZES, SPACING } from '../src/constants/theme';

export default function ProgressScreen(): ReactElement {
  const router = useRouter();
  const [completed, setCompleted] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect((): void => {
    const fetchData = async (): Promise<void> => {
      const [completedData, scoresData] = await Promise.all([
        loadCompletedLessons(),
        loadQuizScores(),
      ]);
      setCompleted(completedData);
      setScores(scoresData);
    };
    fetchData();
  }, []);

  const getScoreColor = (score: number): string => {
    if (score >= 80) return COLORS.primary;
    if (score >= 60) return COLORS.accent;
    return COLORS.danger;
  };

  const getScoreLabel = (score: number): string => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Great';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Pass';
    return 'Needs Practice';
  };

  const totalLessons = LESSONS.length;
  const completedCount = completed.length;
  const overallPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  // Category progress
  const categories = ['basics', 'food', 'travel', 'grammar'] as const;
  type CategoryKey = typeof categories[number];
  
  const categoryProgress: Record<CategoryKey, { total: number; completed: number }> = {
    basics: { total: 0, completed: 0 },
    food: { total: 0, completed: 0 },
    travel: { total: 0, completed: 0 },
    grammar: { total: 0, completed: 0 },
  };

  LESSONS.forEach((lesson: Lesson) => {
    const cat = lesson.categoryId as CategoryKey;
    if (categoryProgress[cat]) {
      categoryProgress[cat].total += 1;
      if (completed.includes(lesson.id)) {
        categoryProgress[cat].completed += 1;
      }
    }
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Progress</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{overallPercent}%</Text>
            <Text style={styles.statLabel}>Overall</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{completedCount}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{Object.keys(scores).length}</Text>
            <Text style={styles.statLabel}>Quizzes</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Lesson History</Text>
        {LESSONS.map((lesson: Lesson) => {
          const isCompleted = completed.includes(lesson.id);
          const score = scores[lesson.id];
          
          return (
            <TouchableOpacity 
              key={lesson.id} 
              style={styles.lessonRow}
              onPress={() => !isCompleted && router.push(`./lesson/${lesson.id}`)}
            >
              <View style={styles.lessonInfo}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                <Text style={styles.lessonCategory}>
                  {lesson.categoryId.charAt(0).toUpperCase() + lesson.categoryId.slice(1)} • {lesson.difficulty}
                </Text>
              </View>
              
              <View style={styles.lessonStatus}>
                {isCompleted ? (
                  <>
                    <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
                    {score !== undefined && (
                      <View style={[styles.scoreBadge, { backgroundColor: getScoreColor(score) }]}>
                        <Text style={styles.scoreText}>{score}%</Text>
                      </View>
                    )}
                  </>
                ) : (
                  <Text style={styles.pendingText}>Start →</Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}

        <Text style={styles.sectionTitle}>By Category</Text>
        {(Object.entries(categoryProgress) as [CategoryKey, typeof categoryProgress[CategoryKey]][]).map(
          ([cat, progress]) => {
            const percent = progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0;
            const category = CATEGORIES.find((c) => c.id === cat);
            
            return (
              <View key={cat} style={styles.categoryProgress}>
                <View style={styles.categoryHeader}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.sm }}>
                    {category && <Ionicons name={category.icon as any} size={18} color={category.color} />}
                    <Text style={styles.categoryName}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </Text>
                  </View>
                  <Text style={[styles.categoryPercent, { color: category?.color || COLORS.text }]}>
                    {percent}%
                  </Text>
                </View>
                <View style={styles.categoryBar}>
                  <View style={[styles.categoryFill, { width: `${percent}%`, backgroundColor: category?.color || COLORS.secondary }]} />
                </View>
                <Text style={styles.categoryDetail}>
                  {progress.completed} of {progress.total} lessons
                </Text>
              </View>
            );
          }
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SPACING.lg, paddingTop: SPACING.xl * 2, backgroundColor: COLORS.secondary },
  headerTitle: { fontSize: SIZES.xxlarge, fontWeight: 'bold', color: 'white' },
  content: { padding: SPACING.lg },
  statsGrid: { flexDirection: 'row', gap: SPACING.md, marginBottom: SPACING.lg },
  statCard: { flex: 1, backgroundColor: COLORS.card, padding: SPACING.lg, borderRadius: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  statNumber: { fontSize: SIZES.xxlarge, fontWeight: 'bold', color: COLORS.secondary },
  statLabel: { fontSize: SIZES.small, color: COLORS.textLight, marginTop: SPACING.xs, textAlign: 'center' },
  sectionTitle: { fontSize: SIZES.large, fontWeight: '600', color: COLORS.text, marginTop: SPACING.lg, marginBottom: SPACING.md },
  lessonRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.card, padding: SPACING.md, borderRadius: 12, marginBottom: SPACING.sm },
  lessonInfo: { flex: 1 },
  lessonTitle: { fontSize: SIZES.medium, fontWeight: '600', color: COLORS.text },
  lessonCategory: { fontSize: SIZES.small, color: COLORS.textLight, marginTop: 2 },
  lessonStatus: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  scoreBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 4, borderRadius: 8 },
  scoreText: { color: 'white', fontSize: SIZES.small, fontWeight: 'bold' },
  pendingText: { color: COLORS.secondary, fontSize: SIZES.medium, fontWeight: '600' },
  categoryProgress: { marginBottom: SPACING.md },
  categoryHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.sm },
  categoryName: { fontSize: SIZES.medium, color: COLORS.text },
  categoryPercent: { fontSize: SIZES.medium, fontWeight: '600' },
  categoryBar: { height: 8, backgroundColor: COLORS.border, borderRadius: 4 },
  categoryFill: { height: '100%', borderRadius: 4 },
  categoryDetail: { fontSize: SIZES.small, color: COLORS.textLight, marginTop: SPACING.xs },
});