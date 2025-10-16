/**
 * Task Context
 * Wraps existing useTasks custom hook and provides state globally via Context
 * Maintains custom hook abstraction while eliminating prop drilling
 */

import React, { createContext, useContext, ReactNode } from 'react';
import { Task, CreateTaskDTO } from '../../domain/entities/Task';
import { useTasks as useTasksHook } from '../hooks/useTasks';
import { useRepository } from './RepositoryContext';

/**
 * Context value interface
 * Same interface as useTasks hook return type
 */
interface TaskContextValue {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  remainingCount: number;
  addTask: (dto: CreateTaskDTO) => Promise<void>;
  toggleTaskComplete: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  syncTasks: () => Promise<void>;
  refreshTasks: () => Promise<void>;
}

/**
 * Provider props
 */
interface TaskProviderProps {
  children: ReactNode;
}

/**
 * Create Context with undefined default
 * Forces usage within Provider
 */
const TaskContext = createContext<TaskContextValue | undefined>(undefined);

/**
 * Task Provider Component
 * Uses existing useTasks hook and provides state globally
 *
 * IMPORTANT: This maintains the custom hook pattern!
 * The hook logic remains intact, we just provide it via Context
 *
 * @param children - Child components
 */
export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  // Get repository from Context (DI via Context)
  const { taskRepository } = useRepository();

  // Use existing useTasks custom hook
  // This maintains all the hook logic - we're just wrapping it!
  const taskState = useTasksHook(taskRepository);

  return <TaskContext.Provider value={taskState}>{children}</TaskContext.Provider>;
};

/**
 * Custom hook to access Task Context
 * Replaces prop drilling for task operations
 *
 * IMPORTANT: This is different from the useTasks hook in hooks/useTasks.ts
 * That hook contains the logic, this hook accesses it from Context
 *
 * @returns Task context value
 */
export const useTaskContext = (): TaskContextValue => {
  const context = useContext(TaskContext);

  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }

  return context;
};
