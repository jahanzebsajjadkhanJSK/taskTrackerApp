/**
 * TaskList Component
 * Renders list of tasks using FlatList
 * Optimized for performance with proper memoization
 * Uses theme context for styling
 */

import React, { useCallback } from 'react';
import { FlatList, View, Text, StyleSheet, ListRenderItem } from 'react-native';
import { Task } from '../../domain/entities/Task';
import { TaskItem } from './TaskItem';
import { useTheme } from '../context/ThemeContext';
import { SPACING, TYPOGRAPHY } from '../../utils/constants';

/**
 * Component props
 */
interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onRefresh?: () => Promise<void>;
  refreshing?: boolean;
}

/**
 * TaskList - Renders a scrollable list of tasks
 * Uses FlatList for performance optimization
 */
export const TaskList: React.FC<TaskListProps> = React.memo(
  ({ tasks, onToggleComplete, onDelete, onRefresh, refreshing = false }) => {
    const { colors } = useTheme();
    /**
     * Extracts unique key for each task
     * Required by FlatList for optimization
     */
    const keyExtractor = useCallback((item: Task) => item.id, []);

    /**
     * Renders individual task item
     * Memoized to prevent unnecessary re-renders
     */
    const renderItem: ListRenderItem<Task> = useCallback(
      ({ item }) => <TaskItem task={item} onToggleComplete={onToggleComplete} onDelete={onDelete} />,
      [onToggleComplete, onDelete]
    );

    /**
     * Renders empty state
     * Shown when no tasks exist
     */
    const renderEmpty = useCallback(
      () => (
        <View style={[styles.emptyContainer, { backgroundColor: colors.background }]}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No tasks yet.</Text>
          <Text style={[styles.emptySubtext, { color: colors.border }]}>Add a task above to get started!</Text>
        </View>
      ),
      [colors]
    );

    /**
     * Item separator
     * Not needed as we use borderBottom on items
     */
    const itemSeparator = useCallback(() => null, []);

    return (
      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ItemSeparatorComponent={itemSeparator}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={tasks.length === 0 ? styles.emptyList : undefined}
        onRefresh={onRefresh}
        refreshing={refreshing}
        // Performance optimizations
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        initialNumToRender={10}
        windowSize={10}
        // Accessibility
        accessibilityLabel="Task list"
      />
    );
  }
);

TaskList.displayName = 'TaskList';

const styles = StyleSheet.create({
  emptyList: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.fontSize.large,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    marginBottom: SPACING.sm,
  },
  emptySubtext: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    textAlign: 'center',
  },
});
