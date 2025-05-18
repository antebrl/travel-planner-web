import { Button } from '@/components/ui/button';
import { useTheme } from '@/providers/theme-provider';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, Globe, Compass, Home } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  // Check if we're on a detail page
  const isDetailPage =
    /\/trips\/[^/]+$/.test(location.pathname) ||
    /\/destinations\/[^/]+$/.test(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Trips', href: '/trips', icon: Globe },
    { name: 'Destinations', href: '/destinations', icon: Compass },
  ];

  const NavLink = ({
    href,
    name,
    icon: Icon,
  }: {
    href: string;
    name: string;
    icon: React.ElementType;
  }) => {
    const isActive = location.pathname === href;

    return (
      <Link to={href}>
        <Button
          variant={isActive ? 'default' : 'ghost'}
          className={cn(
            'w-full justify-start gap-2',
            isActive
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          <Icon size={18} />
          {name}
        </Button>
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header
        className={cn(
          'sticky top-0 z-50 flex items-center justify-between px-4 py-3 transition-all duration-300',
          isScrolled || !isDetailPage
            ? 'bg-background/80 backdrop-blur-md border-b'
            : isDetailPage
              ? 'bg-transparent'
              : 'bg-background border-b',
        )}
      >
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[240px] sm:w-[300px]">
              <div className="py-6 flex flex-col gap-2">
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    href={item.href}
                    name={item.name}
                    icon={item.icon}
                  />
                ))}
              </div>
            </SheetContent>
          </Sheet>

          <Link to="/" className="flex items-center gap-2">
            <Globe className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl hidden sm:inline-block">
              TravelPlanner
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <nav className="hidden md:flex items-center space-x-2 mr-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  'px-3 py-2 rounded-md text-sm font-medium',
                  location.pathname === item.href
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50',
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </Button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col md:flex-row items-center justify-between p-4 md:h-16 gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} TravelPlanner. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/trips"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Trips
            </Link>
            <Link
              to="/destinations"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Destinations
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
