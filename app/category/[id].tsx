// app/category/[id].tsx
import React from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import type { Lesson } from '../src/types';
import { CATEGORIES, getLessonsByCategory } from '../src/data/spanishLessons';
import { COLORS, SIZES, SPACING } from '../src/constants/theme';
import type { ReactElement } from 'react';

export default function CategoryScreen(): ReactElement {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  
  const category = CATEGORIES.find((c) => c.id === id);
  const lessons: Lesson[] = getLessonsByCategory(id);

  if (!category) {
    return (
      <View style={styles.errorContainer}>
        <Text>Category not found</Text>
      </View>
    );
  }

  const getDifficultyColor = (difficulty: Lesson['difficulty']): string => {
    switch (difficulty) {
      case 'Beginner': return COLORS.primary;
      case 'Intermediate': return COLORS.accent;
      case 'Advanced': return COLORS.danger;
      default: return COLORS.textLight;
    }
  };

  const renderLesson = ({ item }: { item: Lesson }) => (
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
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: category.color }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{category.name}</Text>
        <View style={styles.spacer} />
      </View>
      
      <FlatList
        data={lessons}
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
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.lg, paddingTop: SPACING.xl * 2 },
  headerTitle: { fontSize: SIZES.xlarge, fontWeight: 'bold', color: 'white' },
  spacer: { width: 28 },
  list: { padding: SPACING.lg, gap: SPACING.md },
  lessonCard: { backgroundColor: COLORS.card, padding: SPACING.lg, borderRadius: 16, marginBottom: SPACING.md, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  lessonHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.sm },
  lessonTitle: { fontSize: SIZES.large, fontWeight: '600', color: COLORS.text, flex: 1 },
  difficultyBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 4, borderRadius: 8 },
  difficultyText: { color: 'white', fontSize: SIZES.small, fontWeight: '600' },
  lessonDescription: { fontSize: SIZES.medium, color: COLORS.textLight, marginBottom: SPACING.md },
  lessonMeta: { flexDirection: 'row', gap: SPACING.lg },
  metaText: { fontSize: SIZES.small, color: COLORS.textLight },
});