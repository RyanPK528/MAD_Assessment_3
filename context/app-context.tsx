import React, { createContext, useState, useCallback, ReactNode } from 'react';
import {
  Team,
  TeamMember,
  Submission,
  Attempt,
  AppSettings,
  Activity,
} from '@/types';

interface AppContextType {
  // Team
  currentTeam: Team | null;
  setCurrentTeam: (team: Team) => void;
  updateTeam: (team: Partial<Team>) => void;
  addTeamMember: (member: TeamMember) => void;
  removeTeamMember: (memberId: string) => void;
  
  // Submissions
  submissions: Submission[];
  addSubmission: (submission: Submission) => void;
  getSubmissionsByActivity: (activityId: string) => Submission[];
  
  // Current Attempt
  currentAttempt: Attempt | null;
  startAttempt: (attempt: Attempt) => void;
  updateAttempt: (attempt: Partial<Attempt>) => void;
  endAttempt: () => void;
  
  // Settings
  settings: AppSettings;
  updateSettings: (settings: Partial<AppSettings>) => void;
  toggleTheme: () => void;
  
  // App State
  isAppInitialized: boolean;
  setIsAppInitialized: (initialized: boolean) => void;
  hasSeenSplash: boolean;
  setHasSeenSplash: (seen: boolean) => void;
  
  // Reset
  resetTeamData: () => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentTeam, setCurrentTeam] = useState<Team | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [currentAttempt, setCurrentAttempt] = useState<Attempt | null>(null);
  const [isAppInitialized, setIsAppInitialized] = useState(false);
  const [hasSeenSplash, setHasSeenSplash] = useState(false);
  const [settings, setSettings] = useState<AppSettings>({
    gpsEnabled: false,
    soundAlertsEnabled: true,
    theme: 'auto',
    language: 'en',
  });

  const updateTeam = useCallback((updates: Partial<Team>) => {
    setCurrentTeam((prev) => {
      if (!prev) return prev;
      return { ...prev, ...updates };
    });
  }, []);

  const addTeamMember = useCallback((member: TeamMember) => {
    setCurrentTeam((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        members: [...prev.members, member],
      };
    });
  }, []);

  const removeTeamMember = useCallback((memberId: string) => {
    setCurrentTeam((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        members: prev.members.filter((m) => m.id !== memberId),
      };
    });
  }, []);

  const addSubmission = useCallback((submission: Submission) => {
    setSubmissions((prev) => [...prev, submission]);
    
    // Update team score
    updateTeam({
      totalScore: (currentTeam?.totalScore || 0) + submission.score,
    });
  }, [updateTeam, currentTeam?.totalScore]);

  const getSubmissionsByActivity = useCallback((activityId: string) => {
    return submissions.filter((s) => s.activityId === activityId && s.teamId === currentTeam?.id);
  }, [submissions, currentTeam?.id]);

  const startAttempt = useCallback((attempt: Attempt) => {
    setCurrentAttempt(attempt);
  }, []);

  const updateAttempt = useCallback((updates: Partial<Attempt>) => {
    setCurrentAttempt((prev) => {
      if (!prev) return prev;
      return { ...prev, ...updates };
    });
  }, []);

  const endAttempt = useCallback(() => {
    setCurrentAttempt(null);
  }, []);

  const updateSettings = useCallback((newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  const toggleTheme = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const resetTeamData = useCallback(() => {
    setCurrentTeam(null);
    setSubmissions([]);
    setCurrentAttempt(null);
  }, []);

  const value: AppContextType = {
    currentTeam,
    setCurrentTeam,
    updateTeam,
    addTeamMember,
    removeTeamMember,
    submissions,
    addSubmission,
    getSubmissionsByActivity,
    currentAttempt,
    startAttempt,
    updateAttempt,
    endAttempt,
    settings,
    updateSettings,
    toggleTheme,
    isAppInitialized,
    setIsAppInitialized,
    hasSeenSplash,
    setHasSeenSplash,
    resetTeamData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = React.useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
