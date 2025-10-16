/**
 * TaskCounter Component
 * Displays count of remaining (incomplete) tasks
 * Follows Single Responsibility Principle
 * Uses theme context for styling
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { SPACING, TYPOGRAPHY } from '../../utils/constants';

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
  const { colors } = useTheme();
  const taskText = count === 1 ? 'task' : 'tasks';

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
      <Text style={[styles.countText, { color: colors.textSecondary }]} accessibilityLabel={`${count} ${taskText} remaining`}>
        <Text style={[styles.countNumber, { color: colors.primary }]}>{count}</Text> {taskText} remaining
      </Text>
    </View>
  );
});

TaskCounter.displayName = 'TaskCounter';

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
  },
  countText: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  countNumber: {
    fontSize: TYPOGRAPHY.fontSize.large,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
});
