/**
 * Task API Service Implementation
 * Concrete implementation of IRemoteDataSource
 * Simulates remote API calls for task synchronization
 */

import NetInfo from '@react-native-community/netinfo';
import { Task } from '../../domain/entities/Task';
import { IRemoteDataSource } from '../../data/datasources/IRemoteDataSource';
import { API_CONFIG } from '../../utils/constants';

/**
 * API Service for remote task synchronization
 * Simulates real API calls with delay and error handling
 */
export class TaskApiService implements IRemoteDataSource {
  /**
   * Simulates syncing tasks with remote server
   * In production, this would make actual HTTP requests
   */
  async syncTasks(tasks: Task[]): Promise<void> {
    // Check network connectivity first
    const online = await this.isOnline();
    if (!online) {
      throw new Error('No network connection available');
    }

    try {
      // Simulate API delay (realistic network behavior)
      await this.simulateNetworkDelay();

      // In production, this would be:
      // const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.SYNC_ENDPOINT}`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ tasks }),
      //   timeout: API_CONFIG.TIMEOUT,
      // });
      //
      // if (!response.ok) {
      //   throw new Error(`Sync failed: ${response.status}`);
      // }

      // Simulate random failures (10% chance)
      if (Math.random() < 0.1) {
        throw new Error('Simulated API error: Server temporarily unavailable');
      }

      console.log(`✅ Successfully synced ${tasks.length} tasks to server`);
    } catch (error) {
      console.error('Failed to sync tasks with server:', error);
      throw new Error('Failed to sync tasks with server');
    }
  }

  /**
   * Checks network connectivity using NetInfo
   * Returns true if device is online
   */
  async isOnline(): Promise<boolean> {
    try {
      const state = await NetInfo.fetch();
      // isInternetReachable can be null initially, so we treat null as true (optimistic)
      // Only return false if explicitly disconnected or confirmed not reachable
      const isConnected = state.isConnected === true;
      const isReachable = state.isInternetReachable !== false; // null or true = assume reachable

      return isConnected && isReachable;
    } catch (error) {
      console.error('Failed to check network status:', error);
      // Assume online if check fails (optimistic approach)
      return true;
    }
  }

  /**
   * Simulates network delay for realistic API behavior
   * Random delay between 500ms - 1500ms
   */
  private simulateNetworkDelay(): Promise<void> {
    const delay = 500 + Math.random() * 1000; // 500-1500ms
    return new Promise((resolve) => setTimeout(resolve, delay));
  }

  /**
   * Simulates batch task sync with pagination
   * In production, you might need to sync tasks in batches
   */
  async syncTasksInBatches(tasks: Task[], batchSize: number = 50): Promise<void> {
    const online = await this.isOnline();
    if (!online) {
      throw new Error('No network connection available');
    }

    // Split tasks into batches
    const batches: Task[][] = [];
    for (let i = 0; i < tasks.length; i += batchSize) {
      batches.push(tasks.slice(i, i + batchSize));
    }

    // Sync each batch sequentially
    for (let i = 0; i < batches.length; i++) {
      console.log(`Syncing batch ${i + 1}/${batches.length}...`);
      await this.syncTasks(batches[i]);
    }

    console.log(`✅ All ${tasks.length} tasks synced successfully`);
  }
}
