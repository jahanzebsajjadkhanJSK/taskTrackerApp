# Task Tracker App - Implementation Plan

## Overview
Production-ready Task Tracker app following Clean Architecture principles, SOLID principles, and React Native best practices.

**Latest Update**: Added Context API for state management and Dark Theme support.

---

## Architecture Design

### Layer Structure (Clean/Hexagonal Architecture)

```
src/
├── domain/                    # Business Logic Layer (Core)
│   ├── entities/             # Business entities
│   │   └── Task.ts          # Task entity with business rules
│   └── repositories/         # Repository interfaces (contracts)
│       └── ITaskRepository.ts
│
├── data/                     # Data Layer
│   ├── repositories/         # Repository implementations
│   │   └── TaskRepository.ts # Concrete implementation
│   └── datasources/          # Data source interfaces
│       ├── ILocalDataSource.ts
│       └── IRemoteDataSource.ts
│
├── infrastructure/           # External Dependencies Layer
│   ├── storage/             # Storage implementation
│   │   └── AsyncStorageDataSource.ts
│   └── api/                 # API implementation
│       └── TaskApiService.ts
│
├── presentation/            # Presentation Layer
│   ├── hooks/              # Custom React hooks
│   │   ├── useTasks.ts    # Main task management hook (PRESERVED!)
│   │   └── useNetworkStatus.ts
│   ├── context/            # Context API for state management
│   │   ├── RepositoryContext.tsx   # DI via Context
│   │   ├── TaskContext.tsx         # Wraps useTasks hook
│   │   └── ThemeContext.tsx        # Theme state management
│   ├── components/         # Reusable UI components
│   │   ├── TaskItem.tsx
│   │   ├── TaskInput.tsx
│   │   ├── TaskList.tsx
│   │   └── TaskCounter.tsx
│   └── screens/            # Screen components
│       └── TaskScreen.tsx
│
├── utils/                  # Utilities
│   ├── constants.ts        # Updated with LIGHT_COLORS & DARK_COLORS
│   └── animations.ts
│
└── __tests__/             # Tests
    ├── unit/
    │   ├── TaskRepository.test.ts
    │   ├── AsyncStorageDataSource.test.ts
    │   └── useTasks.test.ts
    └── integration/
        └── taskSync.test.ts
```

---

## SOLID Principles Application

### 1. Single Responsibility Principle (SRP)
- **Task.ts**: Only contains task entity and business validation
- **TaskRepository.ts**: Only handles data operations
- **AsyncStorageDataSource.ts**: Only handles AsyncStorage operations
- **useTasks.ts**: Only manages task state and orchestration
- **TaskItem.tsx**: Only renders a single task
- **RepositoryContext.tsx**: Only provides repository DI
- **TaskContext.tsx**: Only wraps useTasks hook for Context
- **ThemeContext.tsx**: Only manages theme state

### 2. Open/Closed Principle (OCP)
- Repository pattern allows extending functionality without modifying existing code
- Interface-based design allows switching implementations (AsyncStorage → MMKV)
- Context providers can be extended without modifying components

### 3. Liskov Substitution Principle (LSP)
- Any implementation of `ITaskRepository` can replace another
- Any implementation of `ILocalDataSource` can replace another
- Context providers can be swapped seamlessly

### 4. Interface Segregation Principle (ISP)
- Separate interfaces for local and remote data sources
- Focused repository interface with only necessary methods
- Separate contexts for tasks, theme, and repository

### 5. Dependency Inversion Principle (DIP)
- High-level modules (useTasks) depend on abstractions (ITaskRepository)
- Low-level modules (AsyncStorage) implement abstractions
- Dependencies injected through constructors AND Context API
- Components depend on Context hooks, not concrete implementations

---

## Implementation Steps

### Phase 1: Domain Layer (Business Core)
1. **Task Entity** (`domain/entities/Task.ts`)
   - Define Task interface with strong typing
   - Add validation methods
   - Include synced status for offline-first approach

2. **Repository Interface** (`domain/repositories/ITaskRepository.ts`)
   - Define contract for task operations
   - CRUD operations + sync operations

### Phase 2: Infrastructure Layer
3. **AsyncStorage Data Source** (`infrastructure/storage/AsyncStorageDataSource.ts`)
   - Implement local storage operations
   - Handle serialization/deserialization
   - Error handling and data validation

4. **API Service** (`infrastructure/api/TaskApiService.ts`)
   - Simulate remote API calls
   - Handle network requests
   - Sync unsynced tasks

### Phase 3: Data Layer
5. **Task Repository Implementation** (`data/repositories/TaskRepository.ts`)
   - Implement ITaskRepository interface
   - Coordinate between local and remote data sources
   - Handle sync logic (offline-first)

### Phase 4: Presentation Layer - Hooks
6. **useTasks Hook** (`presentation/hooks/useTasks.ts`)
   - State management for tasks
   - Expose CRUD operations
   - Handle loading and error states
   - Trigger animations

7. **useNetworkStatus Hook** (`presentation/hooks/useNetworkStatus.ts`)
   - Monitor network connectivity
   - Trigger sync when online

### Phase 5: Presentation Layer - Components
8. **TaskInput Component** (`presentation/components/TaskInput.tsx`)
   - Text input for task name
   - Optional description field
   - Add button with validation
   - Accessibility labels
   - Theme-aware styling

9. **TaskItem Component** (`presentation/components/TaskItem.tsx`)
   - Display task with name and description
   - Toggle completion on tap
   - Delete on long press
   - Visual feedback (strikethrough, color change)
   - Accessibility support
   - Theme-aware styling

10. **TaskCounter Component** (`presentation/components/TaskCounter.tsx`)
    - Display remaining task count
    - Dynamic updates
    - Theme-aware styling

11. **TaskList Component** (`presentation/components/TaskList.tsx`)
    - FlatList implementation
    - Empty state handling
    - Performance optimization (memo, callbacks)
    - Theme-aware styling

### Phase 6: Screen Integration
12. **TaskScreen** (`presentation/screens/TaskScreen.tsx`)
    - Integrate all components
    - Use Context hooks (useTaskContext, useTheme)
    - Layout and styling
    - Theme toggle button

### Phase 7: Context API Implementation
13. **RepositoryContext** (`presentation/context/RepositoryContext.tsx`)
    - Provide repository instance via Context
    - Maintain Dependency Inversion Principle
    - useRepository hook for accessing context

14. **TaskContext** (`presentation/context/TaskContext.tsx`)
    - Wrap existing useTasks hook (PRESERVED!)
    - Provide task state globally
    - useTaskContext hook for accessing context
    - Eliminates prop drilling

15. **ThemeContext** (`presentation/context/ThemeContext.tsx`)
    - Manage theme state (light/dark)
    - Provide color scheme
    - toggleTheme function
    - useTheme hook for accessing context

16. **Update App.tsx**
    - Setup Context Provider hierarchy
    - RepositoryProvider → TaskProvider → ThemeProvider → TaskScreen

### Phase 8: Animations
17. **Add Animations** (`utils/animations.ts`)
    - LayoutAnimation for add/delete
    - Smooth transitions

### Phase 9: Testing
18. **Unit Tests**
    - Test AsyncStorageDataSource
    - Test TaskRepository
    - Test useTasks hook
    - Test sync logic

19. **Integration Tests**
    - Test end-to-end sync flow

### Phase 10: Auto-Sync Enhancement
20. **Update useTasks hook**
    - Auto-sync after addTask
    - Auto-sync after toggleTaskComplete
    - Auto-sync after deleteTask
    - Immediate sync when online
    - Background sync (non-blocking)

---

## Data Models

### Task Entity
```typescript
interface Task {
  id: string;              // UUID
  name: string;            // Required
  description?: string;    // Optional
  completed: boolean;      // Completion status
  createdAt: number;       // Timestamp
  updatedAt: number;       // Timestamp
  synced: boolean;         // Sync status with server
}
```

### Storage Schema
```typescript
{
  "tasks": Task[],          // Array of tasks
  "lastSyncTimestamp": number  // Last successful sync
}
```

---

## Key Features Implementation

### 1. Add Task
- User inputs task name (required) and description (optional)
- Generate UUID for task ID
- Set `synced: false` for new tasks
- Save to AsyncStorage
- Trigger add animation
- **Auto-sync immediately (background)**
- Update card when sync completes

### 2. Toggle Complete/Unmark
- Update task's `completed` status
- Set `synced: false` (needs re-sync)
- Save to AsyncStorage
- Update UI with visual change
- **Auto-sync immediately (background)**
- Update card when sync completes

### 3. Delete Task
- Remove task from array
- Save to AsyncStorage
- Trigger delete animation
- **Auto-sync immediately (background)**

### 4. Data Persistence
- All operations write to AsyncStorage immediately
- Load tasks on app start
- Handle storage errors gracefully

### 5. Sync with Server (Enhanced)
- Monitor network status
- **Auto-sync after every task operation (add/toggle/delete)**
- When online, find all tasks with `synced: false`
- Send to API endpoint (simulated)
- Mark as `synced: true` on success
- Handle sync failures (retry logic)
- Background sync (non-blocking)
- Update UI after successful sync

### 6. Task Counter
- Calculate incomplete tasks count
- Display "X tasks remaining"
- Update in real-time

### 7. Context API State Management
- RepositoryProvider: DI container
- TaskProvider: Wraps useTasks hook
- ThemeProvider: Theme state management
- Eliminates prop drilling
- Maintains Clean Architecture

### 8. Theme Support (Dark/Light)
- Toggle button in header (🌙/☀️)
- Light theme (default)
- Dark theme with complete color palette
- All components theme-aware
- Smooth theme switching

---

## TypeScript Best Practices
- Strict mode enabled
- No `any` types
- Interface-first design
- Proper error typing
- Discriminated unions for states

---

## Accessibility Features
- Accessible labels for all touchable elements
- Minimum touch target size (44x44)
- Sufficient color contrast
- Screen reader support
- Keyboard navigation support

---

## Performance Optimizations
- FlatList with proper `keyExtractor`
- Memoized components (React.memo)
- Memoized callbacks (useCallback)
- Debounced AsyncStorage writes
- Optimized re-renders

---

## Error Handling Strategy
- Try-catch blocks for all async operations
- User-friendly error messages
- Graceful degradation
- Error boundaries (future enhancement)

---

## Testing Strategy
- Unit tests for business logic
- Unit tests for storage operations
- Unit tests for repository
- Mock AsyncStorage for tests
- Mock network calls for sync tests
- 80%+ code coverage target

---

## Dependencies Required
```json
{
  "@react-native-async-storage/async-storage": "^2.1.0",
  "@react-native-community/netinfo": "^11.5.0",
  "expo-constants": "~17.0.6",
  "uuid": "^11.0.3"
}
```

### Dev Dependencies
```json
{
  "@testing-library/react-native": "^12.9.0",
  "@testing-library/react-hooks": "^8.0.1",
  "@types/uuid": "^10.0.0",
  "jest": "^29.7.0"
}
```

---

## File Naming Conventions
- PascalCase for components: `TaskItem.tsx`
- camelCase for hooks: `useTasks.ts`
- PascalCase for interfaces with I prefix: `ITaskRepository.ts`
- camelCase for utilities: `animations.ts`
- kebab-case for test files: `task-repository.test.ts`

---

## Code Quality Standards
- ESLint configuration
- Prettier formatting
- TypeScript strict mode
- Descriptive variable names
- JSDoc comments for public APIs
- Maximum function length: 50 lines
- Maximum file length: 300 lines

---

## Completed Enhancements
✅ **Context API Integration**
   - RepositoryContext for DI
   - TaskContext wrapping useTasks hook (preserved!)
   - ThemeContext for theme management
   - No prop drilling

✅ **Dark Theme Support**
   - Light and Dark color palettes
   - Theme toggle button (🌙/☀️)
   - All components theme-aware
   - Smooth transitions

✅ **Auto-Sync Enhancement**
   - Immediate sync after add task
   - Immediate sync after toggle complete/unmark
   - Immediate sync after delete task
   - Background non-blocking sync
   - Real-time card updates

---

## Future Enhancements (Out of Scope)
- Categories/Tags for tasks
- Due dates and reminders
- Task priority levels
- Search and filter
- Task editing
- Undo/Redo functionality
- Multiple lists
- Theme persistence (AsyncStorage)
- Pull-to-refresh manual sync indicator

---

## Success Criteria
✅ All functional requirements met
✅ Clean architecture implemented
✅ SOLID principles followed
✅ TypeScript strict mode with no errors
✅ All tests passing
✅ Accessibility standards met
✅ Smooth animations
✅ Offline-first with sync capability
✅ Context API for state management
✅ Dark theme support
✅ Auto-sync on all operations
✅ Custom hook (useTasks) preserved
✅ No prop drilling
✅ Production-ready code quality
