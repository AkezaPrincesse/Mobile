export interface User {
  id: string;
  username: string;
  password: string;
  name?: string;
  email?: string;
  avatar?: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number | string;
  category: string;
  description?: string;
  date: string;
  userId: string;
  createdAt?: string;
}

export type ExpenseFormData = {
  title: string;
  amount: string;
  category: string;
  description: string;
  date: string;
  userId: string;
};

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  MainTabs: undefined;
  ExpenseDetails: { expenseId: string };
  Settings: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  AddExpense: undefined;
  Profile: undefined;
};

export type CategoryOption = {
  id: string;
  label: string;
  icon: keyof typeof import('@expo/vector-icons').Ionicons.glyphMap;
  color: string;
};
