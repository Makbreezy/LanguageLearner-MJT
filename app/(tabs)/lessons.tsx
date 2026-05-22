// app/(tabs)/lessons.tsx
import React from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import type { Lesson } from '../src/types';
import { LESSONS, CATEGORIES } from '../src/data/spanishLessons';
import { COLORS, SIZES, SPACING } from '../src/constants/theme';
import type { ReactElement } from 'react';

export default function LessonsScreen(): ReactElement {
  const router = useRouter();

  const getDifficultyColor = (difficulty: Lesson['difficulty']): string => {
    switch (difficulty) {
      case 'Beginner': return COLORS.primary;
      case 'Intermediate': return COLORS.accent;
      case 'Advanced': return COLORS.danger;
      default: return COLORS.textLight;
    }
  };

  const renderLesson = ({ item }: { item: Lesson }) => {
    const category = CATEGORIES.find((c) => c.id === item.categoryId);
    
    return (
      <TouchableOpacity
        style={styles.lessonCard}
        onPress={() => router.push(`./lesson/${item.id}`)}
      >
        <View style={styles.lessonHeader}>
          <Text style={styles.lessonTitle}>{item.title}</Text>
          <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(item.difficulty) }]}>
            <Text style={styles.difficultyText}>{item.difficulty}</Text>
          </View>
        </View>
        <Text style={styles.lessonDescription}>{item.description}</Text>
        <View style={styles.lessonMeta}>
          <Text style={styles.metaText}>
            <Ionicons name="layers" size={14} color={COLORS.textLight} /> {item.flashcards.length} cards
          </Text>
          <Text style={styles.metaText}>
            <Ionicons name="help-circle" size={14} color={COLORS.textLight} /> {item.quiz.length} questions
          </Text>
          {category && (
            <Text style={[styles.metaText, { color: category.color }]}>
              <Ionicons name={category.icon as any} size={14} color={category.color} /> {category.name}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Lessons</Text>
        <Text style={styles.headerSubtitle}>{LESSONS.length} lessons available</Text>
      </View>
      
      <FlatList
        data={LESSONS}
        renderItem={renderLesson}
        keyExtractor={(item: Lesson) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SPACING.lg, paddingTop: SPACING.xl * 2, backgroundColor: COLORS.secondary },
  headerTitle: { fontSize: SIZES.xxlarge, fontWeight: 'bold', color: 'white' },
  headerSubtitle: { fontSize: SIZES.medium, color: 'rgba(255,255,255,0.8)', marginTop: SPACING.xs },
  list: { padding: SPACING.lg, gap: SPACING.md },
  lessonCard: {
    backgroundColor: COLORS.card, padding: SPACING.lg, borderRadius: 16, marginBottom: SPACING.md,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3,
  },
  lessonHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.sm },
  lessonTitle: { fontSize: SIZES.large, fontWeight: '600', color: COLORS.text, flex: 1 },
  difficultyBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 4, borderRadius: 8 },
  difficultyText: { color: 'white', fontSize: SIZES.small, fontWeight: '600' },
  lessonDescription: { fontSize: SIZES.medium, color: COLORS.textLight, marginBottom: SPACING.md },
  lessonMeta: { flexDirection: 'row', gap: SPACING.lg },
  metaText: { fontSize: SIZES.small, color: COLORS.textLight },
});