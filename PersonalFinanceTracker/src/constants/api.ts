export const API_BASE_URL =
  'https://67ac71475853dfff53dab929.mockapi.io/api/v1';

export const API_ENDPOINTS = {
  users: '/users',
  expenses: '/expenses',
} as const;

export const STORAGE_KEYS = {
  user: '@finance_tracker_user',
  onboardingComplete: '@finance_tracker_onboarding',
} as const;
