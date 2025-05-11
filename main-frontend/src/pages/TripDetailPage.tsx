import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, Users, Map, PlusCircle } from 'lucide-react';
import { 
  getTripById, 
  getDestinationsForTrip, 
  deleteTrip,
  getAllDestinations,
  addDestinationToTrip,
  removeDestinationFromTrip 
} from '../services/tripService';
import { Trip, Destination } from '../types';
import DestinationCard from '../components/common/DestinationCard';
import Button from '../components/common/Button';
import { format } from 'date-fns';

const TripDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [trip, setTrip] = useState<Trip | null>(null);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showAddDestinationModal, setShowAddDestinationModal] = useState(false);
  const [availableDestinations, setAvailableDestinations] = useState<Destination[]>([]);
  const [selectedDestinationId, setSelectedDestinationId] = useState<string | null>(null);
  
  useEffect(() => {
    if (!id) return;
    
    const tripData = getTripById(id);
    if (!tripData) {
      navigate('/trips');
      return;
    }
    
    setTrip(tripData);
    setDestinations(getDestinationsForTrip(id));
    setLoading(false);
  }, [id, navigate]);
  
  const handleDelete = async () => {
    if (!id) return;
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      deleteTrip(id);
      navigate('/trips');
    } catch (error) {
      console.error('Error deleting trip:', error);
    }
  };
  
  const openAddDestinationModal = () => {
    const allDestinations = getAllDestinations();
    const tripDestinationIds = trip?.destinationIds || [];
    
    // Filter out destinations already added to this trip
    const filteredDestinations = allDestinations.filter(
      dest => !tripDestinationIds.includes(dest.id)
    );
    
    setAvailableDestinations(filteredDestinations);
    setShowAddDestinationModal(true);
  };
  
  const handleAddDestination = async () => {
    if (!id || !selectedDestinationId) return;
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const updatedTrip = addDestinationToTrip(id, selectedDestinationId);
      if (updatedTrip) {
        setTrip(updatedTrip);
        setDestinations(getDestinationsForTrip(id));
        setShowAddDestinationModal(false);
        setSelectedDestinationId(null);
      }
    } catch (error) {
      console.error('Error adding destination to trip:', error);
    }
  };
  
  const handleRemoveDestination = async (destinationId: string) => {
    if (!id) return;
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const updatedTrip = removeDestinationFromTrip(id, destinationId);
      if (updatedTrip) {
        setTrip(updatedTrip);
        setDestinations(getDestinationsForTrip(id));
      }
    } catch (error) {
      console.error('Error removing destination from trip:', error);
    }
  };
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  if (!trip) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Trip not found</h2>
        <Link to="/trips">
          <Button variant="primary">Return to Trips</Button>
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
          onClick={() => navigate('/trips')}
        >
          Back to Trips
        </Button>
      </div>
      
      {/* Trip Header */}
      <div className="relative rounded-xl overflow-hidden mb-8">
        <div className="absolute inset-0">
          <img 
            src={trip.image || 'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'} 
            alt={trip.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
        </div>
        
        <div className="relative pt-32 pb-8 px-6 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">{trip.name}</h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  <span>
                    {format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'MMM d, yyyy')}
                  </span>
                </div>
                
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  <span>{trip.participants.length} participants</span>
                </div>
                
                <div className="flex items-center">
                  <Map className="h-5 w-5 mr-2" />
                  <span>{destinations.length} destinations</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Link to={`/trips/${trip.id}/edit`}>
                <Button variant="outline" size="sm" icon={<Edit className="h-4 w-4" />} className="bg-white/20 hover:bg-white/30 border-white">
                  Edit
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="sm" 
                icon={<Trash2 className="h-4 w-4" />}
                onClick={() => setShowDeleteModal(true)}
                className="bg-white/20 hover:bg-white/30 border-white"
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Trip Details */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Trip Details</h2>
        <p className="text-gray-700 mb-6">{trip.description}</p>
        
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold mb-3">Participants</h3>
          {trip.participants.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {trip.participants.map((participant, index) => (
                <div key={index} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                  {participant}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No participants added yet.</p>
          )}
        </div>
      </div>
      
      {/* Destinations */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Destinations</h2>
          <Button 
            variant="primary" 
            size="sm" 
            icon={<PlusCircle className="h-4 w-4" />}
            onClick={openAddDestinationModal}
          >
            Add Destination
          </Button>
        </div>
        
        {destinations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map(destination => (
              <div key={destination.id} className="relative group">
                <DestinationCard destination={destination} />
                <button
                  onClick={() => handleRemoveDestination(destination.id)}
                  className="absolute top-2 right-2 p-1 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove from trip"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="inline-block p-4 rounded-full bg-blue-50 mb-4">
              <Map className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="text-xl font-medium mb-2">No destinations added yet</h3>
            <p className="text-gray-600 mb-6">Add some destinations to your trip</p>
            <Button 
              variant="primary" 
              icon={<PlusCircle />}
              onClick={openAddDestinationModal}
            >
              Add Destination
            </Button>
          </div>
        )}
      </div>
      
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Delete Trip</h3>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete "{trip.name}"? This action cannot be undone.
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
      
      {/* Add Destination Modal */}
      {showAddDestinationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-4xl w-full p-6">
            <h3 className="text-xl font-bold mb-4">Add Destination to Trip</h3>
            
            {availableDestinations.length > 0 ? (
              <>
                <p className="text-gray-700 mb-4">
                  Select a destination to add to your trip:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto mb-6">
                  {availableDestinations.map(destination => (
                    <DestinationCard 
                      key={destination.id} 
                      destination={destination}
                      isSelectable
                      isSelected={selectedDestinationId === destination.id}
                      onSelect={setSelectedDestinationId}
                    />
                  ))}
                </div>
                <div className="flex justify-end space-x-3">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setShowAddDestinationModal(false);
                      setSelectedDestinationId(null);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    variant="primary" 
                    onClick={handleAddDestination}
                    disabled={!selectedDestinationId}
                  >
                    Add to Trip
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-700 mb-4">
                  No more destinations available to add. Create a new destination first.
                </p>
                <div className="flex justify-center space-x-3">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowAddDestinationModal(false)}
                  >
                    Cancel
                  </Button>
                  <Link to="/destinations/new">
                    <Button variant="primary">
                      Create New Destination
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TripDetailPage;