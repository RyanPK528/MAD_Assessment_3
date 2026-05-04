import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/context/app-context';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function LeaderboardScreen() {
  const { t } = useTranslation();
  const { submissions, currentTeam } = useAppContext();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const leaderboardData = useMemo(() => {
    const teamScores = new Map<string, { scores: number[] }>();

    submissions.forEach((submission) => {
      const existing = teamScores.get(submission.teamId) || { scores: [] };
      existing.scores.push(submission.score);
      teamScores.set(submission.teamId, existing);
    });

    const rankings = Array.from(teamScores.entries())
      .map(([teamId, data]) => ({
        teamId,
        teamName: teamId === currentTeam?.id ? currentTeam.name : `Team ${teamId.slice(0, 6)}`,
        averageScore: Math.round(
          data.scores.reduce((a, b) => a + b, 0) / data.scores.length
        ),
        totalAttempts: data.scores.length,
        bestScore: Math.max(...data.scores),
      }))
      .sort((a, b) => b.averageScore - a.averageScore)
      .map((entry, index) => ({
        ...entry,
        rank: index + 1,
      }));

    return rankings;
  }, [submissions, currentTeam]);

  const currentTeamRank = leaderboardData.find((entry) => entry.teamId === currentTeam?.id);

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
    teamRankCard: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
      borderLeftWidth: 4,
      borderLeftColor: '#FF9500',
    },
    rankLabel: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
      marginBottom: 4,
    },
    rankText: {
      fontSize: 28,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 12,
    },
    statsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    statItem: {
      flex: 1,
    },
    statLabel: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
      marginBottom: 4,
    },
    statValue: {
      fontSize: 18,
      fontWeight: '700',
      color: '#007AFF',
    },
    title: {
      fontSize: 18,
      fontWeight: '700',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 12,
    },
    leaderboardItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      marginBottom: 8,
      backgroundColor: isDark ? '#1C1C1E' : '#FFF',
      paddingHorizontal: 12,
      borderRadius: 8,
    },
    rank: {
      fontSize: 18,
      fontWeight: '700',
      marginRight: 12,
      minWidth: 40,
      textAlign: 'center',
    },
    rank1: { color: '#FFD700' },
    rank2: { color: '#C0C0C0' },
    rank3: { color: '#CD7F32' },
    teamNameCol: {
      flex: 1,
      marginRight: 12,
    },
    teamName: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#FFF' : '#000',
      marginBottom: 4,
    },
    attempts: {
      fontSize: 12,
      color: isDark ? '#999' : '#666',
    },
    scoreCol: {
      alignItems: 'flex-end',
    },
    score: {
      fontSize: 16,
      fontWeight: '700',
      color: '#34C759',
      marginBottom: 4,
    },
    scoreLabel: {
      fontSize: 11,
      color: isDark ? '#999' : '#666',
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

  const getRankColor = (rank: number) => {
    if (rank === 1) return styles.rank1;
    if (rank === 2) return styles.rank2;
    if (rank === 3) return styles.rank3;
    return { color: isDark ? '#FFF' : '#000' };
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {currentTeamRank && (
          <View style={styles.teamRankCard}>
            <Text style={styles.rankLabel}>{t('leaderboard.yourTeamRank')}</Text>
            <Text style={styles.rankText}>#{currentTeamRank.rank}</Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>{t('leaderboard.avgScore')}</Text>
                <Text style={styles.statValue}>
                  {currentTeamRank.averageScore}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>{t('leaderboard.bestScore')}</Text>
                <Text style={styles.statValue}>
                  {currentTeamRank.bestScore}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>{t('leaderboard.attempts')}</Text>
                <Text style={styles.statValue}>
                  {currentTeamRank.totalAttempts}
                </Text>
              </View>
            </View>
          </View>
        )}

        <Text style={styles.title}>{t('leaderboard.globalLeaderboard')}</Text>

        {leaderboardData.length > 0 ? (
          leaderboardData.map((entry) => (
            <View
              key={entry.teamId}
              style={[
                styles.leaderboardItem,
                entry.teamId === currentTeam?.id && {
                  backgroundColor: isDark ? '#1C3A3A' : '#E8F5F5',
                  borderLeftWidth: 3,
                  borderLeftColor: '#007AFF',
                },
              ]}
            >
              <Text style={[styles.rank, getRankColor(entry.rank)]}>
                #{entry.rank}
              </Text>
              <View style={styles.teamNameCol}>
                <Text style={styles.teamName}>{entry.teamName}</Text>
                <Text style={styles.attempts}>
                  {entry.totalAttempts} {t('leaderboard.attempts')}
                </Text>
              </View>
              <View style={styles.scoreCol}>
                <Text style={styles.score}>{entry.averageScore}</Text>
                <Text style={styles.scoreLabel}>{t('leaderboard.averageScoreLabel')}</Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {t('leaderboard.noSubmissions')}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
