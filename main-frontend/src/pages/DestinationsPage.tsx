import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, FilterIcon, Search } from 'lucide-react';
import { getAllDestinations } from '../services/tripService';
import DestinationCard from '../components/common/DestinationCard';
import Button from '../components/common/Button';
import { Destination } from '../types';

const DestinationsPage: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [locationFilter, setLocationFilter] = useState('');
  
  useEffect(() => {
    // Fetch data
    const destinationsData = getAllDestinations();
    setDestinations(destinationsData);
    setFilteredDestinations(destinationsData);
    setLoading(false);
  }, []);
  
  useEffect(() => {
    // Apply filters when search term or location filter changes
    const filtered = destinations.filter(destination => {
      const matchesSearch = searchTerm === '' || 
        destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        destination.description.toLowerCase().includes(searchTerm.toLowerCase());
        
      const matchesLocation = locationFilter === '' || 
        destination.location.toLowerCase().includes(locationFilter.toLowerCase());
      
      return matchesSearch && matchesLocation;
    });
    
    setFilteredDestinations(filtered);
  }, [searchTerm, locationFilter, destinations]);
  
  const clearFilters = () => {
    setSearchTerm('');
    setLocationFilter('');
    setFilteredDestinations(destinations);
  };
  
  // Get unique locations for the filter dropdown
  const uniqueLocations = Array.from(new Set(destinations.map(d => d.location))).sort();
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Destinations</h1>
          <p className="text-gray-600 mt-1">Discover and manage places to visit</p>
        </div>
        <Link to="/destinations/new" className="mt-4 sm:mt-0">
          <Button variant="primary" icon={<PlusCircle />}>
            Add New Destination
          </Button>
        </Link>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-4 mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
          <div className="relative w-full sm:w-auto mb-4 sm:mb-0">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full sm:w-64 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div className="flex space-x-3 w-full sm:w-auto">
            <Button 
              variant="outline" 
              icon={<FilterIcon />}
              onClick={() => setShowFilters(!showFilters)}
              className={showFilters ? 'bg-blue-50 text-blue-600' : ''}
            >
              Filters
            </Button>
            
            {(searchTerm || locationFilter) && (
              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
            )}
          </div>
        </div>
        
        {showFilters && (
          <div className="pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <select
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Locations</option>
                  {uniqueLocations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map(destination => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="inline-block p-4 rounded-full bg-blue-50 mb-4">
            <Search className="h-8 w-8 text-blue-500" />
          </div>
          <h3 className="text-xl font-medium mb-2">
            {destinations.length === 0 ? 'No destinations yet' : 'No destinations match your filters'}
          </h3>
          <p className="text-gray-600 mb-6">
            {destinations.length === 0 
              ? 'Start by adding your first destination' 
              : 'Try adjusting your search criteria'}
          </p>
          {destinations.length === 0 ? (
            <Link to="/destinations/new">
              <Button variant="primary" icon={<PlusCircle />}>
                Add Your First Destination
              </Button>
            </Link>
          ) : (
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default DestinationsPage;