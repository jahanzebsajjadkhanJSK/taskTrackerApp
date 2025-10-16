/**
 * TaskCounter Component
 * Displays count of remaining (incomplete) tasks
 * Follows Single Responsibility Principle
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';

/**
 * Component props
 */
interface TaskCounterProps {
  count: number;
}

/**
 * TaskCounter - Displays remaining task count
 * Handles proper pluralization
 */
export const TaskCounter: React.FC<TaskCounterProps> = React.memo(({ count }) => {
  const taskText = count === 1 ? 'task' : 'tasks';

  return (
    <View style={styles.container}>
      <Text style={styles.countText} accessibilityLabel={`${count} ${taskText} remaining`}>
        <Text style={styles.countNumber}>{count}</Text> {taskText} remaining
      </Text>
    </View>
  );
});

TaskCounter.displayName = 'TaskCounter';

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  countText: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.textSecondary,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  countNumber: {
    fontSize: TYPOGRAPHY.fontSize.large,
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
});
