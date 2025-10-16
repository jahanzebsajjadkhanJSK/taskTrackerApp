/**
 * Task Repository Interface (Contract)
 * Follows Dependency Inversion Principle (SOLID)
 * High-level modules depend on this abstraction, not on concrete implementations
 */

import { Task, CreateTaskDTO, UpdateTaskDTO } from '../entities/Task';

/**
 * Repository interface defining all task data operations
 * This abstraction allows us to swap implementations without affecting business logic
 */
export interface ITaskRepository {
  /**
   * Retrieves all tasks from storage
   * @returns Promise resolving to array of tasks
   * @throws Error if retrieval fails
   */
  getAllTasks(): Promise<Task[]>;

  /**
   * Adds a new task to storage
   * @param dto - Task creation data
   * @returns Promise resolving to the created task
   * @throws Error if creation fails or validation fails
   */
  addTask(dto: CreateTaskDTO): Promise<Task>;

  /**
   * Updates an existing task
   * @param dto - Task update data with id
   * @returns Promise resolving to the updated task
   * @throws Error if task not found or update fails
   */
  updateTask(dto: UpdateTaskDTO): Promise<Task>;

  /**
   * Deletes a task by id
   * @param id - Task identifier
   * @returns Promise resolving when deletion is complete
   * @throws Error if task not found or deletion fails
   */
  deleteTask(id: string): Promise<void>;

  /**
   * Toggles task completion status
   * @param id - Task identifier
   * @returns Promise resolving to the updated task
   * @throws Error if task not found or update fails
   */
  toggleTaskComplete(id: string): Promise<Task>;

  /**
   * Synchronizes all unsynced tasks with remote server
   * @returns Promise resolving to number of tasks synced
   * @throws Error if sync fails
   */
  syncUnsyncedTasks(): Promise<number>;

  /**
   * Gets count of incomplete tasks
   * @returns Promise resolving to count of incomplete tasks
   */
  getIncompleteTasksCount(): Promise<number>;
}
