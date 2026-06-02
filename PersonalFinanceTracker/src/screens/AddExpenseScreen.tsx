import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Toast from 'react-native-toast-message';
import {
  Button,
  CategoryPicker,
  Input,
  ScreenHeader,
} from '../components';
import { colors, spacing } from '../constants/theme';
import { expenseService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { ExpenseFormData, MainTabParamList } from '../types';
import {
  hasValidationErrors,
  validateExpense,
} from '../validations/expenseValidation';
import { formatDate, formatDateForApi } from '../utils/formatters';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

type Props = BottomTabScreenProps<MainTabParamList, 'AddExpense'>;

const initialForm = (userId: string): ExpenseFormData => ({
  title: '',
  amount: '',
  category: '',
  description: '',
  date: formatDateForApi(new Date()),
  userId,
});

export const AddExpenseScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuth();
  const [form, setForm] = useState<ExpenseFormData>(
    initialForm(user?.id || '')
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const updateField = (key: keyof ExpenseFormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async () => {
    const data = { ...form, userId: user?.id || form.userId };
    const validationErrors = validateExpense(data);
    setErrors(validationErrors);
    if (hasValidationErrors(validationErrors)) return;

    setLoading(true);
    try {
      await expenseService.create(data);
      Toast.show({
        type: 'success',
        text1: 'Expense Added',
        text2: 'Your expense was saved successfully.',
      });
      setForm(initialForm(user?.id || ''));
      setSelectedDate(new Date());
      navigation.navigate('Dashboard');
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Failed to add expense',
        text2: err instanceof Error ? err.message : 'Please try again',
      });
    } finally {
      setLoading(false);
    }
  };

  const onDateChange = (_: unknown, date?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (date) {
      setSelectedDate(date);
      updateField('date', formatDateForApi(date));
    }
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Add Expense" subtitle="Record a new transaction" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Input
            label="Title"
            placeholder="e.g. Grocery shopping"
            value={form.title}
            onChangeText={(v) => updateField('title', v)}
            error={errors.title}
          />
          <Input
            label="Amount"
            placeholder="0.00"
            value={form.amount}
            onChangeText={(v) => updateField('amount', v)}
            keyboardType="decimal-pad"
            error={errors.amount}
          />
          <CategoryPicker
            selected={form.category}
            onSelect={(id) => updateField('category', id)}
            error={errors.category}
          />
          <Input
            label="Description (optional)"
            placeholder="Add notes..."
            value={form.description}
            onChangeText={(v) => updateField('description', v)}
            multiline
            numberOfLines={3}
            style={styles.textArea}
          />
          <Text style={styles.label}>Date</Text>
          <Pressable
            style={styles.dateBtn}
            onPress={() => setShowDatePicker(true)}
          >
            <Ionicons name="calendar" size={20} color={colors.primary} />
            <Text style={styles.dateText}>{formatDate(form.date)}</Text>
          </Pressable>
          {errors.date ? (
            <Text style={styles.error}>{errors.date}</Text>
          ) : null}
          {showDatePicker ? (
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display="default"
              onChange={onDateChange}
              maximumDate={new Date()}
            />
          ) : null}
          <Button
            title="Save Expense"
            onPress={handleSubmit}
            loading={loading}
            style={styles.submit}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: spacing.sm,
    fontWeight: '500',
  },
  dateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  dateText: {
    color: colors.text,
    fontSize: 16,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  error: {
    color: colors.danger,
    fontSize: 12,
    marginTop: -spacing.md,
    marginBottom: spacing.md,
  },
  submit: {
    marginTop: spacing.md,
  },
});
