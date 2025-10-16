/**
 * useTasks Custom Hook
 * Manages task state and orchestrates all task operations
 * Abstracts business logic from UI components
 * Follows Single Responsibility Principle
 */

import { useState, useEffect, useCallback } from 'react';
import { Task, CreateTaskDTO } from '../../domain/entities/Task';
import { ITaskRepository } from '../../domain/repositories/ITaskRepository';
import { animations } from '../../utils/animations';

/**
 * Hook state interface
 */
interface UseTasksState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  remainingCount: number;
}

/**
 * Hook operations interface
 */
interface UseTasksOperations {
  addTask: (dto: CreateTaskDTO) => Promise<void>;
  toggleTaskComplete: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  syncTasks: () => Promise<void>;
  refreshTasks: () => Promise<void>;
}

/**
 * Hook return type
 */
type UseTasksReturn = UseTasksState & UseTasksOperations;

/**
 * Custom hook for task management
 * Encapsulates all task-related logic and state
 *
 * @param repository - Task repository instance (dependency injection)
 * @returns Task state and operations
 */
export const useTasks = (repository: ITaskRepository): UseTasksReturn => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [remainingCount, setRemainingCount] = useState<number>(0);

  /**
   * Loads tasks from repository
   * Called on mount and after operations
   */
  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const loadedTasks = await repository.getAllTasks();
      setTasks(loadedTasks);

      // Update remaining count
      const incomplete = loadedTasks.filter((t) => !t.completed).length;
      setRemainingCount(incomplete);
    } catch (err) {
      console.error('Failed to load tasks:', err);
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [repository]);

  /**
   * Initial load on mount
   */
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  /**
   * Syncs unsynced tasks with server
   * Safe to call even when offline
   */
  const syncTasks = useCallback(async () => {
    try {
      setError(null);

      const syncedCount = await repository.syncUnsyncedTasks();

      if (syncedCount > 0) {
        // Reload to update synced status
        await loadTasks();
      }
    } catch (err) {
      console.error('Failed to sync tasks:', err);
      // Don't show error to user - sync failures are expected when offline
    }
  }, [repository, loadTasks]);

  /**
   * Adds a new task
   * Triggers add animation and auto-syncs if online
   */
  const addTask = useCallback(
    async (dto: CreateTaskDTO) => {
      try {
        setError(null);

        // Trigger animation
        animations.addTask();

        // Add task via repository
        const newTask = await repository.addTask(dto);

        // Update local state immediately (optimistic update)
        setTasks((prev) => [newTask, ...prev]);
        setRemainingCount((prev) => prev + 1);

        // Auto-sync after adding task (background operation)
        // This will sync the newly added task if online
        syncTasks().catch(() => {
          // Silently fail - sync will happen later when online
        });
      } catch (err) {
        console.error('Failed to add task:', err);
        setError(err instanceof Error ? err.message : 'Failed to add task');
        // Reload to ensure consistency
        await loadTasks();
      }
    },
    [repository, loadTasks, syncTasks]
  );

  /**
   * Toggles task completion status
   * Triggers toggle animation and auto-syncs
   */
  const toggleTaskComplete = useCallback(
    async (id: string) => {
      try {
        setError(null);

        // Trigger animation
        animations.toggleTask();

        // Find current task state
        const currentTask = tasks.find((t) => t.id === id);
        const wasCompleted = currentTask?.completed ?? false;

        // Toggle via repository
        const updatedTask = await repository.toggleTaskComplete(id);

        // Update local state
        setTasks((prev) => prev.map((t) => (t.id === id ? updatedTask : t)));

        // Update remaining count
        setRemainingCount((prev) => (wasCompleted ? prev + 1 : prev - 1));

        // Auto-sync after toggling task (background operation)
        syncTasks().catch(() => {
          // Silently fail - sync will happen later when online
        });
      } catch (err) {
        console.error('Failed to toggle task:', err);
        setError(err instanceof Error ? err.message : 'Failed to toggle task');
        // Reload to ensure consistency
        await loadTasks();
      }
    },
    [repository, tasks, loadTasks, syncTasks]
  );

  /**
   * Deletes a task
   * Triggers delete animation and auto-syncs
   */
  const deleteTask = useCallback(
    async (id: string) => {
      try {
        setError(null);

        // Trigger animation
        animations.deleteTask();

        // Find task to check if it was incomplete
        const taskToDelete = tasks.find((t) => t.id === id);
        const wasIncomplete = taskToDelete && !taskToDelete.completed;

        // Delete via repository
        await repository.deleteTask(id);

        // Update local state
        setTasks((prev) => prev.filter((t) => t.id !== id));

        // Update remaining count if task was incomplete
        if (wasIncomplete) {
          setRemainingCount((prev) => prev - 1);
        }

        // Auto-sync after deleting task (background operation)
        syncTasks().catch(() => {
          // Silently fail - sync will happen later when online
        });
      } catch (err) {
        console.error('Failed to delete task:', err);
        setError(err instanceof Error ? err.message : 'Failed to delete task');
        // Reload to ensure consistency
        await loadTasks();
      }
    },
    [repository, tasks, loadTasks, syncTasks]
  );

  /**
   * Manually refreshes tasks
   * Used for pull-to-refresh
   */
  const refreshTasks = useCallback(async () => {
    await loadTasks();
  }, [loadTasks]);

  return {
    // State
    tasks,
    loading,
    error,
    remainingCount,

    // Operations
    addTask,
    toggleTaskComplete,
    deleteTask,
    syncTasks,
    refreshTasks,
  };
};
