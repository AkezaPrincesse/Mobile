# Personal Finance Tracker

**Company:** ABCD Ltd  
**Project:** NE Mobile Practical — Cross-platform React Native application  
**Stack:** Expo · React Native · TypeScript · Axios · React Navigation · AsyncStorage

A production-quality personal finance mobile app with authentication, expense CRUD, dashboard analytics, dark fintech UI, and clean modular architecture.

---

## Table of Contents

1. [Features](#features)
2. [Installation](#installation)
3. [How to Run](#how-to-run)
4. [Project Structure](#project-structure)
5. [Architecture](#architecture)
6. [Data Flow](#data-flow)
7. [API Documentation](#api-documentation)
8. [Testing Instructions](#testing-instructions)
9. [UI & UX](#ui--ux)
10. [Best Practices](#best-practices)

---

## Features

### Core Tasks (Practical Requirements)

| Task | Implementation |
|------|----------------|
| **Login** | `GET /users?username={email}` + local password validation + AsyncStorage session |
| **Create Expense** | Add Expense screen with validation + `POST /expenses` |
| **Expense Details** | `GET /expenses/:id` with loading & error states |
| **Display Expenses** | Dashboard FlatList, search, category filter, pull-to-refresh |
| **Delete Expense** | Confirmation alert + `DELETE /expenses/:id` |

### Additional Features

- Animated splash screen with session guard
- Dark modern fintech UI
- Budget summary cards & dashboard statistics
- Category icons (Food, Transport, Shopping, etc.)
- Toast notifications
- Error boundary
- Profile & Settings screens
- Reusable components (Button, Input, Card, etc.)
- Centralized API service & theme constants

---

## Installation

### Prerequisites

- Node.js 18+ and npm
- Expo Go app on your phone **or** Android Studio / Xcode emulator

### Setup

```bash
cd PersonalFinanceTracker
npm install
```

### Dependencies

| Package | Purpose |
|---------|---------|
| `expo` | React Native toolchain |
| `axios` | HTTP client for MockAPI |
| `@react-navigation/native` | Navigation core |
| `@react-navigation/native-stack` | Stack navigator |
| `@react-navigation/bottom-tabs` | Tab navigator |
| `@react-native-async-storage/async-storage` | Session persistence |
| `react-native-toast-message` | Toast alerts |
| `expo-linear-gradient` | Gradient cards |
| `@expo/vector-icons` | Ionicons |
| `@react-native-community/datetimepicker` | Date picker |

---

## How to Run

```bash
# Start Expo dev server
npm start

# Android emulator / device
npm run android

# iOS (macOS only)
npm run ios

# Web preview
npm run web
```

Scan the QR code with **Expo Go** (Android/iOS) after `npm start`.

---

## Project Structure

```
PersonalFinanceTracker/
├── App.tsx                 # Root: providers, toast, navigation
├── assets/                 # Icons, splash images
├── src/
│   ├── components/         # Reusable UI (Button, Input, ExpenseCard…)
│   ├── constants/          # API URLs, theme, categories
│   ├── context/            # AuthContext (global auth state)
│   ├── hooks/              # useExpenses (data + stats)
│   ├── navigation/         # Root stack + bottom tabs
│   ├── screens/            # All app screens
│   ├── services/           # Axios API layer
│   ├── storage/            # AsyncStorage helpers
│   ├── styles/             # Global styles
│   ├── types/              # TypeScript interfaces
│   ├── utils/              # Formatters (currency, dates)
│   └── validations/        # Form validation rules
└── README.md
```

### Folder Explanations

| Folder | Responsibility |
|--------|----------------|
| `components/` | Presentational, reusable UI building blocks |
| `screens/` | Full-page views wired to navigation |
| `services/` | Single Axios instance + user/expense API methods |
| `context/` | Auth state, login/logout, session restore |
| `hooks/` | Encapsulated expense fetching and statistics |
| `validations/` | Pure validation functions for forms |
| `storage/` | AsyncStorage read/write for logged-in user |
| `constants/` | Colors, spacing, API endpoints, categories |

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      App.tsx                             │
│  SafeAreaProvider → ErrorBoundary → AuthProvider         │
│                    → RootNavigator → Toast               │
└─────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
   SplashScreen        LoginScreen         MainTabs
   (session check)    (auth form)     Dashboard / Add / Profile
        │                   │                   │
        └───────────────────┴───────────────────┘
                            │
                    ExpenseDetails / Settings
```

**Layers:**

1. **Presentation** — Screens & components  
2. **State** — React Context (`AuthContext`) + local hooks  
3. **Domain** — Validations, formatters, types  
4. **Data** — `services/api.ts` + `storage/asyncStorage.ts`

---

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Screen
    participant AuthContext
    participant API
    participant AsyncStorage

    User->>Screen: Enter email/password
    Screen->>AuthContext: login(email, password)
    AuthContext->>API: GET /users?username=email
    API-->>AuthContext: User[]
    AuthContext->>AuthContext: Compare password locally
    AuthContext->>AsyncStorage: saveUser(user)
    AuthContext-->>Screen: Authenticated

    User->>Screen: Add expense
    Screen->>API: POST /expenses
    API-->>Screen: Created expense
    Screen->>Screen: Toast + navigate Dashboard

    User->>Screen: View dashboard
    Screen->>API: GET /expenses
    API-->>Screen: Expense[]
    Screen->>Screen: Filter by userId, search, category
```

---

## API Documentation

**Base URL:** `https://67ac71475853dfff53dab929.mockapi.io/api/v1`

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | List all users |
| GET | `/users?username={email}` | Find user by email (login) |

**Login flow:** Fetch user by username → validate `password` field locally → store user in AsyncStorage.

### Expenses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/expenses` | List all expenses |
| GET | `/expenses/:id` | Single expense details |
| POST | `/expenses` | Create expense |
| DELETE | `/expenses/:id` | Delete expense |

**POST body:**

```json
{
  "title": "Grocery",
  "amount": 45.99,
  "category": "food",
  "description": "Weekly shop",
  "date": "2026-05-29",
  "userId": "1"
}
```

### MockAPI Setup

Ensure your MockAPI project has **users** with `username` (email) and `password` fields, and **expenses** linked via `userId`.

Example user record:

```json
{
  "username": "demo@gmail.com",
  "password": "password123",
  "name": "Demo User"
}
```

---

## Testing Instructions

### Manual Test Checklist

1. **Splash** — App shows branded splash, then routes to Login or Dashboard based on session.
2. **Login** — Invalid email/password shows error toast; valid credentials navigate to Dashboard.
3. **Session** — Close and reopen app; user stays logged in.
4. **Dashboard** — Expenses load; pull-to-refresh works; search and category filters work.
5. **Add Expense** — Submit empty form → validation errors; valid form → success toast + form reset.
6. **Details** — Tap expense → details load; invalid ID shows error with retry.
7. **Delete** — Delete shows confirmation; after delete, list updates on return.
8. **Profile** — Shows user info; Logout clears session and returns to Login.
9. **Settings** — Toggles and about section render correctly.

### TypeScript Check

```bash
npx tsc --noEmit
```

### Network

Use a real device/emulator with internet access. MockAPI must be reachable.

---

## UI & UX

- **Theme:** Dark background (`#0B0B0F`), purple primary (`#6C5CE7`), mint accent (`#00D9A5`)
- **Typography:** Clear hierarchy (H1–caption scale in `constants/theme.ts`)
- **Spacing:** 4px grid system (`xs` → `xxl`)
- **Cards:** Rounded corners, subtle borders, elevation shadows
- **Categories:** Color-coded chips with Ionicons
- **Empty states:** Icon + message + optional CTA
- **Loading:** Full-screen and inline spinners

Design references: Figma community fintech layout (dark cards, summary gradients, list items with category icons).

---

## Best Practices Used

- Functional components and hooks only  
- Separation of concerns (UI / state / API / storage)  
- Centralized API client with error interceptor  
- TypeScript strict mode  
- Form validation in dedicated modules  
- Navigation type safety (`RootStackParamList`, `MainTabParamList`)  
- Session persistence with navigation guards via Splash screen  
- Pull-to-refresh and optimistic UX patterns  
- Error boundary for unexpected React errors  
- Reusable design tokens (colors, spacing, typography)

---

## Screens

| Screen | Route |
|--------|-------|
| Splash | `Splash` |
| Login | `Login` |
| Dashboard | `MainTabs` → `Dashboard` |
| Add Expense | `MainTabs` → `AddExpense` |
| Expense Details | `ExpenseDetails` |
| Profile | `MainTabs` → `Profile` |
| Settings | `Settings` |

---

## License

Educational project for NE Mobile Practical — ABCD Ltd.
