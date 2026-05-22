// src/data/spanishLessons.ts
import type { Category, Lesson } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'basics', name: 'Basics', icon: 'home', color: '#4CAF50' },
  { id: 'food', name: 'Food & Dining', icon: 'restaurant', color: '#FF9800' },
  { id: 'travel', name: 'Travel', icon: 'airplane', color: '#2196F3' },
  { id: 'grammar', name: 'Grammar', icon: 'book', color: '#9C27B0' },
];

export const LESSONS: Lesson[] = [
  {
    id: 'basics-1',
    categoryId: 'basics',
    title: 'Greetings',
    description: 'Learn essential Spanish greetings',
    difficulty: 'Beginner',
    flashcards: [
      { id: 1, word: 'Hola', translation: 'Hello', pronunciation: 'OH-lah', example: 'Hola, ¿cómo estás?' },
      { id: 2, word: 'Buenos días', translation: 'Good morning', pronunciation: 'BWEH-nos DEE-as', example: 'Buenos días, señor.' },
      { id: 3, word: 'Gracias', translation: 'Thank you', pronunciation: 'GRAH-syahs', example: 'Gracias por tu ayuda.' },
      { id: 4, word: 'Por favor', translation: 'Please', pronunciation: 'por fah-VOR', example: 'Un café, por favor.' },
      { id: 5, word: 'Adiós', translation: 'Goodbye', pronunciation: 'ah-DYOS', example: 'Adiós, hasta mañana.' },
    ],
    quiz: [
      { id: 1, question: 'How do you say "Hello" in Spanish?', options: ['Adiós', 'Hola', 'Gracias', 'Por favor'], correct: 1 },
      { id: 2, question: 'What does "Buenos días" mean?', options: ['Good night', 'Good morning', 'Goodbye', 'Thank you'], correct: 1 },
      { id: 3, question: 'Which phrase means "Thank you"?', options: ['Por favor', 'Hola', 'Gracias', 'Adiós'], correct: 2 },
    ],
  },
  {
    id: 'food-1',
    categoryId: 'food',
    title: 'Common Foods',
    description: 'Essential food vocabulary',
    difficulty: 'Beginner',
    flashcards: [
      { id: 1, word: 'Pan', translation: 'Bread', pronunciation: 'pahn', example: 'Quiero pan fresco.' },
      { id: 2, word: 'Agua', translation: 'Water', pronunciation: 'AH-gwah', example: 'Un vaso de agua, por favor.' },
      { id: 3, word: 'Café', translation: 'Coffee', pronunciation: 'kah-FEH', example: 'Me gusta el café caliente.' },
      { id: 4, word: 'Manzana', translation: 'Apple', pronunciation: 'mahn-SAH-nah', example: 'Como una manzana al día.' },
    ],
    quiz: [
      { id: 1, question: 'What is "Pan"?', options: ['Water', 'Bread', 'Coffee', 'Apple'], correct: 1 },
      { id: 2, question: 'How do you say "Water"?', options: ['Café', 'Pan', 'Agua', 'Manzana'], correct: 2 },
    ],
  },
  {
    id: 'travel-1',
    categoryId: 'travel',
    title: 'At the Airport',
    description: 'Navigate airports with confidence',
    difficulty: 'Intermediate',
    flashcards: [
      { id: 1, word: 'Boleto', translation: 'Ticket', pronunciation: 'boh-LEH-toh', example: 'Mi boleto de avión.' },
      { id: 2, word: 'Aeropuerto', translation: 'Airport', pronunciation: 'ah-eh-ro-PWEHR-toh', example: 'El aeropuerto está lejos.' },
      { id: 3, word: 'Equipaje', translation: 'Luggage', pronunciation: 'eh-kee-PAH-heh', example: 'Mi equipaje es pesado.' },
    ],
    quiz: [
      { id: 1, question: 'Where does "Aeropuerto" refer to?', options: ['Train station', 'Airport', 'Hotel', 'Restaurant'], correct: 1 },
    ],
  },
  {
    id: 'grammar-1',
    categoryId: 'grammar',
    title: 'Present Tense Verbs',
    description: 'Master regular -ar verbs',
    difficulty: 'Advanced',
    flashcards: [
      { id: 1, word: 'Hablar', translation: 'To speak', pronunciation: 'ah-BLAR', example: 'Yo hablo español.' },
      { id: 2, word: 'Comer', translation: 'To eat', pronunciation: 'koh-MEHR', example: 'Él come pizza.' },
      { id: 3, word: 'Vivir', translation: 'To live', pronunciation: 'vee-VEER', example: 'Nosotros vivimos aquí.' },
    ],
    quiz: [
      { id: 1, question: 'What does "Hablar" mean?', options: ['To eat', 'To live', 'To speak', 'To run'], correct: 2 },
    ],
  },
];

export function getLessonsByCategory(categoryId: string): Lesson[] {
  return LESSONS.filter((l) => l.categoryId === categoryId);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === lessonId);
}