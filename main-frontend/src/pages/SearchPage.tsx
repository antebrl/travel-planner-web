import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon, Calendar, MapPin, Filter } from 'lucide-react';
import { searchTrips, getAllDestinations } from '../services/tripService';
import TripCard from '../components/common/TripCard';
import Button from '../components/common/Button';
import { Trip, Destination, SearchFilters } from '../types';

const SearchPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [selectedDestination, setSelectedDestination] = useState('');
  const [searchResults, setSearchResults] = useState<Trip[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  
  useEffect(() => {
    setDestinations(getAllDestinations());
  }, []);
  
  const handleSearch = () => {
    const filters: SearchFilters = {};
    
    if (searchTerm) {
      filters.name = searchTerm;
    }
    
    if (searchDate) {
      filters.date = searchDate;
    }
    
    if (selectedDestination) {
      filters.destinationId = selectedDestination;
    }
    
    const results = searchTrips(filters);
    setSearchResults(results);
    setHasSearched(true);
  };
  
  const clearSearch = () => {
    setSearchTerm('');
    setSearchDate('');
    setSelectedDestination('');
    setSearchResults([]);
    setHasSearched(false);
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Search Trips</h1>
        <p className="text-gray-600">Find specific trips by name, date, or destination</p>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label htmlFor="name-search" className="block text-sm font-medium text-gray-700 mb-1">Trip Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                id="name-search"
                placeholder="Search by trip name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 p-2"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="date-search" className="block text-sm font-medium text-gray-700 mb-1">Trip Date</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="date"
                id="date-search"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 p-2"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="destination-search" className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-gray-400" />
              </div>
              <select
                id="destination-search"
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 p-2"
              >
                <option value="">All Destinations</option>
                {destinations.map(destination => (
                  <option key={destination.id} value={destination.id}>
                    {destination.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end space-x-3">
          {hasSearched && (
            <Button variant="outline" onClick={clearSearch}>
              Clear
            </Button>
          )}
          <Button 
            variant="primary" 
            icon={<SearchIcon className="h-4 w-4" />}
            onClick={handleSearch}
          >
            Search
          </Button>
        </div>
      </div>
      
      {hasSearched && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Search Results
              <span className="text-gray-500 ml-2">({searchResults.length} trips found)</span>
            </h2>
          </div>
          
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {searchResults.map(trip => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <div className="inline-block p-4 rounded-full bg-gray-100 mb-4">
                <Filter className="h-8 w-8 text-gray-500" />
              </div>
              <h3 className="text-xl font-medium mb-2">No matching trips found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search criteria</p>
              <Button variant="outline" onClick={clearSearch}>
                Clear Search
              </Button>
            </div>
          )}
        </div>
      )}
      
      {!hasSearched && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="inline-block p-4 rounded-full bg-blue-100 mb-4">
            <SearchIcon className="h-8 w-8 text-blue-500" />
          </div>
          <h3 className="text-xl font-medium mb-2">Start Searching</h3>
          <p className="text-gray-600 mb-6">
            Use the search options above to find trips by name, date, or destination
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;