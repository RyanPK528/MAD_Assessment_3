# STEMM Lab - Mobile Application

A comprehensive mobile app that transforms real-world physical activities into engaging, game-based Science, Technology, Engineering, Mathematics, and Medicine (STEMM) learning experiences.

## Overview

STEMM Lab is a React Native application built with Expo and TypeScript that enables students to participate in interactive STEMM activities, record their progress, compete on leaderboards, and engage in reflective learning.

### Key Features

- **Team-Based Learning**: Create and manage teams with multiple members
- **7 Diverse Activities**: Parachute Drop, Sound Pollution Hunter, Hand Fan Challenge, Earthquake Structure, Stretch Lab, Reaction Board, and Breathing Trainer
- **Activity Tracking**: Record video submissions, sensor readings, and numerical results
- **Gamification**: Leaderboards, scoring system, and achievement tracking
- **Reflection & Feedback**: Write reflections, rate activities, and provide peer feedback
- **Comprehensive Dashboard**: View team statistics, recent submissions, and leaderboard rankings
- **GPS Location Tagging**: Optional location tracking for activities
- **Customizable Settings**: Control app preferences and data

### Technologies Used

- **React Native 0.81.5**: Cross-platform mobile development
- **Expo 54**: Development framework
- **Expo Router 6**: File-based routing and navigation
- **React Navigation**: Navigation library
- **TypeScript 5.9**: Type-safe JavaScript
- **React Reanimated 4**: Animations and gestures

## Screen Descriptions

### 1. **Splash Screen** (`splash.tsx`)
- App logo and branding
- Loading indicator
- Auto-navigates to team setup or dashboard after 2.5 seconds

### 2. **Team Setup Screen** (`team-setup.tsx`)
- 3-step form:
  - Step 1: Enter team name and grade level
  - Step 2: Add team members (minimum 1 required)
  - Step 3: Review and confirm setup
- Generates unique team discriminator code
- Validates input before proceeding

### 3. **Dashboard/Home** (`(tabs)/index.tsx`)
- Welcome message with team name
- Statistics boxes: Total Score, Completed Activities, Team Members
- Quick action buttons for Activities and Leaderboard
- Recent submissions list with scores
- Leaderboard preview showing top teams

### 4. **Activities List** (`(tabs)/activities.tsx`)
- Browse all 7 available activities
- Filter by category (Engineering, Health, Physics, Biology)
- Activity cards showing:
  - Icon and name
  - Description
  - Difficulty badge
  - Category badge
  - Best score (if attempted)
  - Time limit and attempt count
  - Navigation to activity overview

### 5. **Activity Overview** (`activity-overview.tsx`)
- Detailed activity information:
  - Icon and name
  - Full description
  - Difficulty, category, duration, and attempts remaining
  - Required materials list
  - Step-by-step instructions
  - Previous attempt history
- Start Attempt button (disabled if max attempts reached)

### 6. **Activity Running** (`activity-running.tsx`)
- Real-time activity execution interface:
  - Countdown timer with progress bar
  - Time warning when < 5 minutes remaining
  - Instructions reminder
  - Video recording section
  - Simulated sensor readings (Temperature, Humidity, Pressure)
  - Fill-in results form
- Finish attempt button (disabled until video is recorded)

### 7. **Results Screen** (`activity-results.tsx`)
- Score display with visual hierarchy
- Comparison with previous attempts
- Personal best indicator if improved
- Detailed score breakdown:
  - Base score (quality rating)
  - Time bonus calculation
  - Attempt multiplier effect
- Navigation to reflection screen

### 8. **Reflection & Feedback** (`reflection-feedback.tsx`)
- Multi-section reflection form:
  - Team reflection textarea
  - 5-star activity rating
  - Reflection questions for guidance
  - Tips for better feedback
- Submit button triggers data persistence
- Auto-navigation to dashboard upon success

### 9. **Leaderboard** (`(tabs)/leaderboard.tsx`)
- Global leaderboard rankings
- Current team rank display with:
  - Average score
  - Best score
  - Total attempts
- Per-team leaderboard items showing:
  - Rank number (with color coding: 1st=gold, 2nd=silver, 3rd=bronze)
  - Team name and attempt count
  - Average score
- Highlight for current team

### 10. **Team Profile** (`(tabs)/profile.tsx`)
- Team information:
  - Editable team name
  - Grade level
  - Unique discriminator code
  - List of team members with remove option
  - Add new members capability
- Statistics section showing total score

### 11. **Settings** (`(tabs)/settings.tsx`)
- General settings:
  - GPS location tracking toggle
  - Sound alerts toggle
- Information sections:
  - STEMM Lab description
  - App version and copyright
- Data management:
  - Reset team data with confirmation

## Types & Data Structures

All types are defined in `types/index.ts`:

```typescript
- Team: Team information and statistics
- TeamMember: Individual team member data
- Activity: Activity definition with materials, instructions, etc.
- Attempt: Current activity attempt tracking
- Submission: Completed activity submission with score and feedback
- PeerComment: Comments on other teams' submissions
- LeaderboardEntry: Ranking data for leaderboard
- AppSettings: User preferences
```

## State Management

### AppContext (`context/app-context.tsx`)

Central state management using React Context API with providers for:

- **Team Management**: Current team, members, updates
- **Submissions**: Activity submissions, scoring
- **Current Attempt**: Active activity execution
- **Settings**: User preferences
- **App State**: Initialization, splash screen status
- **Reset**: Clear all team data

### Key Functions

- `useAppContext()`: Hook to access global state
- `setCurrentTeam()`: Set active team
- `addSubmission()`: Save completed activity
- `startAttempt()`: Begin new activity attempt
- `updateSettings()`: Change user preferences

## Activities Included

1. **Parachute Drop** (Engineering, Medium)
   - Design and test parachutes
   - Materials: Plastic bags, string, weights, video camera
   - 5 max attempts, 30 min time limit

2. **Sound Pollution Hunter** (Physics, Easy)
   - Measure noise levels in different environments
   - Materials: Smartphone, sound meter app, GPS
   - 3 max attempts, 40 min time limit

3. **Hand Fan Challenge** (Engineering, Medium)
   - Create and test hand fan designs
   - Materials: Paper, stick, tape, stopwatch
   - 4 max attempts, 25 min time limit

4. **Earthquake Structure** (Engineering, Hard)
   - Build earthquake-resistant structures
   - Materials: Blocks, straws, tape, weights, shaking platform
   - 3 max attempts, 35 min time limit

5. **Stretch Lab** (Health, Easy)
   - Measure body flexibility and muscle elasticity
   - Materials: Measuring tape, meter stick, exercise mat
   - 2 max attempts, 15 min time limit

6. **Reaction Board** (Health, Easy)
   - Test and improve reaction time
   - Materials: Smartphone, reaction app, stopwatch
   - 3 max attempts, 10 min time limit

7. **Breathing Trainer** (Health, Medium)
   - Learn breathing techniques and measure respiratory capacity
   - Materials: Spirometer, stopwatch, breathing guide
   - 2 max attempts, 20 min time limit

## Scoring System

The scoring algorithm (`lib/utils.ts > calculateActivityScore`) considers:

1. **Base Score**: Quality rating (0-100) multiplied by attempt multiplier
2. **Attempt Multiplier**: Fewer attempts left = higher multiplier
   - Formula: 1 + (maxAttempts - attemptNumber) × 0.1
3. **Time Bonus**: Points for completing faster
   - Formula: (timeLimit - timeUsed) / timeLimit × 20

```
Final Score = (Base Score × Attempt Multiplier) + Time Bonus
```

## Utilities (`lib/utils.ts`)

- `generateTeamDiscriminator()`: Create unique 6-character team code
- `generateId()`: Create unique IDs for entities
- `calculateActivityScore()`: Score calculation with multipliers
- `formatTime()`: Convert seconds to MM:SS format
- `formatDate()/formatDateTime()`: Date formatting utilities
- `calculateLeaderboardRanks()`: Generate ranked leaderboard data

## UI Components (`components/ui/common-components.tsx`)

Reusable components for consistent UI:

- **Button**: Variant types (primary, secondary, danger), sizes, loading state
- **Card**: Container component with optional tap handler
- **TextInput**: Styled input field with multiline support
- **Badge**: Label badges with variants
- **ProgressBar**: Visual progress indicator
- **StatBox**: Statistics display box with icon

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator (or physical device)

### Installation

```bash
cd StemmProto
npm install
```

### Running the App

```bash
# Start Expo development server
npm start

# Run on iOS (if macOS)
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

### Linting

```bash
npm run lint
```

## Development Notes

### Theme Support

The app supports light and dark themes based on device settings using `useColorScheme()` hook.

### Navigation Flow

1. Splash Screen (2.5s) → Team Setup (if no team) or Dashboard (if team exists)
2. Dashboard → Activities → Activity Overview → Activity Running → Results → Reflection
3. Tab navigation: Dashboard, Activities, Leaderboard, Profile, Settings

### Data Persistence

Currently uses in-memory state via React Context. For production:
- Consider AsyncStorage for local persistence
- Implement backend API for cross-device sync
- Add authentication system
- Implement cloud storage for videos

## Future Enhancements

- Backend integration with real database
- Offline-first capability with local storage
- Actual video recording and uploading
- Real sensor data integration
- Peer rating and commenting system
- Achievement badges and rewards
- Timed challenges and competitions
- Team invitations via QR codes
- Detailed analytics and progress tracking
- Multi-language support
- Accessibility features (larger text, voice navigation)

## Code Quality

The project uses:
- **ESLint**: Code linting with Expo's config
- **TypeScript**: Type safety throughout
- **React Best Practices**: Hooks, functional components, proper prop typing

## Contributing

When adding new features:
1. Create new types in `types/index.ts`
2. Add state management to `app-context.tsx` if needed
3. Create reusable components in `components/ui/`
4. Follow existing file naming conventions
5. Run `npm run lint` before committing

## License

This project is part of the BINUS University Mobile Application Development Assessment.
