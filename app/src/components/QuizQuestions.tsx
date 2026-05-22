// src/components/QuizQuestion.tsx
import React, { useState, useCallback,type ReactElement } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { QuizQuestionProps } from '../types';
import { COLORS, SIZES, SPACING } from '../constants/theme';

export default function QuizQuestion({ 
  data, 
  onAnswer, 
  questionNumber, 
  totalQuestions 
}: QuizQuestionProps): ReactElement {
  
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);

  const handleSelect = useCallback((index: number): void => {
    if (hasAnswered) return;
    
    setSelectedOption(index);
    setHasAnswered(true);
    
    setTimeout(() => {
      onAnswer(index === data.correct);
      setSelectedOption(null);
      setHasAnswered(false);
    }, 1500);
  }, [hasAnswered, data.correct, onAnswer]);

  const getOptionStyle = (index: number) => {
    if (!hasAnswered) return styles.option;
    if (index === data.correct) return [styles.option, styles.correctOption];
    if (index === selectedOption && index !== data.correct) return [styles.option, styles.wrongOption];
    return [styles.option, styles.disabledOption];
  };

  const progressPercent = (questionNumber / totalQuestions) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>Question {questionNumber} of {totalQuestions}</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
        </View>
      </View>

      <Text style={styles.question}>{data.question}</Text>

      <View style={styles.optionsContainer}>
        {data.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={getOptionStyle(index)}
            onPress={() => handleSelect(index)}
            disabled={hasAnswered}
          >
            <Text style={[
              styles.optionText,
              hasAnswered && index === data.correct && styles.correctText,
              hasAnswered && index === selectedOption && index !== data.correct && styles.wrongText,
            ]}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {hasAnswered && (
        <Text style={styles.feedback}>
          {selectedOption === data.correct ? '✅ Correct!' : '❌ Wrong!'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: SPACING.lg },
  progressContainer: { marginBottom: SPACING.lg },
  progressText: { fontSize: SIZES.small, color: COLORS.textLight, marginBottom: SPACING.sm },
  progressBar: { height: 6, backgroundColor: COLORS.border, borderRadius: 3 },
  progressFill: { height: '100%', backgroundColor: COLORS.secondary, borderRadius: 3 },
  question: { fontSize: SIZES.xlarge, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.xl, lineHeight: SIZES.xlarge * 1.3 },
  optionsContainer: { gap: SPACING.md },
  option: { backgroundColor: COLORS.card, padding: SPACING.lg, borderRadius: 12, borderWidth: 2, borderColor: COLORS.border },
  optionText: { fontSize: SIZES.large, color: COLORS.text },
  correctOption: { backgroundColor: 'rgba(76,175,80,0.1)', borderColor: COLORS.primary },
  wrongOption: { backgroundColor: 'rgba(244,67,54,0.1)', borderColor: COLORS.danger },
  disabledOption: { opacity: 0.5 },
  correctText: { color: COLORS.primary, fontWeight: 'bold' },
  wrongText: { color: COLORS.danger, fontWeight: 'bold' },
  feedback: { marginTop: SPACING.lg, fontSize: SIZES.large, textAlign: 'center', fontWeight: '600' },
});