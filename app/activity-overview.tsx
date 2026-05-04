import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useLocalSearchParams, router } from 'expo-router';
import { ACTIVITIES } from '@/constants/activities';
import { useAppContext } from '@/context/app-context';
import { Button, Badge } from '@/components/ui/common-components';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ActivityOverviewScreen() {
  const { t } = useTranslation();
  const { activityId } = useLocalSearchParams<{ activityId: string }>();
  const { getSubmissionsByActivity } = useAppContext();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const activity = ACTIVITIES.find((a) => a.id === activityId);
  const submissions = activity ? getSubmissionsByActivity(activity.id) : [];
  const maxScore = submissions.length > 0 ? Math.max(...submissions.map((s) => s.score)) : 0;
  
  const key = activity ? `activityData.${activity.translationKey}` : '';

  const name = activity ? t(`${key}.name`) : '';
  const description = activity ? t(`${key}.description`) : '';

  const materialsRaw = activity ? t(`${key}.materials`, { returnObjects: true }) : [];
  const instructionsRaw = activity ? t(`${key}.instructions`, { returnObjects: true }) : [];

  const materials = Array.isArray(materialsRaw) ? materialsRaw : [];
  const instructions = Array.isArray(instructionsRaw) ? instructionsRaw : [];

  const handleStartActivity = () => {
    // Redirect to placeholder page instead of starting actual activity
    router.push('/activity-placeholder');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#000' : '#F9F9F9',
    },
    safeArea: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 16,
      paddingBottom: 20,
    },
    header: {
      alignItems: 'center',
      marginVertical: 24,
    },
    icon: {
      fontSize: 64,
      marginBottom: 12,
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 8,
      textAlign: 'center',
    },
    description: {
      fontSize: 14,
      color: isDark ? '#999' : '#666',
      textAlign: 'center',
      marginBottom: 12,
    },
    badgesContainer: {
      flexDirection: 'row',
      gap: 8,
      justifyContent: 'center',
      marginBottom: 12,
      flexWrap: 'wrap',
    },
    section: {
      marginBottom: 20,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 12,
    },
    infoGrid: {
      flexDirection: 'row',
      gap: 12,
      marginBottom: 12,
    },
    infoBox: {
      flex: 1,
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 8,
      padding: 12,
      alignItems: 'center',
    },
    infoLabel: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
      marginBottom: 4,
    },
    infoValue: {
      fontSize: 18,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
    },
    list: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 8,
      padding: 12,
      marginBottom: 12,
    },
    listItem: {
      flexDirection: 'row',
      paddingVertical: 8,
      paddingHorizontal: 8,
    },
    listNumber: {
      fontSize: 14,
      fontWeight: '600',
      color: '#007AFF',
      marginRight: 12,
      minWidth: 24,
    },
    listText: {
      fontSize: 14,
      color: isDark ? '#FFF' : '#000',
      flex: 1,
    },
    previousAttemptsCard: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 8,
      padding: 12,
      marginBottom: 12,
    },
    attemptItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#E5E5EA',
    },
    attemptItemLast: {
      borderBottomWidth: 0,
    },
    attemptLabel: {
      fontSize: 13,
      color: isDark ? '#999' : '#666',
    },
    attemptScore: {
      fontSize: 14,
      fontWeight: '700',
      color: '#34C759',
    },
    buttonContainer: {
      gap: 8,
      marginTop: 24,
    },
    disabledText: {
      fontSize: 13,
      color: isDark ? '#FF6B6B' : '#FF3B30',
      marginTop: 12,
      textAlign: 'center',
    },
  });

  if (!activity) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 16, color: isDark ? '#FFF' : '#000' }}>
            {t('activityOverview.activityNotFound')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.icon}>{activity.icon}</Text>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.description}>{description}</Text>

          <View style={styles.badgesContainer}>
            <Badge label={t(`difficulty.${activity.difficulty}`)} variant="warning" />
            <Badge label={t(`activityCategories.${activity.category}`)} variant="primary" />
          </View>
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>{t('activityOverview.duration')}</Text>
            <Text style={styles.infoValue}>{activity.estimatedDuration}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>{t('activityOverview.attemptsLeft')}</Text>
            <Text style={styles.infoValue}>
              {Math.max(0, activity.maxAttempts - submissions.length)}
            </Text>
          </View>
          {maxScore > 0 && (
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>{t('activityOverview.bestScore')}</Text>
              <Text style={styles.infoValue}>{maxScore}</Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('activityOverview.requiredMaterials')}</Text>
          <View style={styles.list}>
            {materials.map((material, index) => (
              <View key={index} style={styles.listItem}>
                <Text style={styles.listNumber}>•</Text>
                <Text style={styles.listText}>{material}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('activityOverview.instructions')}</Text>
          <View style={styles.list}>
            {instructions.map((instruction, index) => (
              <View key={index} style={styles.listItem}>
                <Text style={styles.listNumber}>{index + 1}.</Text>
                <Text style={styles.listText}>{instruction}</Text>
              </View>
            ))}
          </View>
        </View>

        {submissions.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('activityOverview.previousAttempts')}</Text>
            <View style={styles.previousAttemptsCard}>
              {submissions.map((submission, index) => (
                <View
                  key={submission.id}
                  style={[
                    styles.attemptItem,
                    index === submissions.length - 1 && styles.attemptItemLast,
                  ]}
                >
                  <Text style={styles.attemptLabel}>
                    {t('activityOverview.previousAttempts')} #{submission.attemptNumber}
                  </Text>
                  <Text style={styles.attemptScore}>{t('home.score')}: {submission.score}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.buttonContainer}>
          <Button
            title={t('activityOverview.previewActivity')}
            onPress={handleStartActivity}
          />
          <Button
            title={t('common.back')}
            onPress={() => router.back()}
            variant="secondary"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
