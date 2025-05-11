import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, FilterIcon, Calendar, Search } from 'lucide-react';
import { getAllTrips } from '../services/tripService';
import TripCard from '../components/common/TripCard';
import Button from '../components/common/Button';
import { Trip } from '../types';

const TripsPage: React.FC = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [filteredTrips, setFilteredTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [dateFilter, setDateFilter] = useState<string>('');
  
  useEffect(() => {
    // Fetch data
    const tripsData = getAllTrips();
    setTrips(tripsData);
    setFilteredTrips(tripsData);
    setLoading(false);
  }, []);
  
  useEffect(() => {
    // Apply filters when search term or date filter changes
    const filtered = trips.filter(trip => {
      const matchesSearch = searchTerm === '' || 
        trip.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.description.toLowerCase().includes(searchTerm.toLowerCase());
        
      const matchesDate = dateFilter === '' || 
        (new Date(trip.startDate) <= new Date(dateFilter) && new Date(trip.endDate) >= new Date(dateFilter));
      
      return matchesSearch && matchesDate;
    });
    
    setFilteredTrips(filtered);
  }, [searchTerm, dateFilter, trips]);
  
  const clearFilters = () => {
    setSearchTerm('');
    setDateFilter('');
    setFilteredTrips(trips);
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Your Trips</h1>
          <p className="text-gray-600 mt-1">Manage all your travel plans in one place</p>
        </div>
        <Link to="/trips/new" className="mt-4 sm:mt-0">
          <Button variant="primary" icon={<PlusCircle />}>
            Create New Trip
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
              placeholder="Search trips..."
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
            
            {(searchTerm || dateFilter) && (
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Filter trips active on this date</p>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : filteredTrips.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map(trip => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="inline-block p-4 rounded-full bg-blue-50 mb-4">
            <Calendar className="h-8 w-8 text-blue-500" />
          </div>
          <h3 className="text-xl font-medium mb-2">
            {trips.length === 0 ? 'No trips yet' : 'No trips match your filters'}
          </h3>
          <p className="text-gray-600 mb-6">
            {trips.length === 0 
              ? 'Start planning your first adventure!' 
              : 'Try adjusting your search criteria'}
          </p>
          {trips.length === 0 ? (
            <Link to="/trips/new">
              <Button variant="primary" icon={<PlusCircle />}>
                Create Your First Trip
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

export default TripsPage;