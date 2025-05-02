import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  ColorModeProvider,
  useColorMode,
  ColorMode,
} from "./ColorModeProvider";
import { ReactNode, useState } from "react";
import { createMatchMediaMock } from "@/test/setup";

// Simple matchMediaMock for backward compatibility with existing tests
const matchMediaMock = (matches: boolean) => {
  const { matchMedia } = createMatchMediaMock(matches);
  return matchMedia;
};

// Test component that uses the color mode hook
const TestComponent = () => {
  const { colorMode, isDarkMode, setColorMode } = useColorMode();
  return (
    <div>
      <div data-testid="color-mode">{colorMode}</div>
      <div data-testid="is-dark-mode">{isDarkMode ? "dark" : "light"}</div>
      <button data-testid="set-light" onClick={() => setColorMode("light")}>
        Light
      </button>
      <button data-testid="set-dark" onClick={() => setColorMode("dark")}>
        Dark
      </button>
      <button data-testid="set-system" onClick={() => setColorMode("system")}>
        System
      </button>
    </div>
  );
};

const ProvidedColorModeWrapper = ({ children }: { children: ReactNode }) => {
  const [colorMode, setColorMode] = useState<ColorMode>("system");

  return (
    <ColorModeProvider colorMode={colorMode} setColorMode={setColorMode}>
      {children}
    </ColorModeProvider>
  );
};

describe("ColorModeProvider", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  afterEach(() => {
    // Clean up after each test
    document.documentElement.classList.remove("dark");
  });

  it("should provide default color mode based on system preference (light)", () => {
    // Mock system preference as light
    window.matchMedia = matchMediaMock(false);

    render(<TestComponent />, { wrapper: ProvidedColorModeWrapper });

    expect(screen.getByTestId("color-mode").textContent).toBe("system");
    expect(screen.getByTestId("is-dark-mode").textContent).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("should provide default color mode based on system preference (dark)", () => {
    // Mock system preference as dark
    window.matchMedia = matchMediaMock(true);

    render(<TestComponent />, { wrapper: ProvidedColorModeWrapper });

    expect(screen.getByTestId("color-mode").textContent).toBe("system");
    expect(screen.getByTestId("is-dark-mode").textContent).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("should change color mode when setColorMode is called", () => {
    // Mock system preference as light
    window.matchMedia = matchMediaMock(false);

    render(<TestComponent />, { wrapper: ProvidedColorModeWrapper });

    // Initial state (system mode with light preference)
    expect(screen.getByTestId("color-mode").textContent).toBe("system");

    // Change to dark mode
    fireEvent.click(screen.getByTestId("set-dark"));
    expect(screen.getByTestId("color-mode").textContent).toBe("dark");
    expect(screen.getByTestId("is-dark-mode").textContent).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    // Change to light mode
    fireEvent.click(screen.getByTestId("set-light"));
    expect(screen.getByTestId("color-mode").textContent).toBe("light");
    expect(screen.getByTestId("is-dark-mode").textContent).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("should respect system preference when in 'system' mode", () => {
    // Mock system preference as dark
    window.matchMedia = matchMediaMock(true);

    render(<TestComponent />, { wrapper: ProvidedColorModeWrapper });

    // Should already be in system mode
    expect(screen.getByTestId("color-mode").textContent).toBe("system");
    expect(screen.getByTestId("is-dark-mode").textContent).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("should throw error if useColorMode is used outside of ColorModeProvider", () => {
    // Spy on console.error to prevent error output in tests
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    expect(() => render(<TestComponent />)).toThrow(
      "useColorMode must be used within a ColorModeProvider"
    );

    consoleErrorSpy.mockRestore();
  });

  it("should update theme when system preference changes in 'system' mode", () => {
    // Create enhanced matchMedia mock
    const { matchMedia, setMatches } = createMatchMediaMock(false);
    window.matchMedia = matchMedia;

    const { rerender } = render(<TestComponent />, {
      wrapper: ProvidedColorModeWrapper,
    });

    // Check initial state (system mode with light preference)
    expect(screen.getByTestId("color-mode").textContent).toBe("system");
    expect(screen.getByTestId("is-dark-mode").textContent).toBe("light");

    // Simulate system preference change to dark
    setMatches(true);

    // Use proper rerender instead of another render call
    rerender(<TestComponent />);

    // Check that it reflects the system preference change
    expect(screen.getByTestId("is-dark-mode").textContent).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
