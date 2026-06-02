import { CategoryOption } from '../types';

export const EXPENSE_CATEGORIES: CategoryOption[] = [
  { id: 'food', label: 'Food', icon: 'restaurant', color: '#FF6B6B' },
  { id: 'transport', label: 'Transport', icon: 'car', color: '#4ECDC4' },
  { id: 'shopping', label: 'Shopping', icon: 'cart', color: '#FFE66D' },
  { id: 'bills', label: 'Bills', icon: 'receipt', color: '#95E1D3' },
  { id: 'entertainment', label: 'Entertainment', icon: 'game-controller', color: '#DDA0DD' },
  { id: 'health', label: 'Health', icon: 'medkit', color: '#6C5CE7' },
  { id: 'education', label: 'Education', icon: 'school', color: '#74B9FF' },
  { id: 'other', label: 'Other', icon: 'ellipsis-horizontal', color: '#A0A0B0' },
];

export const getCategoryById = (id: string): CategoryOption => {
  return EXPENSE_CATEGORIES.find((c) => c.id === id) ?? EXPENSE_CATEGORIES[7];
};

export const ALL_CATEGORIES_FILTER = 'all';
