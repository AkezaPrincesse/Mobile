import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import {
  BudgetSummaryCard,
  CategoryFilter,
  EmptyState,
  ErrorView,
  ExpenseCard,
  LoadingSpinner,
  ScreenHeader,
} from '../components';
import { ALL_CATEGORIES_FILTER } from '../constants/categories';
import { colors, spacing } from '../constants/theme';
import { useExpenses } from '../hooks/useExpenses';
import { useAuth } from '../context/AuthContext';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Expense, MainTabParamList, RootStackParamList } from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Dashboard'>,
  NativeStackScreenProps<RootStackParamList>
>;

export const DashboardScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuth();
  const { expenses, loading, error, stats, fetchExpenses } = useExpenses();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(ALL_CATEGORIES_FILTER);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchExpenses();
    }, [fetchExpenses])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchExpenses();
    setRefreshing(false);
  };

  const filteredExpenses = useMemo(() => {
    return expenses.filter((e) => {
      const matchesSearch =
        !search.trim() ||
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.description?.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        categoryFilter === ALL_CATEGORIES_FILTER ||
        e.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [expenses, search, categoryFilter]);

  const renderItem = ({ item }: { item: Expense }) => (
    <ExpenseCard
      expense={item}
      onPress={() =>
        navigation.navigate('ExpenseDetails', { expenseId: item.id })
      }
    />
  );

  const ListHeader = () => (
    <View>
      <View style={styles.summaryRow}>
        <BudgetSummaryCard
          label="Total Spent"
          amount={stats.total}
          subtitle={`${stats.count} transactions`}
        />
        <BudgetSummaryCard
          label="This Month"
          amount={stats.thisMonth}
          subtitle="Current month"
          gradient={['#00D9A5', '#00B894']}
        />
      </View>
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{stats.count}</Text>
          <Text style={styles.statLabel}>Expenses</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            ${stats.average.toFixed(0)}
          </Text>
          <Text style={styles.statLabel}>Avg. Spend</Text>
        </View>
      </View>
      <View style={styles.searchWrap}>
        <Ionicons
          name="search"
          size={20}
          color={colors.textMuted}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search expenses..."
          placeholderTextColor={colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
      </View>
      <CategoryFilter
        selected={categoryFilter}
        onSelect={setCategoryFilter}
      />
      <Text style={styles.sectionTitle}>Recent Expenses</Text>
    </View>
  );

  if (loading && !refreshing && expenses.length === 0) {
    return (
      <View style={styles.container}>
        <ScreenHeader
          title="Dashboard"
          subtitle={`Hello, ${user?.name || user?.username || 'User'}`}
        />
        <LoadingSpinner fullScreen message="Loading your expenses..." />
      </View>
    );
  }

  if (error && expenses.length === 0) {
    return (
      <View style={styles.container}>
        <ScreenHeader title="Dashboard" />
        <ErrorView message={error} onRetry={fetchExpenses} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Dashboard"
        subtitle={`Hello, ${user?.name || user?.username || 'User'}`}
      />
      <FlatList
        data={filteredExpenses}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListEmptyComponent={
          <EmptyState
            title="No expenses found"
            message={
              search || categoryFilter !== ALL_CATEGORIES_FILTER
                ? 'Try adjusting your search or filter'
                : 'Add your first expense to get started'
            }
            icon="receipt-outline"
            actionLabel={
              !search && categoryFilter === ALL_CATEGORIES_FILTER
                ? 'Add Expense'
                : undefined
            }
            onAction={() => navigation.navigate('AddExpense')}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  summaryRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    marginHorizontal: -spacing.xs,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  statValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
    paddingVertical: spacing.md,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '600',
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
});
