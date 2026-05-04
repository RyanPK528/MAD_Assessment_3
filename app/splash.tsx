import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useAppContext } from '@/context/app-context';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function SplashScreen() {
  const { currentTeam } = useAppContext();
  const { t } = useTranslation();
  const colorScheme = useColorScheme();

  useEffect(() => {
    const handleNavigation = () => {
      if (currentTeam) {
        router.replace('/(tabs)');
      } else {
        router.replace('/team-setup');
      }
    };

    const timer = setTimeout(() => {
      handleNavigation();
    }, 2500);

    return () => clearTimeout(timer);
  }, [currentTeam]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colorScheme === 'dark' ? '#000' : '#fff',
    },
    logoContainer: {
      alignItems: 'center',
      marginBottom: 30,
    },
    logoText: {
      fontSize: 48,
      marginBottom: 10,
    },
    title: {
      fontSize: 32,
      fontWeight: '700',
      color: '#007AFF',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 14,
      color: '#666',
      marginTop: 10,
      textAlign: 'center',
      maxWidth: '80%',
    },
    loadingContainer: {
      marginTop: 30,
      alignItems: 'center',
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>🔬</Text>
        <Text style={styles.title}>{t('splash.title')}</Text>
        <Text style={styles.subtitle}>{t('splash.subtitle')}</Text>
      </View>
      
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    </View>
  );
}
