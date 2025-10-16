# Task Tracker App

A production-ready Task Tracker application built with React Native and TypeScript, following Clean Architecture principles and SOLID design patterns.

## Features

- ✅ Add new tasks with name and optional description
- ✅ Mark tasks as complete/incomplete (tap to toggle)
- ✅ Delete tasks (long press)
- ✅ Offline-first with AsyncStorage persistence
- ✅ Auto-sync with server when online
- ✅ Smooth animations
- ✅ Accessibility support
- ✅ Type-safe with TypeScript strict mode
- ✅ Unit tests for critical logic

## Architecture

This project follows **Clean Architecture** (Hexagonal Architecture) principles:

```
src/
├── domain/                    # Business Logic Layer (Core)
│   ├── entities/             # Business entities
│   │   └── Task.ts          # Task entity, validators, factories
│   └── repositories/         # Repository interfaces
│       └── ITaskRepository.ts
│
├── data/                     # Data Layer
│   ├── repositories/         # Repository implementations
│   │   └── TaskRepository.ts
│   └── datasources/          # Data source interfaces
│       ├── ILocalDataSource.ts
│       └── IRemoteDataSource.ts
│
├── infrastructure/           # External Dependencies
│   ├── storage/
│   │   └── AsyncStorageDataSource.ts
│   └── api/
│       └── TaskApiService.ts
│
├── presentation/            # UI Layer
│   ├── hooks/
│   │   ├── useTasks.ts
│   │   └── useNetworkStatus.ts
│   ├── components/
│   │   ├── TaskItem.tsx
│   │   ├── TaskInput.tsx
│   │   ├── TaskList.tsx
│   │   └── TaskCounter.tsx
│   └── screens/
│       └── TaskScreen.tsx
│
├── utils/
│   ├── constants.ts
│   └── animations.ts
│
└── __tests__/
    └── unit/
        └── TaskRepository.test.ts
```

## SOLID Principles Applied

### 1. Single Responsibility Principle (SRP)
- Each class/component has one reason to change
- `Task.ts`: Only task entity logic
- `TaskRepository.ts`: Only data operations
- `useTasks.ts`: Only task state management
- `TaskItem.tsx`: Only renders a single task

### 2. Open/Closed Principle (OCP)
- Repository pattern allows extending without modifying
- Can swap AsyncStorage with MMKV without changing business logic

### 3. Liskov Substitution Principle (LSP)
- Any `ITaskRepository` implementation can replace another
- Any `ILocalDataSource` implementation can replace another

### 4. Interface Segregation Principle (ISP)
- Separate interfaces for local and remote data sources
- Focused interfaces with only necessary methods

### 5. Dependency Inversion Principle (DIP)
- High-level modules depend on abstractions (interfaces)
- Dependencies injected through constructors
- `useTasks` depends on `ITaskRepository`, not concrete implementation

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd taskTrakerApp
```

2. Install dependencies:
```bash
npm install
```

3. Start the app:
```bash
npm start
```

4. Run on iOS:
```bash
npm run ios
```

5. Run on Android:
```bash
npm run android
```

## Usage

1. **Add a Task**: Enter task name (required) and description (optional), then tap "Add Task"
2. **Toggle Completion**: Tap on any task to mark it as complete/incomplete
3. **Delete Task**: Long press on a task and confirm deletion
4. **Offline Mode**: All tasks are saved locally and persist after app restart
5. **Auto-Sync**: When online, tasks automatically sync with the server

## Testing

Run unit tests:
```bash
npm test
```

Run TypeScript type checking:
```bash
npx tsc --noEmit
```

## Code Quality Standards

- ✅ TypeScript strict mode enabled
- ✅ No `any` types
- ✅ Proper error handling
- ✅ Memoized components and callbacks
- ✅ FlatList performance optimizations
- ✅ Accessibility labels and hints
- ✅ Minimum touch target size (44x44)
- ✅ Sufficient color contrast

## Performance Optimizations

- `React.memo` for components
- `useCallback` for event handlers
- `useMemo` for expensive computations
- FlatList with proper `keyExtractor`
- `removeClippedSubviews` for FlatList
- Optimistic UI updates

## Accessibility Features

- Proper `accessibilityLabel` on all interactive elements
- `accessibilityHint` for user guidance
- `accessibilityRole` for semantic meaning
- Minimum 44x44 touch targets
- Sufficient color contrast (WCAG AA compliant)
- Screen reader support

## Tech Stack

- **React Native**: 0.81.4
- **TypeScript**: 5.9.2
- **Expo**: 54.0.13
- **AsyncStorage**: For local persistence
- **NetInfo**: For network status
- **uuid**: For unique IDs

## Project Structure Highlights

### Domain Layer
- Pure business logic, no framework dependencies
- Task entity with validation and factory patterns
- Repository interfaces (contracts)

### Data Layer
- Repository implementation coordinating data sources
- Offline-first architecture

### Infrastructure Layer
- AsyncStorage for local persistence
- Simulated API service for remote sync

### Presentation Layer
- Custom hooks abstracting business logic
- Reusable, memoized UI components
- Clean separation of concerns

## Future Enhancements

- [ ] Categories/Tags
- [ ] Due dates and reminders
- [ ] Task priority levels
- [ ] Search and filter
- [ ] Task editing
- [ ] Undo/Redo
- [ ] Dark mode
- [ ] Multiple lists

## License

MIT

## Author

Built with Clean Architecture principles and SOLID design patterns for production-ready code quality.
