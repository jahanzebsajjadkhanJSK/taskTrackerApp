/**
 * TaskScreen - Main Screen Component
 * Integrates all components and manages overall layout
 * Uses dependency injection for repository
 */

import React, { useEffect, useCallback } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, StatusBar, SafeAreaView, Platform } from 'react-native';
import { ITaskRepository } from '../../domain/repositories/ITaskRepository';
import { useTasks } from '../hooks/useTasks';
import { useNetworkStatus } from '../hooks/useNetworkStatus';
import { TaskCounter } from '../components/TaskCounter';
import { TaskInput } from '../components/TaskInput';
import { TaskList } from '../components/TaskList';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';

/**
 * Screen props
 */
interface TaskScreenProps {
  repository: ITaskRepository;
}

/**
 * TaskScreen - Main application screen
 * Displays task counter, input form, and task list
 */
export const TaskScreen: React.FC<TaskScreenProps> = ({ repository }) => {
  // Task management hook
  const { tasks, loading, error, remainingCount, addTask, toggleTaskComplete, deleteTask, syncTasks, refreshTasks } =
    useTasks(repository);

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
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.card} translucent={false} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading tasks...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.card} translucent={false} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Task Tracker</Text>

        {/* Network Status Indicator */}
        <View style={[styles.statusIndicator, isOnline ? styles.statusOnline : styles.statusOffline]}>
          <Text style={styles.statusText}>{isOnline ? '● Online' : '● Offline'}</Text>
        </View>
      </View>

      {/* Error Display */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>⚠️ {error}</Text>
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
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  header: {
    backgroundColor: COLORS.card,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text,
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
    color: COLORS.text,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.textSecondary,
  },
  errorContainer: {
    backgroundColor: '#FFEBEE',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.danger,
  },
  errorText: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.danger,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
});
