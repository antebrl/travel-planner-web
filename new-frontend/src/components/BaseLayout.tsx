import { Moon, Sun, Monitor } from "lucide-react";
import { useColorMode } from "@/providers/ColorModeProvider";
import { Button } from "@/components/ui/button";

const ColorModeToggle = () => {
  const { colorMode, setColorMode } = useColorMode();

  const toggleColorMode = () => {
    // Cycle through light -> dark -> system
    if (colorMode === "light") {
      setColorMode("dark");
    } else if (colorMode === "dark") {
      setColorMode("system");
    } else {
      setColorMode("light");
    }
  };

  const getIcon = () => {
    if (colorMode === "light") {
      return <Sun className="h-5 w-5" />;
    } else if (colorMode === "dark") {
      return <Moon className="h-5 w-5" />;
    } else {
      return <Monitor className="h-5 w-5" />;
    }
  };

  return (
    <Button onClick={toggleColorMode} title={`Current mode: ${colorMode}`}>
      {getIcon()}
    </Button>
  );
};

export const BaseLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="p-4 bg-accent flex items-center">
        <a href="/" className="text-xl font-bold">
          Travel Planner
        </a>
        <div className="flex-1"></div>

        <div className="flex gap-4 items-center">
          <ColorModeToggle />
        </div>
      </header>
      <main className="flex-1 px-4 py-8 overflow-x-hidden flex flex-col mx-auto max-w-[90rem] w-full">
        {children}
      </main>
    </div>
  );
};
