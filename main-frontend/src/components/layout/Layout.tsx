import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Map, Globe, CalendarDays, Search, Home, Menu, X } from 'lucide-react';

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Globe className="h-8 w-8" />
            <span className="text-2xl font-bold">TravelPal</span>
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 rounded-md hover:bg-blue-700 transition-colors"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            <NavLink to="/" className={({isActive}) => 
              `flex items-center space-x-1 hover:text-blue-100 transition-colors ${isActive ? 'font-bold' : ''}`
            }>
              <Home className="h-5 w-5" />
              <span>Home</span>
            </NavLink>
            <NavLink to="/trips" className={({isActive}) => 
              `flex items-center space-x-1 hover:text-blue-100 transition-colors ${isActive ? 'font-bold' : ''}`
            }>
              <CalendarDays className="h-5 w-5" />
              <span>Trips</span>
            </NavLink>
            <NavLink to="/destinations" className={({isActive}) => 
              `flex items-center space-x-1 hover:text-blue-100 transition-colors ${isActive ? 'font-bold' : ''}`
            }>
              <Map className="h-5 w-5" />
              <span>Destinations</span>
            </NavLink>
            <NavLink to="/search" className={({isActive}) => 
              `flex items-center space-x-1 hover:text-blue-100 transition-colors ${isActive ? 'font-bold' : ''}`
            }>
              <Search className="h-5 w-5" />
              <span>Search</span>
            </NavLink>
          </nav>
        </div>
        
        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-blue-600 py-4">
            <nav className="flex flex-col space-y-4 px-4">
              <NavLink to="/" 
                className={({isActive}) => `flex items-center space-x-2 p-2 rounded ${isActive ? 'bg-blue-700 font-bold' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Home className="h-5 w-5" />
                <span>Home</span>
              </NavLink>
              <NavLink to="/trips" 
                className={({isActive}) => `flex items-center space-x-2 p-2 rounded ${isActive ? 'bg-blue-700 font-bold' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <CalendarDays className="h-5 w-5" />
                <span>Trips</span>
              </NavLink>
              <NavLink to="/destinations" 
                className={({isActive}) => `flex items-center space-x-2 p-2 rounded ${isActive ? 'bg-blue-700 font-bold' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Map className="h-5 w-5" />
                <span>Destinations</span>
              </NavLink>
              <NavLink to="/search" 
                className={({isActive}) => `flex items-center space-x-2 p-2 rounded ${isActive ? 'bg-blue-700 font-bold' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Search className="h-5 w-5" />
                <span>Search</span>
              </NavLink>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow bg-gray-50">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center space-x-2">
                <Globe className="h-6 w-6" />
                <span className="text-xl font-bold">TravelPal</span>
              </div>
              <p className="text-gray-300 mt-1">Plan your adventures with ease</p>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400 transition-colors">About</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Contact</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Privacy</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Terms</a>
            </div>
          </div>
          <div className="mt-6 text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} TravelPal. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;