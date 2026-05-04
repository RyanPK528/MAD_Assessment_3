export const generateTeamDiscriminator = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Map activity IDs to their translation keys
export const getActivityTranslationKey = (activityId: string): string => {
  const keyMap: { [key: string]: string } = {
    '1': 'activityData.parachuteDrop',
    '2': 'activityData.soundPollutionHunter',
    '3': 'activityData.handFanChallenge',
    '4': 'activityData.earthquakeStructure',
    '5': 'activityData.stretchLab',
  };
  return keyMap[activityId] || '';
};

export const calculateActivityScore = (
  maxAttempts: number,
  attemptNumber: number,
  timeUsed: number,
  timeLimit: number,
  qualityRating: number // 0-100
): number => {
  // Attempt penalty: fewer attempts left = higher score multiplier
  const attemptMultiplier = 1 + (maxAttempts - attemptNumber) * 0.1;
  
  // Time bonus: completing faster gives bonus points
  const timeBonus = Math.max(0, (timeLimit - timeUsed) / timeLimit) * 20;
  
  // Quality rating (0-100)
  const baseScore = qualityRating * attemptMultiplier;
  
  return Math.round(baseScore + timeBonus);
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (date: Date): string => {
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const calculateLeaderboardRanks = (
  submissions: Array<{ teamId: string; teamName: string; score: number }>
) => {
  const teamScores = new Map<string, { teamName: string; totalScore: number; count: number }>();
  
  submissions.forEach((submission) => {
    const existing = teamScores.get(submission.teamId) || {
      teamName: submission.teamName,
      totalScore: 0,
      count: 0,
    };
    
    teamScores.set(submission.teamId, {
      teamName: existing.teamName,
      totalScore: existing.totalScore + submission.score,
      count: existing.count + 1,
    });
  });

  const sorted = Array.from(teamScores.entries())
    .map(([teamId, data], index) => ({
      teamId,
      teamName: data.teamName,
      score: Math.round(data.totalScore / data.count),
      attempts: data.count,
      rank: index + 1,
    }))
    .sort((a, b) => b.score - a.score)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));

  return sorted;
};
