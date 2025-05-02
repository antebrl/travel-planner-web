import { createContext, useContext, useEffect, ReactNode } from "react";

export type ColorMode = "light" | "dark" | "system";

interface ColorModeContextType {
  colorMode: ColorMode;
  isDarkMode: boolean;
  setColorMode: (mode: ColorMode) => void;
}

const ColorModeContext = createContext<ColorModeContextType | undefined>(undefined);

export const useColorMode = () => {
  const context = useContext(ColorModeContext);
  if (context === undefined) {
    throw new Error("useColorMode must be used within a ColorModeProvider");
  }
  return context;
};

interface ColorModeProviderProps {
  children: ReactNode;
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
}

export const ColorModeProvider = ({
  children,
  colorMode,
  setColorMode,
}: ColorModeProviderProps) => {
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDarkMode = colorMode === "dark" || (colorMode === "system" && systemPrefersDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  return (
    <ColorModeContext.Provider value={{ colorMode, isDarkMode, setColorMode }}>
      {children}
    </ColorModeContext.Provider>
  );
};