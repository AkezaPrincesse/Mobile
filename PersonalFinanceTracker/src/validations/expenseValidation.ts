import { ExpenseFormData } from '../types';
import { ValidationErrors } from './authValidation';

export const validateExpense = (data: ExpenseFormData): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!data.title.trim()) {
    errors.title = 'Title is required';
  } else if (data.title.trim().length < 2) {
    errors.title = 'Title must be at least 2 characters';
  }

  if (!data.amount.trim()) {
    errors.amount = 'Amount is required';
  } else {
    const amount = parseFloat(data.amount);
    if (isNaN(amount) || amount <= 0) {
      errors.amount = 'Enter a valid amount greater than 0';
    }
  }

  if (!data.category) {
    errors.category = 'Please select a category';
  }

  if (!data.date) {
    errors.date = 'Date is required';
  }

  if (!data.userId) {
    errors.userId = 'User session expired. Please log in again';
  }

  return errors;
};

export { hasValidationErrors } from './authValidation';
