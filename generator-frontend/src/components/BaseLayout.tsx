import { Moon, Sun, Monitor } from "lucide-react";
import { useColorMode } from "@/providers/ColorModeProvider";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const ColorModeToggle = () => {
  const { colorMode, setColorMode } = useColorMode();

  const toggleColorMode = () => {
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

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const location = useLocation();
  const isActive = location.pathname.startsWith(to);

  return (
    <Link
      to={to}
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        isActive ? "text-primary" : "text-muted-foreground"
      )}
    >
      {children}
    </Link>
  );
};

export const BaseLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="border-b">
        <div className="container mx-auto px-4 h-14 flex items-center">
          <Link to="/" className="text-xl font-bold mr-8">
            Travel Planner
          </Link>

          <nav className="flex gap-6 flex-1">
            <NavLink to="/trips">Trips</NavLink>
            <NavLink to="/destinations">Destinations</NavLink>
          </nav>

          <div className="flex gap-4 items-center">
            <ColorModeToggle />
          </div>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-4 py-8">{children}</main>
    </div>
  );
};