// src/components/Flashcard.tsx
import React, { useState, useRef, useCallback, type ReactElement } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Animated, 
  StyleSheet,
  Dimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import type { FlashcardProps } from '../types';
import { COLORS, SIZES, SPACING } from '../constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.85;

export default function Flashcard({ data, onNext }: FlashcardProps): ReactElement {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  //const [sound, setSound] = useState<<Audio.Sound | null>(null);
  const flipAnim = useRef(new Animated.Value(0)).current;

  const frontRotation = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backRotation = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 89.9, 90, 180],
    outputRange: [1, 1, 0, 0],
  });

  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 89.9, 90, 180],
    outputRange: [0, 0, 1, 1],
  });

  const handleFlip = useCallback((): void => {
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 0 : 180,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
    setIsFlipped((prev) => !prev);
  }, [isFlipped, flipAnim]);

 /* const playPronunciation = useCallback(async (e: { stopPropagation: () => void }): Promise<void> => {
    e.stopPropagation();
    
    try {
      if (sound) await sound.unloadAsync();
      
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(data.word)}&tl=es&client=tw-ob` },
        { shouldPlay: true }
      );
      
      setSound(newSound);
    } catch (error) {
      console.log('Audio error:', error);
    }
  }, [sound, data.word]);*/

  const handleNext = useCallback((): void => {
    setIsFlipped(false);
    flipAnim.setValue(0);
    onNext();
  }, [flipAnim, onNext]);

  return (
    <View style={styles.container}>
      <Animated.View style={[
        styles.card,
        { transform: [{ rotateY: frontRotation }], opacity: frontOpacity as any }
      ]}>
        <TouchableOpacity onPress={handleFlip} activeOpacity={0.9}>
          <Text style={styles.languageLabel}>SPANISH</Text>
          <Text style={styles.word}>{data.word}</Text>
          
          
          
          <Text style={styles.hint}>Tap card to see translation</Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View style={[
        styles.card,
        styles.cardBack,
        { transform: [{ rotateY: backRotation }], opacity: backOpacity as any }
      ]}>
        <TouchableOpacity onPress={handleFlip} activeOpacity={0.9}>
          <Text style={[styles.languageLabel, styles.lightText]}>ENGLISH</Text>
          <Text style={[styles.translation, styles.lightText]}>{data.translation}</Text>
          <Text style={[styles.pronunciation, styles.lightText]}>{data.pronunciation}</Text>
          <Text style={[styles.example, styles.lightText]}>"{data.example}"</Text>
          <Text style={[styles.hint, styles.lightText]}>Tap to flip back</Text>
        </TouchableOpacity>
      </Animated.View>

      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextText}>Next Card →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginVertical: SPACING.lg },
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 0.7,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backfaceVisibility: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardBack: { position: 'absolute', backgroundColor: COLORS.secondary },
  languageLabel: { fontSize: SIZES.small, color: COLORS.textLight, letterSpacing: 2, marginBottom: SPACING.sm },
  lightText: { color: '#FFFFFF' },
  word: { fontSize: SIZES.xxlarge, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  translation: { fontSize: SIZES.xlarge, fontWeight: 'bold', marginBottom: SPACING.sm },
  pronunciation: { fontSize: SIZES.medium, fontStyle: 'italic', marginBottom: SPACING.md, opacity: 0.8 },
  example: { fontSize: SIZES.medium, textAlign: 'center', marginBottom: SPACING.md, opacity: 0.9 },
  audioButton: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(33,150,243,0.1)',
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: 25, marginBottom: SPACING.md,
  },
  audioText: { marginLeft: SPACING.sm, color: COLORS.secondary, fontSize: SIZES.medium },
  hint: { fontSize: SIZES.small, color: COLORS.textLight, marginTop: SPACING.md },
  nextButton: { marginTop: SPACING.lg, backgroundColor: COLORS.primary, paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md, borderRadius: 30 },
  nextText: { color: COLORS.card, fontSize: SIZES.medium, fontWeight: '600' },
});