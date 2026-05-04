import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/context/app-context';
import { router } from 'expo-router';
import { Button, Badge, ProgressBar } from '@/components/ui/common-components';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ACTIVITIES } from '@/constants/activities';
import { calculateActivityScore } from '@/lib/utils';

export default function ActivityResultsScreen() {
  const { t } = useTranslation();
  const { currentAttempt, getSubmissionsByActivity } = useAppContext();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const activity = currentAttempt
    ? ACTIVITIES.find((a) => a.id === currentAttempt.activityId)
    : null;

  const previousSubmissions = currentAttempt
    ? getSubmissionsByActivity(currentAttempt.activityId)
    : [];

  // Calculate score based on attempt and time
  const timeUsed = currentAttempt && activity
    ? (activity.timeLimit - (currentAttempt.completedAt && currentAttempt.startedAt
        ? Math.floor(
            (currentAttempt.completedAt.getTime() - currentAttempt.startedAt.getTime()) / 1000
          )
        : 0))
    : 0;

  const qualityRating = 85; // Simulated quality rating
  const calculatedScore = currentAttempt && activity
    ? calculateActivityScore(
        activity.maxAttempts,
        currentAttempt.attemptNumber,
        activity.timeLimit - timeUsed,
        activity.timeLimit,
        qualityRating
      )
    : 0;

  const previousBestScore = previousSubmissions.length > 0
    ? Math.max(...previousSubmissions.map((s) => s.score))
    : 0;

  const isImprovement = calculatedScore > previousBestScore;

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
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 8,
    },
    scoreContainer: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 24,
      alignItems: 'center',
      marginBottom: 20,
      borderTopWidth: 4,
      borderTopColor: isImprovement ? '#34C759' : '#007AFF',
    },
    scoreValue: {
      fontSize: 48,
      fontWeight: '700',
      color: isImprovement ? '#34C759' : '#007AFF',
      marginBottom: 4,
    },
    scoreLabel: {
      fontSize: 14,
      color: isDark ? '#999' : '#666',
      marginBottom: 16,
    },
    badge: {
      marginBottom: 12,
    },
    comparisonContainer: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 20,
    },
    comparisonRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#E5E5EA',
    },
    comparisonRowLast: {
      borderBottomWidth: 0,
    },
    comparisonLabel: {
      fontSize: 13,
      color: isDark ? '#999' : '#666',
    },
    comparisonValue: {
      fontSize: 16,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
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
    detailsCard: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#E5E5EA',
    },
    detailRowLast: {
      borderBottomWidth: 0,
    },
    detailLabel: {
      fontSize: 13,
      color: isDark ? '#999' : '#666',
    },
    detailValue: {
      fontSize: 13,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
    },
    buttonContainer: {
      gap: 8,
      marginTop: 20,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>{t('activityResults.attemptComplete')}</Text>
        </View>

        <View style={styles.scoreContainer}>
          <Text style={styles.scoreValue}>{calculatedScore}</Text>
          <Text style={styles.scoreLabel}>{t('activityResults.scoreOutOf')}</Text>

          {isImprovement && previousBestScore > 0 && (
            <>
              <Badge label={t('activityResults.personalBest')} variant="success" />
              <Text
                style={{
                  fontSize: 12,
                  color: '#34C759',
                  marginTop: 8,
                }}
              >
                {t('activityResults.improvedBy', { points: calculatedScore - previousBestScore })}
              </Text>
            </>
          )}
        </View>

        <View style={styles.comparisonContainer}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: '600',
              marginBottom: 12,
              color: isDark ? '#FFF' : '#000',
            }}
          >
            {t('activityResults.comparisonTitle')}
          </Text>
          <View style={styles.comparisonRow}>
            <Text style={styles.comparisonLabel}>{t('activityResults.currentScore')}</Text>
            <Text style={styles.comparisonValue}>{calculatedScore}</Text>
          </View>
          <View style={styles.comparisonRow}>
            <Text style={styles.comparisonLabel}>{t('activityResults.previousBest')}</Text>
            <Text style={styles.comparisonValue}>
              {previousBestScore > 0 ? previousBestScore : t('activityResults.noPreviousBest')}
            </Text>
          </View>
          <View style={[styles.comparisonRow, styles.comparisonRowLast]}>
            <Text style={styles.comparisonLabel}>{t('activityResults.averageScore')}</Text>
            <Text style={styles.comparisonValue}>
              {previousSubmissions.length > 0
                ? Math.round(
                    (previousSubmissions.reduce((sum, s) => sum + s.score, 0) +
                      calculatedScore) /
                      (previousSubmissions.length + 1)
                  )
                : calculatedScore}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('activityResults.attemptDetails')}</Text>
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('activityResults.attemptNumber')}</Text>
              <Text style={styles.detailValue}>#{currentAttempt?.attemptNumber}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('activityResults.duration')}</Text>
              <Text style={styles.detailValue}>
                {activity ? `${activity.estimatedDuration}` : t('activityResults.noPreviousBest')}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>{t('activityResults.qualityRating')}</Text>
              <Text style={styles.detailValue}>{qualityRating}/100</Text>
            </View>
            <View style={[styles.detailRow, styles.detailRowLast]}>
              <Text style={styles.detailLabel}>{t('activityResults.timeBonus')}</Text>
              <Text style={styles.detailValue}>+15 points</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('activityResults.scoreBreakdown')}</Text>
          <View style={styles.detailsCard}>
            <View style={{ marginBottom: 16 }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 6,
                }}
              >
                <Text style={styles.detailLabel}>{t('activityResults.baseScore')}</Text>
                <Text style={styles.detailValue}>{qualityRating}</Text>
              </View>
              <ProgressBar progress={qualityRating / 100} />
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingTop: 12,
                borderTopWidth: 1,
                borderTopColor: isDark ? '#333' : '#E5E5EA',
              }}
            >
              <Text style={{ fontWeight: '600', color: isDark ? '#FFF' : '#000' }}>
                {t('activityResults.finalScore')}
              </Text>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#007AFF' }}>
                {calculatedScore}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title={t('activityResults.writeReflectionButton')}
            onPress={() => router.push('/reflection-feedback')}
          />
          <Button
            title={t('activityResults.backToActivity')}
            onPress={() => router.back()}
            variant="secondary"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
