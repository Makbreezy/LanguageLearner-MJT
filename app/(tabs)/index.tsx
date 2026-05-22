// app/(tabs)/index.tsx
import React, { useState, useEffect, useCallback, type ReactElement } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import type { Category, Lesson } from '../src/types';
import { CATEGORIES, LESSONS } from '../src/data/spanishLessons';
import { loadCompletedLessons, loadQuizScores, loadStreak } from '../src/utils/storage';
import { COLORS, SIZES, SPACING } from '../src/constants/theme';

export default function HomeScreen(): ReactElement {
  const router = useRouter();
  
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [quizScores, setQuizScores] = useState<Record<string, number>>({});
  const [streak, setStreak] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect((): void => {
    const loadData = async (): Promise<void> => {
      const [completed, scores, userStreak] = await Promise.all([
        loadCompletedLessons(),
        loadQuizScores(),
        loadStreak(),
      ]);
      setCompletedLessons(completed);
      setQuizScores(scores);
      setStreak(userStreak);
      setIsLoading(false);
    };
    loadData();
  }, []);

  const totalLessons = LESSONS.length;
  const completedCount = completedLessons.length;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const nextLesson = LESSONS.find((l: Lesson) => !completedLessons.includes(l.id));

  const renderCategory = useCallback(({ item }: { item: Category }) => {
    const lessonCount = LESSONS.filter((l: Lesson) => l.categoryId === item.id).length;
    
    return (
      <TouchableOpacity
        style={[styles.categoryCard, { backgroundColor: item.color }]}
        onPress={() => router.push(`./category/${item.id}`)}
      >
        <Ionicons name={item.icon as any} size={32} color="white" />
        <Text style={styles.categoryName}>{item.name}</Text>
        <Text style={styles.categoryCount}>{lessonCount} lessons</Text>
      </TouchableOpacity>
    );
  }, [router]);

  const handleRandomLesson = useCallback((): void => {
    const available = LESSONS.filter((l: Lesson) => !completedLessons.includes(l.id));
    if (available.length > 0) {
      const random = available[Math.floor(Math.random() * available.length)];
      router.push(`./lesson/${random.id}`);
    }
  }, [completedLessons, router]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading your progress...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.greeting}>¡Hola! 👋</Text>
        <Text style={styles.subtitle}>Ready to learn Spanish?</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{progressPercent}%</Text>
          <Text style={styles.statLabel}>Complete</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{completedCount}</Text>
          <Text style={styles.statLabel}>Lessons Done</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>🔥 {streak}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Categories</Text>
      <FlatList
        data={CATEGORIES}
        renderItem={renderCategory}
        keyExtractor={(item: Category) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesList}
      />

      {nextLesson && (
        <View style={styles.continueSection}>
          <Text style={styles.sectionTitle}>Continue Learning</Text>
          <TouchableOpacity 
            style={styles.continueCard}
            onPress={() => router.push(`./lesson/${nextLesson.id}`)}
          >
            <View>
              <Text style={styles.continueTitle}>Next Up</Text>
              <Text style={styles.continueLesson}>{nextLesson.title}</Text>
              <Text style={styles.continueDifficulty}>{nextLesson.difficulty}</Text>
            </View>
            <Ionicons name="arrow-forward-circle" size={40} color={COLORS.secondary} />
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActions}>
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: COLORS.secondary }]}
          onPress={() => router.push('/progress')}
        >
          <Ionicons name="stats-chart" size={24} color="white" />
          <Text style={styles.actionText}>View Progress</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: COLORS.accent }]}
          onPress={handleRandomLesson}
        >
          <Ionicons name="shuffle" size={24} color="white" />
          <Text style={styles.actionText}>Random Lesson</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  loadingText: { fontSize: SIZES.large, color: COLORS.textLight },
  header: { padding: SPACING.lg, paddingTop: SPACING.xl * 2, backgroundColor: COLORS.secondary },
  greeting: { fontSize: SIZES.xxlarge, fontWeight: 'bold', color: 'white' },
  subtitle: { fontSize: SIZES.large, color: 'rgba(255,255,255,0.8)', marginTop: SPACING.sm },
  statsContainer: {
    flexDirection: 'row', justifyContent: 'space-around', padding: SPACING.lg,
    backgroundColor: COLORS.card, margin: SPACING.lg, borderRadius: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3,
  },
  statBox: { alignItems: 'center' },
  statNumber: { fontSize: SIZES.xlarge, fontWeight: 'bold', color: COLORS.text },
  statLabel: { fontSize: SIZES.small, color: COLORS.textLight, marginTop: SPACING.xs },
  sectionTitle: { fontSize: SIZES.large, fontWeight: '600', color: COLORS.text, marginHorizontal: SPACING.lg, marginTop: SPACING.lg, marginBottom: SPACING.md },
  categoriesList: { paddingHorizontal: SPACING.lg, gap: SPACING.md },
  categoryCard: { width: 140, height: 140, borderRadius: 16, padding: SPACING.md, justifyContent: 'flex-end', marginRight: SPACING.md },
  categoryName: { color: 'white', fontSize: SIZES.large, fontWeight: '600', marginTop: SPACING.sm },
  categoryCount: { color: 'rgba(255,255,255,0.7)', fontSize: SIZES.small },
  continueSection: { marginTop: SPACING.md },
  continueCard: {
    backgroundColor: COLORS.card, marginHorizontal: SPACING.lg, padding: SPACING.lg, borderRadius: 16,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3,
  },
  continueTitle: { fontSize: SIZES.small, color: COLORS.textLight, textTransform: 'uppercase', letterSpacing: 1 },
  continueLesson: { fontSize: SIZES.large, fontWeight: '600', color: COLORS.text, marginTop: SPACING.xs },
  continueDifficulty: { fontSize: SIZES.small, color: COLORS.secondary, marginTop: SPACING.xs },
  quickActions: { flexDirection: 'row', paddingHorizontal: SPACING.lg, gap: SPACING.md, marginBottom: SPACING.xl },
  actionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: SPACING.md, borderRadius: 12, gap: SPACING.sm },
  actionText: { color: 'white', fontWeight: '600', fontSize: SIZES.medium },
});