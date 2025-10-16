/**
 * Task Tracker App - Entry Point
 * Production-ready React Native app with Clean Architecture
 *
 * Architecture:
 * - Domain Layer: Business entities and repository interfaces
 * - Data Layer: Repository implementations
 * - Infrastructure Layer: AsyncStorage, API services
 * - Presentation Layer: UI components, hooks, screens
 *
 * Features:
 * - Add, toggle, delete tasks
 * - Offline-first with AsyncStorage persistence
 * - Auto-sync when online
 * - Smooth animations
 * - Accessibility support
 */

// Polyfill for crypto.getRandomValues() required by uuid in React Native
import 'react-native-get-random-values';

import React, { useMemo } from 'react';
import { TaskScreen } from './src/presentation/screens/TaskScreen';
import { TaskRepository } from './src/data/repositories/TaskRepository';
import { AsyncStorageDataSource } from './src/infrastructure/storage/AsyncStorageDataSource';
import { TaskApiService } from './src/infrastructure/api/TaskApiService';

/**
 * Main App Component
 * Sets up dependency injection for clean architecture
 */
export default function App() {
  /**
   * Initialize dependencies (Dependency Injection)
   * useMemo ensures single instances across re-renders
   */
  const repository = useMemo(() => {
    // Create data sources
    const localDataSource = new AsyncStorageDataSource();
    const remoteDataSource = new TaskApiService();

    // Inject dependencies into repository
    return new TaskRepository(localDataSource, remoteDataSource);
  }, []);

  return <TaskScreen repository={repository} />;
}
