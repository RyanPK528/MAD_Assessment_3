import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AppProvider, useAppContext } from '@/context/app-context';
import { useEffect, useRef } from 'react';
import i18n from '@/i18n';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootLayoutContent() {
  const colorScheme = useColorScheme();
  const { hasSeenSplash, currentTeam, settings } = useAppContext();
  const navigationAttempted = useRef(false);

  useEffect(() => {
    i18n.changeLanguage(settings.language);
  }, [settings.language]);

  useEffect(() => {
    // Delay navigation to allow router to fully initialize
    const timeout = setTimeout(() => {
      if (!navigationAttempted.current) {
        navigationAttempted.current = true;
        if (hasSeenSplash) {
          if (currentTeam) {
            router.replace('/(tabs)');
          } else {
            router.replace('/team-setup');
          }
        } else {
          router.replace('/splash');
        }
      }
    }, 50);

    return () => clearTimeout(timeout);
  }, [hasSeenSplash, currentTeam]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="splash" options={{ headerShown: false }} />
        <Stack.Screen name="team-setup" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="activity-overview"
          options={{
            title: 'Activity Overview',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="activity-running"
          options={{
            title: 'Activity Running',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="activity-results"
          options={{
            title: 'Results',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="reflection-feedback"
          options={{
            title: 'Reflection',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootLayoutContent />
    </AppProvider>
  );
}
