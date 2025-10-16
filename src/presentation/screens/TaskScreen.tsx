/**
 * TaskScreen - Main Screen Component
 * Integrates all components and manages overall layout
 * Uses Context API for state management (no prop drilling)
 */

import React, { useEffect, useCallback } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, StatusBar, SafeAreaView, Platform, TouchableOpacity } from 'react-native';
import { useTaskContext } from '../context/TaskContext';
import { useTheme } from '../context/ThemeContext';
import { useNetworkStatus } from '../hooks/useNetworkStatus';
import { TaskCounter } from '../components/TaskCounter';
import { TaskInput } from '../components/TaskInput';
import { TaskList } from '../components/TaskList';
import { SPACING, TYPOGRAPHY } from '../../utils/constants';

/**
 * TaskScreen - Main application screen
 * Displays task counter, input form, and task list
 * Uses Context API for tasks and theme
 */
export const TaskScreen: React.FC = () => {
  // Get task state from Context (eliminates prop drilling)
  const { tasks, loading, error, remainingCount, addTask, toggleTaskComplete, deleteTask, syncTasks, refreshTasks } =
    useTaskContext();

  // Get theme state from Context
  const { theme, colors, toggleTheme } = useTheme();

  // Network status hook
  const { isOnline } = useNetworkStatus();

  /**
   * Auto-sync when coming online
   */
  useEffect(() => {
    if (isOnline) {
      syncTasks();
    }
  }, [isOnline, syncTasks]);

  /**
   * Handle pull-to-refresh
   */
  const handleRefresh = useCallback(async () => {
    await refreshTasks();
    if (isOnline) {
      await syncTasks();
    }
  }, [refreshTasks, syncTasks, isOnline]);

  /**
   * Loading state
   */
  if (loading && tasks.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={colors.card} translucent={false} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Loading tasks...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={colors.card} translucent={false} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Task Tracker</Text>

        <View style={styles.headerRight}>
          {/* Network Status Indicator */}
          <View style={[styles.statusIndicator, isOnline ? styles.statusOnline : styles.statusOffline]}>
            <Text style={styles.statusText}>{isOnline ? '● Online' : '● Offline'}</Text>
          </View>

          {/* Theme Toggle Button */}
          <TouchableOpacity
            style={[styles.themeToggle, { backgroundColor: colors.primary }]}
            onPress={toggleTheme}
            accessibilityLabel={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            accessibilityRole="button"
            accessibilityHint="Toggles between light and dark theme"
          >
            <Text style={styles.themeToggleText}>{theme === 'light' ? '🌙' : '☀️'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Error Display */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.danger }]}>⚠️ {error}</Text>
        </View>
      )}

      {/* Task Counter */}
      <TaskCounter count={remainingCount} />

      {/* Task Input Form */}
      <TaskInput onAddTask={addTask} disabled={loading} />

      {/* Task List */}
      <TaskList
        tasks={tasks}
        onToggleComplete={toggleTaskComplete}
        onDelete={deleteTask}
        onRefresh={handleRefresh}
        refreshing={loading}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  header: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  statusIndicator: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 12,
  },
  statusOnline: {
    backgroundColor: '#E8F5E9',
  },
  statusOffline: {
    backgroundColor: '#FFEBEE',
  },
  statusText: {
    fontSize: TYPOGRAPHY.fontSize.small,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: '#000000',
  },
  themeToggle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  themeToggleText: {
    fontSize: 18,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: TYPOGRAPHY.fontSize.medium,
  },
  errorContainer: {
    backgroundColor: '#FFEBEE',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
  },
  errorText: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
});
