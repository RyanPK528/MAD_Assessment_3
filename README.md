# 🔬 STEMM Lab - Mobile Application

Transform real-world physical activities into engaging, game-based Science, Technology, Engineering, Mathematics, and Medicine (STEMM) learning experiences.

![Expo](https://img.shields.io/badge/Expo-54.0-black?style=flat-square&logo=expo)
![React Native](https://img.shields.io/badge/React%20Native-0.81-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript)

## 📱 Features

✨ **Team-Based Learning** - Create and manage teams with multiple members  
🎮 **Gamified Activities** - 7 interactive STEMM activities with scoring  
📊 **Leaderboards** - Compete globally with real-time rankings  
💭 **Reflection & Feedback** - Write reflections and rate activities  
📈 **Progress Tracking** - View submissions, scores, and statistics  
🎯 **Multiple Difficulty Levels** - Easy to Hard activities  
⚙️ **Customizable Settings** - GPS, sound, and data management  

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Expo CLI: `npm install -g expo-cli`
- Expo Go Application
- iOS Simulator or Android Emulator (optional)

### Installation

```bash
npm install
```

### Running the App

```bash
# Start Expo development server
npm start

# Open on iOS Simulator (macOS)
i

# Open on Android Emulator
a

# Open on Web
w

# Or scan QR code with Expo Go app on your phone
```

## 📂 Project Structure

```
StemmProto/
├── app/                    # Screen components
│   ├── splash.tsx
│   ├── team-setup.tsx
│   ├── activity-*.tsx     # Activity screens
│   └── (tabs)/            # Tabbed navigation
├── components/            # UI components
├── context/              # State management
├── constants/            # App constants
├── types/                # TypeScript types
├── lib/                  # Utilities
└── hooks/                # Custom hooks
```

## 📖 Documentation

See [STEMM_LAB_DOCUMENTATION.md](./STEMM_LAB_DOCUMENTATION.md) for comprehensive app documentation including:

- Architecture overview
- Screen descriptions
- Data types and state management
- Available activities
- Scoring system
- Utility functions

## 🎓 Available Activities

1. **Parachute Drop** - Engineering (Medium)
2. **Sound Pollution Hunter** - Physics (Easy)
3. **Hand Fan Challenge** - Engineering (Medium)
4. **Earthquake Structure** - Engineering (Hard)
5. **Stretch Lab** - Health (Easy)
6. **Reaction Board** - Health (Easy)
7. **Breathing Trainer** - Health (Medium)

## 🏗️ Architecture

- **Framework**: Expo React Native with TypeScript
- **Navigation**: Expo Router (file-based routing) + React Navigation
- **State Management**: React Context API
- **UI**: React Native built-in components with custom styling
- **Theming**: Automatic dark/light mode support

## 📦 Available Scripts

```bash
npm start      # Start Expo development server
npm run lint   # Run ESLint code check
npm run ios    # Run on iOS Simulator (macOS)
npm run android # Run on Android Emulator
npm run web    # Run on web browser
```

### Tech Stack

- React Native 0.81.5
- Expo 54.0
- Expo Router 6.0
- TypeScript 5.9
- React Navigation
- React Reanimated 4

### Code Quality

- ESLint with Expo configuration
- TypeScript for type safety
- Functional components with React Hooks

## 🔮 Future Enhancements

- Backend API integration
- Cloud data persistence
- Actual video recording
- Real sensor integration
- Peer commenting system
- Achievement badges
- Offline support
- Multi-language support
- Analytics dashboard

## 📚 Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [Expo Router Guide](https://docs.expo.dev/router/introduction/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📝 License

This project is part of BINUS University Mobile Application Development Assessment.
