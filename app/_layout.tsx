// app/_layout.tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';


import {type ReactElement} from 'react';
export default function RootLayout(): ReactElement {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,          // Hide default headers (we build custom ones)
          contentStyle: { backgroundColor: '#F5F5F5' },
        }}
      >
        {/* (tabs) is a group—Expo Router handles it automatically */}
        <Stack.Screen name="(tabs)" />
        
        {/* Dynamic routes */}
        <Stack.Screen 
          name="lesson/[id]" 
          options={{ animation: 'slide_from_right' }} 
        />
        <Stack.Screen 
          name="category/[id]" 
          options={{ animation: 'slide_from_right' }} 
        />
        
        {/* 404 fallback */}
        <Stack.Screen name="+not-found" />
      </Stack>
    </>
  );
}