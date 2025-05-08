import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Map, Search, PlusCircle } from 'lucide-react';
import { getAllTrips, getAllDestinations } from '../services/tripService';
import TripCard from '../components/common/TripCard';
import Button from '../components/common/Button';
import { Trip, Destination } from '../types';

const HomePage: React.FC = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Fetch data
    const tripsData = getAllTrips();
    const destinationsData = getAllDestinations();
    
    setTrips(tripsData.slice(0, 3)); // Show only 3 trips on homepage
    setDestinations(destinationsData.slice(0, 3)); // Show only 3 destinations on homepage
    setLoading(false);
  }, []);
  
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-teal-500 text-white py-20">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.pexels.com/photos/67386/pexels-photo-67386.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
            alt="Travel background" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Plan Your Next Adventure</h1>
            <p className="text-xl mb-8">
              Easily organize your trips and destinations with TravelPal. Keep track of where you're going, when, and what you'll do when you get there.
            </p>
            <div className="space-x-4">
              <Link to="/trips/new">
                <Button variant="primary" size="lg" icon={<PlusCircle />}>
                  Plan a Trip
                </Button>
              </Link>
              <Link to="/trips">
                <Button variant="outline" size="lg" className="bg-white/20 border-white hover:bg-white/30">
                  View All Trips
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Quick Links */}
      <section className="bg-white py-8 shadow-md">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/trips" className="flex items-center p-4 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="bg-blue-500 text-white p-3 rounded-full mr-4">
                <CalendarDays className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-medium text-lg">Manage Trips</h3>
                <p className="text-gray-600">Create and organize your travel plans</p>
              </div>
            </Link>
            
            <Link to="/destinations" className="flex items-center p-4 rounded-lg bg-teal-50 hover:bg-teal-100 transition-colors">
              <div className="bg-teal-500 text-white p-3 rounded-full mr-4">
                <Map className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-medium text-lg">Explore Destinations</h3>
                <p className="text-gray-600">Discover and manage places to visit</p>
              </div>
            </Link>
            
            <Link to="/search" className="flex items-center p-4 rounded-lg bg-purple-50 hover:bg-purple-100 transition-colors">
              <div className="bg-purple-500 text-white p-3 rounded-full mr-4">
                <Search className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-medium text-lg">Search</h3>
                <p className="text-gray-600">Find specific trips or destinations</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Recent Trips */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Your Recent Trips</h2>
            <Link to="/trips" className="text-blue-600 hover:text-blue-800 font-medium">
              View All
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : trips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trips.map(trip => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <div className="inline-block p-4 rounded-full bg-blue-50 mb-4">
                <CalendarDays className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-medium mb-2">No trips yet</h3>
              <p className="text-gray-600 mb-6">Start planning your first adventure!</p>
              <Link to="/trips/new">
                <Button variant="primary" icon={<PlusCircle />}>
                  Create Your First Trip
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>
      
      {/* Featured Destinations */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Popular Destinations</h2>
            <Link to="/destinations" className="text-blue-600 hover:text-blue-800 font-medium">
              View All
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {destinations.map(destination => (
                <div key={destination.id} className="group relative overflow-hidden rounded-lg shadow-md">
                  <img 
                    src={destination.images[0]} 
                    alt={destination.name} 
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-xl font-bold text-white mb-1">{destination.name}</h3>
                      <p className="text-gray-200 mb-3">{destination.location}</p>
                      <Link 
                        to={`/destinations/${destination.id}`}
                        className="inline-block bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-md backdrop-blur-sm transition-colors"
                      >
                        Explore
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Use TravelPal?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform makes travel planning simple and enjoyable.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-blue-100 text-blue-700 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <CalendarDays className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Easy Planning</h3>
              <p className="text-gray-600">
                Create and manage trips with a simple and intuitive interface. Add destinations, track dates, and organize activities.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-teal-100 text-teal-700 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <Map className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Destination Management</h3>
              <p className="text-gray-600">
                Build a library of destinations with detailed information, activities, and photos for future reference.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-purple-100 text-purple-700 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <Search className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Search</h3>
              <p className="text-gray-600">
                Quickly find trips by name, date, or associated destinations to access your travel plans when you need them.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;