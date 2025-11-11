# Prompt Generator UI - Design Document

## Overview

This design document outlines the architecture and implementation details for enhancing the existing Prompt Generator UI with new features including history management, auto generation mode, export functionality, and improved UX.

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Browser Application                       │
├─────────────────────────────────────────────────────────────┤
│  Presentation Layer                                         │
│  ├── PromptBuilderPage (existing)                          │
│  ├── LayeredBuilder (existing)                             │
│  ├── ModeSelector (existing)                               │
│  ├── PreviewPanel (existing)                               │
│  ├── AutoModePanel (new)                                   │
│  ├── HistoryPanel (new)                                    │
│  └── ExportActions (new)                                   │
├─────────────────────────────────────────────────────────────┤
│  State Management (Zustand)                                │
│  ├── promptStore (existing - enhance)                      │
│  ├── historyStore (new)                                    │
│  └── uiStore (new)                                         │
├─────────────────────────────────────────────────────────────┤
│  Business Logic                                             │
│  ├── usePromptGenerator (existing)                         │
│  ├── useHistory (new)                                      │
│  ├── useAutoMode (new)                                     │
│  └── useExport (new)                                       │
├─────────────────────────────────────────────────────────────┤
│  Services & Utilities                                       │
│  ├── promptAPI (existing - enhance)                        │
│  ├── storageService (new)                                  │
│  ├── exportService (new)                                   │
│  └── validationService (new)                               │
├─────────────────────────────────────────────────────────────┤
│  Browser APIs                                               │
│  ├── localStorage (history persistence)                    │
│  ├── sessionStorage (progress persistence)                 │
│  └── Clipboard API (copy functionality)                    │
└─────────────────────────────────────────────────────────────┘
```

### Component Hierarchy

```
PromptBuilderPage
├── Header
│   ├── Logo
│   ├── HistoryButton (new)
│   └── HelpButton (new)
├── MainContent
│   ├── InputStage
│   │   ├── SceneInput (enhanced)
│   │   └── ExampleButtons (new)
│   ├── ModeSelector (existing)
│   ├── AutoModePanel (new)
│   │   ├── AnalysisDisplay
│   │   └── ResultPreview
│   └── LayeredBuilder (existing)
├── PreviewPanel (existing - enhanced)
│   ├── ProgressDisplay
│   ├── AnswersList
│   └── ExportActions (new)
└── HistoryDrawer (new)
    ├── HistoryList
    └── HistoryItem
```

## Data Models

### History Item

```typescript
interface HistoryItem {
  id: string;
  timestamp: number;
  mode: 'layered_guided' | 'auto';
  userInput: string;
  answers: Record<string, any>;
  generatedPrompt?: string;
  preview: string; // First 100 chars
}
```

### Auto Generation Result

```typescript
interface AutoGenerationResult {
  analysis: {
    detectedElements: string[];
    autoFilledDimensions: string[];
    confidence: number;
  };
  prompt: string;
  metadata: {
    wordCount: number;
    characterCount: number;
    quality: number;
  };
}
```

### UI State

```typescript
interface UIState {
  historyDrawerOpen: boolean;
  exportMenuOpen: boolean;
  helpTooltipVisible: boolean;
  keyboardShortcutsEnabled: boolean;
}
```

## Component Designs

### 1. AutoModePanel Component

**Purpose**: Display auto generation interface and results

**Props**:
```typescript
interface AutoModePanelProps {
  userInput: string;
  onGenerate: () => Promise<void>;
  loading: boolean;
  result: AutoGenerationResult | null;
  error: string | null;
}
```

**Layout**:
```
┌─────────────────────────────────────────┐
│  Auto Generation Mode                   │
├─────────────────────────────────────────┤
│  [Generate Button]                      │
│                                         │
│  Analysis Results:                      │
│  ✓ Detected: character, scene, mood    │
│  ✓ Auto-filled: lighting, camera       │
│  ✓ Confidence: 85%                     │
│                                         │
│  Generated Prompt:                      │
│  ┌───────────────────────────────────┐ │
│  │ [Formatted prompt text...]        │ │
│  └───────────────────────────────────┘ │
│                                         │
│  [Copy] [Download] [Save to History]   │
└─────────────────────────────────────────┘
```

### 2. HistoryPanel Component

**Purpose**: Display and manage saved sessions

**Props**:
```typescript
interface HistoryPanelProps {
  open: boolean;
  onClose: () => void;
  onSelectItem: (item: HistoryItem) => void;
}
```

**Layout**:
```
┌─────────────────────────────────────────┐
│  History                    [Clear All] │
├─────────────────────────────────────────┤
│  ┌───────────────────────────────────┐ │
│  │ 🕐 2024-01-15 14:30              │ │
│  │ Mode: Layered                    │ │
│  │ "A girl walking in the rain..." │ │
│  │ [Load] [Delete]                  │ │
│  └───────────────────────────────────┘ │
│  ┌───────────────────────────────────┐ │
│  │ 🕐 2024-01-15 12:15              │ │
│  │ Mode: Auto                       │ │
│  │ "Sunset over mountains..."       │ │
│  │ [Load] [Delete]                  │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

### 3. ExportActions Component

**Purpose**: Provide export and sharing options

**Props**:
```typescript
interface ExportActionsProps {
  prompt: string;
  metadata: {
    mode: string;
    timestamp: number;
    userInput: string;
  };
}
```

**Layout**:
```
┌─────────────────────────────────────────┐
│  Export Options                         │
├─────────────────────────────────────────┤
│  [📋 Copy to Clipboard]                 │
│  [💾 Download as TXT]                   │
│  [💾 Download as JSON]                  │
│  [📚 Save to History]                   │
└─────────────────────────────────────────┘
```

### 4. Enhanced SceneInput Component

**Purpose**: Input with validation and examples

**Enhancements**:
- Character counter
- Validation feedback
- Example buttons
- Clear button

**Layout**:
```
┌─────────────────────────────────────────┐
│  Describe your scene                    │
├─────────────────────────────────────────┤
│  ┌───────────────────────────────────┐ │
│  │                                   │ │
│  │  [User input text area]           │ │
│  │                                   │ │
│  └───────────────────────────────────┘ │
│  Characters: 45 / 1000                  │
│                                         │
│  Try an example:                        │
│  [Girl with umbrella] [Sunset scene]   │
│  [City night]                           │
└─────────────────────────────────────────┘
```

## State Management Design

### historyStore

```typescript
interface HistoryStore {
  items: HistoryItem[];
  maxItems: number;
  
  // Actions
  addItem: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
  loadItem: (id: string) => HistoryItem | null;
  
  // Persistence
  saveToStorage: () => void;
  loadFromStorage: () => void;
}
```

### Enhanced promptStore

```typescript
interface PromptStore {
  // Existing fields...
  
  // New fields
  autoResult: AutoGenerationResult | null;
  savedProgress: any | null;
  
  // New actions
  generateAuto: (input: string) => Promise<void>;
  saveProgress: () => void;
  restoreProgress: () => void;
  clearProgress: () => void;
}
```

### uiStore

```typescript
interface UIStore {
  historyDrawerOpen: boolean;
  exportMenuOpen: boolean;
  keyboardShortcutsEnabled: boolean;
  
  toggleHistoryDrawer: () => void;
  toggleExportMenu: () => void;
  setKeyboardShortcuts: (enabled: boolean) => void;
}
```

## Service Layer Design

### storageService

```typescript
class StorageService {
  // History management
  saveHistory(items: HistoryItem[]): void;
  loadHistory(): HistoryItem[];
  
  // Progress persistence
  saveProgress(data: any): void;
  loadProgress(): any | null;
  clearProgress(): void;
  
  // Utilities
  getStorageSize(): number;
  clearOldItems(maxAge: number): void;
}
```

### exportService

```typescript
class ExportService {
  // Copy to clipboard
  copyToClipboard(text: string): Promise<boolean>;
  
  // File download
  downloadAsText(content: string, filename: string): void;
  downloadAsJSON(data: any, filename: string): void;
  
  // Format helpers
  formatPromptForExport(prompt: string, metadata: any): string;
}
```

### validationService

```typescript
class ValidationService {
  validateInput(text: string): ValidationResult;
  sanitizeInput(text: string): string;
  getExamples(): string[];
}

interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}
```

## API Integration

### New Endpoints

```typescript
// Auto generation
POST /api/prompts/auto-generate
Request: { userInput: string }
Response: AutoGenerationResult

// Get examples
GET /api/prompts/examples
Response: { examples: string[] }
```

### Enhanced promptAPI

```typescript
class PromptAPI {
  // Existing methods...
  
  // New methods
  autoGenerate(input: string): Promise<AutoGenerationResult>;
  getExamples(): Promise<string[]>;
}
```


## User Flows

### Flow 1: Auto Generation Mode

```
1. User enters scene description
2. User clicks "Generate" button
3. System validates input
4. System calls auto-generate API
5. System displays loading state
6. API returns analysis + prompt
7. System displays results
8. User can copy/download/save
```

### Flow 2: History Management

```
1. User clicks history button
2. History drawer opens
3. System loads items from localStorage
4. User sees list of past sessions
5. User clicks "Load" on an item
6. System restores that session state
7. User continues from saved point
```

### Flow 3: Export Prompt

```
1. User completes prompt generation
2. User clicks export button
3. Export menu appears
4. User selects export format
5. System formats the content
6. System triggers download/copy
7. User receives success feedback
```

### Flow 4: Progress Persistence

```
1. User fills in fields
2. System auto-saves to sessionStorage (debounced)
3. User accidentally closes browser
4. User returns to page
5. System detects saved progress
6. System shows restore prompt
7. User confirms restore
8. System loads saved state
```

## UI/UX Design Patterns

### Loading States

```typescript
// Skeleton loading for history list
<Skeleton active paragraph={{ rows: 3 }} />

// Spinner for API calls
<Spin tip="Generating prompt..." />

// Progress bar for long operations
<Progress percent={progress} status="active" />
```

### Error Handling

```typescript
// Inline validation errors
<Input 
  status="error"
  help="Input must be between 2-1000 characters"
/>

// Toast notifications for operations
message.error('Failed to save history');
message.success('Copied to clipboard!');

// Error boundary for component crashes
<ErrorBoundary fallback={<ErrorFallback />}>
  <Component />
</ErrorBoundary>
```

### Responsive Breakpoints

```css
/* Mobile: < 768px */
- Single column layout
- Bottom navigation
- Slide-up drawers

/* Tablet: 768px - 1024px */
- Two column layout
- Collapsible sidebar
- Modal dialogs

/* Desktop: > 1024px */
- Three column layout
- Fixed sidebar
- Inline panels
```

### Animations

```typescript
// Framer Motion variants
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

const slideIn = {
  initial: { x: -300 },
  animate: { x: 0 },
  exit: { x: -300 }
};

// Usage
<motion.div variants={fadeIn}>
  <Component />
</motion.div>
```

## Keyboard Shortcuts

### Implementation

```typescript
useEffect(() => {
  const handleKeyPress = (e: KeyboardEvent) => {
    const isMac = navigator.platform.includes('Mac');
    const modifier = isMac ? e.metaKey : e.ctrlKey;
    
    if (modifier && e.key === 'Enter') {
      e.preventDefault();
      handleGenerate();
    }
    
    if (modifier && e.key === 'c' && hasResult) {
      e.preventDefault();
      handleCopy();
    }
    
    if (e.key === 'Escape') {
      handleCancel();
    }
    
    if (e.key === 'ArrowLeft' && inGuidedMode) {
      handlePrevious();
    }
    
    if (e.key === 'ArrowRight' && inGuidedMode) {
      handleNext();
    }
  };
  
  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, [dependencies]);
```

### Shortcut Reference

| Shortcut | Action |
|----------|--------|
| Ctrl/Cmd + Enter | Generate/Submit |
| Ctrl/Cmd + C | Copy result |
| Escape | Cancel/Close |
| ← / → | Previous/Next step |
| Ctrl/Cmd + H | Toggle history |
| ? | Show help |

## Performance Optimization

### Code Splitting

```typescript
// Lazy load heavy components
const AutoModePanel = lazy(() => import('./AutoModePanel'));
const HistoryDrawer = lazy(() => import('./HistoryDrawer'));

// Use Suspense for loading states
<Suspense fallback={<Spin />}>
  <AutoModePanel />
</Suspense>
```

### Debouncing

```typescript
// Debounce auto-save
const debouncedSave = useMemo(
  () => debounce((data) => saveProgress(data), 500),
  []
);

// Debounce input validation
const debouncedValidate = useMemo(
  () => debounce((text) => validateInput(text), 300),
  []
);
```

### Memoization

```typescript
// Memo expensive computations
const formattedHistory = useMemo(
  () => history.map(formatHistoryItem),
  [history]
);

// Memo callbacks
const handleSave = useCallback(() => {
  saveToHistory(currentState);
}, [currentState]);
```

## Accessibility

### ARIA Labels

```typescript
<button
  aria-label="Copy prompt to clipboard"
  aria-describedby="copy-tooltip"
>
  <CopyOutlined />
</button>

<div
  role="alert"
  aria-live="polite"
  aria-atomic="true"
>
  {errorMessage}
</div>
```

### Keyboard Navigation

```typescript
// Ensure all interactive elements are focusable
<div
  tabIndex={0}
  role="button"
  onKeyPress={(e) => e.key === 'Enter' && onClick()}
>
  Click me
</div>

// Focus management
const inputRef = useRef<HTMLInputElement>(null);
useEffect(() => {
  inputRef.current?.focus();
}, [stage]);
```

### Screen Reader Support

```typescript
// Announce dynamic content changes
<div role="status" aria-live="polite">
  {loading ? 'Generating prompt...' : 'Prompt generated'}
</div>

// Descriptive labels
<label htmlFor="scene-input">
  Describe your scene (required)
</label>
<textarea
  id="scene-input"
  aria-required="true"
  aria-describedby="scene-help"
/>
<span id="scene-help">
  Enter 2-1000 characters describing your video scene
</span>
```

## Security Considerations

### Input Sanitization

```typescript
// Sanitize user input before storage/display
const sanitizeInput = (text: string): string => {
  return text
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim();
};
```

### XSS Prevention

```typescript
// Use React's built-in escaping
<div>{userInput}</div> // Safe

// Avoid dangerouslySetInnerHTML
// If necessary, use DOMPurify
import DOMPurify from 'dompurify';
<div dangerouslySetInnerHTML={{
  __html: DOMPurify.sanitize(htmlContent)
}} />
```

### Storage Security

```typescript
// Don't store sensitive data in localStorage
// Only store non-sensitive session data
const SAFE_TO_STORE = [
  'userInput',
  'selectedOptions',
  'generatedPrompt'
];

// Validate data before loading
const loadFromStorage = (): any => {
  try {
    const data = localStorage.getItem('history');
    if (!data) return null;
    
    const parsed = JSON.parse(data);
    return validateStorageData(parsed) ? parsed : null;
  } catch {
    return null;
  }
};
```

## Testing Strategy

### Unit Tests

```typescript
// Component rendering
test('AutoModePanel renders correctly', () => {
  render(<AutoModePanel {...props} />);
  expect(screen.getByText('Generate')).toBeInTheDocument();
});

// User interactions
test('Copy button copies to clipboard', async () => {
  render(<ExportActions prompt="test" />);
  await userEvent.click(screen.getByText('Copy'));
  expect(navigator.clipboard.writeText).toHaveBeenCalled();
});

// Store logic
test('historyStore adds items correctly', () => {
  const { result } = renderHook(() => useHistoryStore());
  act(() => {
    result.current.addItem(mockItem);
  });
  expect(result.current.items).toHaveLength(1);
});
```

### Integration Tests

```typescript
// Full user flow
test('complete auto generation flow', async () => {
  render(<PromptBuilderPage />);
  
  // Enter input
  await userEvent.type(
    screen.getByPlaceholderText(/describe/i),
    'A girl walking'
  );
  
  // Select mode
  await userEvent.click(screen.getByText('Auto Mode'));
  
  // Generate
  await userEvent.click(screen.getByText('Generate'));
  
  // Wait for result
  await waitFor(() => {
    expect(screen.getByText(/generated prompt/i)).toBeInTheDocument();
  });
  
  // Copy result
  await userEvent.click(screen.getByText('Copy'));
  expect(screen.getByText(/copied/i)).toBeInTheDocument();
});
```

### E2E Tests

```typescript
// Cypress test
describe('Prompt Generator', () => {
  it('saves and loads history', () => {
    cy.visit('/prompt-builder');
    
    // Generate a prompt
    cy.get('[data-testid="scene-input"]').type('Test scene');
    cy.get('[data-testid="generate-btn"]').click();
    cy.get('[data-testid="save-history-btn"]').click();
    
    // Reload page
    cy.reload();
    
    // Open history
    cy.get('[data-testid="history-btn"]').click();
    
    // Load saved item
    cy.get('[data-testid="history-item"]').first().click();
    cy.get('[data-testid="scene-input"]').should('have.value', 'Test scene');
  });
});
```

## Error Handling

### Error Types

```typescript
enum ErrorType {
  VALIDATION = 'validation',
  NETWORK = 'network',
  API = 'api',
  STORAGE = 'storage',
  UNKNOWN = 'unknown'
}

interface AppError {
  type: ErrorType;
  message: string;
  details?: any;
  recoverable: boolean;
}
```

### Error Recovery

```typescript
const handleError = (error: AppError) => {
  // Log for debugging
  console.error('[Error]', error);
  
  // Show user-friendly message
  const userMessage = getUserMessage(error);
  message.error(userMessage);
  
  // Offer recovery options
  if (error.recoverable) {
    showRetryOption();
  } else {
    showResetOption();
  }
  
  // Track error for monitoring
  trackError(error);
};

const getUserMessage = (error: AppError): string => {
  switch (error.type) {
    case ErrorType.VALIDATION:
      return error.message;
    case ErrorType.NETWORK:
      return 'Network error. Please check your connection.';
    case ErrorType.API:
      return 'Server error. Please try again later.';
    case ErrorType.STORAGE:
      return 'Storage error. Your data may not be saved.';
    default:
      return 'An unexpected error occurred.';
  }
};
```

## Deployment Considerations

### Environment Variables

```typescript
// .env.development
VITE_API_BASE_URL=http://localhost:3000
VITE_MAX_HISTORY_ITEMS=50
VITE_AUTO_SAVE_DELAY=500

// .env.production
VITE_API_BASE_URL=https://api.example.com
VITE_MAX_HISTORY_ITEMS=100
VITE_AUTO_SAVE_DELAY=1000
```

### Build Optimization

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom'],
          'ui': ['antd', 'framer-motion'],
          'store': ['zustand']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
});
```

### Monitoring

```typescript
// Track key metrics
const trackMetrics = () => {
  // Performance
  trackPageLoad();
  trackAPILatency();
  
  // Usage
  trackFeatureUsage('auto_mode');
  trackFeatureUsage('history');
  
  // Errors
  trackErrorRate();
};
```

## Summary

This design provides a comprehensive architecture for enhancing the Prompt Generator UI with:

1. **History Management**: Persistent storage and retrieval of past sessions
2. **Auto Generation Mode**: Quick prompt generation with analysis
3. **Export Functionality**: Multiple export formats with metadata
4. **Enhanced UX**: Validation, examples, keyboard shortcuts
5. **Performance**: Code splitting, debouncing, memoization
6. **Accessibility**: ARIA labels, keyboard navigation, screen reader support
7. **Security**: Input sanitization, XSS prevention
8. **Testing**: Comprehensive unit, integration, and E2E tests

The design builds on existing components while adding new features in a modular, maintainable way.
