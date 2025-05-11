import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import TripForm from '../components/trips/TripForm';
import { createTrip } from '../services/tripService';
import { Trip } from '../types';
import Button from '../components/common/Button';

const CreateTripPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = async (tripData: Omit<Trip, 'id'>) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const newTrip = createTrip(tripData);
      
      // Navigate to the newly created trip
      navigate(`/trips/${newTrip.id}`);
    } catch (error) {
      console.error('Error creating trip:', error);
      setIsSubmitting(false);
    }
  };
  
  const handleCancel = () => {
    navigate('/trips');
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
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
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4">
            <h1 className="text-2xl font-bold text-white">Create New Trip</h1>
          </div>
          
          <div className="p-6">
            <TripForm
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

export default CreateTripPage;