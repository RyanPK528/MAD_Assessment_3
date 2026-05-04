import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TextInput as RNTextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/context/app-context';
import { router } from 'expo-router';
import { Button } from '@/components/ui/common-components';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ACTIVITIES } from '@/constants/activities';
import { generateId } from '@/lib/utils';
import { Submission } from '@/types';

export default function ReflectionFeedbackScreen() {
  const { t } = useTranslation();
  const { currentAttempt, addSubmission, currentTeam } = useAppContext();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [reflection, setReflection] = useState('');
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activity = currentAttempt
    ? ACTIVITIES.find((a) => a.id === currentAttempt.activityId)
    : null;

  const handleSubmit = () => {
    if (!currentAttempt || !currentTeam || !activity || !reflection.trim()) {
      alert(t('reflectionFeedback.missingFields'));
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const submission: Submission = {
        id: generateId(),
        activityId: currentAttempt.activityId,
        teamId: currentTeam.id,
        attemptNumber: currentAttempt.attemptNumber,
        score: 85,
        videoUri: 'video://recorded-video',
        reflection,
        rating,
        submittedAt: new Date(),
      };

      addSubmission(submission);
      setIsSubmitting(false);

      alert(t('reflectionFeedback.submissionSuccess'));
      router.replace('/(tabs)');
    }, 1500);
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
      marginTop: 16,
      marginBottom: 20,
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 13,
      color: isDark ? '#999' : '#666',
      marginBottom: 12,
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
    card: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
    },
    label: {
      fontSize: 13,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 8,
    },
    reflectionInput: {
      backgroundColor: isDark ? '#2C2C2E' : '#FFF',
      borderWidth: 1,
      borderColor: isDark ? '#444' : '#E5E5EA',
      borderRadius: 8,
      padding: 12,
      fontSize: 14,
      color: isDark ? '#FFF' : '#000',
      minHeight: 120,
      textAlignVertical: 'top',
      marginBottom: 12,
    },
    ratingContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingVertical: 12,
    },
    star: {
      fontSize: 32,
      padding: 8,
    },
    questionContainer: {
      backgroundColor: isDark ? '#2C2C2E' : '#F9F9F9',
      borderRadius: 8,
      padding: 12,
      marginBottom: 12,
      borderLeftWidth: 3,
      borderLeftColor: '#007AFF',
    },
    question: {
      fontSize: 13,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 4,
    },
    questionText: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
      lineHeight: 16,
    },
    feedbackList: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
    },
    feedbackItem: {
      padding: 10,
      marginBottom: 8,
      borderRadius: 8,
      backgroundColor: isDark ? '#2C2C2E' : '#F9F9F9',
      borderLeftWidth: 3,
      borderLeftColor: '#FF9500',
    },
    feedbackLabel: {
      fontSize: 12,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 4,
    },
    feedbackText: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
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
          <Text style={styles.title}>{t('reflectionFeedback.title')}</Text>
          <Text style={styles.subtitle}>{t('reflectionFeedback.subtitle')}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('reflectionFeedback.yourReflection')}</Text>
          <View style={styles.card}>
            <Text style={styles.label}>{t('reflectionFeedback.reflectionLabel')}</Text>
            <RNTextInput
              style={styles.reflectionInput}
              placeholder={t('reflectionFeedback.reflectionPlaceholder')}
              placeholderTextColor={isDark ? '#666' : '#999'}
              value={reflection}
              onChangeText={setReflection}
              multiline
              editable={!isSubmitting}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('reflectionFeedback.rateThisActivity')}</Text>
          <View style={styles.card}>
            <Text style={styles.label}>{t('reflectionFeedback.ratingLabel')}</Text>
            <View style={styles.ratingContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Text
                  key={star}
                  style={styles.star}
                  onPress={() => setRating(star)}
                >
                  {star <= rating ? '⭐' : '☆'}
                </Text>
              ))}
            </View>
            <Text
              style={{
                textAlign: 'center',
                fontSize: 12,
                color: isDark ? '#999' : '#666',
              }}
            >
              {rating === 0
                ? t('reflectionFeedback.selectRating')
                : t('reflectionFeedback.selectedRating', { rating })}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('reflectionFeedback.reflectionQuestions')}</Text>

          <View style={styles.questionContainer}>
            <Text style={styles.question}>{t('reflectionFeedback.question1.title')}</Text>
            <Text style={styles.questionText}>{t('reflectionFeedback.question1.description')}</Text>
          </View>

          <View style={styles.questionContainer}>
            <Text style={styles.question}>{t('reflectionFeedback.question2.title')}</Text>
            <Text style={styles.questionText}>{t('reflectionFeedback.question2.description')}</Text>
          </View>

          <View style={styles.questionContainer}>
            <Text style={styles.question}>{t('reflectionFeedback.question3.title')}</Text>
            <Text style={styles.questionText}>{t('reflectionFeedback.question3.description')}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('reflectionFeedback.tipsTitle')}</Text>
          <View style={styles.feedbackList}>
            <View style={styles.feedbackItem}>
              <Text style={styles.feedbackLabel}>{t('reflectionFeedback.tip1.label')}</Text>
              <Text style={styles.feedbackText}>{t('reflectionFeedback.tip1.text')}</Text>
            </View>
            <View style={styles.feedbackItem}>
              <Text style={styles.feedbackLabel}>{t('reflectionFeedback.tip2.label')}</Text>
              <Text style={styles.feedbackText}>{t('reflectionFeedback.tip2.text')}</Text>
            </View>
            <View style={styles.feedbackItem}>
              <Text style={styles.feedbackLabel}>{t('reflectionFeedback.tip3.label')}</Text>
              <Text style={styles.feedbackText}>{t('reflectionFeedback.tip3.text')}</Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title={isSubmitting ? t('reflectionFeedback.submitting') : t('reflectionFeedback.submitButton')}
            onPress={handleSubmit}
            disabled={!reflection.trim() || isSubmitting}
            loading={isSubmitting}
          />
          <Button
            title={t('common.back')}
            onPress={() => router.back()}
            variant="secondary"
            disabled={isSubmitting}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
