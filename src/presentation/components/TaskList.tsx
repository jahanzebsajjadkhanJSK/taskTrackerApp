/**
 * TaskList Component
 * Renders list of tasks using FlatList
 * Optimized for performance with proper memoization
 */

import React, { useCallback } from 'react';
import { FlatList, View, Text, StyleSheet, ListRenderItem } from 'react-native';
import { Task } from '../../domain/entities/Task';
import { TaskItem } from './TaskItem';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';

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
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No tasks yet.</Text>
          <Text style={styles.emptySubtext}>Add a task above to get started!</Text>
        </View>
      ),
      []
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
    backgroundColor: COLORS.background,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.fontSize.large,
    color: COLORS.textSecondary,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    marginBottom: SPACING.sm,
  },
  emptySubtext: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.border,
    textAlign: 'center',
  },
});
