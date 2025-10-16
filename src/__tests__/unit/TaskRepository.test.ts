/**
 * TaskRepository Unit Tests
 * Tests repository functionality with mocked data sources
 */

import { TaskRepository } from '../../data/repositories/TaskRepository';
import { ILocalDataSource } from '../../data/datasources/ILocalDataSource';
import { IRemoteDataSource } from '../../data/datasources/IRemoteDataSource';
import { Task, CreateTaskDTO } from '../../domain/entities/Task';

// Mock data sources
const createMockLocalDataSource = (): jest.Mocked<ILocalDataSource> => ({
  getTasks: jest.fn(),
  saveTasks: jest.fn(),
  clearTasks: jest.fn(),
});

const createMockRemoteDataSource = (): jest.Mocked<IRemoteDataSource> => ({
  syncTasks: jest.fn(),
  isOnline: jest.fn(),
});

describe('TaskRepository', () => {
  let repository: TaskRepository;
  let mockLocalDataSource: jest.Mocked<ILocalDataSource>;
  let mockRemoteDataSource: jest.Mocked<IRemoteDataSource>;

  beforeEach(() => {
    mockLocalDataSource = createMockLocalDataSource();
    mockRemoteDataSource = createMockRemoteDataSource();
    repository = new TaskRepository(mockLocalDataSource, mockRemoteDataSource);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllTasks', () => {
    it('should return all tasks from local storage', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          name: 'Test Task',
          completed: false,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          synced: true,
        },
      ];

      mockLocalDataSource.getTasks.mockResolvedValue(mockTasks);

      const result = await repository.getAllTasks();

      expect(result).toEqual(mockTasks);
      expect(mockLocalDataSource.getTasks).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no tasks exist', async () => {
      mockLocalDataSource.getTasks.mockResolvedValue([]);

      const result = await repository.getAllTasks();

      expect(result).toEqual([]);
    });
  });

  describe('addTask', () => {
    it('should add a new task successfully', async () => {
      const dto: CreateTaskDTO = {
        name: 'New Task',
        description: 'Task description',
      };

      mockLocalDataSource.getTasks.mockResolvedValue([]);
      mockLocalDataSource.saveTasks.mockResolvedValue();

      const result = await repository.addTask(dto);

      expect(result.name).toBe('New Task');
      expect(result.description).toBe('Task description');
      expect(result.completed).toBe(false);
      expect(result.synced).toBe(false);
      expect(mockLocalDataSource.saveTasks).toHaveBeenCalledTimes(1);
    });

    it('should throw error for invalid task name', async () => {
      const dto: CreateTaskDTO = {
        name: '',
      };

      await expect(repository.addTask(dto)).rejects.toThrow('Invalid task name');
    });
  });

  describe('deleteTask', () => {
    it('should delete task successfully', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          name: 'Task 1',
          completed: false,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          synced: true,
        },
      ];

      mockLocalDataSource.getTasks.mockResolvedValue(mockTasks);
      mockLocalDataSource.saveTasks.mockResolvedValue();

      await repository.deleteTask('1');

      expect(mockLocalDataSource.saveTasks).toHaveBeenCalledWith([]);
    });

    it('should throw error when task not found', async () => {
      mockLocalDataSource.getTasks.mockResolvedValue([]);

      await expect(repository.deleteTask('999')).rejects.toThrow('Task not found');
    });
  });

  describe('toggleTaskComplete', () => {
    it('should toggle task completion status', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          name: 'Task 1',
          completed: false,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          synced: true,
        },
      ];

      mockLocalDataSource.getTasks.mockResolvedValue(mockTasks);
      mockLocalDataSource.saveTasks.mockResolvedValue();

      const result = await repository.toggleTaskComplete('1');

      expect(result.completed).toBe(true);
      expect(result.synced).toBe(false); // Should mark as unsynced
    });
  });

  describe('syncUnsyncedTasks', () => {
    it('should sync unsynced tasks when online', async () => {
      const mockTasks: Task[] = [
        {
          id: '1',
          name: 'Task 1',
          completed: false,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          synced: false,
        },
      ];

      mockRemoteDataSource.isOnline.mockResolvedValue(true);
      mockLocalDataSource.getTasks.mockResolvedValue(mockTasks);
      mockRemoteDataSource.syncTasks.mockResolvedValue();
      mockLocalDataSource.saveTasks.mockResolvedValue();

      const result = await repository.syncUnsyncedTasks();

      expect(result).toBe(1); // One task synced
      expect(mockRemoteDataSource.syncTasks).toHaveBeenCalledWith(mockTasks);
    });

    it('should not sync when offline', async () => {
      mockRemoteDataSource.isOnline.mockResolvedValue(false);

      const result = await repository.syncUnsyncedTasks();

      expect(result).toBe(0);
      expect(mockRemoteDataSource.syncTasks).not.toHaveBeenCalled();
    });
  });
});
