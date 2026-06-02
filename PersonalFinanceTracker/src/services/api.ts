import axios, { AxiosError } from 'axios';
import { API_BASE_URL } from '../constants/api';
import { Expense, ExpenseFormData, User } from '../types';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const message =
      (error.response?.data as { message?: string })?.message ||
      error.message ||
      'Network request failed';
    return Promise.reject(new Error(message));
  }
);

export const userService = {
  async getByUsername(username: string): Promise<User[]> {
    const { data } = await apiClient.get<User[]>('/users', {
      params: { username },
    });
    return data;
  },
};

export const expenseService = {
  async getAll(): Promise<Expense[]> {
    const { data } = await apiClient.get<Expense[]>('/expenses');
    return data;
  },

  async getById(id: string): Promise<Expense> {
    const { data } = await apiClient.get<Expense>(`/expenses/${id}`);
    return data;
  },

  async create(expense: ExpenseFormData): Promise<Expense> {
    const { data } = await apiClient.post<Expense>('/expenses', {
      ...expense,
      amount: parseFloat(expense.amount),
    });
    return data;
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/expenses/${id}`);
  },
};

export default apiClient;
