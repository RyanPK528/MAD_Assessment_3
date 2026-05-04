import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/context/app-context';
import { router } from 'expo-router';
import { Card, Button, Badge } from '@/components/ui/common-components';
import { ACTIVITIES, ACTIVITY_CATEGORIES } from '@/constants/activities';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ActivitiesScreen() {
  const { t } = useTranslation();
  const { getSubmissionsByActivity } = useAppContext();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredActivities = selectedCategory
    ? ACTIVITIES.filter((a) => a.category === selectedCategory)
    : ACTIVITIES;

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
    categoryScroll: {
      marginVertical: 16,
      marginHorizontal: -16,
      paddingHorizontal: 16,
    },
    categoryButton: {
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 20,
      marginRight: 8,
      backgroundColor: isDark ? '#333' : '#E5E5EA',
    },
    categoryButtonActive: {
      backgroundColor: '#007AFF',
    },
    categoryText: {
      fontSize: 13,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
    },
    categoryTextActive: {
      color: '#FFF',
    },
    activityCard: {
      marginBottom: 12,
      paddingHorizontal: 0,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    icon: {
      fontSize: 32,
      marginRight: 12,
    },
    headerText: {
      flex: 1,
    },
    activityName: {
      fontSize: 16,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 4,
    },
    description: {
      fontSize: 13,
      color: isDark ? '#999' : '#666',
      marginBottom: 8,
    },
    badgesContainer: {
      flexDirection: 'row',
      gap: 6,
      marginBottom: 8,
      flexWrap: 'wrap',
    },
    cardButton: {
      marginTop: 8,
    },
    emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 40,
    },
    emptyText: {
      fontSize: 14,
      color: isDark ? '#999' : '#666',
      textAlign: 'center',
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={{
          backgroundColor: isDark ? '#1C1C1E' : '#FFF',
          borderRadius: 12,
          padding: 16,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: isDark ? '#333' : '#E5E5EA',
        }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: isDark ? '#FFF' : '#000',
            textAlign: 'center',
            marginBottom: 8,
          }}>
            {t('activities.comingSoonTitle')}
          </Text>
          <Text style={{
            fontSize: 14,
            color: isDark ? '#CCC' : '#666',
            textAlign: 'center',
            lineHeight: 20,
          }}>
            {t('activities.comingSoonDescription')}
          </Text>
        </View>

        <Text
          style={{
            fontSize: 18,
            fontWeight: '600',
            color: isDark ? '#FFF' : '#000',
            marginBottom: 8,
          }}
        >
          {t('activities.filterByCategory')}
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          <View
            style={[
              styles.categoryButton,
              selectedCategory === null && styles.categoryButtonActive,
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === null && styles.categoryTextActive,
              ]}
              onPress={() => setSelectedCategory(null)}
            >
              {t('common.all')}
            </Text>
          </View>

          {ACTIVITY_CATEGORIES.map((category) => {
            const categoryKey = `activityCategories.${category}`;
            return (
              <View
                key={category}
                style={[
                  styles.categoryButton,
                  selectedCategory === category && styles.categoryButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category && styles.categoryTextActive,
                  ]}
                  onPress={() => setSelectedCategory(category)}
                >
                  {t(categoryKey)}
                </Text>
              </View>
            );
          })}
        </ScrollView>

        {filteredActivities.length > 0 ? (
          filteredActivities.map((activity) => {
            const key = `activityData.${activity.translationKey}`;
            const name = t(`${key}.name`);
            const description = t(`${key}.description`);
            const submissions = getSubmissionsByActivity(activity.id);
            const maxScore =
              submissions.length > 0
                ? Math.max(...submissions.map((s) => s.score))
                : 0;

            return (
              <Card key={activity.id} style={styles.activityCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.icon}>{activity.icon}</Text>
                  <View style={styles.headerText}>
                    <Text style={styles.activityName}>{name}</Text>
                  </View>
                </View>

                <Text style={styles.description}>{description}</Text>

                <View style={styles.badgesContainer}>
                  <Badge label={t(`difficulty.${activity.difficulty}`)} variant="warning" />
                  <Badge label={t(`activityCategories.${activity.category}`)} variant="primary" />
                  {submissions.length > 0 && (
                    <Badge
                      label={`${t('activities.bestScore')}: ${maxScore}`}
                      variant="success"
                    />
                  )}
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    color: isDark ? '#999' : '#666',
                    marginBottom: 8,
                  }}
                >
                  <Text style={{ fontSize: 12, color: isDark ? '#999' : '#666' }}>
                    {activity.estimatedDuration}
                  </Text>
                  <Text style={{ fontSize: 12, color: isDark ? '#999' : '#666' }}>
                    {t('activities.maxAttempts', { count: activity.maxAttempts })}
                  </Text>
                </View>

                <Button
                  title={t('activities.previewActivity')}
                  onPress={() => {
                    router.push({
                      pathname: '/activity-overview',
                      params: { activityId: activity.id },
                    });
                  }}
                  size="small"
                />
              </Card>
            );
          })
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {t('activities.noActivitiesFound')}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
