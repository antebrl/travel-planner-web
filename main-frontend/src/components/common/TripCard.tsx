import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, MapPin } from 'lucide-react';
import { Trip } from '../../types';
import { getDestinationsForTrip } from '../../services/tripService';
import { format } from 'date-fns';

interface TripCardProps {
  trip: Trip;
}

const TripCard: React.FC<TripCardProps> = ({ trip }) => {
  const destinations = getDestinationsForTrip(trip.id);
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative h-48">
        <img 
          src={trip.image} 
          alt={trip.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-xl font-bold text-white">{trip.name}</h3>
          <div className="flex items-center space-x-2 text-gray-100 text-sm mt-1">
            <Calendar className="h-4 w-4" />
            <span>
              {format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'MMM d, yyyy')}
            </span>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <p className="text-gray-600 line-clamp-2 mb-4">{trip.description}</p>
        
        <div className="flex items-center space-x-2 text-gray-500 mb-3">
          <Users className="h-4 w-4" />
          <span>{trip.participants.length} participants</span>
        </div>
        
        <div className="flex items-start space-x-2 text-gray-500 mb-4">
          <MapPin className="h-4 w-4 mt-1" />
          <div>
            {destinations.length > 0 ? (
              <div>
                <span className="block font-medium">Destinations:</span>
                <span className="text-sm">
                  {destinations.map(d => d.name).join(', ')}
                </span>
              </div>
            ) : (
              <span>No destinations added yet</span>
            )}
          </div>
        </div>
        
        <div className="flex justify-end">
          <Link 
            to={`/trips/${trip.id}`}
            className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TripCard;