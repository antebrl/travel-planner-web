import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import TripForm from '../components/trips/TripForm';
import { getTripById, updateTrip } from '../services/tripService';
import { Trip } from '../types';
import Button from '../components/common/Button';

const EditTripPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  useEffect(() => {
    if (!id) return;
    
    const tripData = getTripById(id);
    if (!tripData) {
      navigate('/trips');
      return;
    }
    
    setTrip(tripData);
    setLoading(false);
  }, [id, navigate]);
  
  const handleSubmit = async (tripData: Omit<Trip, 'id'>) => {
    if (!id) return;
    
    setIsSubmitting(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const updatedTrip = updateTrip(id, tripData);
      if (updatedTrip) {
        navigate(`/trips/${id}`);
      } else {
        throw new Error('Failed to update trip');
      }
    } catch (error) {
      console.error('Error updating trip:', error);
      setIsSubmitting(false);
    }
  };
  
  const handleCancel = () => {
    navigate(`/trips/${id}`);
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
        <Button variant="primary" onClick={() => navigate('/trips')}>
          Return to Trips
        </Button>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Button
            variant="outline"
            size="sm"
            icon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate(`/trips/${id}`)}
          >
            Back to Trip
          </Button>
        </div>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4">
            <h1 className="text-2xl font-bold text-white">Edit Trip</h1>
          </div>
          
          <div className="p-6">
            <TripForm
              initialData={trip}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isSubmitting={isSubmitting}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditTripPage;