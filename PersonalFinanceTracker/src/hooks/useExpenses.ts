import { useCallback, useState } from 'react';
import { expenseService } from '../services/api';
import { Expense } from '../types';
import { useAuth } from '../context/AuthContext';
import { parseExpenseAmount } from '../utils/formatters';

export const useExpenses = () => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await expenseService.getAll();
      const userExpenses = user
        ? data.filter((e) => String(e.userId) === String(user.id))
        : data;
      const sorted = [...userExpenses].sort(
        (a, b) =>
          new Date(b.date || b.createdAt || 0).getTime() -
          new Date(a.date || a.createdAt || 0).getTime()
      );
      setExpenses(sorted);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load expenses');
    } finally {
      setLoading(false);
    }
  }, [user]);

  const stats = {
    total: expenses.reduce((sum, e) => sum + parseExpenseAmount(e), 0),
    count: expenses.length,
    average: expenses.length
      ? expenses.reduce((sum, e) => sum + parseExpenseAmount(e), 0) /
        expenses.length
      : 0,
    thisMonth: expenses
      .filter((e) => {
        const d = new Date(e.date);
        const now = new Date();
        return (
          d.getMonth() === now.getMonth() &&
          d.getFullYear() === now.getFullYear()
        );
      })
      .reduce((sum, e) => sum + parseExpenseAmount(e), 0),
  };

  return {
    expenses,
    loading,
    error,
    stats,
    fetchExpenses,
    setExpenses,
  };
};
