/**
 * Remote Data Source Interface
 * Contract for remote API operations
 * Follows Interface Segregation Principle
 */

import { Task } from '../../domain/entities/Task';

/**
 * Interface for remote server operations
 * Allows swapping API implementations (REST, GraphQL, etc.)
 */
export interface IRemoteDataSource {
  /**
   * Synchronizes tasks with remote server
   * Sends unsynced tasks to the server
   * @param tasks - Array of tasks to sync
   * @returns Promise resolving when sync is complete
   * @throws Error if network request fails
   */
  syncTasks(tasks: Task[]): Promise<void>;

  /**
   * Checks if device has network connectivity
   * @returns Promise resolving to true if online, false otherwise
   */
  isOnline(): Promise<boolean>;
}
