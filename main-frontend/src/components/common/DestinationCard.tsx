import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Activity } from 'lucide-react';
import { Destination } from '../../types';
import { format } from 'date-fns';

interface DestinationCardProps {
  destination: Destination;
  isSelectable?: boolean;
  isSelected?: boolean;
  onSelect?: (id: string) => void;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ 
  destination, 
  isSelectable = false,
  isSelected = false, 
  onSelect 
}) => {
  const handleSelect = () => {
    if (isSelectable && onSelect) {
      onSelect(destination.id);
    }
  };
  
  return (
    <div 
      className={`bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 
        ${isSelectable ? 'cursor-pointer hover:shadow-lg hover:-translate-y-1' : ''}
        ${isSelected ? 'ring-2 ring-blue-500 shadow-lg' : ''}
      `}
      onClick={handleSelect}
    >
      <div className="relative h-48">
        <img 
          src={destination.images[0]} 
          alt={destination.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-xl font-bold text-white">{destination.name}</h3>
          <div className="flex items-center space-x-2 text-gray-100 text-sm mt-1">
            <MapPin className="h-4 w-4" />
            <span>{destination.location}</span>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <p className="text-gray-600 line-clamp-2 mb-4">{destination.description}</p>
        
        {destination.startDate && destination.endDate && (
          <div className="flex items-center space-x-2 text-gray-500 mb-3">
            <Calendar className="h-4 w-4" />
            <span>
              {format(new Date(destination.startDate), 'MMM d')} - {format(new Date(destination.endDate), 'MMM d, yyyy')}
            </span>
          </div>
        )}
        
        <div className="flex items-start space-x-2 text-gray-500 mb-4">
          <Activity className="h-4 w-4 mt-1" />
          <div>
            <span className="block font-medium">Activities:</span>
            <span className="text-sm line-clamp-1">
              {destination.activities.join(', ')}
            </span>
          </div>
        </div>
        
        {!isSelectable && (
          <div className="flex justify-end">
            <Link 
              to={`/destinations/${destination.id}`}
              className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              View Details
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default DestinationCard;