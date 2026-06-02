import { Expense } from '../types';

export const formatCurrency = (amount: number | string): string => {
  const value = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(value)) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value);
};

export const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
};

export const formatDateForApi = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const parseExpenseAmount = (expense: Expense): number => {
  const amount =
    typeof expense.amount === 'string'
      ? parseFloat(expense.amount)
      : expense.amount;
  return isNaN(amount) ? 0 : amount;
};

export const getInitials = (name?: string, email?: string): string => {
  const source = name || email || 'U';
  const parts = source.trim().split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
};
