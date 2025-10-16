/**
 * TaskItem Component
 * Displays a single task with toggle and delete functionality
 * Follows Single Responsibility Principle
 */

import React, { useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Task } from '../../domain/entities/Task';
import { COLORS, SPACING, TYPOGRAPHY, ACCESSIBILITY } from '../../utils/constants';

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

  const containerStyle = [styles.container, task.completed && styles.containerCompleted];

  const nameStyle = [styles.name, task.completed && styles.nameCompleted];

  const descriptionStyle = [styles.description, task.completed && styles.descriptionCompleted];

  return (
    <TouchableOpacity
      style={containerStyle}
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
        <View style={[styles.indicator, task.completed && styles.indicatorCompleted]}>
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>

        {/* Task Details */}
        <View style={styles.details}>
          <Text style={nameStyle} numberOfLines={2}>
            {task.name}
          </Text>

          {task.description && (
            <Text style={descriptionStyle} numberOfLines={3}>
              {task.description}
            </Text>
          )}

          {/* Sync Status Indicator */}
          {!task.synced && (
            <View style={styles.syncBadge}>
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
    backgroundColor: COLORS.card,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    minHeight: ACCESSIBILITY.minTouchSize,
  },
  containerCompleted: {
    backgroundColor: '#F9F9F9',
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
    borderColor: COLORS.border,
    marginRight: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorCompleted: {
    backgroundColor: COLORS.completed,
    borderColor: COLORS.completed,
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
    color: COLORS.text,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    marginBottom: SPACING.xs,
  },
  nameCompleted: {
    color: COLORS.textSecondary,
    textDecorationLine: 'line-through',
  },
  description: {
    fontSize: TYPOGRAPHY.fontSize.small,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  descriptionCompleted: {
    color: COLORS.border,
    textDecorationLine: 'line-through',
  },
  syncBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.warning,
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
