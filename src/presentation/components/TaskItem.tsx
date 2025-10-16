/**
 * TaskItem Component
 * Displays a single task with toggle and delete functionality
 * Follows Single Responsibility Principle
 * Uses theme context for styling
 */

import React, { useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Task } from '../../domain/entities/Task';
import { useTheme } from '../context/ThemeContext';
import { SPACING, TYPOGRAPHY, ACCESSIBILITY } from '../../utils/constants';

/**
 * Component props
 */
interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

/**
 * TaskItem - Renders a single task
 * Tap to toggle completion, long press to delete
 */
export const TaskItem: React.FC<TaskItemProps> = React.memo(({ task, onToggleComplete, onDelete }) => {
  const { colors, theme } = useTheme();
  /**
   * Handles tap to toggle completion
   */
  const handlePress = useCallback(() => {
    onToggleComplete(task.id);
  }, [task.id, onToggleComplete]);

  /**
   * Handles long press to delete
   * Shows confirmation alert
   */
  const handleLongPress = useCallback(() => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task.name}"?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(task.id),
        },
      ],
      { cancelable: true }
    );
  }, [task.id, task.name, onDelete]);

  // Dynamic styles based on completion status and theme
  const completedBgColor = theme === 'dark' ? '#1A1A1C' : '#F9F9F9';

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: colors.card, borderBottomColor: colors.border },
        task.completed && { backgroundColor: completedBgColor },
      ]}
      onPress={handlePress}
      onLongPress={handleLongPress}
      activeOpacity={0.7}
      accessibilityLabel={`Task: ${task.name}`}
      accessibilityHint={`Tap to mark as ${task.completed ? 'incomplete' : 'complete'}, long press to delete`}
      accessibilityRole="button"
      accessibilityState={{ checked: task.completed }}
    >
      <View style={styles.content}>
        {/* Completion Indicator */}
        <View
          style={[
            styles.indicator,
            { borderColor: colors.border },
            task.completed && { backgroundColor: colors.completed, borderColor: colors.completed },
          ]}
        >
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>

        {/* Task Details */}
        <View style={styles.details}>
          <Text
            style={[
              styles.name,
              { color: colors.text },
              task.completed && { color: colors.textSecondary, textDecorationLine: 'line-through' },
            ]}
            numberOfLines={2}
          >
            {task.name}
          </Text>

          {task.description && (
            <Text
              style={[
                styles.description,
                { color: colors.textSecondary },
                task.completed && { color: colors.border, textDecorationLine: 'line-through' },
              ]}
              numberOfLines={3}
            >
              {task.description}
            </Text>
          )}

          {/* Sync Status Indicator */}
          {!task.synced && (
            <View style={[styles.syncBadge, { backgroundColor: colors.warning }]}>
              <Text style={styles.syncBadgeText}>Not synced</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
});

TaskItem.displayName = 'TaskItem';

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    minHeight: ACCESSIBILITY.minTouchSize,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  indicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    marginRight: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    marginBottom: SPACING.xs,
  },
  description: {
    fontSize: TYPOGRAPHY.fontSize.small,
    marginBottom: SPACING.xs,
  },
  syncBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: SPACING.xs,
  },
  syncBadgeText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
});
