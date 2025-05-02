// This file will be loaded automatically by Vitest before running your tests
import "@testing-library/jest-dom";
import { vi } from "vitest";

// You can add any global setup here like mocks for fetch, etc.

// Create a more sophisticated mock for matchMedia that supports triggering change events
export const createMatchMediaMock = (initialMatches: boolean) => {
  let matches = initialMatches;
  const listeners: Array<(e: MediaQueryListEvent) => void> = [];

  const mediaQueryList = {
    get matches() {
      return matches;
    },
    media: "(prefers-color-scheme: dark)",
    onchange: null,
    addEventListener: vi.fn(
      (event: string, listener: (e: MediaQueryListEvent) => void) => {
        if (event === "change") {
          listeners.push(listener);
        }
      }
    ),
    removeEventListener: vi.fn(
      (event: string, listener: (e: MediaQueryListEvent) => void) => {
        if (event === "change") {
          const index = listeners.indexOf(listener);
          if (index !== -1) {
            listeners.splice(index, 1);
          }
        }
      }
    ),
    addListener: vi.fn((listener: (e: MediaQueryListEvent) => void) => {
      listeners.push(listener);
    }),
    removeListener: vi.fn((listener: (e: MediaQueryListEvent) => void) => {
      const index = listeners.indexOf(listener);
      if (index !== -1) {
        listeners.splice(index, 1);
      }
    }),
    dispatchEvent: vi.fn(),
  } as MediaQueryList;

  // Function to simulate a change in the system theme
  const setMatches = (newMatches: boolean) => {
    matches = newMatches;
    const event = { matches: newMatches } as MediaQueryListEvent;
    listeners.forEach((listener) => listener(event));
  };

  return {
    matchMedia: () => mediaQueryList,
    setMatches,
  };
};

// Simple matchMediaMock for backward compatibility with existing tests
export const matchMediaMock = (matches: boolean) => {
  const { matchMedia } = createMatchMediaMock(matches);
  return matchMedia;
};

// Mock ResizeObserver which is not available in the test environment
// but required by components that use the Command component
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

global.ResizeObserver = ResizeObserverMock;
