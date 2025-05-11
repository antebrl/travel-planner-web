import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, MapPin, Activity, Globe } from 'lucide-react';
import { getDestinationById, getTripsByDestination, deleteDestination } from '../services/tripService';
import { Destination, Trip } from '../types';
import TripCard from '../components/common/TripCard';
import Button from '../components/common/Button';
import { format } from 'date-fns';

const DestinationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [destination, setDestination] = useState<Destination | null>(null);
  const [relatedTrips, setRelatedTrips] = useState<Trip[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  useEffect(() => {
    if (!id) return;
    
    const destinationData = getDestinationById(id);
    if (!destinationData) {
      navigate('/destinations');
      return;
    }
    
    setDestination(destinationData);
    setRelatedTrips(getTripsByDestination(id));
    setLoading(false);
  }, [id, navigate]);
  
  const handleDelete = async () => {
    if (!id) return;
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      deleteDestination(id);
      navigate('/destinations');
    } catch (error) {
      console.error('Error deleting destination:', error);
    }
  };
  
  const nextImage = () => {
    if (destination) {
      setCurrentImageIndex((currentImageIndex + 1) % destination.images.length);
    }
  };
  
  const prevImage = () => {
    if (destination) {
      setCurrentImageIndex((currentImageIndex - 1 + destination.images.length) % destination.images.length);
    }
  };
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  if (!destination) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Destination not found</h2>
        <Link to="/destinations">
          <Button variant="primary">Return to Destinations</Button>
        </Link>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button
          variant="outline"
          size="sm"
          icon={<ArrowLeft className="h-4 w-4" />}
          onClick={() => navigate('/destinations')}
        >
          Back to Destinations
        </Button>
      </div>
      
      {/* Destination Header */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="relative h-64 md:h-96">
          {destination.images.length > 0 && (
            <>
              <img 
                src={destination.images[currentImageIndex]} 
                alt={destination.name} 
                className="w-full h-full object-cover"
              />
              
              {destination.images.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 transition-colors"
                  >
                    &lt;
                  </button>
                  <button 
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 transition-colors"
                  >
                    &gt;
                  </button>
                  
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                    {destination.images.map((_, index) => (
                      <button 
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{destination.name}</h1>
              <div className="flex items-center text-gray-600 mt-2">
                <MapPin className="h-5 w-5 mr-2" />
                <span>{destination.location}</span>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Link to={`/destinations/${destination.id}/edit`}>
                <Button variant="outline" size="sm" icon={<Edit className="h-4 w-4" />}>
                  Edit
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="sm" 
                icon={<Trash2 className="h-4 w-4" />}
                onClick={() => setShowDeleteModal(true)}
                className="text-red-600 hover:bg-red-50"
              >
                Delete
              </Button>
            </div>
          </div>
          
          <p className="text-gray-700 mb-6">{destination.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {destination.startDate && destination.endDate && (
              <div className="flex items-start">
                <Calendar className="h-5 w-5 mr-3 text-blue-600 mt-1" />
                <div>
                  <h3 className="font-medium text-gray-900">Dates</h3>
                  <p className="text-gray-600">
                    {format(new Date(destination.startDate), 'MMM d')} - {format(new Date(destination.endDate), 'MMM d, yyyy')}
                  </p>
                </div>
              </div>
            )}
            
            <div className="flex items-start">
              <Globe className="h-5 w-5 mr-3 text-blue-600 mt-1" />
              <div>
                <h3 className="font-medium text-gray-900">Coordinates</h3>
                <p className="text-gray-600">
                  {destination.coordinates.latitude.toFixed(4)}, {destination.coordinates.longitude.toFixed(4)}
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <Activity className="h-5 w-5 mr-3 text-blue-600 mt-1" />
              <div>
                <h3 className="font-medium text-gray-900">Activities</h3>
                <p className="text-gray-600">
                  {destination.activities.length} planned activities
                </p>
              </div>
            </div>
          </div>
          
          {destination.activities.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Activities</h3>
              <ul className="bg-gray-50 rounded-md p-4 space-y-2">
                {destination.activities.map((activity, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-center font-medium mr-3">
                      {index + 1}
                    </span>
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      
      {/* Related Trips */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6">Related Trips</h2>
        
        {relatedTrips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedTrips.map(trip => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-md">
            <div className="inline-block p-4 rounded-full bg-blue-50 mb-4">
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="text-xl font-medium mb-2">No related trips</h3>
            <p className="text-gray-600 mb-6">This destination is not part of any trip yet</p>
            <Link to="/trips/new">
              <Button variant="primary">
                Create a Trip
              </Button>
            </Link>
          </div>
        )}
      </div>
      
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Delete Destination</h3>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete "{destination.name}"? This will also remove it from any trips it's a part of.
            </p>
            <div className="flex justify-end space-x-3">
              <Button 
                variant="outline" 
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </Button>
              <Button 
                variant="danger" 
                onClick={handleDelete}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DestinationDetailPage;