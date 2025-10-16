/**
 * Task Repository Implementation
 * Implements ITaskRepository interface
 * Coordinates between local and remote data sources
 * Follows Repository Pattern and Dependency Injection
 */

import { v4 as uuidv4 } from 'uuid';
import { ITaskRepository } from '../../domain/repositories/ITaskRepository';
import { Task, CreateTaskDTO, UpdateTaskDTO, TaskFactory, TaskValidator } from '../../domain/entities/Task';
import { ILocalDataSource } from '../datasources/ILocalDataSource';
import { IRemoteDataSource } from '../datasources/IRemoteDataSource';

/**
 * Task Repository - Central data management layer
 * Implements offline-first architecture with sync capability
 */
export class TaskRepository implements ITaskRepository {
  constructor(
    private readonly localDataSource: ILocalDataSource,
    private readonly remoteDataSource: IRemoteDataSource
  ) {}

  /**
   * Retrieves all tasks from local storage
   * Offline-first: Always reads from local storage
   */
  async getAllTasks(): Promise<Task[]> {
    try {
      const tasks = await this.localDataSource.getTasks();
      return tasks.sort((a, b) => b.createdAt - a.createdAt); // Sort by newest first
    } catch (error) {
      console.error('Failed to get all tasks:', error);
      throw error;
    }
  }

  /**
   * Adds a new task
   * Validates input, creates task, saves to local storage
   */
  async addTask(dto: CreateTaskDTO): Promise<Task> {
    try {
      // Validate input
      if (!TaskValidator.isValidName(dto.name)) {
        throw new Error('Invalid task name: must be 1-200 characters');
      }

      if (!TaskValidator.isValidDescription(dto.description)) {
        throw new Error('Invalid description: must be <= 1000 characters');
      }

      // Generate unique ID
      const id = uuidv4();

      // Create task entity using factory
      const newTask = TaskFactory.create(dto, id);

      // Get existing tasks
      const tasks = await this.localDataSource.getTasks();

      // Add new task
      tasks.push(newTask);

      // Save to local storage
      await this.localDataSource.saveTasks(tasks);

      return newTask;
    } catch (error) {
      console.error('Failed to add task:', error);
      throw error;
    }
  }

  /**
   * Updates an existing task
   * Finds task by ID, updates fields, saves to storage
   */
  async updateTask(dto: UpdateTaskDTO): Promise<Task> {
    try {
      const tasks = await this.localDataSource.getTasks();

      const taskIndex = tasks.findIndex((t) => t.id === dto.id);

      if (taskIndex === -1) {
        throw new Error(`Task not found: ${dto.id}`);
      }

      const existingTask = tasks[taskIndex];

      // Validate updates
      if (dto.name !== undefined && !TaskValidator.isValidName(dto.name)) {
        throw new Error('Invalid task name: must be 1-200 characters');
      }

      if (dto.description !== undefined && !TaskValidator.isValidDescription(dto.description)) {
        throw new Error('Invalid description: must be <= 1000 characters');
      }

      // Update task using factory
      const updatedTask = TaskFactory.update(existingTask, dto);

      // Replace in array
      tasks[taskIndex] = updatedTask;

      // Save to storage
      await this.localDataSource.saveTasks(tasks);

      return updatedTask;
    } catch (error) {
      console.error('Failed to update task:', error);
      throw error;
    }
  }

  /**
   * Deletes a task by ID
   * Removes from local storage
   */
  async deleteTask(id: string): Promise<void> {
    try {
      const tasks = await this.localDataSource.getTasks();

      const taskExists = tasks.some((t) => t.id === id);

      if (!taskExists) {
        throw new Error(`Task not found: ${id}`);
      }

      // Filter out the task
      const updatedTasks = tasks.filter((t) => t.id !== id);

      // Save to storage
      await this.localDataSource.saveTasks(updatedTasks);
    } catch (error) {
      console.error('Failed to delete task:', error);
      throw error;
    }
  }

  /**
   * Toggles task completion status
   * Convenience method for common operation
   */
  async toggleTaskComplete(id: string): Promise<Task> {
    try {
      const tasks = await this.localDataSource.getTasks();

      const taskIndex = tasks.findIndex((t) => t.id === id);

      if (taskIndex === -1) {
        throw new Error(`Task not found: ${id}`);
      }

      // Toggle completion using factory
      const toggledTask = TaskFactory.toggleComplete(tasks[taskIndex]);

      // Replace in array
      tasks[taskIndex] = toggledTask;

      // Save to storage
      await this.localDataSource.saveTasks(tasks);

      return toggledTask;
    } catch (error) {
      console.error('Failed to toggle task completion:', error);
      throw error;
    }
  }

  /**
   * Syncs all unsynced tasks with remote server
   * Offline-first: Only syncs when online
   */
  async syncUnsyncedTasks(): Promise<number> {
    try {
      // Check if online
      const isOnline = await this.remoteDataSource.isOnline();

      if (!isOnline) {
        console.log('Device is offline, skipping sync');
        return 0;
      }

      // Get all tasks
      const tasks = await this.localDataSource.getTasks();

      // Filter unsynced tasks
      const unsyncedTasks = tasks.filter((t) => !t.synced);

      if (unsyncedTasks.length === 0) {
        console.log('No tasks to sync');
        return 0;
      }

      // Sync with remote server
      await this.remoteDataSource.syncTasks(unsyncedTasks);

      // Mark tasks as synced
      const syncedTasks = tasks.map((task) =>
        unsyncedTasks.some((ut) => ut.id === task.id) ? TaskFactory.markSynced(task) : task
      );

      // Save updated tasks
      await this.localDataSource.saveTasks(syncedTasks);

      console.log(`✅ Synced ${unsyncedTasks.length} tasks`);

      return unsyncedTasks.length;
    } catch (error) {
      console.error('Failed to sync tasks:', error);
      // Don't throw - sync failures should not break the app
      return 0;
    }
  }

  /**
   * Gets count of incomplete tasks
   * Used for UI display
   */
  async getIncompleteTasksCount(): Promise<number> {
    try {
      const tasks = await this.localDataSource.getTasks();
      return tasks.filter((t) => !t.completed).length;
    } catch (error) {
      console.error('Failed to get incomplete tasks count:', error);
      return 0;
    }
  }
}
