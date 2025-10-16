/**
 * Local Data Source Interface
 * Contract for local storage operations (AsyncStorage, MMKV, etc.)
 * Follows Interface Segregation Principle
 */

import { Task } from '../../domain/entities/Task';

/**
 * Interface for local storage operations
 * Allows swapping storage implementations (AsyncStorage, MMKV, SQLite, etc.)
 */
export interface ILocalDataSource {
  /**
   * Retrieves all tasks from local storage
   * @returns Promise resolving to array of tasks (empty array if none exist)
   * @throws Error if storage read fails
   */
  getTasks(): Promise<Task[]>;

  /**
   * Saves tasks to local storage
   * Completely replaces existing tasks
   * @param tasks - Array of tasks to save
   * @returns Promise resolving when save is complete
   * @throws Error if storage write fails
   */
  saveTasks(tasks: Task[]): Promise<void>;

  /**
   * Clears all tasks from local storage
   * @returns Promise resolving when clear is complete
   * @throws Error if storage clear fails
   */
  clearTasks(): Promise<void>;
}
