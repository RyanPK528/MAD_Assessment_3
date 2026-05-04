import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TextInput as RNTextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/context/app-context';
import { router } from 'expo-router';
import { Button, ProgressBar } from '@/components/ui/common-components';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ACTIVITIES } from '@/constants/activities';
import { formatTime } from '@/lib/utils';

export default function ActivityRunningScreen() {
  const { t } = useTranslation();
  const { currentAttempt, updateAttempt } = useAppContext();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [videoRecorded, setVideoRecorded] = useState(false);

  const activity = currentAttempt
    ? ACTIVITIES.find((a) => a.id === currentAttempt.activityId)
    : null;

  useEffect(() => {
    if (!currentAttempt || !activity) return;

    setTimeRemaining(activity.timeLimit);
    setIsTimerRunning(true);

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentAttempt, activity]);

  const handleRecordVideo = () => {
    setVideoRecorded(true);
  };

  const handleFinishAttempt = () => {
    if (currentAttempt) {
      updateAttempt({
        ...currentAttempt,
        answers,
        status: 'completed',
        completedAt: new Date(),
      });
      router.push('/activity-results');
    }
  };

  const timeUsed = activity ? activity.timeLimit - timeRemaining : 0;
  const progressPercentage = activity
    ? Math.min((timeUsed / activity.timeLimit) * 100, 100)
    : 0;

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
      marginTop: 16,
      marginBottom: 20,
    },
    activityName: {
      fontSize: 20,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 12,
    },
    timerContainer: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginBottom: 16,
    },
    timerLabel: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
      marginBottom: 4,
    },
    timer: {
      fontSize: 36,
      fontWeight: '700',
      color: timeRemaining < 300 ? '#FF3B30' : '#007AFF',
      marginBottom: 8,
    },
    progressContainer: {
      width: '100%',
      marginTop: 12,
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
    instructionsCard: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#007AFF',
    },
    instructionItem: {
      fontSize: 13,
      color: isDark ? '#FFF' : '#000',
      marginBottom: 8,
      lineHeight: 18,
    },
    mediaSection: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      alignItems: 'center',
    },
    mediaButton: {
      width: '100%',
    },
    videoStatus: {
      fontSize: 13,
      color: '#34C759',
      marginTop: 8,
      textAlign: 'center',
    },
    sensorCard: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
    },
    sensorItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#E5E5EA',
    },
    sensorLabel: {
      fontSize: 13,
      color: isDark ? '#999' : '#666',
    },
    sensorValue: {
      fontSize: 13,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
    },
    answerInput: {
      backgroundColor: isDark ? '#2C2C2E' : '#FFF',
      borderWidth: 1,
      borderColor: isDark ? '#444' : '#E5E5EA',
      borderRadius: 8,
      padding: 10,
      marginBottom: 8,
      color: isDark ? '#FFF' : '#000',
      fontSize: 14,
    },
    buttonContainer: {
      gap: 8,
      marginTop: 20,
    },
  });

  if (!currentAttempt || !activity) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 16, color: isDark ? '#FFF' : '#000' }}>
            {t('activityRunning.noActiveAttempt')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.activityName}>
            {activity.icon} {activity.name}
          </Text>
          <Text
            style={{
              fontSize: 12,
              color: isDark ? '#999' : '#666',
            }}
          >
            Attempt #{currentAttempt.attemptNumber}
          </Text>
        </View>

        <View style={styles.timerContainer}>
          <Text style={styles.timerLabel}>{t('activityRunning.timeRemaining')}</Text>
          <Text style={styles.timer}>{formatTime(timeRemaining)}</Text>
          <View style={styles.progressContainer}>
            <ProgressBar progress={progressPercentage / 100} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('activityRunning.instructionsReminder')}</Text>
          <View style={styles.instructionsCard}>
            {activity.instructions.slice(0, 3).map((instruction, index) => (
              <Text key={index} style={styles.instructionItem}>
                {index + 1}. {instruction}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('activityRunning.recordVideoTitle')}</Text>
          <View style={styles.mediaSection}>
            <Button
              title={videoRecorded ? t('activityRunning.videoRecorded') : t('activityRunning.startRecording')}
              onPress={handleRecordVideo}
              variant={videoRecorded ? 'secondary' : 'primary'}
              size="large"
            />
            {videoRecorded && (
              <Text style={styles.videoStatus}>
                {t('activityRunning.videoReady')}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('activityRunning.sensorReadings')}</Text>
          <View style={styles.sensorCard}>
            <View style={styles.sensorItem}>
              <Text style={styles.sensorLabel}>{t('activityRunning.temperature')}</Text>
              <Text style={styles.sensorValue}>23.5°C</Text>
            </View>
            <View style={styles.sensorItem}>
              <Text style={styles.sensorLabel}>{t('activityRunning.humidity')}</Text>
              <Text style={styles.sensorValue}>45%</Text>
            </View>
            <View style={styles.sensorItem}>
              <Text style={styles.sensorLabel}>{t('activityRunning.pressure')}</Text>
              <Text style={styles.sensorValue}>1013 mbar</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('activityRunning.fillInResults')}</Text>
          {['Result 1', 'Result 2', 'Result 3'].map((key, index) => (
            <RNTextInput
              key={index}
              style={styles.answerInput}
              placeholder={`${t('activityRunning.enter')} ${key}`}
              placeholderTextColor={isDark ? '#666' : '#999'}
              value={answers[key] || ''}
              onChangeText={(text) =>
                setAnswers({ ...answers, [key]: text })
              }
            />
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title={t('activityRunning.finishAttempt')}
            onPress={handleFinishAttempt}
            disabled={!videoRecorded}
          />
          <Button
            title={t('common.cancel')}
            onPress={() => router.back()}
            variant="danger"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
