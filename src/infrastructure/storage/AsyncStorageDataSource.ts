/**
 * AsyncStorage Data Source Implementation
 * Concrete implementation of ILocalDataSource using AsyncStorage
 * Follows Dependency Inversion Principle
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../../domain/entities/Task';
import { ILocalDataSource } from '../../data/datasources/ILocalDataSource';
import { STORAGE_KEYS } from '../../utils/constants';

/**
 * AsyncStorage implementation for local task persistence
 * Handles serialization, deserialization, and error handling
 */
export class AsyncStorageDataSource implements ILocalDataSource {
  /**
   * Retrieves all tasks from AsyncStorage
   * Returns empty array if no tasks exist
   */
  async getTasks(): Promise<Task[]> {
    try {
      const tasksJson = await AsyncStorage.getItem(STORAGE_KEYS.TASKS);

      if (!tasksJson) {
        return [];
      }

      const tasks: Task[] = JSON.parse(tasksJson);

      // Validate data integrity
      if (!Array.isArray(tasks)) {
        console.error('Invalid tasks data in storage, expected array');
        return [];
      }

      return tasks;
    } catch (error) {
      console.error('Failed to get tasks from AsyncStorage:', error);
      throw new Error('Failed to load tasks from storage');
    }
  }

  /**
   * Saves tasks to AsyncStorage
   * Completely replaces existing tasks
   */
  async saveTasks(tasks: Task[]): Promise<void> {
    try {
      // Validate input
      if (!Array.isArray(tasks)) {
        throw new Error('Tasks must be an array');
      }

      const tasksJson = JSON.stringify(tasks);
      await AsyncStorage.setItem(STORAGE_KEYS.TASKS, tasksJson);
    } catch (error) {
      console.error('Failed to save tasks to AsyncStorage:', error);
      throw new Error('Failed to save tasks to storage');
    }
  }

  /**
   * Clears all tasks from AsyncStorage
   * Used for testing or reset functionality
   */
  async clearTasks(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.TASKS);
    } catch (error) {
      console.error('Failed to clear tasks from AsyncStorage:', error);
      throw new Error('Failed to clear tasks from storage');
    }
  }

  /**
   * Gets last sync timestamp
   * Returns null if never synced
   */
  async getLastSyncTimestamp(): Promise<number | null> {
    try {
      const timestamp = await AsyncStorage.getItem(STORAGE_KEYS.LAST_SYNC);
      return timestamp ? parseInt(timestamp, 10) : null;
    } catch (error) {
      console.error('Failed to get last sync timestamp:', error);
      return null;
    }
  }

  /**
   * Saves last sync timestamp
   */
  async saveLastSyncTimestamp(timestamp: number): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_SYNC, timestamp.toString());
    } catch (error) {
      console.error('Failed to save last sync timestamp:', error);
    }
  }
}
