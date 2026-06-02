import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../constants/theme';
import { formatCurrency } from '../utils/formatters';

interface BudgetSummaryCardProps {
  label: string;
  amount: number;
  subtitle?: string;
  gradient?: [string, string];
}

export const BudgetSummaryCard: React.FC<BudgetSummaryCardProps> = ({
  label,
  amount,
  subtitle,
  gradient = [colors.primary, '#8B5CF6'],
}) => {
  return (
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.amount}>{formatCurrency(amount)}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    minHeight: 110,
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: spacing.xs,
  },
  label: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  amount: {
    color: colors.white,
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginTop: spacing.xs,
  },
});
