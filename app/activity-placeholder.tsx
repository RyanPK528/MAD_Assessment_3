import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/common-components';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ActivityPlaceholderScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#000' : '#F9F9F9',
    },
    safeArea: {
      flex: 1,
    },
    scrollContent: {
      flex: 1,
      paddingHorizontal: 20,
      paddingVertical: 40,
      justifyContent: 'center',
      alignItems: 'center',
    },
    icon: {
      fontSize: 80,
      marginBottom: 24,
      textAlign: 'center',
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      textAlign: 'center',
      marginBottom: 16,
    },
    subtitle: {
      fontSize: 18,
      fontWeight: '600',
      color: isDark ? '#CCC' : '#666',
      textAlign: 'center',
      marginBottom: 32,
      lineHeight: 26,
    },
    description: {
      fontSize: 16,
      color: isDark ? '#AAA' : '#777',
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: 40,
    },
    buttonContainer: {
      width: '100%',
      maxWidth: 300,
      gap: 12,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.icon}>🚧</Text>

        <Text style={styles.title}>Activities Coming Soon</Text>

        <Text style={styles.subtitle}>
          STEMM Lab Activities Are Under Development
        </Text>

        <Text style={styles.description}>
          We&apos;re working hard to create engaging, interactive STEMM activities that will transform real-world physical tasks into gamified learning experiences.{'\n\n'}
          Check back soon for exciting physics, chemistry, biology, engineering, medicine, and computer science challenges!
        </Text>

        <View style={styles.buttonContainer}>
          <Button
            title="🏠 Back to Dashboard"
            onPress={() => router.push('/(tabs)')}
          />
          <Button
            title="📋 View All Activities"
            onPress={() => router.push('/(tabs)/activities')}
            variant="secondary"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}