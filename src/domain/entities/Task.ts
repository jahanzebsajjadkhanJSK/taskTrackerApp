/**
 * Task Entity - Core business domain model
 * Represents a single task with all its properties
 * Following Domain-Driven Design (DDD) principles
 */

export interface Task {
  /** Unique identifier (UUID v4) */
  id: string;

  /** Task name/title - required field */
  name: string;

  /** Optional description providing more details */
  description?: string;

  /** Completion status - true if task is done */
  completed: boolean;

  /** Timestamp when task was created (Unix epoch) */
  createdAt: number;

  /** Timestamp when task was last updated (Unix epoch) */
  updatedAt: number;

  /** Sync status - false if task needs to be synced with server */
  synced: boolean;
}

/**
 * Data Transfer Object for creating a new task
 * Minimal required fields for task creation
 */
export interface CreateTaskDTO {
  name: string;
  description?: string;
}

/**
 * Data Transfer Object for updating an existing task
 * All fields are optional except id
 */
export interface UpdateTaskDTO {
  id: string;
  name?: string;
  description?: string;
  completed?: boolean;
}

/**
 * Task validation utilities
 * Business rules for task entities
 */
export class TaskValidator {
  /**
   * Validates if task name is valid
   * Business rule: Name must be non-empty and <= 200 characters
   */
  static isValidName(name: string): boolean {
    return name.trim().length > 0 && name.length <= 200;
  }

  /**
   * Validates if task description is valid
   * Business rule: Description must be <= 1000 characters if provided
   */
  static isValidDescription(description?: string): boolean {
    if (!description) return true;
    return description.length <= 1000;
  }

  /**
   * Validates entire task object
   * Ensures all business rules are satisfied
   */
  static isValid(task: Task): boolean {
    return (
      this.isValidName(task.name) &&
      this.isValidDescription(task.description) &&
      task.id.length > 0 &&
      task.createdAt > 0 &&
      task.updatedAt >= task.createdAt
    );
  }
}

/**
 * Task factory for creating task entities
 * Encapsulates task creation logic
 */
export class TaskFactory {
  /**
   * Creates a new task with default values
   * Follows Single Responsibility Principle
   */
  static create(dto: CreateTaskDTO, id: string): Task {
    const now = Date.now();

    return {
      id,
      name: dto.name.trim(),
      description: dto.description?.trim(),
      completed: false,
      createdAt: now,
      updatedAt: now,
      synced: false, // New tasks are not synced
    };
  }

  /**
   * Updates an existing task with new values
   * Only updates provided fields
   */
  static update(existing: Task, dto: UpdateTaskDTO): Task {
    return {
      ...existing,
      name: dto.name !== undefined ? dto.name.trim() : existing.name,
      description: dto.description !== undefined ? dto.description?.trim() : existing.description,
      completed: dto.completed !== undefined ? dto.completed : existing.completed,
      updatedAt: Date.now(),
      synced: false, // Mark as unsynced when updated
    };
  }

  /**
   * Toggles task completion status
   */
  static toggleComplete(task: Task): Task {
    return {
      ...task,
      completed: !task.completed,
      updatedAt: Date.now(),
      synced: false, // Mark as unsynced when toggled
    };
  }

  /**
   * Marks task as synced with server
   */
  static markSynced(task: Task): Task {
    return {
      ...task,
      synced: true,
    };
  }
}
