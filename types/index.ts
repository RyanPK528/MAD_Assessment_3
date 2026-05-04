export type ActivityCategory = 'Engineering' | 'Health' | 'Physics' | 'Biology';

export interface TeamMember {
  id: string;
  firstName: string;
}

export interface Team {
  id: string;
  name: string;
  discriminator: string;
  gradeLevel: string;
  members: TeamMember[];
  createdAt: Date;
  completionPercentage: number;
  totalScore: number;
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  category: ActivityCategory;
  icon: string;
  materials: string[];
  instructions: string[];
  maxAttempts: number;
  timeLimit: number; // in seconds
  estimatedDuration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Attempt {
  id: string;
  activityId: string;
  teamId: string;
  attemptNumber: number;
  videoUri?: string;
  sensorReadings?: Record<string, number>;
  answers?: Record<string, string>;
  score?: number;
  startedAt: Date;
  completedAt?: Date;
  status: 'in-progress' | 'completed';
}

export interface Submission {
  id: string;
  activityId: string;
  teamId: string;
  attemptNumber: number;
  score: number;
  videoUri?: string;
  sensorReadings?: Record<string, number>;
  answers?: Record<string, string>;
  rating?: number; // 1-5
  reflection: string;
  gpsLocation?: {
    latitude: number;
    longitude: number;
  };
  submittedAt: Date;
  peerComments?: PeerComment[];
}

export interface PeerComment {
  id: string;
  teamId: string;
  teamName: string;
  comment: string;
  createdAt: Date;
  rating?: number;
}

export interface LeaderboardEntry {
  teamId: string;
  teamName: string;
  score: number;
  attempts: number;
  lastSubmission?: Date;
  rank: number;
}

export interface AppSettings {
  gpsEnabled: boolean;
  soundAlertsEnabled: boolean;
  theme: 'light' | 'dark' | 'auto';
  language: 'en' | 'id' | 'es' | 'fr' | 'zh';
}
