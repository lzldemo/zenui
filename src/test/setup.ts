import '@testing-library/jest-dom';

// Extend jest's expect with custom matchers
expect.extend({
  toHaveNoViolations: async (results: any) => {
    if (results.violations && results.violations.length > 0) {
      return {
        pass: false,
        message: () => `Expected no a11y violations, found ${results.violations.length}`,
      };
    }
    return {
      pass: true,
      message: () => 'No violations',
    };
  },
});

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Suppress React act() warnings
const originalError = console.error;
beforeAll(() => {
  console.error = (...args: any[]) => {
    if (/Warning.*not wrapped in act/.test(args[0])) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});
