import React, { useCallback, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import {
  Button,
  Card,
  ErrorView,
  LoadingSpinner,
  ScreenHeader,
} from '../components';
import { getCategoryById } from '../constants/categories';
import { colors, spacing } from '../constants/theme';
import { expenseService } from '../services/api';
import { Expense, RootStackParamList } from '../types';
import {
  formatCurrency,
  formatDate,
  parseExpenseAmount,
} from '../utils/formatters';

type Props = NativeStackScreenProps<RootStackParamList, 'ExpenseDetails'>;

export const ExpenseDetailsScreen: React.FC<Props> = ({
  route,
  navigation,
}) => {
  const { expenseId } = route.params;
  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadExpense = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await expenseService.getById(expenseId);
      setExpense(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load expense');
    } finally {
      setLoading(false);
    }
  }, [expenseId]);

  useFocusEffect(
    useCallback(() => {
      loadExpense();
    }, [loadExpense])
  );

  const handleDelete = () => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: confirmDelete,
        },
      ]
    );
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await expenseService.delete(expenseId);
      Toast.show({
        type: 'success',
        text1: 'Deleted',
        text2: 'Expense removed successfully.',
      });
      navigation.goBack();
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Delete Failed',
        text2: err instanceof Error ? err.message : 'Please try again',
      });
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ScreenHeader
          title="Expense Details"
          showBack
          onBack={() => navigation.goBack()}
        />
        <LoadingSpinner fullScreen message="Loading expense..." />
      </View>
    );
  }

  if (error || !expense) {
    return (
      <View style={styles.container}>
        <ScreenHeader
          title="Expense Details"
          showBack
          onBack={() => navigation.goBack()}
        />
        <ErrorView
          message={error || 'Expense not found'}
          onRetry={loadExpense}
        />
      </View>
    );
  }

  const category = getCategoryById(expense.category);

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Expense Details"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.hero, { backgroundColor: category.color + '22' }]}>
          <View
            style={[styles.iconCircle, { backgroundColor: category.color + '44' }]}
          >
            <Ionicons name={category.icon} size={36} color={category.color} />
          </View>
          <Text style={styles.heroTitle}>{expense.title}</Text>
          <Text style={styles.heroAmount}>
            {formatCurrency(parseExpenseAmount(expense))}
          </Text>
          <View style={styles.badge}>
            <Text style={[styles.badgeText, { color: category.color }]}>
              {category.label}
            </Text>
          </View>
        </View>

        <Card style={styles.card}>
          <DetailRow icon="calendar-outline" label="Date" value={formatDate(expense.date)} />
          <DetailRow
            icon="person-outline"
            label="User ID"
            value={String(expense.userId)}
          />
          {expense.description ? (
            <DetailRow
              icon="document-text-outline"
              label="Description"
              value={expense.description}
            />
          ) : null}
          <DetailRow icon="key-outline" label="Expense ID" value={expense.id} />
        </Card>

        <Button
          title="Delete Expense"
          onPress={handleDelete}
          variant="danger"
          loading={deleting}
          style={styles.deleteBtn}
        />
      </ScrollView>
    </View>
  );
};

const DetailRow: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}> = ({ icon, label, value }) => (
  <View style={detailStyles.row}>
    <Ionicons name={icon} size={20} color={colors.primary} />
    <View style={detailStyles.content}>
      <Text style={detailStyles.label}>{label}</Text>
      <Text style={detailStyles.value}>{value}</Text>
    </View>
  </View>
);

const detailStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  content: {
    flex: 1,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    marginBottom: 2,
  },
  value: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  hero: {
    alignItems: 'center',
    borderRadius: 20,
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  heroAmount: {
    color: colors.danger,
    fontSize: 32,
    fontWeight: '800',
    marginBottom: spacing.md,
  },
  badge: {
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  card: {
    marginBottom: spacing.lg,
  },
  deleteBtn: {
    marginTop: spacing.md,
  },
});
