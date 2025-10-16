/**
 * Repository Context
 * Provides repository instance via Context API
 * Maintains Dependency Inversion Principle - depends on ITaskRepository interface
 */

import React, { createContext, useContext, ReactNode } from 'react';
import { ITaskRepository } from '../../domain/repositories/ITaskRepository';

/**
 * Context value interface
 */
interface RepositoryContextValue {
  taskRepository: ITaskRepository;
}

/**
 * Provider props
 */
interface RepositoryProviderProps {
  repository: ITaskRepository;
  children: ReactNode;
}

/**
 * Create Context with undefined default
 * Forces usage within Provider
 */
const RepositoryContext = createContext<RepositoryContextValue | undefined>(undefined);

/**
 * Repository Provider Component
 * Injects repository dependency via Context
 *
 * @param repository - ITaskRepository implementation (DI)
 * @param children - Child components
 */
export const RepositoryProvider: React.FC<RepositoryProviderProps> = ({ repository, children }) => {
  const value: RepositoryContextValue = {
    taskRepository: repository,
  };

  return <RepositoryContext.Provider value={value}>{children}</RepositoryContext.Provider>;
};

/**
 * Custom hook to access Repository from Context
 * Throws error if used outside Provider (fail-fast)
 *
 * @returns Repository context value
 */
export const useRepository = (): RepositoryContextValue => {
  const context = useContext(RepositoryContext);

  if (context === undefined) {
    throw new Error('useRepository must be used within a RepositoryProvider');
  }

  return context;
};
