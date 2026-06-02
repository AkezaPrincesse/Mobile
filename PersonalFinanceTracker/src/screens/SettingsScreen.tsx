import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Card, ScreenHeader } from '../components';
import { colors, spacing } from '../constants/theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const [notifications, setNotifications] = useState(true);
  const [biometric, setBiometric] = useState(false);

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Settings"
        subtitle="App preferences"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Card>
          <SettingRow
            label="Push Notifications"
            description="Receive alerts for new expenses"
            value={notifications}
            onValueChange={setNotifications}
          />
          <SettingRow
            label="Biometric Login"
            description="Use fingerprint or Face ID"
            value={biometric}
            onValueChange={setBiometric}
          />
        </Card>
        <Card style={styles.infoCard}>
          <Text style={styles.infoTitle}>About</Text>
          <Text style={styles.infoText}>Personal Finance Tracker</Text>
          <Text style={styles.infoText}>Version 1.0.0</Text>
          <Text style={styles.infoText}>ABCD Ltd — NE Mobile Practical</Text>
          <Text style={styles.infoMuted}>
            Built with React Native, Expo, Axios, and MockAPI
          </Text>
        </Card>
      </ScrollView>
    </View>
  );
};

const SettingRow: React.FC<{
  label: string;
  description: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
}> = ({ label, description, value, onValueChange }) => (
  <View style={settingStyles.row}>
    <View style={settingStyles.text}>
      <Text style={settingStyles.label}>{label}</Text>
      <Text style={settingStyles.description}>{description}</Text>
    </View>
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: colors.border, true: colors.primary }}
      thumbColor={colors.white}
    />
  </View>
);

const settingStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  text: {
    flex: 1,
    marginRight: spacing.md,
  },
  label: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  description: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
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
  infoCard: {
    marginTop: spacing.lg,
  },
  infoTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  infoText: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  infoMuted: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: spacing.md,
    lineHeight: 18,
  },
});
