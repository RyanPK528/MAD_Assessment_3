import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/context/app-context';
import { router } from 'expo-router';
import { Card, Button, StatBox } from '@/components/ui/common-components';
import { ACTIVITIES } from '@/constants/activities';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HomeScreen() {
  const { t } = useTranslation();
  const { currentTeam, submissions, toggleTheme } = useAppContext();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const recentSubmissions = submissions.slice(-3).reverse();
  const completedActivities = new Set(submissions.map((s) => s.activityId)).size;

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
      marginBottom: 24,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    greeting: {
      fontSize: 14,
      color: isDark ? '#999' : '#666',
      marginBottom: 4,
    },
    teamName: {
      fontSize: 24,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
    },
    themeToggle: {
      padding: 8,
      borderRadius: 20,
      backgroundColor: isDark ? '#333' : '#F0F0F0',
    },
    statsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 12,
      marginTop: 20,
    },
    leaderboardPreview: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
    },
    leaderboardItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#E5E5EA',
    },
    rank: {
      fontSize: 16,
      fontWeight: '700',
      color: '#007AFF',
      marginRight: 12,
      minWidth: 30,
    },
    teamInfo: {
      flex: 1,
    },
    leaderboardTeamName: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
    },
    score: {
      fontSize: 14,
      fontWeight: '700',
      color: '#34C759',
    },
    recentCard: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
    },
    activityName: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 4,
    },
    scoreText: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
    },
    buttonContainer: {
      marginTop: 20,
      marginBottom: 20,
      gap: 8,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {currentTeam && (
          <>
            <View style={styles.header}>
              <Text style={styles.greeting}>{t('home.welcomeBack')}</Text>
              <View style={styles.headerRow}>
                <Text style={styles.teamName}>{currentTeam.name}</Text>
                <TouchableOpacity style={styles.themeToggle} onPress={toggleTheme}>
                  <IconSymbol
                    size={24}
                    name={isDark ? 'sun.max.fill' : 'moon.fill'}
                    color={isDark ? '#FFD700' : '#666'}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.statsContainer}>
              <StatBox
                icon="🏆"
                label={t('home.totalScore')}
                value={currentTeam.totalScore}
              />
              <StatBox
                icon="✅"
                label={t('home.completed')}
                value={`${completedActivities}/${ACTIVITIES.length}`}
              />
              <StatBox
                icon="👥"
                label={t('home.members')}
                value={currentTeam.members.length}
              />
            </View>

            <Text style={styles.sectionTitle}>{t('home.quickStart')}</Text>
            <View style={styles.buttonContainer}>
              <Button
                title={t('home.viewAllActivities')}
                onPress={() => router.push('/(tabs)/activities')}
              />
              <Button
                title={t('home.viewLeaderboard')}
                onPress={() => router.push('/(tabs)/leaderboard')}
                variant="secondary"
              />
            </View>

            <Text style={styles.sectionTitle}>{t('home.recentSubmissions')}</Text>
            {recentSubmissions.length > 0 ? (
              recentSubmissions.map((submission) => {
                const activity = ACTIVITIES.find((a) => a.id === submission.activityId);
                return (
                  <View key={submission.id} style={styles.recentCard}>
                    <Text style={styles.activityName}>
                      {activity?.icon} {activity?.name}
                    </Text>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Text style={styles.scoreText}>
                        {t('home.score')}: {submission.score}/100
                      </Text>
                      <Text style={styles.scoreText}>
                        {t('home.attempt')} #{submission.attemptNumber}
                      </Text>
                    </View>
                  </View>
                );
              })
            ) : (
              <Card>
                <Text
                  style={{
                    color: isDark ? '#999' : '#666',
                    textAlign: 'center',
                  }}
                >
                  {t('home.noSubmissionsYet')}
                </Text>
              </Card>
            )}

            <Text style={styles.sectionTitle}>{t('home.leaderboardPreview')}</Text>
            <View style={styles.leaderboardPreview}>
              <Text
                style={{
                  fontSize: 12,
                  color: isDark ? '#999' : '#666',
                  marginBottom: 8,
                }}
              >
                {t('home.topTeams')}
              </Text>
              {submissions.length > 0 ? (
                submissions
                  .slice(0, 3)
                  .map((_, idx) => (
                    <View key={idx} style={styles.leaderboardItem}>
                      <Text style={styles.rank}>#{idx + 1}</Text>
                      <View style={styles.teamInfo}>
                        <Text style={styles.leaderboardTeamName}>
                          {currentTeam.name}
                        </Text>
                      </View>
                      <Text style={styles.score}>
                        {Math.round(
                          submissions.reduce((a, b) => a + b.score, 0) /
                            submissions.length
                        )}
                      </Text>
                    </View>
                  ))
              ) : (
                <Text
                  style={{
                    fontSize: 12,
                    color: isDark ? '#999' : '#666',
                    textAlign: 'center',
                    paddingVertical: 16,
                  }}
                >
                  {t('home.submitAnActivity')}
                </Text>
              )}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
