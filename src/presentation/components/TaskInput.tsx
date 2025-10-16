/**
 * TaskInput Component
 * Input form for creating new tasks
 * Handles validation and submission
 */

import React, { useState, useCallback } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Keyboard } from 'react-native';
import { CreateTaskDTO } from '../../domain/entities/Task';
import { COLORS, SPACING, TYPOGRAPHY, ACCESSIBILITY, VALIDATION } from '../../utils/constants';

/**
 * Component props
 */
interface TaskInputProps {
  onAddTask: (dto: CreateTaskDTO) => Promise<void>;
  disabled?: boolean;
}

/**
 * TaskInput - Form for adding new tasks
 * Includes name input, optional description, and submit button
 */
export const TaskInput: React.FC<TaskInputProps> = React.memo(({ onAddTask, disabled = false }) => {
  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  /**
   * Validates and submits task
   */
  const handleSubmit = useCallback(async () => {
    const trimmedName = name.trim();

    // Validation
    if (!trimmedName) {
      return;
    }

    if (trimmedName.length > VALIDATION.maxTaskNameLength) {
      alert(`Task name must be ${VALIDATION.maxTaskNameLength} characters or less`);
      return;
    }

    const trimmedDescription = description.trim();
    if (trimmedDescription.length > VALIDATION.maxTaskDescriptionLength) {
      alert(`Description must be ${VALIDATION.maxTaskDescriptionLength} characters or less`);
      return;
    }

    try {
      setIsSubmitting(true);

      const dto: CreateTaskDTO = {
        name: trimmedName,
        description: trimmedDescription || undefined,
      };

      await onAddTask(dto);

      // Clear inputs on success
      setName('');
      setDescription('');
      Keyboard.dismiss();
    } catch (error) {
      console.error('Failed to add task:', error);
      // Error already handled by hook
    } finally {
      setIsSubmitting(false);
    }
  }, [name, description, onAddTask]);

  const isValid = name.trim().length > 0;
  const isDisabled = disabled || isSubmitting || !isValid;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.nameInput}
        placeholder="Task name (required)"
        placeholderTextColor={COLORS.placeholder}
        value={name}
        onChangeText={setName}
        editable={!disabled && !isSubmitting}
        maxLength={VALIDATION.maxTaskNameLength}
        returnKeyType="next"
        accessibilityLabel="Task name input"
        accessibilityHint="Enter the name of your task"
      />

      <TextInput
        style={styles.descriptionInput}
        placeholder="Description (optional)"
        placeholderTextColor={COLORS.placeholder}
        value={description}
        onChangeText={setDescription}
        editable={!disabled && !isSubmitting}
        maxLength={VALIDATION.maxTaskDescriptionLength}
        multiline
        numberOfLines={2}
        returnKeyType="done"
        accessibilityLabel="Task description input"
        accessibilityHint="Enter an optional description for your task"
      />

      <TouchableOpacity
        style={[styles.addButton, isDisabled && styles.addButtonDisabled]}
        onPress={handleSubmit}
        disabled={isDisabled}
        accessibilityLabel="Add task button"
        accessibilityHint="Tap to add the new task"
        accessibilityRole="button"
      >
        <Text style={[styles.addButtonText, isDisabled && styles.addButtonTextDisabled]}>
          {isSubmitting ? 'Adding...' : 'Add Task'}
        </Text>
      </TouchableOpacity>
    </View>
  );
});

TaskInput.displayName = 'TaskInput';

const styles = StyleSheet.create({
  container: {
    padding: SPACING.md,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  nameInput: {
    backgroundColor: COLORS.background,
    borderRadius: 8,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text,
    minHeight: ACCESSIBILITY.minTouchSize,
  },
  descriptionInput: {
    backgroundColor: COLORS.background,
    borderRadius: 8,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    padding: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: ACCESSIBILITY.minTouchSize,
  },
  addButtonDisabled: {
    backgroundColor: COLORS.border,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.fontSize.medium,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
  addButtonTextDisabled: {
    color: COLORS.textSecondary,
  },
});
